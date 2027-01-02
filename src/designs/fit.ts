import type { Design } from '../types';

/** Room that never changes: the floating bar with its margin, the line with the month's name, the other months and the weekdays. */
export const DOCK = 91;
const BAR = 48, SPANS = 22, NAMES = 21, STRIP = 80, WALL_NAMES = 30;
/** What the four times of sun and moon add to a day. The month is then taller than the screen, and scrolls. */
export const TIMES = 52;

/** On a low screen a month of six weeks leaves no room for the lines about the chosen day. They then begin below the bar, and are not cut in half by it. */
export function noteDrop(design: Design, o: { height: number; weeks: number; side?: boolean }, { head, row }: Fit): number {
  // On its side the page has nothing lying over it.
  if (o.side) return 0;
  if (design === 'wall') { const room = o.height - head - WALL_NAMES - o.weeks * row; return room >= STRIP - 4 ? 0 : Math.max(0, room + 6); }
  const above = head + o.weeks * row + (design === 'marble' ? MARBLE_NAMES + TAIL + 2 : TIDE_TITLE + TIDE_NAMES + 14), room = o.height - DOCK - above;
  return room >= NOTE - 10 ? 0 : Math.max(0, room + 14);
}

export interface Fit { /** Height of the picture or the printed heading at the top. */ head: number; /** Height of one week. */ row: number; /** Height of the day that opens in place. */ card: number; /** Size of what is inside a day, against the drawing. */ scale: number; /** Tide and Poster: the line with the month's name, and the weekdays, which are turned with the month. */ title: number; names: number }

/** Marbles: the weekdays, the lines about the chosen day, the end of the track below the last week, and the height of one turn of the track as it was drawn. */
/** Tide: the line with the month's name, and the weekdays. */
export const TIDE_TITLE = 80, TIDE_NAMES = 34;
/** Poster: the month's name and the weekdays, on the sheet itself, and the line at the foot. */
export const POSTER_TITLE = 58, POSTER_NAMES = 30;
export const NEXT = 44;
/** Colour tiles: the switch between the day and the trackers. */
const PEEK = 66;
export const MARBLE_NAMES = 24, NOTE = 82, TAIL = 38, PITCH = 98.1;

const between = (x: number, least: number, most: number) => Math.round(Math.min(most, Math.max(least, x)));

/**
 * Shares out the first screen, so that the whole month is in view when the app opens, whatever the phone's height
 * and however many weeks the month has. The weeks come first, until they are easy to read; the rest goes to the top.
 * The top is as high as a month of six weeks allows, so that it stands still while months are turned.
 */
export function fitDesign(design: Design, o: { height: number; width: number; weeks: number; tall: boolean; bar: number; others: boolean; /** How much the way between the pages covers at the foot. */ dock?: number; /** A phone on its side. */ low?: boolean; /** The open day stands beside the month, and not in it. */ beside?: boolean }): Fit {
  const { height, width, weeks, bar, dock: DOCK = 91 } = o, tall = o.tall || !!o.beside, wide = Math.min(1.1, width / 412), least = bar > 4 ? bar - 34 : -30;
  const lines = design === 'poster' ? { title: POSTER_TITLE, names: POSTER_NAMES } : { title: TIDE_TITLE, names: TIDE_NAMES };
  if (o.low) return fitLow(design, { ...o, height: height - DOCK }, wide);
  if (design === 'matter') {
    const fixed = BAR + (o.others ? SPANS : 0) + NAMES, free = height - DOCK - fixed;
    const head = between(free - 6 * (tall ? 82 : 70), 158 + least, 306 + least), row = between((free - head) / weeks, 56, tall ? 132 : 88);
    return { head, row, card: 0, ...lines, scale: Math.min(1, row / 85, wide) };
  }
  if (design === 'wall') {
    const free = height - WALL_NAMES - STRIP, head = between(free - 6 * 84, 154 + least, 236 + least);
    const row = tall ? between((free - head) / weeks, 62, 132) : between(Math.min((free - head) / weeks, width / 7 + 46), 68, 106);
    return { head, row, card: 0, ...lines, scale: Math.min(1.04, row / 98, wide * 1.03) };
  }
  if (design === 'marble') {
    const head = (height < 780 ? 144 : 158) + least, row = between((height - DOCK - head - MARBLE_NAMES - NOTE - TAIL - 2) / weeks, 55, 112);
    return { head, row, card: 0, ...lines, scale: Math.min(1.06, wide, (row / PITCH) * 1.14) };
  }
  if (design === 'tide') {
    const head = 82 + least, row = between((height - DOCK - head - TIDE_TITLE - TIDE_NAMES - NOTE - 14) / weeks, 54, 98);
    return { head, row, card: 0, ...lines, scale: Math.min(1.05, wide, row / 88) };
  }
  if (design === 'poster') {
    const head = 82 + least, free = height - DOCK - head - POSTER_TITLE - POSTER_NAMES - NEXT;
    if (tall) { const row = between(free / weeks, 54, 116); return { head, row, card: 0, ...lines, scale: Math.min(1, row / 54, wide * 1.03) }; }
    const row = between((free - 270) / weeks, 54, 61), room = free - weeks * row;
    return { head, row, card: between(room, 138, 340), ...lines, scale: Math.min(1, row / 54, wide * 1.06) };
  }
  // The month's name, and under it one line for the year and the other calendars. On all but a small phone the choice of what
  // lies below stands clear above the bar, so that the page is seen to go on.
  const head = 174 + least, free = height - DOCK - 2 - head - (height < 780 || tall ? 0 : PEEK);
  if (tall) { const row = between(free / weeks, 56, 118); return { head, row, card: 0, ...lines, scale: Math.min(1, (row - 4) / 58, wide * 1.03) }; }
  const card = between(free - weeks * 65, 152, height < 780 ? 240 : 222), row = between((free - card) / weeks, 50, 86);
  return { head, row, card, ...lines, scale: Math.min(1, (row - 4) / 58, wide * 1.03) };
}

/**
 * A phone on its side. The month has one line over it, with its name and the buttons, and then the weekdays; all that is
 * left goes to the weeks. Six of them fit on all but the lowest phones, where the page scrolls by the last one.
 */
const LOW = 54;
function fitLow(design: Design, { height, weeks, tall, others }: { height: number; weeks: number; tall: boolean; others: boolean }, wide: number): Fit {
  const names = design === 'wall' || design === 'marble' ? 24 : 22, inside = design === 'tide' || design === 'poster';
  const head = inside ? 0 : design === 'matter' ? 48 + (others ? SPANS : 0) : design === 'tiles' ? LOW + 26 : design === 'wall' ? LOW + 22 : LOW;
  const free = height - (inside ? LOW : head) - names - (design === 'marble' ? -4 : 10), row = between(free / weeks, tall ? 62 : design === 'wall' ? 48 : 43, 84);
  const drawn = { matter: 85, wall: 78, marble: PITCH / 1.2, tide: 62, poster: 62, tiles: 62 }[design];
  return { head, row, card: 0, title: LOW, names, scale: Math.min(1, row / drawn, wide * 1.03) };
}

/** Where the whole month page goes, and how small, to stand in a seat without a part of it left out. */
export function monthIn(seat: { left: number; top: number; width: number; height: number }, page: { width: number; height: number; /** What lies under the phone's clock, and behind the bar. */ top: number; foot: number }) {
  const tall = page.height - page.top - page.foot, scale = Math.min(1, seat.width / page.width, seat.height / tall), width = page.width * scale, height = tall * scale;
  return { scale, width, height, x: seat.left + (seat.width - width) / 2, y: seat.top + (seat.height - height) / 2 - page.top * scale, round: 18 / scale };
}
