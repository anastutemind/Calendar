import { openFile } from '../native';
import type { Design, Tone } from './designs';
import { WIDE, type Page } from './draw';
import { CmykPdf } from './pdf';

export interface Paper { id: string; name: string; note: string; width: number; height: number }
export const PAPERS: Paper[] = [
  { id: 'a4', name: 'A4', note: '21 × 29.7 cm', width: 210, height: 297 },
  { id: 'wall', name: 'Wall', note: '12 × 18 inches', width: 304.8, height: 457.2 },
];
const DPI = 300;

/** How tall the page is in the units designs are drawn in. */
export const pageHeight = (p: Paper) => (WIDE * p.height) / p.width;

/** Draws a page over `width` pixels, from line `top` down. The whole page grows a hair to reach into the bleed. */
export function paint(ctx: CanvasRenderingContext2D, design: Design, tone: Tone, page: Page, width: number, height: number, top = 0): void {
  const k = Math.max(width / WIDE, height / page.height);
  ctx.setTransform(k, 0, 0, k, (width - WIDE * k) / 2, (height - page.height * k) / 2 - top);
  design.draw(ctx, page, tone);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

/** Resolves on the next message, or rejects with the worker's own error. */
const answer = <T,>(worker: Worker) => new Promise<T>((done, fail) => {
  worker.onmessage = (e) => done(e.data as T); worker.onerror = (e) => fail(new Error(e.message || 'the colours could not be prepared'));
});

export interface Job { name: string; title: string; paper: Paper; bleed: boolean; design: Design; tone: Tone; pages: (() => Promise<Page>)[]; step(done: number): void; stopped(): boolean }
export class Stopped extends Error {}

/** One PDF at 300 dots an inch in the four printing inks, made and saved a strip at a time. */
export async function savePdf(job: Job): Promise<string> {
  const { paper, design, tone } = job, bleed = job.bleed ? 3 : 0;
  const width = Math.round(((paper.width + bleed * 2) / 25.4) * DPI), height = Math.round(((paper.height + bleed * 2) / 25.4) * DPI), strip = 512;
  const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }), file = openFile(job.name, 'application/pdf');
  try {
    const pdf = new CmykPdf(file, { width: paper.width, height: paper.height, bleed }, job.title);
    await pdf.begin();
    for (let i = 0; i < job.pages.length; i++) {
      const page = await job.pages[i](), canvas = document.createElement('canvas'); canvas.width = width; canvas.height = strip;
      const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
      worker.postMessage({ start: { width, height, quality: 93 } });
      for (let top = 0; top < height; top += strip) {
        if (job.stopped()) throw new Stopped();
        const rows = Math.min(strip, height - top);
        paint(ctx, design, tone, page, width, height, top);
        const band = ctx.getImageData(0, 0, width, rows).data.buffer, done = answer(worker);
        const k = Math.max(width / WIDE, height / page.height), dates = Math.max(0, Math.ceil((page.dates ?? 0) * k + (height - page.height * k) / 2) - top) * width * 4;
        worker.postMessage({ band, rows, dates }, [band]);
        await done;
        job.step((i + (top + rows) / height) / job.pages.length);
      }
      const end = answer<{ parts: Uint8Array[] }>(worker);
      worker.postMessage({ end: true });
      await pdf.page((await end).parts, width, height);
      canvas.width = 0;
    }
    await pdf.end();
    return file.finish();
  } catch (error) { file.drop(); throw error; } finally { worker.terminate(); }
}

/** Every page as a picture, for sending or for a home printer. */
export async function savePictures(job: Job): Promise<string> {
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
  return where;
}
