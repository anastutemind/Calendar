import { toHex, toHsv } from '../utils/hsv';
import type { Photo } from './draw';

/** The pictures chosen for each month, kept on this device so a calendar can be finished another day. */
export interface Placed { zoom: number; x: number; y: number }
export interface Kept extends Placed { blob: Blob }

const open = () => new Promise<IDBDatabase>((done, fail) => {
  const ask = indexedDB.open('print-photos', 1);
  ask.onupgradeneeded = () => ask.result.createObjectStore('photos');
  ask.onsuccess = () => done(ask.result); ask.onerror = () => fail(ask.error);
});
async function store<T>(mode: IDBTransactionMode, act: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((done, fail) => { const t = db.transaction('photos', mode), r = act(t.objectStore('photos')); t.oncomplete = () => done(r.result); t.onabort = t.onerror = () => fail(t.error); });
  } finally { db.close(); }
}
export const keepPhoto = (month: number, photo: Kept) => store('readwrite', (s) => s.put(photo, month));
export const dropPhoto = (month: number) => store('readwrite', (s) => s.delete(month));
export async function keptPhotos(): Promise<Map<number, Kept>> {
  const out = new Map<number, Kept>(), keys = await store('readonly', (s) => s.getAllKeys());
  const all = await store('readonly', (s) => s.getAll() as IDBRequest<Kept[]>);
  keys.forEach((k, i) => out.set(Number(k), all[i]));
  return out;
}

/** Large enough for a wall calendar, small enough that twelve fit in a phone. */
export async function readyPhoto(file: Blob): Promise<Blob> {
  const image = await createImageBitmap(file, { imageOrientation: 'from-image' }), k = Math.min(1, 3800 / Math.max(image.width, image.height));
  const canvas = new OffscreenCanvas(Math.round(image.width * k), Math.round(image.height * k)), ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height); image.close();
  return canvas.convertToBlob({ type: 'image/jpeg', quality: 0.93 });
}

/** A logo keeps its clear background. */
export async function readyLogo(file: Blob): Promise<Blob> {
  const image = await createImageBitmap(file), k = Math.min(1, 1000 / Math.max(image.width, image.height)), canvas = new OffscreenCanvas(Math.round(image.width * k), Math.round(image.height * k));
  canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height); image.close();
  return canvas.convertToBlob({ type: 'image/png' });
}

const MONTHS = import.meta.glob<string>('../assets/months/*.webp', { eager: true, query: '?url', import: 'default' });
const of = (n: number) => MONTHS[`../assets/months/${String(n).padStart(2, '0')}.webp`];
/** The photograph that comes with a month, by the season its middle falls in. */
export const seasonal = (first: Date) => of(new Date(first.getFullYear(), first.getMonth(), first.getDate() + 14).getMonth() + 1);

export type Open = Pick<Photo, 'image' | 'soft' | 'accent'>;
/** A picture ready to draw, with a copy of only its light: shrunk until nothing is left but colour. */
export async function openPhoto(from: string | Blob): Promise<Open> {
  const image = await createImageBitmap(typeof from === 'string' ? await (await fetch(from)).blob() : from);
  let soft: HTMLCanvasElement | ImageBitmap = image;
  for (const w of [256, 64, 24, 48, 96, 192, 384]) {
    const c = document.createElement('canvas'); c.width = w; c.height = Math.max(1, Math.round((w * image.height) / image.width));
    const ctx = c.getContext('2d')!; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(soft, 0, 0, c.width, c.height); soft = c;
  }
  return { image, soft: soft as HTMLCanvasElement, accent: strongest(soft as HTMLCanvasElement) };
}

/** The hue there is most of, counting vivid parts for more, at a depth that reads on white paper. */
function strongest(c: HTMLCanvasElement): string {
  const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data, votes = new Float64Array(24), sat = new Float64Array(24);
  for (let i = 0; i < d.length; i += 16) {
    const { h, s, v } = toHsv(hexOf([d[i], d[i + 1], d[i + 2]])), much = s * s * Math.min(v, 0.9), k = Math.floor(h / 15) % 24;
    votes[k] += much; sat[k] += much * s;
  }
  const around = votes.map((v, i) => v + 0.5 * (votes[(i + 1) % 24] + votes[(i + 23) % 24]));
  const k = around.indexOf(Math.max(...around)), s = Math.min(0.88, Math.max(0.35, (sat[k] / (votes[k] || 1)) * 1.35));
  // Yellows have to go much deeper than blues before they can be read.
  let v = 0.72, hex = toHex({ h: k * 15 + 7, s, v });
  while (light(hex) > 0.15) hex = toHex({ h: k * 15 + 7, s, v: (v -= 0.02) });
  return hex;
}

const hexOf = (c: number[]) => `#${c.map((x) => x.toString(16).padStart(2, '0')).join('')}`;
const light = (hex: string) => [0.2126, 0.7152, 0.0722].reduce((sum, w, i) => sum + w * (parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255) ** 2.2, 0);
