import type { CalendarEvent } from '../types';
import { addDays } from './hijriCalendar';
import { yearOf } from './monthView';
import type { DateSettings } from './written';

/** Reads a pasted list of holidays: a CSV, or one to a line with the date written any common way. */
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH = '(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?';
const FORMS: [RegExp, (m: RegExpMatchArray) => [number | null, number, number]][] = [
  [/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/, (m) => [+m[1], +m[2], +m[3]]],
  [/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})\b/, (m) => [m[3].length === 2 ? 2000 + +m[3] : +m[3], +m[2], +m[1]]],
  [new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s,-]+${MONTH}(?:[\\s,-]+(\\d{4}))?`, 'i'), (m) => [m[3] ? +m[3] : null, MONTHS.indexOf(m[2].toLowerCase()) + 1, +m[1]]],
  [new RegExp(`\\b${MONTH}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:[\\s,-]+(\\d{4}))?`, 'i'), (m) => [m[3] ? +m[3] : null, MONTHS.indexOf(m[1].toLowerCase()) + 1, +m[2]]],
];
/** A weekday beside a date says nothing new, but in “Good Friday” it is part of the name. */
const WEEKDAY = /(?<!\b(?:good|maundy|holy|easter|palm|ash|whit|shrove)\s+)\(?\b(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?\b\.?\)?/gi;

export interface HolidayLine { title: string; date: string; /** Its kind and any note, such as “Restricted holiday, subject to moon”. */ description?: string }

function readDate(text: string, year: number): { text: string; date: string } | null {
  for (const [form, read] of FORMS) {
    const hit = text.match(form);
    if (!hit) continue;
    const [y, m, d] = read(hit), at = new Date(y ?? year, m - 1, d);
    if (at.getMonth() !== m - 1 || at.getDate() !== d) return null;
    return { text: hit[0], date: `${at.getFullYear()}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` };
  }
  return null;
}

/** One CSV line as its fields. A field in double quotes may hold the separator, and "" stands for a quote. */
function fields(line: string, by: string): string[] {
  const out = [''];
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"' && quoted && line[i + 1] === '"') { out[out.length - 1] += c; i++; }
    else if (c === '"' && (quoted || !out[out.length - 1].trim())) quoted = !quoted;
    else if (c === by && !quoted) out.push('');
    else out[out.length - 1] += c;
  }
  return out.map((f) => f.trim());
}

interface Columns { by: string; date: number; name: number; type: number; note: number }

/** The columns that a CSV's first line names, in any order; null when the line is no such heading. */
function readHeading(line: string): Columns | null {
  for (const by of [',', '\t', ';']) {
    const names = fields(line, by).map((f) => f.toLowerCase()), at = (...any: string[]) => names.findIndex((n) => any.includes(n));
    const date = at('date'), name = at('name', 'holiday', 'title');
    if (date >= 0 && name >= 0) return { by, date, name, type: at('type'), note: at('note', 'notes') };
  }
  return null;
}

const KIND = /^(?:public|restricted|optional|bank|national|gazetted|commercial|special)?(?: ?holiday)?$/i;

/** The usual columns, for a line of a CSV that was pasted without its heading: a date, a name and a kind of holiday. */
function unheaded(line: string, year: number): Columns | null {
  for (const by of [',', '\t', ';']) {
    const f = fields(line, by);
    if (f.length >= 3 && f.length <= 4 && f[1] && KIND.test(f[2]) && readDate(f[0], year)?.text === f[0]) return { by, date: 0, name: 1, type: 2, note: 3 };
  }
  return null;
}

function describe(type = '', note = ''): string | undefined {
  const kind = type && !/holiday/i.test(type) ? `${type} holiday` : type;
  return [kind, kind && note ? note[0].toLowerCase() + note.slice(1) : note].filter(Boolean).join(', ') || undefined;
}

export function readHolidays(text: string, year: number): { found: HolidayLine[]; missed: string[] } {
  const found: HolidayLine[] = [], missed: string[] = [];
  let columns: Columns | null = null;
  for (const raw of text.replace(/^\uFEFF/, '').split('\n')) {
    if (!raw.trim()) continue;
    const heading = readHeading(raw.trim());
    if (heading) { columns = heading; continue; }
    const known = columns ?? unheaded(raw.trim(), year);
    if (known) {
      const f = fields(raw, known.by), title = f[known.name], hit = readDate(f[known.date] ?? '', year);
      if (title && hit) found.push({ title, date: hit.date, description: describe(f[known.type], f[known.note]) });
      else missed.push(raw.trim());
      continue;
    }
    const line = raw.replace(/^\s*\d{1,3}(?:[.)]\s+|\t+)/, '').trim();
    const hit = readDate(line, year);
    const title = hit ? line.replace(hit.text, ' ').replace(WEEKDAY, ' ').replace(/[\s,:;|–—-]+/g, (x) => (/[-–—]/.test(x) && !/\s/.test(x) ? x : ' ')).trim().replace(/^[-–—*•\s]+|[-–—\s]+$/g, '') : '';
    if (hit && title) found.push({ title, date: hit.date });
    else missed.push(raw.trim());
  }
  return { found, missed };
}

/**
 * What pasting these holidays into a list changes. One that is there already is not added twice;
 * if it stands in no list yet, it joins this one.
 */
export function planImport(lines: HolidayLine[], mine: CalendarEvent[], list: string): { fresh: HolidayLine[]; join: { id: string; line: HolidayLine }[]; same: number } {
  const fresh: HolidayLine[] = [], join: { id: string; line: HolidayLine }[] = [], taken = new Set<string>();
  let same = 0;
  for (const line of lines) {
    const key = `${line.date}|${line.title.toLowerCase()}`;
    const old = mine.find((e) => e.title.toLowerCase() === line.title.toLowerCase()
      && (e.date === line.date || (e.recurring === 'yearly' && e.calendarType === 'gregorian' && e.date <= line.date && e.date.slice(5) === line.date.slice(5))));
    if (taken.has(key)) same++;
    else if (!old) fresh.push(line);
    else if (list && !old.list) join.push({ id: old.id, line });
    else same++;
    taken.add(key);
  }
  return { fresh, join, same };
}

/**
 * Before 3.7.0 a pasted CSV lost its commas, so its type and note ended up in the name: “Republic Day Public”,
 * and “Good Friday” became “Good Public”. Puts such names right and gathers those holidays in a list.
 * Gives back the same array when there is nothing to put right.
 */
export function repairOldPaste(events: CalendarEvent[]): CalendarEvent[] {
  const glued = new Map<string, { title: string; description?: string }>();
  for (const e of events) {
    if (!e.holiday || e.list || e.description) continue;
    const m = e.title.match(/^(.*\S)\s+(Public|Restricted|Special|Bank)(?:\s+(?!holidays?\b)(\S.*))?$/);
    if (!m) continue;
    const day = parseISODate(e.date).toLocaleDateString('en-US', { weekday: 'long' });
    glued.set(e.id, { title: /^(?:good|maundy|holy|easter|palm|ash|whit|shrove)$/i.test(m[1]) ? `${m[1]} ${day}` : m[1], description: describe(m[2], m[3]) });
  }
  // One or two such names may well be the owner's own words. A pasted list has more.
  if (glued.size < 3) return events;
  const list = [...glued.values()].some((g) => /\bgoa\b/i.test(g.title)) ? 'Goa holidays' : 'Pasted holidays';
  const key = (date: string, title: string) => `${date}|${title.toLowerCase()}`;
  const known = new Set(events.filter((e) => e.holiday && !glued.has(e.id)).map((e) => key(e.date, e.title)));
  return events.flatMap((e) => {
    const right = glued.get(e.id);
    if (!right) return [e];
    const k = key(e.date, right.title);
    if (known.has(k)) return [];
    known.add(k);
    return [{ ...e, ...right, list }];
  });
}

const parseISODate = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };

type Held = Pick<CalendarEvent, 'date' | 'recurring'>;

/** The day a holiday falls on in a year, or null. One that comes every year starts with its first. */
export function holidayIn(e: Held, year: number): string | null {
  if (e.recurring !== 'yearly') return e.date.startsWith(`${year}-`) ? e.date : null;
  if (Number(e.date.slice(0, 4)) > year) return null;
  const day = `${year}${e.date.slice(4)}`;
  // 29 February is only there in a leap year.
  return e.date.endsWith('-02-29') && new Date(year, 1, 29).getMonth() !== 1 ? null : day;
}

/** The first holiday from a day on, with the date it falls on. */
export function nextHoliday<T extends Held>(mine: T[], today: string): { event: T; date: string } | null {
  const year = Number(today.slice(0, 4)); let best: { event: T; date: string } | null = null;
  for (const event of mine) {
    // Eight years always hold a 29 February.
    const date = event.recurring === 'yearly'
      ? Array.from({ length: 9 }, (_, i) => holidayIn(event, Math.max(year, Number(event.date.slice(0, 4))) + i)).find((d) => d !== null && d >= today)
      : event.date >= today ? event.date : undefined;
    if (date && (!best || date < best.date)) best = { event, date };
  }
  return best;
}

/** How many days off each month of a year has. Two holidays on one day are one day off. */
export function holidayMonths(mine: Held[], year: number): number[] {
  const days = new Set(mine.map((e) => holidayIn(e, year)).filter((d) => d !== null));
  return Array.from({ length: 12 }, (_, m) => [...days].filter((d) => Number(d.slice(5, 7)) === m + 1).length);
}

/** Every day from one date to another, both of them included, that one of these holidays falls on. */
export function holidaysBetween(mine: Held[], from: string, to: string): Set<string> {
  const first = Number(from.slice(0, 4)), years = Array.from({ length: Number(to.slice(0, 4)) - first + 1 }, (_, i) => first + i);
  return new Set(mine.flatMap((e) => years.map((y) => holidayIn(e, y))).filter((d): d is string => d !== null && d >= from && d <= to));
}
/** The last day of the year a day is in, as the main calendar counts it. */
export function lastOfYear(today: Date, s: DateSettings): Date {
  if (s.primaryCalendar === 'gregorian') return new Date(today.getFullYear(), 11, 31);
  const year = (d: Date) => yearOf(d, s.primaryCalendar, s), now = year(today); let last = 0, over = 400;
  while (over - last > 1) { const mid = (last + over) >> 1; if (year(addDays(today, mid)) === now) last = mid; else over = mid; }
  return addDays(today, last);
}
/** The days off still to come in this year, today's included: to the end of December, or of the main calendar's year. */
export function holidaysLeft(events: Pick<CalendarEvent, 'date' | 'recurring' | 'holiday'>[], today: string, until = `${today.slice(0, 4)}-12-31`): { left: number; sundays: number } {
  const days = holidaysBetween(events.filter((e) => e.holiday), today, until);
  return { left: days.size, sundays: [...days].filter((d) => parseISODate(d).getDay() === 0).length };
}
