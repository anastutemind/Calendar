import type { DayData } from '../types';

/*
 * Tide: how far the water has come. A level counts rows of days: 0 is the top of the first row, 2.5 the middle of the third.
 * Above the rows it runs from -1, no water at all, to 0; under them it goes on by one more, to the foot of the page.
 */
export interface Shore { width: number; /** Foot of the page. */ height: number; /** Top of the first row. */ top: number; row: number; rows: number; columns: number; /** Room at either side of the days. */ side: number }

/** The water's edge as an outline, with round corners that open and close as it moves. */
export function seaPath(level: number, { width: w, height, top, row, rows, columns, side }: Shore): string {
  const n = (x: number) => x.toFixed(1), slab = (h: number) => (h < 0.5 ? 'M0 0Z' : `M0 0H${n(w)}V${n(h)}H0Z`);
  if (level <= -1) return 'M0 0Z';
  if (level < 0) return slab(top * (1 + level));
  if (level >= rows) return slab(top + rows * row + Math.min(1, level - rows) * (height - top - rows * row));
  const r = Math.floor(level), k = (level - r) * columns, wide = (w - 2 * side) / columns, y = top + r * row, foot = y + row;
  // The first day's column reaches the edge of the page, and so does the last one's.
  const x = Math.min(w, k * wide + side * Math.min(1, k * 2) + side * Math.max(0, (k - columns + 0.5) * 2));
  if (x < 1) return slab(y);
  if (w - x < 1) return slab(foot);
  const round = Math.min(26, row / 2.4), out = Math.min(round, x / 2), into = Math.min(round, (w - x) / 2);
  return `M0 0H${n(w)}V${n(y - into)}A${n(into)} ${n(into)} 0 0 1 ${n(w - into)} ${n(y)}H${n(x + into)}A${n(into)} ${n(into)} 0 0 0 ${n(x)} ${n(y + into)}V${n(foot - out)}A${n(out)} ${n(out)} 0 0 1 ${n(x - out)} ${n(foot)}H0Z`;
}

/** Where the water stands in a month: at today, everywhere when the month is over, nowhere when it is still to come. */
export function levelOf(days: DayData[]): number {
  const at = days.findIndex((d) => d.isToday && d.isCurrentMonth);
  if (at >= 0) return at / 7;
  return days.find((d) => d.isCurrentMonth)?.isPast ? days.length / 7 + 1 : -1;
}
export type Tide = 'full' | 'part' | 'empty';
export const tideOf = (days: DayData[]): Tide => { const l = levelOf(days); return l < 0 ? 'empty' : l > days.length / 7 ? 'full' : 'part'; };
