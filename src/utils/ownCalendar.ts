/** Years, months and days counted in the main calendar, where the Gregorian one is hidden. */
import type { CalendarType, Settings } from '../types';
import { dayKey, memo, placeKey } from './astro';
import { addDays, dayNumber } from './hijriCalendar';
import { findMonth, hijriOf, holdsTithi, panchangOf, type Basis } from './monthView';

type Own = Exclude<CalendarType, 'gregorian'>;
/** The main calendar where it is not the Gregorian one, and that one is not shown beside it: every date is then picked and counted in it. */
export const ownCalendar = (s: Pick<Settings, 'primaryCalendar' | 'enabledCalendars'>): Own | null =>
  s.primaryCalendar === 'gregorian' || s.enabledCalendars.includes('gregorian') ? null : s.primaryCalendar;

export interface Reckoned {
  /** From the date to today, where it has come. */ years: number; months: number; days: number;
  /** The first anniversary from today on, and the one before it. */ next: Date; before: Date;
}

/** The same day and month of every Hijri year. Day 30 is kept on the 29th of a month that has no more. */
function byHijri(date: Date, today: Date, b: Basis): Reckoned {
  const a = hijriOf(date, b), t = hijriOf(today, b), first = a.year * 12 + a.month - 1;
  const opens = (i: number) => findMonth('hijri', Math.floor(i / 12), (i % 12) + 1, b);
  const kept = (i: number) => { const from = opens(i); return addDays(from, Math.min(a.day, dayNumber(opens(i + 1)) - dayNumber(from)) - 1); };
  const inYear = (y: number) => kept(y * 12 + a.month - 1), year = dayNumber(inYear(t.year)) >= dayNumber(today) ? t.year : t.year + 1;
  let months = t.year * 12 + t.month - 1 - first;
  if (dayNumber(kept(first + months)) > dayNumber(today)) months--;
  return { years: Math.floor(months / 12), months: months % 12, days: dayNumber(today) - dayNumber(kept(first + months)), next: inYear(year), before: inYear(year - 1) };
}

const LUNAR_DAY = 29.530588861 / 30;
const indexOf = (t: { number: number; paksha: string }) => (t.paksha === 'krishna' ? 15 : 0) + t.number - 1;
/**
 * The same month, half and tithi of every Panchang year: in a year with a leap month the ordinary month of that name, for a tithi that
 * lasts over two days the first of them, and for one that is passed over the day in which it falls. A yearly event asks holdsTithi too.
 */
function byPanchang(date: Date, today: Date, b: Basis): Reckoned {
  const a = panchangOf(date, b), from = dayNumber(date), target = indexOf(a.tithi);
  const held = (d: Date, yearly: boolean) => { const n = dayNumber(d) - from; return n === 0 || (!(yearly && n > 0 && n < 300) && holdsTithi(d, a.tithi, b, yearly ? a.masa.month : undefined)); };
  /** The nearest such day, this one included. The tithi comes round once in a lunar month, so only the days around that are looked at. */
  const seek = (start: Date, by: 1 | -1, yearly: boolean): Date => {
    const gap = (((target - indexOf(panchangOf(start, b).tithi)) * by) % 30 + 30) % 30;
    for (let k = -1; k < 28; k++) for (let j = -3; j <= 3; j++) {
      const n = Math.round((gap + 30 * k) * LUNAR_DAY) + j, d = addDays(start, by * n);
      if (n >= 0 && held(d, yearly)) return d;
    }
    return addDays(start, by * 354);
  };
  const next = seek(today, 1, true), before = seek(addDays(next, -1), -1, true);
  if (dayNumber(today) < from) return { years: 0, months: 0, days: 0, next, before };
  const year = seek(today, -1, true), month = seek(today, -1, false);
  return { years: Math.round((dayNumber(year) - from) / 365.25), months: Math.round((dayNumber(month) - dayNumber(year)) / 29.53), days: dayNumber(today) - dayNumber(month), next, before };
}

const known = memo<Reckoned>(300);
export const reckon = (date: Date, today: Date, calendar: Own, b: Basis): Reckoned =>
  known(`${dayKey(date)}/${dayKey(today)}/${calendar}/${[b.hijriAdjustment, b.hijriRule, b.monthSystem, b.panchangAdjustment, placeKey(b.userLocation)].join()}`, () => (calendar === 'hijri' ? byHijri : byPanchang)(date, today, b));
