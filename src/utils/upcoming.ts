/** Everything worth knowing about in one month: feasts, national days, the sky and your own events. */
import type { CalendarEvent, CalendarType, Settings } from '../types';
import { clock, dateAt, dayStart, eclipseAt, nextElongation, nextSunLongitude } from './astro';
import { minorDays } from './civilDays';
import { clockText } from './alerts';
import { spanOf } from './google';
import { addDays, dayNumber } from './hijriCalendar';
import { describeDay, everyKeyDay, LUNAR_DAYS, startsMonth } from './monthView';
import { sameOccasion } from './sameOccasion';

export type Family = 'yours' | 'hijri' | 'panchang' | 'gregorian' | 'sky';
export interface Occasion {
  date: Date; name: string; family: Family; /** A day of yours that a calendar knows as well belongs to both. */ also?: Family; note?: string; color?: string; event?: CalendarEvent;
  /** Comes round every month or week, or is a lesser day, so it is shown small. */
  regular: boolean;
}

/** What a list of one calendar shows: its own days, yours, and with the everyday calendar the rare things in the sky. */
export const inMain = (o: Occasion, main: CalendarType) => o.family === main || o.also === main || o.family === 'yours' || (main === 'gregorian' && o.family === 'sky' && !o.regular);

const SEASONS: [number, string, string][] = [
  [0, 'March equinox', 'Equal day and night'], [90, 'June solstice', 'Longest day in the north'],
  [180, 'September equinox', 'Equal day and night'], [270, 'December solstice', 'Shortest day in the north'],
];

function skyOf(from: Date, to: Date, s: Settings): Occasion[] {
  const place = s.userLocation, start = dayStart(from, place), end = dayStart(to, place), out: Occasion[] = [];
  const add = (ms: number, name: string, regular: boolean, note?: string) => out.push({ date: dateAt(ms, place), name, family: 'sky', regular, note: note ?? clock(ms, place) });
  for (const [angle, body] of [[0, 'sun'], [180, 'moon']] as const) {
    for (let t = nextElongation(start, angle); t < end; t = nextElongation(t + 20 * 86_400_000, angle)) {
      if (t < start) continue;
      add(t, body === 'sun' ? 'New moon' : 'Full moon', true);
      const e = eclipseAt(t, body, place);
      if (e) add(e.at, `${body === 'sun' ? 'Solar' : 'Lunar'} eclipse`, false, e.seen
        ? `${e.total ? 'Total' : 'Partial'}, visible from ${place.name}` : `Not visible from ${place.name}`);
    }
  }
  for (const [angle, name, note] of SEASONS) {
    const t = nextSunLongitude(start, angle);
    if (t < end) add(t, name, false, `${note}, ${clock(t, place)}`);
  }
  return out;
}

/** All occasions from `from` up to, not including, `to`, in date order. */
export function occasions(from: Date, to: Date, events: CalendarEvent[], s: Settings): Occasion[] {
  const out = skyOf(from, to, s), shown = s.enabledCalendars;
  // National days belong to everyone, whichever calendars are on show.
  const asked: CalendarType[] = ['gregorian', ...shown.filter((c) => c !== 'gregorian')];
  for (let d = from; dayNumber(d) < dayNumber(to); d = addDays(d, 1)) {
    const day = describeDay(d, events, s), known = everyKeyDay(day, asked, s);
    // What lasts several days stands once, on its first day or where the list begins.
    for (const e of day.events) if (!(e.google?.part && e.google.part[0] > 1 && d !== from)) out.push({ date: d, name: e.title, family: 'yours', also: known.find((k) => sameOccasion(e.title, k.name))?.calendar, color: e.color, event: e, regular: e.recurring === 'weekly' || e.google?.again === 'weekly' || !!e.google?.often, note: [e.time && clockText(e.time), e.google ? spanOf(e.google) : e.description].filter(Boolean).join(', ') || undefined });
    for (const k of known) {
      if (day.events.some((e) => sameOccasion(e.title, k.name))) continue;
      // A lunar day can hold two sunrises; once is enough here.
      if (/Ekadashi$|^Purnima$|^Amavasya$/.test(k.name) && day.panchang.repeated) continue;
      out.push({ date: d, name: k.name, family: k.calendar, regular: LUNAR_DAYS.has(k.name) });
    }
    for (const name of minorDays(d, s.userLocation)) out.push({ date: d, name, family: 'gregorian', regular: true });
    if (shown.includes('hijri')) {
      if (startsMonth(day, 'hijri', s) && ![1, 9, 10, 12].includes(day.hijri.month)) out.push({ date: d, name: `${day.hijri.monthName} begins`, family: 'hijri', regular: true });
      if (day.hijri.day === 13 && day.hijri.month !== 9 && day.hijri.month !== 12) out.push({ date: d, name: 'White days (13–15)', family: 'hijri', regular: true });
    }
  }
  return out.sort((a, b) => dayNumber(a.date) - dayNumber(b.date) || Number(a.regular) - Number(b.regular));
}
