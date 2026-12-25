/**
 * Hijri dates.
 *
 * Two ways to decide when a month begins:
 *  - `local`: the evening the crescent can first be seen by eye from the chosen place.
 *    This is a calculation, not an announcement, so the day adjustment stays available.
 *  - `umalqura`: the calendar printed in Saudi Arabia.
 */
import type { HijriAdjustment, HijriDate, HijriRule, UserLocation } from '../types';
import { hijriMonthNames } from './numberSystems';
import { DEFAULT_LOCATION } from './locations';
import { crescent, dayKey, memo, newMoon, placeKey } from './astro';

export interface HijriOptions {
  adjustment?: HijriAdjustment;
  rule?: HijriRule;
  place?: UserLocation;
}

export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** Whole days since 1970, ignoring clocks and time zones. */
export const dayNumber = (d: Date) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
const fromDayNumber = (n: number) => {
  const u = new Date(n * 86_400_000);
  return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate());
};

/** Day 1 by the 30-year arithmetic calendar: never far off, so a safe place to start looking. */
const tabularStart = (year: number, month: number) =>
  Math.ceil(29.5 * (month - 1)) + (year - 1) * 354 + Math.floor((3 + 11 * year) / 30) - 492148;

const step = (year: number, month: number, by: number) => {
  const i = year * 12 + (month - 1) + by;
  return { year: Math.floor(i / 12), month: (i % 12) + 1 };
};

let ummAlQura: Intl.DateTimeFormat | null | undefined;
function printed(day: number): { year: number; month: number; day: number } | null {
  if (ummAlQura === undefined) {
    try {
      const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
        timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric',
      });
      ummAlQura = f.resolvedOptions().calendar === 'islamic-umalqura' ? f : null;
    } catch {
      ummAlQura = null;
    }
  }
  if (!ummAlQura) return null;
  const p: Record<string, number> = {};
  for (const { type, value } of ummAlQura.formatToParts(day * 86_400_000)) p[type] = parseInt(value, 10);
  return { year: p.year, month: p.month, day: p.day };
}

const starts = memo<number>(2000);

function baseStart(year: number, month: number, rule: HijriRule, place: UserLocation): number {
  return starts(`${year}/${month}/${rule === 'local' ? placeKey(place) : ''}`, () => {
    const guess = tabularStart(year, month);
    if (rule === 'umalqura') {
      for (let d = guess - 4; d <= guess + 4; d++) {
        const p = printed(d);
        if (p && p.year === year && p.month === month && p.day === 1) return d;
      }
      return guess;
    }
    // The new moon this month belongs to falls about a day and a half before the guess.
    const k = Math.round(((guess - 1.5) * 86_400_000 - newMoon(0)) / (29.530588861 * 86_400_000));
    const conjunction = newMoon(k);
    const first = Math.floor((conjunction + place.longitude / 15 * 3_600_000) / 86_400_000);
    for (let d = first; d < first + 4; d++) {
      const c = crescent(fromDayNumber(d), place);
      if (c && (c.band === 'eye' || c.band === 'likely')) return d + 1;
    }
    return first + 2; // polar places where the sun does not set
  });
}

export function hijriToGregorian(year: number, month: number, day: number, o: HijriOptions = {}): Date {
  return fromDayNumber(baseStart(year, month, o.rule ?? 'local', o.place ?? DEFAULT_LOCATION) + day - 1 - (o.adjustment ?? 0));
}

const converted = memo<HijriDate>(3000);

export function gregorianToHijri(date: Date, o: HijriOptions = {}): HijriDate {
  const rule = o.rule ?? 'local', place = o.place ?? DEFAULT_LOCATION, shift = o.adjustment ?? 0;
  return converted(`${dayKey(date)}/${shift}/${rule}/${placeKey(place)}`, () => {
    const n = dayNumber(date) + shift;
    const months = Math.floor((n + 492148) / 29.530588861);
    let at = step(1, 1, months + 1);
    while (baseStart(at.year, at.month, rule, place) > n) at = step(at.year, at.month, -1);
    return {
      ...at,
      day: n - baseStart(at.year, at.month, rule, place) + 1,
      monthName: hijriMonthNames.english[at.month - 1],
      monthNameArabic: hijriMonthNames.arabic[at.month - 1],
    };
  });
}

export function getDaysInHijriMonth(year: number, month: number, o: HijriOptions = {}): number {
  const next = step(year, month, 1);
  return dayNumber(hijriToGregorian(next.year, next.month, 1, o)) - dayNumber(hijriToGregorian(year, month, 1, o));
}

const KEY_DAYS: Record<string, string> = {
  '1-1': 'Islamic new year', '1-10': 'Ashura', '3-12': 'Mawlid', '7-27': 'Shab-e-Miraj (traditional date)', '8-15': 'Shab-e-Barat (mid-Shaban)',
  '9-1': 'Ramadan begins', '9-20': 'Last ten nights begin at sunset', '10-1': 'Eid al-Fitr',
  '12-1': 'First ten days of Dhul Hijjah', '12-8': 'Hajj begins', '12-9': 'Day of Arafah', '12-10': 'Eid al-Adha', '12-11': 'Days of Tashriq begin',
};
export const hijriKeyDay = (h: HijriDate): string | null => KEY_DAYS[`${h.month}-${h.day}`] ?? null;
