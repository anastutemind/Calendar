import type { ThemeMode } from '../types';
import { canvasFont } from './fonts';
import dark from '../assets/marble/tex-d.webp';
import light from '../assets/marble/tex-l.webp';
import plain from '../assets/marble/tex-p.webp';
import shade from '../assets/marble/shade.webp';
import drop from '../assets/marble/drop.webp';
import rail4 from '../assets/marble/rail4.webp';
import rail5 from '../assets/marble/rail5.webp';
import rail6 from '../assets/marble/rail6.webp';
import soft4 from '../assets/marble/rail4-shadow.webp';
import soft5 from '../assets/marble/rail5-shadow.webp';
import soft6 from '../assets/marble/rail6-shadow.webp';
import wire from '../assets/marble/wire.webp';
import cast from '../assets/marble/cast.webp';

/*
 * The marbles. The light on them, their shadows and the track were rendered once, from a model of the real thing, and are
 * kept as pictures. The stone itself, its colour and what is printed on it are put together here, so that a marble can roll
 * under a light that stays where it is.
 */

export type Stone = 'past' | 'gone' | 'ahead' | 'today' | 'holiday' | 'other' | (string & {});
export interface Print { text: string; language: string; ink?: string }
export interface MarbleLook { stone: Stone; main: Print; /** The same day in the other calendars, under the number. */ subs: Print[]; /** The half of a lunar month, above the number. */ over?: Print; dots: string[]; /** Turns the grain, so that no two stones are the same. */ seed: number; /** One stone for the whole day: the number fills it. */ big?: boolean; /** The lettering, so that a new choice is drawn anew. */ type?: string }

const PICTURES = { dark, light, plain, shade, drop, rail4, rail5, rail6, soft4, soft5, soft6, wire, cast };
export type Pictures = Record<keyof typeof PICTURES, HTMLImageElement>;
let kept: Promise<Pictures> | null = null;
const fetchOne = (src: string) => new Promise<HTMLImageElement>((done, failed) => { const i = new Image(); i.onload = () => done(i); i.onerror = failed; i.src = src; });
/** The pictures and the typefaces that go on a canvas, fetched once. */
export function pictures(): Promise<Pictures> {
  const names = Object.keys(PICTURES) as (keyof Pictures)[];
  const type = [['english', '19'], ['urdu', 'شوال ۱۴۶۷'], ['arabic', 'شوال ١٤'], ['hindi', '१९ शुक्ल']].flatMap(([l, t]) => [500, 600].map((w) => document.fonts?.load(`${w} 24px ${canvasFont(l, 'Geist')}`, t).catch(() => [])));
  kept ??= Promise.all(names.map((n) => fetchOne(PICTURES[n]))).then((all) => Object.fromEntries(names.map((n, i) => [n, all[i]])) as Pictures).catch((e) => { kept = null; throw e; });
  const seen = kept; return Promise.all(type).then(() => seen);
}

/** The other scripts' figures are cut a little lower than the Latin ones. */
const GROW = (language: string) => (language === 'english' ? 1 : 1.045);

/** The colour of an event as it would be in stone: the hue is theirs, the strength is that of a pigment. */
export function asStone(hex: string): string {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return '#6b7480';
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), most = Math.max(r, g, b), least = Math.min(r, g, b), d = most - least;
  const hue = d === 0 ? 0 : most === r ? ((g - b) / d + 6) % 6 : most === g ? (b - r) / d + 2 : (r - g) / d + 4;
  const s = d < 0.06 ? 0.05 : 0.18, l = 0.46 - (hue > 0.7 && hue < 3.2 ? 0.04 : 0), c = s * 2 * Math.min(l, 1 - l), top = l + c / 2, low = l - c / 2;
  const at = (n: number) => { const k = (n + hue + 6) % 6, v = Math.min(1, Math.max(0, Math.abs(k - 3) - 1)); return Math.round((low + (top - low) * v) * 255).toString(16).padStart(2, '0'); };
  return `#${at(0)}${at(4)}${at(2)}`;
}

export const STONES: Record<string, [color: string, grain: 'dark' | 'light' | 'plain', ink: string, sub: string]> = {
  past: ['#565753', 'dark', '#f4f0e7', '#dcebd8'], /** Over, and asked to fade back. */ gone: ['#4b4c49', 'dark', '#a8a69e', '#94978e'], ahead: ['#f0e9da', 'light', '#24241f', '#37352d'], today: ['#dea04a', 'plain', '#2c1a08', '#3a230b'], holiday: ['#a6503f', 'plain', '#f8f1e6', '#f8f1e6'], other: ['#ddd6c7', 'light', '#77736a', '#77736a'],
};
const TAU = Math.PI * 2, round = (c: CanvasRenderingContext2D, x: number, y: number, r: number) => { c.beginPath(); c.arc(x, y, r, 0, TAU); };

/** The grain at the size a small stone shows, made once: most stones on a page are a tenth as wide as the picture is. */
const FINE = 224, fine = new WeakMap<HTMLImageElement, HTMLCanvasElement>();
function grainFor(p: HTMLImageElement, px: number): CanvasImageSource {
  if (px > FINE) return p;
  let c = fine.get(p);
  if (!c) { c = document.createElement('canvas'); c.width = c.height = FINE; const g = c.getContext('2d'); if (!g) return p; g.imageSmoothingQuality = 'high'; g.drawImage(p, 0, 0, FINE, FINE); fine.set(p, c); }
  return c;
}

/** One stone without its light: the grain, and what is printed on it. Drawn flat, as wide as twice r. */
export function drawFace(c: CanvasRenderingContext2D, p: Pictures, look: MarbleLook, r: number) {
  const [color, grain, ink, sub] = STONES[look.stone] ?? [look.stone, 'plain', '#f8f1e6', '#f8f1e6'], picture = grainFor(p[grain], 2 * r * c.getTransform().a);
  c.save(); c.translate(r, r);
  round(c, 0, 0, r - 0.25); c.clip();
  c.fillStyle = color; c.fillRect(-r, -r, 2 * r, 2 * r);
  const grained = (alpha: number) => { c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = alpha; c.rotate(look.seed * 2.4); c.drawImage(picture, -r * 1.02, -r * 1.02, r * 2.04, r * 2.04); c.restore(); };
  grained(1);
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  /** Set in the middle by what is seen of it, and smaller when it would run off the stone. */
  const set = ({ text, language, ink: own }: Print, x: number, y: number, size: number, weight: number, width: number, fallback: string, high = Infinity) => {
    let s = size * GROW(language); const font = () => { c.font = `${weight} ${s.toFixed(2)}px ${canvasFont(language, 'Geist')}`; };
    font(); let m = c.measureText(text), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    if (w > width) { s *= width / w; font(); m = c.measureText(text); w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight; }
    // A word in Nastaliq can stand as high as the number over it.
    const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent; if (h > high) { s *= high / h; font(); m = c.measureText(text); w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight; }
    c.fillStyle = own ?? fallback; c.fillText(text, x - w / 2 + m.actualBoundingBoxLeft, y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  };
  const { subs, over } = look, few = subs.length > 0, y = few ? -0.235 : over ? 0.06 : 0;
  if (look.big && few) { set(look.main, 0, (over ? -0.1 : -0.15) * r, (over ? 1.02 : 1.16) * r, 600, 1.38 * r, ink); subs.forEach((s, i, all) => set(s, (all.length > 1 ? (i ? 0.25 : -0.25) : 0) * r, 0.57 * r, 0.33 * r, 600, 0.44 * r, sub)); }
  else set(look.main, 0, (y + (over && few ? 0.05 : 0)) * r, (few ? 0.82 : 1) * r * (over ? 0.9 : 1), 500, 1.36 * r, ink);
  if (look.big && few) { /* Its other dates are set. */ } else if (subs.length === 1) set(subs[0], 0, 0.48 * r, 0.52 * r, 600, 1.2 * r, sub, 0.52 * r);
  else subs.forEach((s, i) => set(s, (i ? 0.36 : -0.36) * r, 0.425 * r, 0.51 * r, 600, 0.62 * r, sub));
  if (over) set(over, 0, -0.68 * r, 0.29 * r, 600, 1.05 * r, sub);
  // What the stone's colour does not say is let into it as small dots: a further event, or a day the calendars mark.
  look.dots.forEach((dot, i, all) => {
    const a = Math.PI * ((over ? 0.5 : -0.5) + (i - (all.length - 1) / 2) * (over ? -0.1 : 0.1)), x = Math.cos(a) * 0.77 * r, at = Math.sin(a) * 0.77 * r;
    c.fillStyle = dot; round(c, x, at, 0.092 * r); c.fill();
  });
  // The print takes the grain of the stone it is on.
  grained(0.18);
  c.restore();
}

/** The shadow of a stone alone on the wall: how wide its picture is against the radius, and where in it the stone is. */
export const CAST = { wide: 8, x: 3, y: 2.5 };

/** How far the picture of the light reaches past the stone, and the size and middle of the shadow it throws. */
export const LIGHT = 714 / 712, DROP = 1 / 0.16288;

export const evening = (theme: ThemeMode) => theme === 'dark';

// ---------- the track ----------

/** Sizes of the model, in its own measure. 66 to the inch of the drawing, which is 412 wide. */
const A = 2.86, B = 1.45, P = 1.5, TILT = (7.6 * Math.PI) / 180, UNIT = 66, STEP = 0.845, TOP = 0.55, RAIL = 0.062, HALF = 0.2;
export const R = 0.385, R_TODAY = 0.455, R_OTHER = 0.255;
export const PITCH_UNITS = P * Math.cos(TILT);
export const railHeight = (weeks: number) => (weeks * P + 1.3) * Math.cos(TILT);

export interface Place { width: number; row: number; scale: number }
/** Where the track is at a place across the page, counted from the top of the grid. It goes straight on past its ends. */
export function railAt(x: number, week: number, { width, row }: Place): number {
  const kx = (width / 412) * UNIT, ky = row / PITCH_UNITS, far = 2.62, u = (x - width / 2) / kx, at = (v: number) => { const th = Math.acos(-v / A); return -(-B * Math.sin(th) * Math.sin(TILT) - ((P * th) / (2 * Math.PI)) * Math.cos(TILT)); };
  const down = u < -far ? at(-far) + (u + far) * 0.12 : u > far ? at(far) + (u - far) * 0.12 : at(u);
  return top(row, width) + (week * PITCH_UNITS + down) * ky;
}
/** The first line of the track, so that the first stone just clears the top. Stones stay as large as on a phone, also where the track is wider. */
export const top = (row: number, width: number) => 0.93 * Math.min(1.05, width / 412) * UNIT - 0.2 * (row / PITCH_UNITS) + 3;
export const railTop = (row: number, width: number) => top(row, width) - TOP * (row / PITCH_UNITS);
export const columnX = (column: number, width: number) => width / 2 + (column - 3) * STEP * (width / 412) * UNIT;
/** The middle of a stone above the place where it stands. */
export const lift = (r: number) => Math.sqrt((r + RAIL) ** 2 - HALF ** 2);
export const radius = (r: number, scale: number) => r * UNIT * scale;

// ---------- the month on its side: a thin rail for every week ----------

/** The picture of a rail: its ends, a piece of its middle that is drawn as long as is needed, and the line a stone stands on. Measured in points, for a stone with a radius of 20. */
const WIRE = { left: 90, middle: 2, right: 140, high: 90, stand: 30, /** Where the steel begins and ends in those. */ from: 40, to: 80 };
/** Draws one rail from one place to another, with the shadow it throws. */
export function drawWire(c: CanvasRenderingContext2D, p: Pictures, from: number, to: number, y: number, r: number) {
  const k = Math.min(1.7, r / 20), s = 4, h = WIRE.high, top = y - WIRE.stand * k, l = from - WIRE.from * k, a = l + WIRE.left * k, b = to - WIRE.to * k;
  c.drawImage(p.wire, 0, 0, WIRE.left * s, h * s, l, top, WIRE.left * k, h * k);
  c.drawImage(p.wire, WIRE.left * s + 2, 0, 4, h * s, a - 0.25, top, b - a + 0.5, h * k);
  c.drawImage(p.wire, (WIRE.left + WIRE.middle) * s, 0, WIRE.right * s, h * s, b, top, WIRE.right * k, h * k);
}
