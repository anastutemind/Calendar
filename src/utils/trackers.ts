/** Counting up from a favourite date, or down to it. */
import type { Tracker } from '../types';
import { dayNumber } from './hijriCalendar';
import { parseISODateString } from './monthView';
import { ownCalendar, reckon } from './ownCalendar';
import { written, type DateSettings, type Parts } from './written';

/** The same day in another year. 29 February is kept on the 28th when there is no 29th. */
const inYear = (d: Date, year: number) => new Date(year, d.getMonth(), Math.min(d.getDate(), new Date(year, d.getMonth() + 1, 0).getDate()));

export function anniversary(d: Date, today: Date): Date {
  const next = inYear(d, today.getFullYear());
  return dayNumber(next) >= dayNumber(today) ? next : inYear(d, today.getFullYear() + 1);
}

/** Whole years, then months, then days from one date to a later one. */
export function span(from: Date, to: Date): { years: number; months: number; days: number } {
  let months = (to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth();
  const after = (n: number) => { const y = from.getFullYear(), m = from.getMonth() + n; return new Date(y, m, Math.min(from.getDate(), new Date(y, m + 1, 0).getDate())); };
  if (dayNumber(after(months)) > dayNumber(to)) months--;
  return { years: Math.floor(months / 12), months: months % 12, days: dayNumber(to) - dayNumber(after(months)) };
}

const count = (n: number, word: string) => `${n.toLocaleString('en-IN')} ${word}${n === 1 ? '' : 's'}`;
const soon = (n: number) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${count(n, 'day')}`);

export interface Reading { value: string; unit: string; line: string; note: string; /** 0 to 1 through the current year, when it repeats. */ part: number | null; /** The line is this date, to be written in the main calendar's own letters. */ date?: Date }
export const WHOLE_DATE: Parts = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };

/** Read in the Gregorian calendar, and in the main one where that is hidden. */
export function readTracker(t: Tracker, today: Date, s?: DateSettings): Reading {
  const date = parseISODateString(t.date), n = dayNumber(date) - dayNumber(today), calendar = s ? ownCalendar(s) : null, own = s && calendar && reckon(date, today, calendar, s);
  const next = own ? own.next : anniversary(date, today), left = dayNumber(next) - dayNumber(today);
  const before = own ? own.before : inYear(date, next.getFullYear() - 1), part = 1 - left / Math.max(1, dayNumber(next) - dayNumber(before));
  if (t.kind === 'up' && n <= 0) {
    const { years, months, days } = own || span(date, today);
    const line = [years && count(years, 'year'), months && count(months, 'month'), (days || (!years && !months)) && count(days, 'day')].filter(Boolean).join(', ');
    const [value, unit] = years ? [years, 'year'] : months ? [months, 'month'] : [days, 'day'];
    return { value: String(value), unit: value === 1 ? unit : `${unit}s`, line, note: `${count(-n, 'day')} in all. Next anniversary ${soon(left)}`, part };
  }
  const away = t.yearly ? left : n, target = t.yearly ? next : date;
  const when = own ? { line: written(target, s, WHOLE_DATE), date: target } : { line: target.toLocaleDateString('en-US', WHOLE_DATE) };
  if (away === 0) return { value: 'Today', unit: '', ...when, note: '', part: 1 };
  const weeks = Math.floor(Math.abs(away) / 7), rest = Math.abs(away) % 7;
  return {
    value: Math.abs(away).toLocaleString('en-IN'), unit: `${Math.abs(away) === 1 ? 'day' : 'days'} ${away > 0 ? 'left' : 'ago'}`, ...when,
    note: weeks ? `${count(weeks, 'week')}${rest ? ` and ${count(rest, 'day')}` : ''}` : '', part: t.yearly ? part : null,
  };
}
