import { openFile, openSaved } from '../native';
import type { Design, Tone } from './designs';
import { WIDE, type Page } from './draw';
import { CmykPdf, type Laid } from './pdf';
import type { Ask } from './worker';

export interface Paper { id: string; name: string; note: string; width: number; height: number }
export const PAPERS: Paper[] = [
  { id: 'a4', name: 'A4', note: '21 × 29.7 cm', width: 210, height: 297 },
  { id: 'wall', name: 'Wall', note: '12 × 18 inches', width: 304.8, height: 457.2 },
];
const DPI = 300;

/** How tall the page is in the units designs are drawn in. */
export const pageHeight = (p: Paper) => (WIDE * p.height) / p.width;

/** What a print shop trims off every side, in millimetres. */
export const EDGE = 3;

/** The size of the sheet in the file: the paper, and the edge round it when there is one. */
export function sheetOf(p: Paper, edge: boolean): { width: number; height: number; note: string } {
  const more = edge ? EDGE * 2 : 0, width = p.width + more, height = p.height + more, cm = (mm: number) => Number((mm / 10).toFixed(1));
  return { width, height, note: `${cm(width)} × ${cm(height)} cm` };
}

/** Shows on a preview what will be trimmed: a red veil over the edge, and a dashed line to cut along. */
export function markEdge(ctx: CanvasRenderingContext2D, sheetWidth: number, width: number, height: number, line: number): void {
  const d = (EDGE / sheetWidth) * width;
  ctx.save();
  ctx.fillStyle = 'rgba(214, 36, 60, 0.3)'; ctx.beginPath(); ctx.rect(0, 0, width, height); ctx.rect(d, d, width - d * 2, height - d * 2); ctx.fill('evenodd');
  ctx.lineWidth = line; ctx.strokeStyle = '#fff'; ctx.strokeRect(d, d, width - d * 2, height - d * 2);
  ctx.setLineDash([line * 5, line * 4]); ctx.strokeStyle = '#b8202f'; ctx.strokeRect(d, d, width - d * 2, height - d * 2);
  ctx.restore();
}

/** Draws a page over `width` pixels, from line `top` down. The whole page grows a hair to reach into the bleed. */
export function paint(ctx: CanvasRenderingContext2D, design: Design, tone: Tone, page: Page, width: number, height: number, top = 0): void {
  const k = Math.max(width / WIDE, height / page.height);
  ctx.setTransform(k, 0, 0, k, (width - WIDE * k) / 2, (height - page.height * k) / 2 - top);
  design.draw(ctx, page, tone);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

export interface Saved { where: string; /** Shows the file, where the app can. */ open?: () => void }
export interface Job { name: string; title: string; paper: Paper; bleed: boolean; design: Design; tone: Tone; pages: (() => Promise<Page>)[]; step(done: number): void; stopped(): boolean }
export class Stopped extends Error {}

/** Workers that prepare parts of pages side by side, never more waiting than they can take. */
class Team {
  private free: Worker[]; private all: Worker[]; private waiting: ((w: Worker) => void)[] = [];
  constructor(many: number) { this.all = Array.from({ length: many }, () => new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })); this.free = [...this.all]; }
  /** Resolves once somebody is free, with a promise of the finished part. */
  async give(ask: Ask): Promise<{ done: Promise<Uint8Array[]> }> {
    const worker = this.free.pop() ?? await new Promise<Worker>((take) => this.waiting.push(take));
    const done = new Promise<Uint8Array[]>((good, bad) => {
      worker.onmessage = (e: MessageEvent<{ parts: Uint8Array[] }>) => { good(e.data.parts); const next = this.waiting.shift(); if (next) next(worker); else this.free.push(worker); };
      worker.onerror = (e) => bad(new Error(e.message || 'the colours could not be prepared'));
    });
    done.catch(() => undefined);
    worker.postMessage(ask, [ask.pixels]);
    return { done };
  }
  end(): void { this.all.forEach((w) => w.terminate()); }
}

/** The photograph needs fewer dots than small type to print as sharply, and is most of the file. */
const PHOTO_DPI = 240;

/**
 * One PDF in the four printing inks. Each page is two pictures: the photograph down to where the dates begin, and the
 * dates at 300 dots an inch. Each is drawn once, and several are prepared at the same time.
 */
export async function savePdf(job: Job): Promise<Saved> {
  const { paper, design, tone } = job, bleed = job.bleed ? EDGE : 0, inch = (mm: number) => (mm + bleed * 2) / 25.4;
  const file = openFile(job.name, 'application/pdf'), team = new Team(Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)));
  let done = 0, parts = 0;
  try {
    const pdf = new CmykPdf(file, { width: paper.width, height: paper.height, bleed }, job.title), ready: Promise<Laid[]>[] = [];
    await pdf.begin();
    const part = async (page: Page, dpi: number, from: number, to: number, photo: boolean): Promise<{ laid: Promise<Laid> }> => {
      if (job.stopped()) throw new Stopped();
      const width = Math.round(inch(paper.width) * dpi), height = Math.round(inch(paper.height) * dpi), top = Math.floor(from * height), rows = Math.min(height, Math.ceil(to * height)) - top;
      const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = rows;
      const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
      paint(ctx, design, tone, page, width, height, top);
      const pixels = ctx.getImageData(0, 0, width, rows).data.buffer; canvas.width = 0;
      const { done: made } = await team.give({ pixels, width, height: rows, quality: photo ? 86 : 90, photo });
      const laid = made.then((jpeg): Laid => { job.step((done += 1 / parts) / job.pages.length); return { jpeg, photo, width, height: rows, top: top / height, tall: rows / height }; });
      laid.catch(() => undefined);
      return { laid };
    };
    for (let i = 0; i < job.pages.length; i++) {
      const page = await job.pages[i](), split = whereDatesBegin(job, page), list: Promise<Laid>[] = [];
      parts = split > 0 ? 2 : 1;
      // The upper picture runs a little under the lower one, so no hairline can show between them.
      if (split > 0) list.push((await part(page, PHOTO_DPI, 0, Math.min(1, split + 0.004), true)).laid);
      list.push((await part(page, DPI, split, 1, false)).laid);
      ready.push(Promise.all(list));
      // Finished pages go to the file in order; at most two are kept waiting.
      if (ready.length > 2) await pdf.page(await ready.shift()!);
    }
    for (const r of ready) await pdf.page(await r);
    await pdf.end();
    if (job.stopped()) throw new Stopped();
    return { where: file.finish(), open: openSaved };
  } catch (error) { file.drop(); throw error; } finally { team.end(); }
}

/** How far down the page the dates start, as a part of its height. A page of dates alone starts at the top. */
function whereDatesBegin(job: Job, page: Page): number {
  if (!job.design.photo) return 0;
  const c = document.createElement('canvas'); c.width = 48; c.height = 72;
  const { width, height } = sheetOf(job.paper, job.bleed);
  paint(c.getContext('2d')!, job.design, job.tone, page, 48, (48 * height) / width);
  const k = Math.max(width / WIDE, height / page.height);
  return ((page.dates ?? 0) * k + (height - page.height * k) / 2) / height;
}

/** Every page as a picture, for sending or for a home printer. */
export async function savePictures(job: Job): Promise<Saved> {
  let where = '';
  const width = Math.round((job.paper.width / 25.4) * 200), height = Math.round((job.paper.height / 25.4) * 200);
  for (let i = 0; i < job.pages.length; i++) {
    if (job.stopped()) throw new Stopped();
    const page = await job.pages[i](), canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
    paint(canvas.getContext('2d')!, job.design, job.tone, page, width, height);
    const blob = await new Promise<Blob>((done, fail) => canvas.toBlob((b) => (b ? done(b) : fail(new Error('the picture was too large'))), 'image/jpeg', 0.93));
    const file = openFile(`${job.name.replace(/\.pdf$/, '')}-${page.month.key}.jpg`, 'image/jpeg');
    try { file.write(new Uint8Array(await blob.arrayBuffer())); where = file.finish(); } catch (error) { file.drop(); throw error; }
    canvas.width = 0; job.step((i + 1) / job.pages.length);
  }
  return { where, open: openSaved };
}
