import type { Design } from '../types';

/*
 * The screen on its side: where everything stands, in numbers. The chosen day is at the left, the month at the right, and every day of it
 * has its name written under it.
 */
export interface WideFit {
  /** How much larger than on a phone everything is. */ k: number;
  /** Room at the left of the words about the day. */ edge: number; /** Height of the line with the buttons, and of the weekdays. */ bar: number; names: number;
  /** One week. */ row: number; weeks: number; /** One day across. */ pitch: number; /** Room left of the first day and right of the last. */ side: number; end: number; /** How much of that a name may use: the phone's own buttons may stand there. */ spill: number;
  /** Size of a date, of the other dates beside it and of a name. */ num: number; sub: number; name: number; /** Height of one line of a name, and how many there is room for. */ line: number; lines: number;
  /** From the top of a week to the middle of the date, and to the top of its name. */ mid: number; under: number;
  /** Marbles: half the width of a stone, and how far below the top of the week it stands. */ r: number; rail: number;
}
const between = (x: number, least: number, most: number) => Math.min(most, Math.max(least, x));
/** Designs whose days have edges that a name must not cross. */
const BOXED = new Set<Design>(['wall', 'tiles']);
export const spreads = (design: Design) => !BOXED.has(design);

export function fitWide({ design, height, low, field, left, right, clock, foot, weeks, narrow = 0 }: { design: Design; height: number; low: boolean; field: number; left: number; right: number; clock: number; foot: number; weeks: number; /** Dates in other calendars beside each date. */ narrow?: number }): WideFit {
  const k = low ? between(height / 412, 0.88, 1.12) : between(Math.min(height / 540, field / 600), 1.16, 1.5);
  const bar = Math.round(low ? 42 * Math.min(1, k) : 56 * k), names = Math.round(low ? 22 : 24 * k), edge = Math.round(low ? left + (left > 20 ? 11 : 20) : Math.max(left + 20, 34 * k));
  const boxed = BOXED.has(design), side = boxed ? 0 : low ? 8 : 14, end = boxed ? right + (design === 'tiles' ? (low ? 14 : 28) : 0) : Math.max(right + 8, low ? 26 : 40), pitch = (field - side - end) / 7;
  const row = Math.floor(((height - clock - bar - names - Math.max(foot, low ? 6 : 14)) / weeks) * 2) / 2;
  // A low week is set a little closer, so that a long name has its second line there too. A stone needs its own size.
  const close = low && design !== 'marble' && (boxed || row < 58);
  // The name first: it is what this page is for. The date has what is left, and is never too small to read.
  const name = low ? between(row * 0.2, 10.5, close ? 11 : 11.75) : between(11.5 * k, 13, 16.5), line = Math.round(name * (close ? 1.16 : 1.22) * 2) / 2;
  const r = between((row - line - 4) / 2.24, 9, Math.min(46, pitch * 0.27)), num = design === 'marble' ? r : between(Math.min((row - line - 7) * 0.56, pitch * 0.27), 14, close ? 22 : 40);
  const sub = between((design === 'marble' ? r * 0.6 : num * 0.54) * (narrow > 2 ? 0.86 : 1), 9.5, close ? 10.75 : 19);
  const date = design === 'marble' ? r * 2.24 : Math.max(num * 1.02, sub * 1.05 * narrow), pad = design === 'marble' ? 0 : boxed ? (low ? 2 : 4) : 2, used = date + line + pad + (design === 'marble' ? 4 : 3), lines = row - used >= line ? 2 : 1;
  // A second line is rare. The week is set as if it had none, and is moved up only as far as the second one needs.
  const room = row - used, top = Math.max(0, Math.min(room / 2, lines === 2 ? room - line : Infinity)) + pad / 2, rail = top + date;
  return { k, edge, bar, names, row, weeks, pitch, side, end, spill: Math.max(0, end - Math.max(16, right + 4)), num, sub, name, line, lines, mid: top + date / 2, under: top + date + (design === 'marble' ? 3 : 2), r, rail };
}

/** The middle of a day, across the month. */
export const middleOf = (column: number, { side, pitch }: Pick<WideFit, 'side' | 'pitch'>) => side + (column + 0.5) * pitch;

export interface Written { lines: string[]; px: number; /** How far the words stand from the middle of the day, where a neighbour or the edge leaves more room on one side. */ off: number }
type Measure = (text: string) => number;

/** Cuts a text to a width, and says so. */
function cut(text: string, room: number, px: number, wide: Measure, tail: string): string {
  if (wide(text + tail) * px <= room) return text + tail;
  let t = text;
  while (t.length > 1 && wide(`${t}…${tail}`) * px > room) t = t.slice(0, -1).trimEnd();
  return `${t}…${tail}`;
}
/** The two lines of a text that come out most alike. */
function halves(text: string, tail: string, wide: Measure): [string, string] | null {
  const words = text.split(/(?<=[ -])/);
  let best: [string, string] | null = null, least = Infinity;
  for (let i = 1; i < words.length; i++) { const two: [string, string] = [words.slice(0, i).join('').trim(), words.slice(i).join('') + tail], w = Math.max(wide(two[0]), wide(two[1])); if (w < least) { least = w; best = two; } }
  return best;
}

/** The most a name stands away from the middle of its day, so that it is still seen to be that day's. */
const SHIFT = 10;

/**
 * The names of one week, each under its own day. A name may reach into the room that the day beside it leaves, so that few are cut, and there
 * is always a clear gap to the next one. Where that is not enough it takes a second line, then smaller letters, and only then is it cut.
 */
export function layNames(week: ({ text: string; tail: string } | null)[], fit: Pick<WideFit, 'pitch' | 'side' | 'spill' | 'name' | 'lines'>, spread: boolean, wide: Measure, gap = 10, /** A day drawn with a shape of its own: no name crosses its edge. */ filled: (i: number) => boolean = () => false): (Written | null)[] {
  const { pitch, side, spill, name: px, lines } = fit, least = Math.max(9.5, px * 0.86);
  // What a name takes to either side of its own day: a short one leaves the rest to its neighbours.
  const takes = week.map((w) => (w ? Math.min(pitch - gap, wide(w.text + w.tail) * px) / 2 : 0));
  return week.map((w, i) => {
    if (!w) return null;
    const half = pitch / 2, reach = (j: number, edge: number) => (!spread || filled(i) || filled(j) ? half - gap / 2 : j < 0 || j > 6 ? half + edge : week[j] ? pitch - takes[j] - gap : half + pitch * 0.5 - gap / 2), left = reach(i - 1, Math.max(0, side - 4)), right = reach(i + 1, spill), l = Math.min(left, right + 2 * SHIFT), r = Math.min(right, left + 2 * SHIFT);
    const own = pitch - gap, most = Math.max(own, l + r), { text, tail } = w, one = wide(text + tail), at = (width: number) => (width / 2 <= Math.min(l, r) ? 0 : l < r ? width / 2 - l : r - width / 2);
    const two = lines > 1 ? halves(text, tail, wide) : null, broad = two ? Math.max(wide(two[0]), wide(two[1])) : Infinity;
    // Two lines under its own day read better than one that leans over to the next.
    if (two && one * px > own && broad * px <= own) return { lines: two, px, off: 0 };
    if (one * px <= most) return { lines: [text + tail], px, off: at(one * px) };
    if (two && broad * px <= most) return { lines: two, px, off: at(broad * px) };
    if (one * least <= most) return { lines: [text + tail], px: most / one, off: at(most) };
    if (two && broad * least <= most) return { lines: two, px: most / broad, off: at(most) };
    // Three long words: as many as go on the first line, and the second is cut.
    const words = text.split(/(?<=[ -])/); let n = words.length - 1;
    while (n > 0 && wide(words.slice(0, n).join('').trim()) * least > most) n--;
    if (lines > 1 && n > 0) return { lines: [words.slice(0, n).join('').trim(), cut(words.slice(n).join(''), most, least, wide, tail)], px: least, off: at(most) };
    const short = cut(text, most, least, wide, tail);
    return { lines: [short], px: least, off: at(Math.min(most, wide(short) * least)) };
  });
}

/** A name as it is written under a day: without what follows a comma or stands in brackets. */
export const shortName = (name: string) => name.split(', ')[0].replace(/ \(.*\)$/, '').replace(/^Dr\. B\. R\. /, '');
