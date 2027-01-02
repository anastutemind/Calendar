import type { DayData } from '../types';

/*
 * Tide: how far the water has come. A level counts rows of days: 0 is the top of the first row, 2.5 the middle of the third.
 * Above the rows it runs from -1, no water at all, to 0; under them it goes on by one more, to the foot of the page.
 */
export interface Shore { width: number; /** Foot of the page. */ height: number; /** Top of the first row. */ top: number; row: number; rows: number; columns: number; /** Room at either side of the days. */ side: number; /** Room right of them, where it is another. */ end?: number; /** What stands left of the month is water too, and the dry days begin with a round corner. */ cove?: boolean }

/**
 * One geometry for the water and for the day it stops at, so that they fit into one another like two parts of one thing.
 *
 * Between two days runs a gap of the same width everywhere, half of it on either side of the line where the days meet. The day keeps
 * its half, and the water keeps the other: so its foot is level with the foot of the day beside it. A day's corners and the water's
 * own outer corners have one radius. Where the water goes round the day its curve has the same centre as the day's corner and is
 * larger by the gap. Every straight line lies on a whole pixel of the screen, so that none of them comes out thin or grey.
 */
export function fitOf({ width, top, row, columns, side, end = side }: Shore, dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1) {
  const snap = (x: number) => Math.round(x * dpr) / dpr, wide = (width - side - end) / columns, half = Math.max(1, Math.round(row * 0.0225 * dpr)) / dpr, radius = snap(Math.min(20, row * 0.26, wide * 0.36));
  return { half, radius, wide, /** The line before a column. */ x: (k: number) => snap(side + k * wide), /** The line above a row. */ y: (r: number) => snap(top + r * row) };
}
const n = (x: number) => String(Math.round(x * 1000) / 1000);

/** The shape of one day, counted from the first. */
export function dayPath(index: number, shore: Shore, dpr?: number): string {
  const { half, radius: r, x, y } = fitOf(shore, dpr), k = index % shore.columns, w = Math.floor(index / shore.columns), a = x(k) + half, b = x(k + 1) - half, c = y(w) + half, d = y(w + 1) - half, turn = (tx: number, ty: number) => `A${n(r)} ${n(r)} 0 0 1 ${n(tx)} ${n(ty)}`;
  return `M${n(a + r)} ${n(c)}H${n(b - r)}${turn(b, c + r)}V${n(d - r)}${turn(b - r, d)}H${n(a + r)}${turn(a, d - r)}V${n(c + r)}${turn(a + r, c)}Z`;
}

/** The water's edge as an outline, with round corners that open and close as it moves. */
export function seaPath(level: number, shore: Shore, dpr?: number): string {
  if (!shore.cove) return edgePath(level, shore, dpr);
  const at = Math.max(0, level), { half, radius, y } = fitOf(shore, dpr), week = Math.floor(at + 1e-6), left = at - week < 1e-3 ? y(week) - half : y(week + 1) - half, up = n(Math.max(0, left - radius));
  return edgePath(at, shore, dpr) + (at >= shore.rows ? '' : `M0 ${up}V${n(left + radius)}A${n(radius)} ${n(radius)} 0 0 1 ${n(radius)} ${n(left)}V${up}Z`);
}
function edgePath(level: number, shore: Shore, dpr?: number): string {
  const { width: w, height, rows, columns, side, end = side } = shore, { half, radius, wide, x: line, y: lineY } = fitOf(shore, dpr), slab = (h: number) => (h < 0.5 ? 'M0 0Z' : `M0 0H${n(w)}V${n(h)}H0Z`);
  if (level <= -1) return 'M0 0Z';
  if (level < 0) return slab((lineY(0) - half) * (1 + level));
  const last = lineY(rows) - half;
  if (level >= rows) return slab(last + Math.min(1, level - rows) * (height - last));
  const r = Math.floor(level + 1e-6), k = Math.max(0, (level - r) * columns), whole = Math.round(k), y = lineY(r) - half, foot = lineY(r + 1) - half;
  // At a day it stands on that day's own line; between two it is on its way. The first column reaches the edge of the page, and so does the last.
  const there = Math.abs(k - whole) < 1e-3, at = there ? line(whole) - half : side + k * wide - half, x = there && whole === 0 ? 0 : there && whole === columns ? w : at + (k < 1 ? -(side - half) * (1 - k) : k > columns - 1 ? (end + half) * (k - columns + 1) : 0);
  if (x < 0.5) return slab(y);
  if (w - x < 0.5) return slab(foot);
  // Near either edge of the page there is less room: the corners close there, the two that follow one another together.
  const out = Math.min(radius, x / 2), room = Math.min(1, (w - x) / (2 * radius + 2 * half)), into = (radius + 2 * half) * room, outer = radius * room;
  return `M0 0H${n(w)}V${n(y - outer)}A${n(outer)} ${n(outer)} 0 0 1 ${n(w - outer)} ${n(y)}H${n(x + into)}A${n(into)} ${n(into)} 0 0 0 ${n(x)} ${n(y + into)}V${n(foot - out)}A${n(out)} ${n(out)} 0 0 1 ${n(x - out)} ${n(foot)}H0Z`;
}

/** Where the water stands in a month: at today, everywhere when the month is over, nowhere when it is still to come. */
export function levelOf(days: DayData[]): number {
  const at = days.findIndex((d) => d.isToday && d.isCurrentMonth);
  if (at >= 0) return at / 7;
  return days.find((d) => d.isCurrentMonth)?.isPast ? days.length / 7 + 1 : -1;
}
export type Tide = 'full' | 'part' | 'empty';
export const tideOf = (days: DayData[]): Tide => { const l = levelOf(days); return l < 0 ? 'empty' : l > days.length / 7 ? 'full' : 'part'; };
