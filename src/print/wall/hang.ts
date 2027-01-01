import type { Design } from '../../types';
import { clamp, easeInOut, easeOut } from '../../designs/motion';
import type { Pieces } from './pieces';

/*
 * The sheet on the wall, and how it is printed there. Everything is drawn on one canvas, in the pixels of the page. What holds the
 * sheet is measured in units of a 260th of its width, so the sheet and what it hangs from are always one thing, however small.
 */
type Ctx = CanvasRenderingContext2D;
export interface Room { width: number; height: number; /** The free wall, between the title and the panel. */ left: number; right: number; top: number; bottom: number }
export interface Place { x: number; y: number; w: number; h: number; u: number }
/** A page on its way out of the printer. */
export interface Press { /** From 0 to 1, this page. */ p: number; /** One of many, so each is quick. */ quick: boolean; /** What hung there before. */ from: ImageBitmap | null; to: ImageBitmap; /** The same page with yellow only, then with red, then with blue: for the squeegee. */ inks?: ImageBitmap[]; /** Its colours, small: for the dust. */ grains?: Grains }
export interface Grains { width: number; height: number; data: Uint8ClampedArray }
export interface Scene { design: Design; dark: boolean; room: Room; place: Place; px: number; pieces: Pieces; sheet: ImageBitmap | null; blank: string; /** How far the sheet is pulled aside. */ shift: number; press: Press | null; time: number }

/** Above and below the sheet, in units: what it hangs from, and its shadow. */
const ABOVE: Record<Design, number> = { marble: 50, tide: 30, poster: 38, matter: 52, wall: 40, tiles: 32 }, BELOW: Record<Design, number> = { marble: 18, tide: 18, poster: 18, matter: 18, wall: 20, tiles: 36 };
/** The largest sheet of this shape that hangs in the free wall whole, with all that holds it. */
export function placeOf(design: Design, room: Room, aspect: number, px: number): Place {
  const wide = room.right - room.left, tall = room.bottom - room.top, more = design === 'tiles' ? 64 : 24;
  const w = Math.max(40, Math.min((tall - 4) / (aspect + (ABOVE[design] + BELOW[design]) / 260), wide / (1 + more / 260)));
  const snap = (v: number) => Math.round(v * px) / px, u = w / 260, h = w * aspect, spare = tall - h - (ABOVE[design] + BELOW[design]) * u;
  return { x: snap((room.left + room.right - w) / 2), y: snap(room.top + ABOVE[design] * u + spare / 2), w: snap(w), h: snap(h), u };
}

const rgba = (hex: string, a: number) => `${hex}${Math.round(clamp(a) * 255).toString(16).padStart(2, '0')}`;
/** A piece, by the place on the picture it was cut from. The sheet began at 73 across and 112 down. */
const piece = (c: Ctx, i: HTMLImageElement, { x, y, u }: Place, left: number, top: number, k = 1) => c.drawImage(i, x + (left - 73) * u, y + (top - 112) * u, (i.width / 3) * u * k, (i.height / 3) * u * k);

/** The shadow of a sheet that hangs a little away from the wall. */
const shadowOf = (c: Ctx, s: Scene, at = s.place, strong = 1) => {
  const { x, y, w, h } = at; c.globalAlpha = Math.min(1, (s.dark ? 1 : 0.8) * strong);
  c.drawImage(s.pieces.cast, x - (20 / 260) * w, y - (20 / 390) * h, (320 / 260) * w, (450 / 390) * h); c.globalAlpha = 1;
};
const blankOn = (c: Ctx, s: Scene, x: number, y: number, w: number, h: number) => { if (w <= 0 || h <= 0) return; c.fillStyle = s.blank; c.fillRect(x, y, w, h); };
/** The light on the sheet: a little less towards its foot, and a fine bright edge. */
const lit = (c: Ctx, s: Scene, { x, y, w, h }: Place, a = 1) => {
  c.globalAlpha = 0.5 * a; c.drawImage(s.pieces.shade, x, y, w, h); c.globalAlpha = a;
  c.fillStyle = 'rgba(255,255,255,0.28)'; c.fillRect(x, y, 1 / s.px, h); c.fillStyle = 'rgba(0,0,0,0.16)'; c.fillRect(x + w - 1 / s.px, y, 1 / s.px, h); c.fillRect(x, y + h - 1 / s.px, w, 1 / s.px); c.globalAlpha = 1;
};
const sheetAt = (c: Ctx, s: Scene, image: ImageBitmap | null, at: Place, a = 1) => {
  c.save(); if (a < 1) { shadowOf(c, s, at, a); c.globalAlpha = a; } else shadowOf(c, s, at);
  c.globalAlpha = a; if (image) c.drawImage(image, at.x, at.y, at.w, at.h); else blankOn(c, s, at.x, at.y, at.w, at.h);
  lit(c, s, at, a); c.restore();
};
const NEW = 0.12;
/** The sheet that was there slides away, and clean paper takes its place. Returns how far the printing itself has come. */
function fresh(c: Ctx, s: Scene, press: Press, draw: (q: number) => void) {
  const k = clamp(press.p / NEW), { place } = s;
  if (k >= 1) { draw((press.p - NEW) / (1 - NEW)); return; }
  // Real paper cannot be seen through, so one goes all the way out as the other comes in behind it.
  const out = easeInOut(k), far = Math.max(place.x + place.w, s.room.width - place.x) + 24 * place.u;
  sheetAt(c, s, press.from, { ...place, x: place.x - far * out }); sheetAt(c, s, null, { ...place, x: place.x + far * (1 - out) });
}

/* ---------- Marbles ---------- */
const STONES: [number, string][] = [[40, 'green'], [108, 'grey'], [160, 'violet'], [254, 'grey'], [294, 'red'], [352, 'green']];
function rail(c: Ctx, s: Scene) {
  const { place, room, px, pieces: p } = s, { u } = place, long = Math.round(188 * u * px) / px, top = place.y + (88 - 112) * u, tall = 36 * u;
  let x = Math.round((place.x + 19 * u) * px) / px; while (x > 0) x -= long;
  for (; x < room.width; x += long) c.drawImage(p.track, x, top, long, tall);
}
function stones(c: Ctx, s: Scene) {
  const { place, room, pieces: p } = s, { u } = place;
  for (let turn = -3; turn <= 3; turn++) for (const [at, kind] of STONES) { const x = place.x + (at + turn * 376 - 73) * u; if (x > 20 * u + 2 && x < room.width - 20 * u - 2) piece(c, p[kind], place, at + turn * 376 - 24, 58); }
}
const LANES = 8;
function stonePress(c: Ctx, s: Scene, press: Press) {
  const { place, pieces, room } = s, { x, y, w, h, u } = place, lane = h / LANES, r = lane / 2;
  fresh(c, s, press, (q) => {
    const IN = 0.05, OUT = 0.07, down = lane * 1.1, whole = LANES * w + (LANES - 1) * down, way = clamp((q - IN) / (1 - IN - OUT)) * whole;
    let row = Math.min(LANES - 1, Math.floor(way / (w + down))); const rest = way - row * (w + down); let bx: number, by = y + (row + 0.5) * lane, along = clamp(rest / w);
    if (rest > w && row < LANES - 1) by += lane * easeInOut((rest - w) / down);
    bx = row % 2 ? x + w * (1 - along) : x + w * along;
    shadowOf(c, s); c.drawImage(press.to, x, y, w, h);
    if (q < 1 - OUT) { const edge = y + (row + 1) * lane; blankOn(c, s, x, edge, w, y + h - edge); const left = row % 2 ? x : bx; blankOn(c, s, left, y + row * lane, row % 2 ? bx - x : x + w - bx, lane + 0.5); }
    lit(c, s, place);
    if (q < IN) { const k = q / IN; by = y - 30 * u + (30 * u + r) * k * k; bx = x; along = 0; row = 0; }
    if (q > 1 - OUT) { const k = (q - 1 + OUT) / OUT; bx = x - r * 0.6 * easeOut(k * 2); by = y + h - r + (room.bottom - y - h + 3 * r) * k * k; }
    const k = (lane / 48), d = 52 * k, turn = ((((bx - x) / (2 * Math.PI * r)) * 24) % 24 + 24) % 24, f = Math.floor(turn);
    c.globalAlpha = 0.62; c.drawImage(pieces.rollshade, bx - 36 * k, by - 36 * k, 96 * k, 96 * k); c.globalAlpha = 1;
    c.drawImage(pieces.roll, f * 156, 0, 156, 156, bx - d / 2, by - d / 2, d, d);
    const part = turn - f; if (part > 0.05) { c.globalAlpha = part; c.drawImage(pieces.roll, ((f + 1) % 24) * 156, 0, 156, 156, bx - d / 2, by - d / 2, d, d); c.globalAlpha = 1; }
  });
}

/* ---------- Tide ---------- */
function rope(c: Ctx, s: Scene) {
  const { place: { x, y, w, u }, room, dark } = s, a = x + 36 * u, b = x + w - 36 * u, at = y - 13 * u, end = room.width + 10;
  const bends: [number, number, number, number, number, number][] = [[-10, at - 9 * u, (a - 10) * 0.55, at - 1.5 * u, a, at], [a, at, (a + b) / 2, at + 5 * u, b, at], [b, at, b + (end - b) * 0.45, at - 1.5 * u, end, at - 9 * u]];
  const line = (dx: number, dy: number) => { c.beginPath(); c.moveTo(bends[0][0] + dx, bends[0][1] + dy); for (const [, , mx, my, ex, ey] of bends) c.quadraticCurveTo(mx + dx, my + dy, ex + dx, ey + dy); c.stroke(); };
  c.save(); c.lineCap = 'butt'; c.lineJoin = 'round';
  // Its shadow, soft because the wall is a little way behind.
  for (let i = 0; i < 9; i++) { c.strokeStyle = `rgba(0,0,0,${dark ? 0.045 : 0.02})`; c.lineWidth = (1.6 + i * 0.85) * u; line(4.5 * u, 6 * u); }
  c.strokeStyle = dark ? '#857b5f' : '#6f6148'; c.lineWidth = 2.9 * u; line(0, 0); c.strokeStyle = dark ? '#c4b99c' : '#a08f6b'; c.lineWidth = 2 * u; line(-0.15 * u, -0.25 * u); c.strokeStyle = dark ? 'rgba(255,248,226,0.55)' : 'rgba(255,246,218,0.5)'; c.lineWidth = 0.7 * u; line(-0.3 * u, -0.75 * u);
  // The twist of its strands.
  c.strokeStyle = dark ? 'rgba(58,50,32,0.5)' : 'rgba(58,46,26,0.42)'; c.lineWidth = Math.max(0.5 * u, 1 / s.px); c.beginPath();
  for (const [sx, sy, mx, my, ex, ey] of bends) { const n = Math.max(2, Math.round((ex - sx) / (2.5 * u))); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, k = 1 - t, px = k * k * sx + 2 * k * t * mx + t * t * ex, py = k * k * sy + 2 * k * t * my + t * t * ey; c.moveTo(px - 1.1 * u, py + 1.3 * u); c.quadraticCurveTo(px - 0.3 * u, py, px + 1.1 * u, py - 1.3 * u); } }
  c.stroke(); c.restore();
}
/** The top of one sheet of water. */
const swell = (x: number, u: number, size: number, long: number, phase: number) => (Math.sin((x / (100 * u)) * long + phase) + 0.35 * Math.sin((x / (100 * u)) * long * 2.3 + phase * 1.7)) * size * u;
const SEA = { light: [['#7cc4ab', 0.62, '#eefaf4'], ['#2f8f72', 0.74, '#a9d8c4'], ['#0d5b47', 0.95, '#5fb597']], dark: [['#2c8a6e', 0.6, '#cfefe2'], ['#0f6b52', 0.72, '#8fd3b6'], ['#0b4a39', 0.92, '#2c8a6e']] } as const;
const WAVES = [[0, 7.5, 2, 0.4, 0.9], [42, 8.5, 1.7, 2, -0.7], [95, 9, 1.5, 3.6, 0.55]] as const;
function water(c: Ctx, s: Scene, level: number) {
  const { place: { u }, room, time } = s, step = 6;
  if (level > room.height + 12 * u) return;
  WAVES.forEach(([deep, size, long, phase, speed], i) => {
    const [body, a, foam] = SEA[s.dark ? 'dark' : 'light'][i], at = (x: number) => level + deep * u + swell(x - room.width / 2, u, size, long, phase + time * speed), top = new Path2D(); top.moveTo(-step, at(-step));
    for (let x = 0; x <= room.width + step; x += step) top.lineTo(x, at(x));
    const all = new Path2D(top); all.lineTo(room.width + step, room.height + 4); all.lineTo(-step, room.height + 4); all.closePath();
    c.save(); c.translate(0, -1.5 * u); c.strokeStyle = `rgba(0,20,14,${s.dark ? 0.034 : 0.017})`; for (let wide = 3; wide <= 11; wide += 2) { c.lineWidth = wide * u; c.stroke(top); } c.restore();
    c.fillStyle = rgba(body, a); c.fill(all); c.strokeStyle = foam; c.lineWidth = Math.max(1, 1.7 * u); c.lineJoin = 'round'; c.stroke(top);
  });
}
const lowest = (s: Scene) => s.room.bottom + 20 * s.place.u;
function tidePress(c: Ctx, s: Scene, press: Press) {
  const { x, y, w, h, u } = s.place, RISE = press.quick ? 0.3 : 0.2, rising = press.p < RISE, full = y - 24 * u, low = Math.max(lowest(s), y + h + 50 * u), level = rising ? low + (full - low) * easeInOut(press.p / RISE) : full + (low - full) * clamp((press.p - RISE) / (1 - RISE));
  shadowOf(c, s); const before = rising ? press.from : press.to; if (before) c.drawImage(before, x, y, w, h); else blankOn(c, s, x, y, w, h);
  // Above the water the ink is there, and still comes up to its full strength; under it the paper is clean.
  const fade = rising ? 2 * u : 46 * u * Math.min(1, (level - full) / (30 * u) + 0.05), clean = Math.min(y + h, Math.max(y, level));
  if (fade > 0.5 && clean > y) { const g = c.createLinearGradient(0, level - fade, 0, level); g.addColorStop(0, rgba(s.blank, 0)); g.addColorStop(1, rgba(s.blank, 1)); c.fillStyle = g; const from = Math.max(y, level - fade); c.fillRect(x, from, w, clean - from); }
  blankOn(c, s, x, clean, w, y + h - clean); lit(c, s, s.place);
  return level;
}

/* ---------- Poster ---------- */
const INKS = ['#f2c400', '#e0207e', '#0a94d6', '#1b1b1b'];
function bead(c: Ctx, { x, w, u }: Place, at: number, ink: string, seed: number) {
  const p = new Path2D(), n = 26, edge = (i: number) => (4.6 + 1.5 * Math.sin(i * 1.3 + seed) + 1.2 * Math.sin(i * 0.47 + seed * 2)) * u, from = x + 3 * u, step = (w - 6 * u) / n;
  p.moveTo(from, at); for (let i = 0; i < n; i++) p.quadraticCurveTo(from + i * step, at + edge(i), from + (i + 0.5) * step, at + (edge(i) + edge(i + 1)) / 2); p.lineTo(x + w - 3 * u, at); p.closePath();
  c.save(); c.translate(1.4 * u, 2.4 * u); c.fillStyle = 'rgba(0,0,0,0.2)'; c.fill(p); c.restore(); c.fillStyle = ink; c.fill(p);
  c.save(); c.clip(p); const g = c.createLinearGradient(0, at, 0, at + 7 * u); g.addColorStop(0, 'rgba(0,0,0,0.28)'); g.addColorStop(0.45, 'rgba(255,255,255,0.10)'); g.addColorStop(0.6, 'rgba(255,255,255,0.45)'); g.addColorStop(0.75, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x, at, w, 8 * u); c.restore();
}
/** The squeegee, by the line its rubber touches the paper on. */
const blade = (c: Ctx, s: Scene, at: number, up = 0) => { const { x, u } = s.place, i = s.pieces.squeegee, k = 1 + 0.05 * up; c.drawImage(i, x + (46 - 73) * u - (i.width / 6) * u * (k - 1), at - 44 * u * k, (i.width / 3) * u * k, (i.height / 3) * u * k); };
function posterPress(c: Ctx, s: Scene, press: Press) {
  const { place, room } = s, { x, y, w, h, u } = place, inks = [...(press.inks ?? []), press.to], gone = room.bottom + 60 * u;
  const over = (i: number, to: number) => { const img = inks[Math.min(i, inks.length - 1)], tall = Math.min(h, to - y); if (tall <= 0) return; c.drawImage(img, 0, 0, img.width, (img.height * tall) / h, x, y, w, tall); };
  fresh(c, s, press, (q) => {
    shadowOf(c, s); blankOn(c, s, x, y, w, h);
    if (press.quick) {
      // One pull, with the four colours close behind one another.
      const at = y + (gone - y) * q; const late = clamp((gone - at) / Math.max(1, gone - y - h)); INKS.forEach((_, i) => over(i, at - (i ? i * h * 0.095 + 34 * u : 0) * late)); lit(c, s, place); if (at < y + h) bead(c, place, at, INKS[0], 1); clips(c, s); blade(c, s, at); return;
    }
    const part = Math.min(3, Math.floor(q * 4)), t = q * 4 - part, PULL = part === 3 ? 1 : 0.8, k = clamp(t / PULL), ease = part === 3 ? k : k * k * (3 - 2 * k) * 0.5 + k * 0.5, foot = part === 3 ? gone : y + h, at = y + (foot - y) * ease;
    if (part) over(part - 1, y + h); over(part, at); lit(c, s, place);
    if (t < PULL) { if (at < y + h - u) bead(c, place, at, INKS[part], part + 1); clips(c, s); blade(c, s, at); }
    else { const b = easeInOut((t - PULL) / (1 - PULL)); clips(c, s); blade(c, s, y + h - h * b, Math.sin(Math.PI * b)); }
  });
}
function clips(c: Ctx, s: Scene) { const i = s.pieces[s.dark ? 'bulldogDark' : 'bulldog']; for (const at of [119, 287]) piece(c, i, s.place, at - 24, 70); }

/* ---------- Dark matter ---------- */
const chance = (seed: number) => { let n = seed; return () => (n = (n * 16807) % 2147483647) / 2147483647; };
const DUST = (() => { const r = chance(77); return Array.from({ length: 2600 }, () => { const side = r() < 0.5 ? -1 : 1, far = 0.25 + r() ** 1.5; return { s: r(), t: r(), dx: side * far * (0.5 + 0.9 * r()), dy: (r() - 0.35) * 1.1 * far, turn: side * (0.3 + r() * 0.9), late: r() * 0.10, size: 0.5 + 1.7 * r() ** 2.4, glow: 0.15 + 0.6 * r() }; }); })();
const GW = 200; let noise: Float32Array | null = null, settle: { mask: HTMLCanvasElement; full: HTMLCanvasElement } | null = null;
function dustPress(c: Ctx, s: Scene, press: Press) {
  const { place } = s, { x, y, w, h, u } = place;
  fresh(c, s, press, (q) => {
    const GH = Math.round((GW * h) / w), front = q * 1.3;
    if (!noise || noise.length !== GW * GH) { const r = chance(5); noise = Float32Array.from({ length: GW * GH }, r); }
    settle ??= { mask: document.createElement('canvas'), full: document.createElement('canvas') };
    const { mask, full } = settle; if (mask.width !== GW || mask.height !== GH) { mask.width = GW; mask.height = GH; }
    const m = mask.getContext('2d')!, d = m.createImageData(GW, GH), a = d.data;
    for (let j = 0, i = 0; j < GH; j++) { const near = (front - j / GH) / 0.3; for (let k = 0; k < GW; k++, i++) { const v = near * 1.15 - noise[i]; a[i * 4 + 3] = v <= 0 ? 0 : v >= 0.15 ? 255 : v * 1700; } }
    m.putImageData(d, 0, 0);
    const pw = Math.round(w * s.px), ph = Math.round(h * s.px); if (full.width !== pw || full.height !== ph) { full.width = pw; full.height = ph; }
    const f = full.getContext('2d')!; f.globalCompositeOperation = 'copy'; f.imageSmoothingEnabled = true; f.drawImage(mask, 0, 0, pw, ph); f.globalCompositeOperation = 'source-in'; f.drawImage(press.to, 0, 0, pw, ph);
    shadowOf(c, s); blankOn(c, s, x, y, w, h); c.drawImage(full, x, y, w, h); lit(c, s, place);
    const g = press.grains; if (!g) return;
    for (const o of DUST) {
      const k = (front - o.t * 1.0 - o.late + 0.16) / 0.3; if (k <= 0 || k >= 1) continue;
      const left = (1 - k) ** 1.7, tx = x + o.s * w, ty = y + o.t * h, bend = Math.sin(left * 3) * o.turn * 0.16, px = tx + (o.dx * left - bend * o.dy) * w, py = ty + (o.dy * left + bend) * w * 0.9;
      const i = (Math.min(g.height - 1, Math.floor(o.t * g.height)) * g.width + Math.min(g.width - 1, Math.floor(o.s * g.width))) * 4, lift = s.dark ? 70 * o.glow : 0, R = g.data[i], G = g.data[i + 1], B = g.data[i + 2], pale = !s.dark && R + G + B > 600;
      c.globalAlpha = Math.min(1, k * 5) * Math.min(1, (1 - k) * 9); c.fillStyle = pale ? `rgb(${R * 0.55},${G * 0.58},${B * 0.66})` : `rgb(${Math.min(255, R * 1.15 + lift)},${Math.min(255, G * 1.15 + lift)},${Math.min(255, B * 1.15 + lift * 1.3)})`;
      const z = o.size * Math.max(0.75, u) * (1 + left * 0.5); c.beginPath(); c.arc(px, py, z / 2 + 0.2, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
  });
}

/* ---------- Wall calendar ---------- */
function rays(c: Ctx, s: Scene) {
  const { room, place, dark } = s, cx = place.x + place.w / 2, cy = place.y + place.h * 0.55, far = Math.hypot(room.width, room.height) + 40, [a, b] = dark ? ['#191e49', '#21275a'] : ['#ffb700', '#ffc638'], n = 16;
  c.fillStyle = a; c.fillRect(0, 0, room.width, room.height); c.fillStyle = b; c.beginPath();
  for (let i = 0; i < n; i++) { const t = (i / n) * 2 * Math.PI + 0.1, k = Math.PI / n; c.moveTo(cx, cy); c.lineTo(cx + far * Math.cos(t), cy + far * Math.sin(t)); c.lineTo(cx + far * Math.cos(t + k), cy + far * Math.sin(t + k)); c.closePath(); } c.fill();
  const g = c.createLinearGradient(0, 0, room.width * 0.5, room.height); g.addColorStop(0, `rgba(255,255,255,${dark ? 0.05 : 0.16})`); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, `rgba(0,0,0,${dark ? 0.25 : 0.07})`); c.fillStyle = g; c.fillRect(0, 0, room.width, room.height);
}
/** The leaves under the one on show. */
function leaves(c: Ctx, s: Scene) {
  const { place, px } = s, { x, y, w, h, u } = place, step = Math.max(1 / px, 1.15 * u); shadowOf(c, s, { ...place, h: h + 4 * step });
  for (let i = 4; i > 0; i--) { c.fillStyle = i % 2 ? '#d9d4c8' : '#f4f0e6'; c.fillRect(x + (i % 3) * 0.3 * u, y + 4 * u, w, h - 4 * u + i * step); c.fillStyle = 'rgba(0,0,0,0.20)'; c.fillRect(x + (i % 3) * 0.3 * u, y + h + i * step - 1 / px, w, 1 / px); }
}
function leafPress(c: Ctx, s: Scene, press: Press) {
  const { place } = s, { x, y, w, h, u } = place, top = y - 11 * u, q = press.p < 1 ? press.p * press.p * 0.35 + press.p * 0.65 : 1;
  // The leaf comes over the wire folded on itself and opens downwards. What has opened shows its print, the rest its back.
  const reach = h + 30 * u, fold = y + reach * q, tilt = 0.13 * (1 - q) ** 0.6 * Math.min(1, q * 8), r = 15 * u, sin = Math.sin(tilt), cos = Math.cos(tilt), cx = x + w / 2, left = y + h - fold;
  const under = press.from; if (under) c.drawImage(under, x, y, w, h); else blankOn(c, s, x, y, w, h); lit(c, s, place);
  const line = (d: number, across: number): [number, number] => [cx + across * cos - d * sin, fold + across * sin + d * cos];
  const wide = w; c.save(); c.beginPath(); c.rect(x - 1, top, w + 2, h + 11 * u + 40 * u); c.clip();
  if (fold < y + h + 30 * u) {
    // Its shadow on the leaf below.
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(cx, fold); c.rotate(tilt); const g = c.createLinearGradient(0, r * 0.2, 0, 46 * u); g.addColorStop(0, 'rgba(0,0,0,0.42)'); g.addColorStop(0.35, 'rgba(0,0,0,0.20)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(-wide, 0, 2 * wide, 48 * u); c.restore();
  }
  // The part that has opened.
  c.save(); c.beginPath(); const [ax, ay] = line(0, -wide), [bx, by] = line(0, wide); c.moveTo(ax, ay); c.lineTo(bx, by); c.lineTo(bx, y - 200 * u); c.lineTo(ax, y - 200 * u); c.closePath(); c.clip(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.drawImage(press.to, x, y, w, h); lit(c, s, place); c.restore();
  if (left > -r) {
    // The part still folded up over it: the sheet mirrored in the fold.
    const flap = new Path2D(), m = (px_: number, py: number): [number, number] => { const dx = px_ - cx, dy = py - fold, d = -dx * sin + dy * cos, a = dx * cos + dy * sin; return [cx + a * cos + d * sin, fold + a * sin - d * cos]; };
    const e = (px_: number): [number, number] => [px_, fold + (px_ - cx) * Math.tan(tilt)], foot = Math.max(y + h, fold), a1 = e(x), a2 = e(x + w), m2 = m(x + w, foot), m1 = m(x, foot);
    flap.moveTo(...a1); flap.lineTo(...a2); flap.lineTo(...m2); flap.lineTo(...m1); flap.closePath();
    c.save(); c.translate(3 * u, 5 * u); c.strokeStyle = 'rgba(0,0,0,0.014)'; c.lineJoin = 'round'; for (let wid = 1; wid <= 20; wid++) { c.lineWidth = wid * 0.95 * u; c.stroke(flap); } c.restore();
    // Solid colours, painted once, so that no light shows through along the fold.
    c.save(); const gx = Math.max(40 * u, left), g = c.createLinearGradient(cx, fold, cx + gx * sin, fold - gx * cos); const k = (v: number) => clamp((v * u) / Math.max(40 * u, left)); g.addColorStop(0, '#988f81'); g.addColorStop(k(5), '#c0b9ac'); g.addColorStop(k(14), '#e9e4d8'); g.addColorStop(k(22), '#f8f5ee'); g.addColorStop(k(40), '#f4efe4'); if (k(40) < 1) g.addColorStop(1, '#e2dcd0'); c.fillStyle = g; c.fill(flap); c.restore();
  }
  c.restore();
}

/* ---------- Colour tiles ---------- */
const MOUNT = 17;
function tile(c: Ctx, s: Scene, color: number, x: number, y: number, wide: number, tall = wide, k = 0, lift = 0, a = 1) {
  const { tiles, tileshade } = s.pieces, f = Math.min(8, Math.round(k * 8)), sx = wide / 42, sy = tall / 42;
  c.globalAlpha = a * (s.dark ? 1 : 0.9) * (1 - 0.55 * k); c.drawImage(tileshade, x - 30 * sx + lift * 0.5, y - 30 * sy + lift * 0.8, 70 * sx, 70 * sy);
  c.globalAlpha = a; c.drawImage(tiles, f * 168, color * 168, 168, 168, x - 28 * sx, y - 28 * sy, 56 * sx, 56 * sy); c.globalAlpha = 1;
}
/** A card behind the sheet, held by its corners: nothing touches the sheet itself. */
function mount(c: Ctx, s: Scene) {
  const { place, dark, room } = s, { x, y, w, h, u } = place, m = MOUNT * u, card = { x: x - m, y: y - m, w: w + 2 * m, h: h + 2 * m, u };
  shadowOf(c, s, card); c.fillStyle = dark ? '#2f2a52' : '#fbfaff'; c.fillRect(card.x, card.y, card.w, card.h);
  c.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(40,32,90,0.10)'; c.lineWidth = 1 / s.px; c.strokeRect(card.x + 0.5 / s.px, card.y + 0.5 / s.px, card.w - 1 / s.px, card.h - 1 / s.px);
  const z = 25 * u; ([[0, 0, 0], [1, 0, 4], [0, 1, 3], [1, 1, 1]] as const).forEach(([a, b, color]) => tile(c, s, color, card.x + a * card.w, card.y + b * card.h, z));
  const big = 35 * u, lx = card.x - 30 * u, rx = card.x + card.w + 30 * u; if (lx - big / 2 < Math.max(8, room.left + 6)) return;
  tile(c, s, 2, lx, y + 46 * u, big); tile(c, s, 3, lx, y + 89 * u, big); tile(c, s, 4, rx, y + h - 132 * u, big); tile(c, s, 0, rx, y + h - 89 * u, big); tile(c, s, 1, rx, y + h - 46 * u, big);
}
const ACROSS = 6, orders = new Map<number, { i: number; j: number; color: number }[]>();
const order = (rows: number) => { let o = orders.get(rows); if (!o) { const r = chance(11); o = Array.from({ length: rows * ACROSS }, (_, n) => ({ i: n % ACROSS, j: Math.floor(n / ACROSS) })).map((t) => ({ ...t, at: t.j + 0.35 * t.i + r() * 0.9, color: (t.i * 2 + t.j * 3 + ((t.i * t.j) % 2)) % 5 })).sort((a, b) => a.at - b.at); orders.set(rows, o); } return o; };
function tilePress(c: Ctx, s: Scene, press: Press) {
  const { place } = s, { x, y, w, h, u } = place, rows = Math.round((ACROSS * h) / w), cw = w / ACROSS, ch = h / rows, all = order(rows), n = all.length, LAID = 0.24, LIFT = 0.17, q = press.p;
  const laid = (o: number) => clamp((q - (LAID - 0.1) * (o / n)) / 0.1), gone = (o: number) => clamp((q - LAID - (1 - LAID - LIFT) * (o / n)) / LIFT);
  const before = q < LAID ? press.from : press.to; if (before) c.drawImage(before, x, y, w, h); else blankOn(c, s, x, y, w, h);
  if (q >= LAID) all.forEach((t, o) => { if (gone(o) <= 0) blankOn(c, s, x + t.i * cw, y + t.j * ch, cw + 0.5, ch + 0.5); });
  lit(c, s, place);
  const up: (() => void)[] = [];
  all.forEach((t, o) => {
    const cx = x + (t.i + 0.5) * cw, cy = y + (t.j + 0.5) * ch, a = laid(o), g = gone(o); if (a <= 0 || g >= 1) return;
    if (a < 1) { const e = 1 - easeOut(a), z = 1 + 0.35 * e; up.push(() => tile(c, s, t.color, cx, cy - 10 * u * e, cw * 0.95 * z, ch * 0.95 * z, 0, 16 * u * e, Math.min(1, a * 5))); }
    else if (g > 0) { const e = g * g * 0.5 + g * 0.5, z = (1 + 0.2 * Math.sin(Math.PI * Math.min(1, g * 1.1))) * (g > 0.62 ? 1 - easeInOut((g - 0.62) / 0.38) : 1); if (z > 0.03) up.unshift(() => tile(c, s, t.color, cx + 5 * u * e * (t.i % 2 ? 1 : -1), cy - 34 * u * e, cw * 0.95 * z, ch * 0.95 * z, e, 22 * u * e * z)); }
    else tile(c, s, t.color, cx, cy, cw * 0.95, ch * 0.95);
  });
  up.forEach((d) => d());
}

/** Draws the wall with the sheet on it. The plaster itself is the page's background. */
export function draw(c: Ctx, s: Scene) {
  const { design, press, place, room } = s; c.clearRect(0, 0, room.width, room.height); c.imageSmoothingQuality = 'high';
  // Pulled aside by a finger, the sheet pales a little and the next one comes in the same way.
  const aside = { ...place, x: place.x + s.shift }, rest = () => { if (s.sheet) sheetAt(c, s, s.sheet, aside, s.shift ? clamp(1 - Math.abs(s.shift) / (room.width * 0.34)) : 1); else sheetAt(c, s, null, place); };
  if (design === 'marble') { rail(c, s); stones(c, s); if (press) stonePress(c, s, press); else rest(); for (const at of [113, 293]) piece(c, s.pieces.hook, place, at - 22, 100); }
  else if (design === 'tide') { rope(c, s); const level = press ? tidePress(c, s, press) : (rest(), lowest(s)); for (const at of [109, 297]) piece(c, s.pieces.peg, place, at - 16, 80); water(c, s, level); }
  else if (design === 'poster') { if (press) posterPress(c, s, press); else { rest(); } if (!press || press.p < NEW) clips(c, s); }
  else if (design === 'matter') { if (press) dustPress(c, s, press); else rest(); piece(c, s.pieces.moon, place, 70, 56); }
  else if (design === 'wall') { rays(c, s); leaves(c, s); if (press) leafPress(c, s, press); else if (s.shift) { blankOn(c, s, place.x, place.y, place.w, place.h); rest(); } else if (s.sheet) { c.drawImage(s.sheet, place.x, place.y, place.w, place.h); lit(c, s, place); } else blankOn(c, s, place.x, place.y, place.w, place.h); piece(c, s.pieces[s.dark ? 'barDark' : 'bar'], place, 54, 64); }
  else { mount(c, s); if (press) tilePress(c, s, press); else if (s.sheet) { c.globalAlpha = s.shift ? clamp(1 - Math.abs(s.shift) / (room.width * 0.34)) : 1; c.drawImage(s.sheet, aside.x, aside.y, aside.w, aside.h); c.globalAlpha = 1; if (!s.shift) lit(c, s, place); } else blankOn(c, s, place.x, place.y, place.w, place.h); }
}

/** The page as it looks after the yellow, after the red and after the blue: each is what the inks so far would show on this paper. */
export async function inksOf(sheet: ImageBitmap, blank: string, width = 640): Promise<ImageBitmap[]> {
  const w = Math.min(width, sheet.width), h = Math.round((w * sheet.height) / sheet.width), c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(sheet, 0, 0, w, h);
  const from = x.getImageData(0, 0, w, h).data, paper = [1, 3, 5].map((i) => parseInt(blank.slice(i, i + 2), 16)), out: Promise<ImageBitmap>[] = [];
  for (let n = 0; n < 3; n++) {
    const d = x.createImageData(w, h), a = d.data;
    for (let i = 0; i < a.length; i += 4) {
      // Yellow takes the blue away, red the green, and blue the red. What is grey in all of them waits for the black.
      const dark = 255 - Math.max(from[i], from[i + 1], from[i + 2]), back = dark * 0.75;
      a[i] = n > 1 ? Math.min(255, from[i] + back) : Math.max(from[i], paper[0]); a[i + 1] = n > 0 ? Math.min(255, from[i + 1] + back) : Math.max(from[i + 1], paper[1]); a[i + 2] = Math.min(255, from[i + 2] + back); a[i + 3] = 255;
    }
    x.putImageData(d, 0, 0); out.push(createImageBitmap(c)); await out[n];
  }
  return Promise.all(out);
}
export function grainsOf(sheet: ImageBitmap): Grains {
  const width = 90, height = Math.round((90 * sheet.height) / sheet.width), c = Object.assign(document.createElement('canvas'), { width, height }), x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(sheet, 0, 0, width, height); return { width, height, data: x.getImageData(0, 0, width, height).data };
}
