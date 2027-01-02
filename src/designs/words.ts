import type { CalendarType, DayData, Settings } from '../types';
import { convertNumber, numeralsOf } from '../utils/numberSystems';
import { dayNumberOf, keyDays, monthNameOf, pakshaName } from '../utils/monthView';
import { phaseAt } from '../utils/moonPhase';
import { canvasFont } from './fonts';
import { moonRiseSet, sunDay } from '../utils/astro';

/** What a day is called first: something of yours, then a festival. */
export interface Named { name: string; color: string; holiday: boolean; of: CalendarType | 'yours' }
export function namesOf(day: DayData, calendars: CalendarType[], s: Settings): Named[] {
  return [
    ...day.events.map((e): Named => ({ name: e.title, color: e.holiday ? 'var(--holiday)' : e.color ? `color-mix(in srgb, ${e.color} 62%, var(--text-primary))` : 'var(--gold-primary)', holiday: !!e.holiday, of: 'yours' })).sort((a, b) => Number(b.holiday) - Number(a.holiday)),
    ...keyDays(day, calendars, s).map((n): Named => ({ name: n.name, color: `var(--${n.calendar})`, holiday: false, of: n.calendar })),
  ];
}

/** Names short enough to be printed inside a day, leaving out those the moon already tells. */
/** A word too long for one day of the month may break once, with a hyphen, instead of being cut. */
const breakable = (text: string) => text.replace(/\bIndependence\b/, 'Indepen\u00addence').replace(/[a-z]{12,}/gi, (w) => `${w.slice(0, Math.ceil(w.length / 2))}\u00ad${w.slice(Math.ceil(w.length / 2))}`);
export const printable = (n: Named) => { const text = n.name.split(', ')[0].replace(/ \(.*\)$/, '').replace(/^Dr\. B\. R\. /, ''); return n.of === 'yours' || (text.length <= 22 && !/^(Purnima|Amavasya|Gurupushya)$/.test(text)) ? breakable(text) : null; };

export interface Beside { months: string; year: string; language: string; /** Only the month the chosen day is in, for where the whole span has no room. */ one?: string }
/** The other months beside the name of the month. A long pair, such as Jumada al-Thani and Rajab, takes a line for each. */
export const besideLines = ({ months, year }: Beside, long = 16) => { const text = `${months} ${year}`, [from, to] = months.split(' – '); return to && text.length > long ? [`${from} –`, `${to} ${year}`] : [text]; };

let pen: CanvasRenderingContext2D | null | undefined;
/** How wide a line is, as it is really lettered. */
export function inkWidth(text: string, px: number, language: string, weight = 500, latin = 'Geist'): number {
  pen ??= typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
  if (!pen?.measureText) return text.length * px * (language === 'english' ? 0.58 : 0.52);
  pen.font = `${weight} 100px ${canvasFont(language, latin)}`;
  // Urdu words stand further apart on the page (index.css) than a canvas sets them.
  const apart = language === 'urdu' ? 18 * (text.split(' ').length - 1) : 0;
  return ((pen.measureText(text).width * 1.03 + apart) * px) / 100;
}
/** How far its letters reach up over their line, at one pixel. */
export function inkUp(text: string, language: string, weight = 500, latin = 'Geist'): number {
  const plain = language === 'english' ? 0.75 : language === 'urdu' ? 1.15 : 0.98;
  inkWidth('', 1, language, weight, latin);
  return (pen?.measureText && pen.measureText(text).actualBoundingBoxAscent / 100) || plain;
}

export interface Laid { lines: string[][]; px: number; width: number }
/**
 * The other calendars' months in the room there is: the whole span where it fits, else the longest gives way to the month of the
 * chosen day alone, and only then are the letters set smaller. In a column the widest counts, in a row all of them together.
 */
export function layOthers(others: Beside[], px: number, room: number, o: { row?: number; split?: number; least?: number } = {}): Laid {
  // Two lines only where one would not fit, even a little smaller.
  let lines = others.map((b) => besideLines(b, 99));
  const wide = (l: string[], i: number) => Math.max(0, ...l.map((t) => inkWidth(t, px, others[i].language)));
  const all = () => (o.row === undefined ? Math.max(0, ...lines.map(wide)) : lines.reduce((n, l, i) => n + wide(l, i) + (i ? o.row! : 0), 0));
  if (o.split !== undefined && all() * 0.9 > room) lines = others.map((b) => besideLines(b, o.split!));
  const shorter = others.map((b, i) => i).filter((i) => others[i].one && others[i].months.includes(' – ')).sort((a, b) => wide(lines[b], b) - wide(lines[a], a));
  for (const i of shorter) { if (all() <= room) break; lines[i] = [others[i].one!]; }
  const width = all(), k = width > room ? Math.max(o.least ?? 0.8, room / width) : 1;
  return { lines, px: px * k, width: width * k };
}
/** A month's name where it has only the width of a day: the two Rabis and Jumadas by their number, as they are often written. */
export const tinyMonth = (name: string) => name.replace(/[\u2009\u200a]/g, '').replace(/ الاول$/, ' ۱').replace(/ الثانی$/, ' ۲').replace(/ (الأول|الأولى)$/, ' ١').replace(/ (الثاني|الآخرة|الثانية)$/, ' ٢').replace(/ al-(Awwal|Ula)$/, ' I').replace(/ al-(Thani|Akhirah?|Akhir)$/, ' II').replace(/^(Dhu al-|Dhul )/, 'Dhul ');
/** The size at which the longest word of a name stays inside a day of the wall calendar. */
/** The same for the name of a month on the day it begins, in the strip it has there. */
/** A name on a low plate: as large as the plate is wide and tall, and moved so that its letters, and not their line, stand in the middle. Nastaliq needs this most. */
export function fitsPlate(text: string, language: string, most: number, width: number, height: number): { px: number; down: number } {
  const px = Math.min(most, width / inkWidth(text, 1, language, 700));
  if (!pen?.measureText) return { px, down: 0 };
  pen.font = `600 100px ${canvasFont(language, 'Geist')}`;
  const m = pen.measureText(text), up = m.actualBoundingBoxAscent / 100, under = m.actualBoundingBoxDescent / 100;
  if (!(up + under > 0)) return { px, down: 0 };
  const fits = Math.min(px, (height - 2.5) / (up + under));
  return { px: fits, down: (fits * (up - under - (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 100)) / 2 };
}
export const fitsDay = (text: string, most: number, width: number) => { const word = Math.max(...text.split(/[\s\u00ad-]+/).map((w) => inkWidth(w, 1, 'english', 700))); return Math.max(7.5, Math.min(most, (width / 7 - 7) / word)); };
export const mainOthers = (s: Settings) => s.enabledCalendars.filter((c) => c !== s.primaryCalendar);
/** "13 Shawwal", or "Phalguna Purnima", in the calendar's own language. */
export function readsOn(day: DayData, c: CalendarType, s: Settings): string {
  const { language } = s[`${c}Settings`];
  if (c !== 'panchang') return `${dayNumberOf(day, c, language)} ${monthNameOf(day, c, language)}`;
  const t = day.panchang.tithi;
  return `${monthNameOf(day, c, language)} ${language === 'hindi' ? t.nameHindi : t.name}`;
}
export const halfOf = (day: DayData, s: Settings) => pakshaName(day.panchang.tithi.paksha, s.panchangSettings.language);

/** Another calendar of yours that is read in a script of its own, if there is one. No script shows that is not in use. */
export function otherScript(s: Settings): 'urdu' | 'arabic' | 'hindi' | null {
  const own = s[`${s.primaryCalendar}Settings`].language;
  for (const c of mainOthers(s)) { const { language } = s[`${c}Settings`]; if (language !== 'english' && language !== own) return language; }
  return null;
}

/** The sky of a day: when things rise and set, and the moon as it is that evening. */
export function skyOf(date: Date, s: Settings) {
  const sun = sunDay(date, s.userLocation), rise = moonRiseSet(sun.start, s.userLocation);
  return { sun, rise, moon: phaseAt(sun.sunset ?? sun.start + 18 * 3_600_000) };
}
export const inDigits = (n: number, s: Settings, c: CalendarType) => convertNumber(n, numeralsOf(s[`${c}Settings`].language));

/** The colour a day opens in: red for a day off, otherwise that of the calendar whose festival it is. */
export const tileOf = (day: DayData, name?: { of: string }) => (day.events.some((e) => e.holiday) ? 'holiday' : !name || name.of === 'yours' ? 'gregorian' : name.of);
