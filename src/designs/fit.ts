import type { Design } from '../types';

/** Room that never changes: the floating bar with its margin, the line with the month's name, the other months and the weekdays. */
export const DOCK = 91;
const BAR = 48, SPANS = 22, NAMES = 21, STRIP = 80, WALL_NAMES = 30;
/** What the four times of sun and moon add to a day. The month is then taller than the screen, and scrolls. */
export const TIMES = 52;

/** On a low screen a month of six weeks leaves no room for the lines about the chosen day. They then begin below the bar, and are not cut in half by it. */
export function noteDrop(design: Design, o: { height: number; weeks: number }, { head, row }: Fit): number {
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
export function fitDesign(design: Design, o: { height: number; width: number; weeks: number; tall: boolean; bar: number; others: boolean }): Fit {
  const { height, width, weeks, bar, tall } = o, wide = Math.min(1.1, width / 412), least = bar > 4 ? bar - 34 : -30;
  const lines = design === 'poster' ? { title: POSTER_TITLE, names: POSTER_NAMES } : { title: TIDE_TITLE, names: TIDE_NAMES };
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

/** Where the whole month page goes, and how small, to stand in a seat without a part of it left out. */
export function monthIn(seat: { left: number; top: number; width: number; height: number }, page: { width: number; height: number; /** What lies under the phone's clock, and behind the bar. */ top: number; foot: number }) {
  const tall = page.height - page.top - page.foot, scale = Math.min(1, seat.width / page.width, seat.height / tall), width = page.width * scale, height = tall * scale;
  return { scale, width, height, x: seat.left + (seat.width - width) / 2, y: seat.top + (seat.height - height) / 2 - page.top * scale, round: 18 / scale };
}

/** The heading of a month: its name and its year, one after the other, in one size on one line. */
export interface Heading { months: string; year: string; language: string; /** Only the month the chosen day is in, with its year, for where two have no room. */ one?: string }
/** How a design letters it: the weight of the name and of the year, what the edges and the buttons beside it take, the height of its line in Latin, in Hindi, and in Urdu and Arabic (the same as in the style sheets), and how far under the middle of that line the letters stand. */
export interface Lettering { latin: string; weight: number; light: number; taken: number; most: Record<string, number>; line: [latin: number, hindi: number, urdu: number]; mid: number; /** The least height of its box. */ box: number }
export const HEADINGS: Record<Design, Lettering> = {
  marble: { latin: 'Geist', weight: 500, light: 400, taken: 44, most: { english: 40, hindi: 40, urdu: 40, arabic: 40 }, line: [1.12, 1.5, 1.5], mid: 0.355, box: 44 },
  tide: { latin: 'Familjen Grotesk', weight: 600, light: 400, taken: 44, most: { english: 60, hindi: 44, urdu: 40, arabic: 44 }, line: [1, 1.25, 1.25], mid: 0.4, box: 44 },
  poster: { latin: 'Instrument Sans', weight: 600, light: 400, taken: 40, most: { english: 22, hindi: 22, urdu: 22, arabic: 22 }, line: [1.2, 1.2, 1.2], mid: 0.36, box: 44 },
  matter: { latin: 'Sora', weight: 600, light: 300, taken: 160, most: { english: 23, hindi: 24, urdu: 24, arabic: 24 }, line: [1.2, 1.2, 1.2], mid: 0.34, box: 44 },
  wall: { latin: 'Rozha', weight: 400, light: 400, taken: 33, most: { english: 84, hindi: 84, urdu: 52, arabic: 60 }, line: [1, 1, 1.7], mid: 0.288, box: 0 },
  tiles: { latin: 'Bricolage Grotesque', weight: 800, light: 500, taken: 180, most: { english: 46, hindi: 33, urdu: 32, arabic: 36 }, line: [1.1, 1.1, 1.1], mid: 0.33, box: 44 },
};

export const lineOf = (set: Lettering, language: string) => set.line[language === 'english' ? 0 : language === 'hindi' ? 1 : 2];

/** Measures a text at one pixel: its width, in the weight of the name or of the year, and how far its letters reach up. */
export interface Ruler { wide: (text: string, light: boolean) => number; up: (text: string) => number }
export const headingWidth = ({ months, year }: Pick<Heading, 'months' | 'year'>, { wide }: Ruler) => (year ? wide(`${months} `, false) + wide(year, true) : wide(months, false));

/**
 * The size at which month and year stand together in the room there is, `high` being the room from the foot of their line up to what is over it.
 * Where two months would become too small to read, the one of the chosen day stands for both; the days of a week keep their months and only one year.
 */
export function fitHeading(own: Heading, { most, room, high = Infinity, line = 1.2, mid = 0.35, box = 0, least = 18 }: { most: number; room: number; high?: number; line?: number; mid?: number; box?: number; least?: number }, ruler: Ruler): { months: string; year: string; px: number } {
  const size = (h: { months: string; year: string }) => {
    const over = Math.max(0.1, ruler.up(h.months) - mid);
    return { ...h, px: Math.min(most, room / headingWidth(h, ruler), (high - box / 2) / over, high / (line / 2 + over)) };
  };
  const whole = size({ months: own.months, year: own.year }), at = own.one?.trimEnd().lastIndexOf(' ') ?? -1;
  if (whole.px >= least || !own.one || !own.year || at < 0 || !`${own.months}${own.year}`.includes(' – ')) return whole;
  const months = own.one.slice(0, at), year = own.one.slice(at + 1);
  return size({ months: /\p{Nd}/u.test(own.months) ? own.months : months, year });
}
