import face from '../assets/moon-face.webp';

/* Steel along any line, lit from the upper left the way the month's own track is, for the pages where the track has to go where the page does. */

export type Point = [x: number, y: number];
type Pen = CanvasRenderingContext2D;
const LAMP = [-0.42, -0.74, 0.53];
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);

/** The colour of steel by how much it faces the light. */
function steel(facing: number, dim: number): string {
  const k = Math.max(0, Math.min(1, facing)), a = [62, 61, 52], b = [121, 120, 108], c = [160, 158, 145], e = [206, 203, 190];
  const v = k < 0.45 ? mix(a, b, k / 0.45) : k < 0.8 ? mix(b, c, (k - 0.45) / 0.35) : mix(c, e, (k - 0.8) / 0.2);
  return `rgb(${v.map((x) => Math.round(x * dim)).join()})`;
}

/** The same line in even steps. */
export function even(p: Point[], step = 3): Point[] {
  const out: Point[] = [p[0]]; let left = step;
  for (let i = 1; i < p.length; i++) {
    let [x, y] = p[i - 1]; const [X, Y] = p[i]; let d = Math.hypot(X - x, Y - y);
    while (d >= left) { const k = left / d; x += (X - x) * k; y += (Y - y) * k; out.push([x, y]); d = Math.hypot(X - x, Y - y); left = step; }
    left -= d;
  }
  out.push(p[p.length - 1]); return out;
}
const sides = (p: Point[]): Point[] => p.map((_, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; });
/** The line moved sideways by so much. */
export const beside = (p: Point[], by: number): Point[] => { const n = sides(p); return p.map((q, i) => [q[0] + n[i][0] * by, q[1] + n[i][1] * by]); };
const line = (c: Pen, p: Point[]) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); };

/** A round bar along a line. */
export function tube(c: Pen, p: Point[], r: number, dim = 1) {
  // A thin bar needs fewer strips to look round.
  const n = sides(p), across = r < 1.7 ? 5 : r < 3 ? 9 : 13;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; c.lineWidth = 2 * r; c.strokeStyle = steel(0.12, dim); line(c, p); c.stroke(); c.lineCap = 'butt';
  for (let s = 0; s < across; s++) {
    const t = -1 + (2 * s + 1) / across, z = Math.sqrt(1 - t * t), q = beside(p, t * r * 0.96);
    const colour = (i: number) => steel(Math.max(0, n[i][0] * t * LAMP[0] + n[i][1] * t * LAMP[1] + z * LAMP[2]) * 1.02 + 0.06, dim);
    let from = 0, was = colour(0);
    for (let i = 1; i < p.length; i++) { const now = colour(i); if (now !== was || i === p.length - 1) { line(c, q.slice(from, i + 1)); c.strokeStyle = was; c.lineWidth = (2 * r) / across + 0.35; c.stroke(); from = Math.max(0, i - 1); was = now; } }
  }
  c.restore();
}

/** The share of a blurred bar of this width that is left at a distance from its middle. */
const bell = (v: number) => 1 / (1 + Math.exp(-1.702 * v));
/** The soft shadow a rail throws on the wall, built up on a sheet of its own from its faint edge to its middle, so it fades evenly on every phone. */
export function thrown(c: Pen, p: Point[], thick: number, x: number, y: number, blur: number, [color, strength]: readonly [string, number]) {
  // A soft shadow needs no more than one dot to a unit of the page: on a long track that is a ninth of the work.
  const STEPS = 18, reach = thick / 2 + blur * 2.5, { a: zoom } = c.getTransform(), wide = Math.ceil(c.canvas.width / zoom), tall = Math.ceil(c.canvas.height / zoom);
  // Drawn by the processor: some graphics chips leave out one half of a wide, faint line.
  const sheet = document.createElement('canvas'), g = sheet.getContext('2d', { willReadFrequently: true }); let laid = 0;
  sheet.width = wide; sheet.height = tall; if (!g) return;
  g.translate(x, y); g.lineCap = 'round'; g.lineJoin = 'round'; line(g, p);
  const share = (d: number) => bell((d + thick / 2) / blur) - bell((d - thick / 2) / blur), most = share(0);
  for (let i = 1; i <= STEPS; i++) {
    const d = reach * (1 - i / STEPS), full = Math.min(0.99, share(d) / most), add = 1 - (1 - full) / (1 - laid);
    if (add > 0) { g.lineWidth = 2 * d + (2 * reach) / STEPS; g.strokeStyle = `rgb(${color} / ${add.toFixed(4)})`; g.stroke(); laid = full; }
  }
  c.save(); c.globalAlpha = strength * most; c.drawImage(sheet, 0, 0, wide, tall); c.restore();
}

/** How a theme lights steel, and the colour of a shadow on its wall. */
export const WALL = { light: { dim: 1, shadow: ['74 60 38', 0.3] }, dark: { dim: 0.8, shadow: ['0 0 0', 0.42] } } as const;
type Theme = keyof typeof WALL;

/** Half the depth of the front rail, where a stone rests. */
export const REST = 4.1;
/** A track that goes across: a rail behind, one in front, one below them and the ties that hold the three. */
export function track(c: Pen, p: Point[], theme: Theme, from: number) {
  const { dim, shadow } = WALL[theme], q = even(p), front = q.map(([x, y]): Point => [x, y + 2.7]), below = q.map(([x, y]): Point => [x, y + 15]);
  thrown(c, q, 9.8, 16, 24, 9, shadow); thrown(c, below, 5.3, 16, 24, 9, shadow);
  tube(c, below, 2.54, dim * 0.86); tube(c, q.map(([x, y]) => [x, y - 2.7]), 3.77, dim * 0.8);
  for (let i = Math.round(from / 3); i < q.length - 3; i += 15) { const [x, y] = front[i], [a, b] = below[i]; for (const s of [-1, 1]) tube(c, even([[x + s * 5.5, y + 1], [x + s * 4.6, y + (b - y) * 0.55], [a + s * 0.8, b - 0.6]], 1.5), 1.35, dim * 0.74); }
  tube(c, front, REST, dim);
}

/** Two rails side by side with rungs between, for a track that goes up and down. */
export function ladder(c: Pen, p: Point[], theme: Theme, { half = 6.5, rung = 8, first = 8, cast = 1 } = {}) {
  const { dim, shadow } = WALL[theme], e = even(p), a = beside(e, -half), b = beside(e, half);
  for (const q of [a, b]) thrown(c, q, 6, 11 * cast, 13 * cast, 6 * cast, cast < 1 ? ['15 10 5', 0.4] : shadow);
  for (let i = first; i < e.length; i += rung) tube(c, even([a[i], b[i]], 1.5), 1.5, dim * 0.72);
  tube(c, a, 3.2, dim); tube(c, b, 3.2, dim);
}

const loaded = new Map<string, Promise<HTMLImageElement>>();
export const picture = (src: string) => { if (!loaded.has(src)) loaded.set(src, new Promise((done, failed) => { const i = new Image(); i.onload = () => done(i); i.onerror = (e) => { loaded.delete(src); failed(e); }; i.src = src; })); return loaded.get(src)!; };

/** The moon's own face, read once. */
let seas: Promise<Uint8ClampedArray> | null = null;
const FACE = 512;
const readFace = () => (seas ??= picture(face).then((i) => { const c = document.createElement('canvas'); c.width = c.height = FACE; const g = c.getContext('2d')!; g.drawImage(i, 0, 0, FACE, FACE); return g.getImageData(0, 0, FACE, FACE).data; }).catch((e) => { seas = null; throw e; }));

/** The colour of its day side and of its night side. */
const WARM = [1.03, 1, 0.92], COLD = [0.86, 0.9, 1];
/** The moon as a ball of stone: its own seas, warm like the other stones, its night side dark but there. The angle is how far it is round from new. */
export async function drawMoon(c: HTMLCanvasElement, px: number, angle: number, theme: Theme, south: boolean) {
  const map = await readFace(), dark = theme === 'dark', lit = dark ? 0.84 : 1, a = (angle * Math.PI) / 180, sx = Math.sin(a), sz = -Math.cos(a), R = px / 2 - 0.75, night = 0.34;
  c.width = c.height = px;
  const g = c.getContext('2d', { willReadFrequently: true }); if (!g) return;
  const im = g.createImageData(px, px), o = im.data, at = (v: number) => Math.min(FACE - 1, Math.max(0, Math.round((v * 0.955 + 1) * (FACE - 1) / 2)));
  for (let j = 0, i = 0; j < px; j++) for (let k = 0; k < px; k++, i += 4) {
    const u = (k - px / 2 + 0.5) / R, v = (j - px / 2 + 0.5) / R, d = Math.hypot(u, v), edge = Math.min(1, Math.max(0, (1 - d) * R + 0.5));
    if (!edge) continue;
    const z = Math.sqrt(Math.max(0, 1 - d * d)), turn = south ? -1 : 1; let s = Math.min(1, Math.max(0, (u * turn * sx + z * sz + 0.1) / 0.42)); s = s * s * (3 - 2 * s);
    const q = (at(u * turn) + FACE * at(v * turn)) * 4, f = night + (1.08 - night) * s, form = 0.7 + 0.42 * Math.max(0, -u * 0.42 - v * 0.6 + z * 0.6), rim = (dark ? 0.16 : 0.05) * (1 - z) ** 2.2 * (1 - s) * Math.max(0, 0.55 - u * 0.3 - v * 0.5);
    for (let b = 0; b < 3; b++) { const cold = COLD[b]; o[i + b] = 255 * Math.min(1, (0.3 + (map[q + b] / 255) * 0.72) * f * form * (WARM[b] * s + cold * (1 - s)) * lit + 0.012 + rim * cold); }
    o[i + 3] = 255 * edge;
  }
  g.putImageData(im, 0, 0);
}

/** A canvas made ready for its screen: sharp, clean, and measured as the page measures. */
export function ready(c: HTMLCanvasElement | null, width: number, height: number): Pen | null {
  const g = c?.getContext('2d'); if (!c || !g) return null;
  const k = Math.min(3, window.devicePixelRatio || 1); c.width = Math.round(width * k); c.height = Math.round(height * k);
  g.setTransform(k, 0, 0, k, 0, 0); return g;
}

/** Pictures that are painted already. The same few come back on page after page, so the last dozen are kept. */
let painted: [key: string, picture: HTMLCanvasElement][] = [];
/** Paints a canvas, or takes the picture that was painted for the same key before. */
export function paintOnce(c: HTMLCanvasElement | null, width: number, height: number, of: string, paint: (g: Pen) => void) {
  const g = ready(c, width, height); if (!c || !g) return;
  const key = [of, c.width, c.height].join(), old = painted.find(([k]) => k === key);
  if (old) { g.drawImage(old[1], 0, 0, width, height); return; }
  paint(g);
  const copy = document.createElement('canvas'); copy.width = c.width; copy.height = c.height; copy.getContext('2d')?.drawImage(c, 0, 0);
  painted = [...painted.slice(-11), [key, copy]];
}
