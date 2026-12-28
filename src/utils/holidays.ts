import type { CalendarEvent } from '../types';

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
    if (columns) {
      const f = fields(raw, columns.by), title = f[columns.name], hit = readDate(f[columns.date] ?? '', year);
      if (title && hit) found.push({ title, date: hit.date, description: describe(f[columns.type], f[columns.note]) });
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
