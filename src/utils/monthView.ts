/**
 * One description of a day, and one description of a month, for all three calendars.
 *
 * A month on screen is the month that contains an anchor date, whichever calendar leads.
 * Changing the leading calendar therefore keeps you in the same part of the year.
 */
import type {
  CalendarEvent, CalendarType, DayData, FirstDayOfWeek, HeaderDateFormat, LanguageOption, Settings,
} from '../types';
import { crescent, riseSet, type Crescent } from './astro';
import {
  addDays, dayNumber, getDaysInHijriMonth, gregorianToHijri, hijriKeyDay, hijriToGregorian, type HijriOptions,
} from './hijriCalendar';
import { calculatePanchang, ekadashiName, festivalsOn, gurupushya, panchangKeyDay, sankashti } from './panchangCalculator';
import { civilDays } from './civilDays';
import { sameOccasion } from './sameOccasion';
import { convertNumber, monthName, numeralsOf } from './numberSystems';

export type Basis = Pick<Settings, 'hijriAdjustment' | 'hijriRule' | 'monthSystem' | 'panchangAdjustment' | 'userLocation'>;

const hijriOptions = (b: Basis): HijriOptions => ({ adjustment: b.hijriAdjustment, rule: b.hijriRule, place: b.userLocation });
export const hijriOf = (d: Date, b: Basis) => gregorianToHijri(d, hijriOptions(b));
export const panchangOf = (d: Date, b: Basis) => calculatePanchang(d, b.monthSystem, b.userLocation, b.panchangAdjustment);

export const toISODateString = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function parseISODateString(text: string): Date {
  const [y, m, d] = text.split('-').map(Number);
  return new Date(y, m - 1, d);
}

const sameDay = (a: Date, b: Date) => dayNumber(a) === dayNumber(b);

/* ---------- events ---------- */

/**
 * Whether a lunar day is kept on a date: on the first of two days that have it at sunrise, or on the day in which it passes by unseen.
 * With a month, only in the ordinary month of that name, never in the leap month before it.
 */
export function holdsTithi(date: Date, tithi: { number: number; paksha: string }, b: Basis, month?: number): boolean {
  const p = panchangOf(date, b);
  return [p.repeated ? null : p.tithi, p.skipped].some((t) => {
    if (t?.number !== tithi.number || t.paksha !== tithi.paksha) return false;
    if (month === undefined) return true;
    // The first lunar day of a half, passed over, is already in the month that the next morning is in.
    const masa = t === p.skipped && t.number === 1 ? panchangOf(addDays(date, 1), b).masa : p.masa;
    return masa.month === month && !masa.isAdhik;
  });
}

/** Whether an event falls on a day, repeating by the calendar it was made in. */
export function fallsOn(event: CalendarEvent, date: Date, b: Basis): boolean {
  const first = parseISODateString(event.date);
  if (event.after && dayNumber(date) <= dayNumber(parseISODateString(event.after))) return false;
  if (sameDay(first, date)) return true;
  if (event.recurring === 'none' || dayNumber(date) < dayNumber(first)) return false;
  if (event.recurring === 'weekly') return first.getDay() === date.getDay();
  const yearly = event.recurring === 'yearly';

  if (event.calendarType === 'hijri') {
    const a = hijriOf(first, b), h = hijriOf(date, b);
    if (yearly && a.month !== h.month) return false;
    return h.day === a.day || (a.day === 30 && h.day === 29 && getDaysInHijriMonth(h.year, h.month, hijriOptions(b)) === 29);
  }
  if (event.calendarType === 'panchang') {
    // What began in a leap month comes round in the next year, and not already in the ordinary month that follows.
    if (yearly && dayNumber(date) - dayNumber(first) < 300) return false;
    const a = panchangOf(first, b);
    return holdsTithi(date, a.tithi, b, yearly ? a.masa.month : undefined);
  }
  if (yearly && first.getMonth() !== date.getMonth()) return false;
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  return date.getDate() === Math.min(first.getDate(), last);
}

/** A list in two parts: what happens once, by its day, and what has to be looked at for every day. */
const sorted = new WeakMap<CalendarEvent[], { once: Map<string, CalendarEvent[]>; again: CalendarEvent[]; place: Map<CalendarEvent, number> }>();
/** What falls on a day. Kept by day for what happens once, as a phone's Google calendars can hold thousands of those. */
export function eventsOn(events: CalendarEvent[], date: Date, b: Basis): CalendarEvent[] {
  if (!events.length) return [];
  let parts = sorted.get(events);
  if (!parts) {
    parts = { once: new Map(), again: [], place: new Map(events.map((e, i) => [e, i])) };
    for (const e of events) {
      if (e.recurring !== 'none' || e.after) { parts.again.push(e); continue; }
      const day = parts.once.get(e.date);
      if (day) day.push(e); else parts.once.set(e.date, [e]);
    }
    sorted.set(events, parts);
  }
  const { once, again, place } = parts;
  return [...(once.get(toISODateString(date)) ?? []), ...again.filter((e) => fallsOn(e, date, b))].sort((x, y) => (x.time ?? '').localeCompare(y.time ?? '') || place.get(x)! - place.get(y)!);
}

/* ---------- days ---------- */

export function describeDay(date: Date, events: CalendarEvent[], b: Basis, isCurrentMonth = true): DayData {
  return {
    date,
    gregorian: { day: date.getDate(), month: date.getMonth(), year: date.getFullYear() },
    hijri: hijriOf(date, b),
    panchang: panchangOf(date, b),
    events: eventsOn(events, date, b),
    isToday: sameDay(date, new Date()), isPast: date.getTime() < new Date().setHours(0, 0, 0, 0),
    isCurrentMonth,
    dayOfWeek: date.getDay(),
  };
}

/** Well-known days, only from the calendars in view. A festival outranks the plain lunar day it falls on. */
export function everyKeyDay(day: DayData, calendars: CalendarType[], b: Basis): { calendar: CalendarType; name: string }[] {
  const out: { calendar: CalendarType; name: string }[] = [];
  if (calendars.includes('gregorian')) for (const name of civilDays(day.date, b.userLocation)) out.push({ calendar: 'gregorian', name });
  const h = calendars.includes('hijri') && hijriKeyDay(day.hijri);
  if (h) out.push({ calendar: 'hijri', name: h });
  if (calendars.includes('panchang')) {
    const feasts = festivalsOn(day.date, b.userLocation), p = panchangKeyDay(day.panchang, day.date, b.userLocation, b.monthSystem);
    if (p && (!feasts.length || !LUNAR_DAYS.has(p))) feasts.push(p === 'Ekadashi' ? ekadashiName(addDays(day.date, b.panchangAdjustment), b.userLocation) : p);
    if (sankashti(day.date, b.userLocation)) feasts.push(day.dayOfWeek === 2 ? 'Angaraki Sankashti' : 'Sankashti Chaturthi');
    if (gurupushya(day.date, b.userLocation)) feasts.push('Gurupushya');
    for (const name of feasts) out.push({ calendar: 'panchang', name });
  }
  return out;
}

/** The same, without a day that already stands on it as an event of yours, such as one from a holiday list. */
export const keyDays = (day: DayData, calendars: CalendarType[], b: Basis) =>
  everyKeyDay(day, calendars, b).filter((k) => !day.events.some((e) => sameOccasion(e.title, k.name)));

/** Lunar days that come round every month. */
export const LUNAR_DAYS = { has: (name: string) => /Ekadashi$|^Purnima$|^Amavasya$|Sankashti|^Gurupushya$/.test(name) };

/** The new crescent, on the few evenings around a month's end when people look for it. */
export function crescentTonight(day: DayData, b: Basis): Crescent | null {
  if (day.hijri.day > 3 && day.hijri.day < 27) return null;
  const c = crescent(day.date, b.userLocation);
  if (!c || c.ageHours < -12 || c.ageHours > 72) return null;
  const before = crescent(addDays(day.date, -1), b.userLocation);
  // Once it has been easy to see, later evenings settle nothing.
  return before && before.ageHours > 0 && (before.band === 'eye' || before.band === 'likely') ? null : c;
}

export const CRESCENT_TEXT: Record<Crescent['band'], { short: string; long: string }> = {
  none: { short: 'No moon', long: 'The new crescent cannot be seen this evening, even with a telescope.' },
  optical: { short: 'Telescope', long: 'The new crescent may be found with binoculars or a telescope, not by eye.' },
  likely: { short: 'Faint moon', long: 'The new crescent may be seen by eye if the sky is very clear.' },
  eye: { short: 'Crescent', long: 'The new crescent should be easy to see by eye in a clear sky.' },
};

/* ---------- months ---------- */

const monthKey = (d: Date, calendar: CalendarType, b: Basis): string => {
  if (calendar === 'gregorian') return `${d.getFullYear()}-${d.getMonth()}`;
  if (calendar === 'hijri') { const h = hijriOf(d, b); return `${h.year}-${h.month}`; }
  // An extra month can split its namesake in two, so only neighbouring days count as one month.
  const p = panchangOf(d, b); return `${p.masa.month}-${p.masa.isAdhik}`;
};

export interface MonthSpan { first: Date; last: Date }

export function monthAround(anchor: Date, calendar: CalendarType, b: Basis): MonthSpan {
  if (calendar === 'gregorian') {
    return { first: new Date(anchor.getFullYear(), anchor.getMonth(), 1), last: new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0) };
  }
  if (calendar === 'hijri') {
    const h = hijriOf(anchor, b), first = addDays(anchor, 1 - h.day);
    return { first, last: addDays(first, getDaysInHijriMonth(h.year, h.month, hijriOptions(b)) - 1) };
  }
  const key = monthKey(anchor, calendar, b);
  let first = addDays(anchor, 0), last = first;
  while (monthKey(addDays(first, -1), calendar, b) === key) first = addDays(first, -1);
  while (monthKey(addDays(last, 1), calendar, b) === key) last = addDays(last, 1);
  return { first, last };
}

export function shiftMonth(anchor: Date, calendar: CalendarType, by: 1 | -1, b: Basis): Date {
  const { first, last } = monthAround(anchor, calendar, b);
  return by > 0 ? addDays(last, 1) : monthAround(addDays(first, -1), calendar, b).first;
}

export function yearOf(anchor: Date, calendar: CalendarType, b: Basis): number {
  return calendar === 'gregorian' ? anchor.getFullYear() : calendar === 'hijri' ? hijriOf(anchor, b).year : panchangOf(anchor, b).samvat;
}

/** First day of a named month. Months count from 1. */
export function findMonth(calendar: CalendarType, year: number, month: number, b: Basis): Date {
  if (calendar === 'gregorian') return new Date(year, month - 1, 1);
  if (calendar === 'hijri') return hijriToGregorian(year, month, 1, hijriOptions(b));
  // Chaitra opens in March or April of year - 57; its bright half is what the year is named for.
  let d = new Date(year - 57, 2 + month - 1, 1);
  for (let i = 0; i < 80; i++, d = addDays(d, 1)) {
    const p = panchangOf(d, b);
    if (p.masa.month === month && !p.masa.isAdhik && p.samvat === year) return monthAround(d, calendar, b).first;
  }
  return new Date(year - 57, 2 + month - 1, 15);
}

export function monthGrid(anchor: Date, calendar: CalendarType, firstDayOfWeek: FirstDayOfWeek, events: CalendarEvent[], b: Basis) {
  const { first, last } = monthAround(anchor, calendar, b);
  const lead = (first.getDay() - firstDayOfWeek + 7) % 7;
  const length = dayNumber(last) - dayNumber(first) + 1;
  const cells = Math.ceil((lead + length) / 7) * 7;
  const days = Array.from({ length: cells }, (_, i) =>
    describeDay(addDays(first, i - lead), events, b, i >= lead && i < lead + length));
  return { first, last, days };
}

/* ---------- words ---------- */

export function dayNumberOf(day: DayData, calendar: CalendarType, language: LanguageOption): string {
  const n = calendar === 'gregorian' ? day.gregorian.day : calendar === 'hijri' ? day.hijri.day : day.panchang.tithi.number;
  return convertNumber(n, numeralsOf(language));
}

export const pakshaName = (paksha: 'shukla' | 'krishna', language: LanguageOption) =>
  language === 'hindi' ? (paksha === 'shukla' ? 'शुक्ल' : 'कृष्ण') : paksha === 'shukla' ? 'Shukla' : 'Krishna';

export function monthNameOf(day: DayData, calendar: CalendarType, language: LanguageOption): string {
  if (calendar === 'gregorian') return monthName(calendar, day.gregorian.month + 1, language);
  if (calendar === 'hijri') return monthName(calendar, day.hijri.month, language);
  const { month, isAdhik } = day.panchang.masa;
  return `${isAdhik ? (language === 'hindi' ? 'अधिक ' : 'Adhik ') : ''}${monthName(calendar, month, language)}`;
}

/** Does this calendar turn over to a new month on this day? */
export const startsMonth = (day: DayData, calendar: CalendarType, b: Basis) =>
  monthKey(day.date, calendar, b) !== monthKey(addDays(day.date, -1), calendar, b);

/** "Jumada al-Thani – Rajab 1448": every month of a calendar that the span touches. */
export function spanTitle(span: MonthSpan, calendar: CalendarType, language: LanguageOption, format: HeaderDateFormat, b: Basis): { months: string; year: string } {
  const ends: DayData[] = [];
  for (let d = span.first; dayNumber(d) <= dayNumber(span.last); d = addDays(d, 1)) {
    if (!ends.length || monthKey(d, calendar, b) !== monthKey(ends[ends.length - 1].date, calendar, b)) ends.push(describeDay(d, [], b));
  }
  const digits = numeralsOf(language);
  const name = (d: DayData) => {
    if (format === 'numeric') {
      const n = calendar === 'gregorian' ? d.gregorian.month + 1 : calendar === 'hijri' ? d.hijri.month : d.panchang.masa.month;
      return convertNumber(n, digits).padStart(2, convertNumber(0, digits));
    }
    const full = monthNameOf(d, calendar, language);
    return calendar === 'gregorian' && language === 'english' && (format.startsWith('short') || ends.length > 1) ? full.slice(0, 3) : full;
  };
  const year = (d: Date) => {
    const y = yearOf(d, calendar, b);
    return convertNumber(format === 'short-year' ? y % 100 : y, digits);
  };
  const from = year(span.first), to = year(span.last);
  return {
    months: [...new Set(ends.map(name))].join(' – '),
    year: format === 'month-only' ? '' : from === to ? to : `${from} – ${to}`,
  };
}

export const sunTimes = (day: DayData, b: Basis) => riseSet(day.date, b.userLocation);

