/** Everything the phone's home-screen widgets show, worked out ahead, so they agree with the app and need nothing but this. */
import type { CalendarEvent, CalendarType, DayData, Design, LanguageOption, Settings } from '../types';
import { moonAltitude, moonRiseSet, sunAltitude, sunDay, type SunDay } from './astro';
import { addDays } from './hijriCalendar';
import { getMoonPhase } from './moonPhase';
import { dayNumberOf, describeDay, keyDays, LUNAR_DAYS, monthAround, monthNameOf, pakshaName, spanTitle, startsMonth, toISODateString } from './monthView';
import { convertNumber, numeralsOf, weekdayNames } from './numberSystems';
import { tithisBetween } from './panchangCalculator';
import { skyAround } from './skyColor';
import { plainHex, softColor } from './softColor';
import { weekdayColor } from './weekdays';
import { dateIn, monthIn, weekdayLanguage, yearIn } from './written';

/** "rgb(1,2,3)" as "#010203", which Android reads too. */
const hex = (rgb: string) => `#${(rgb.match(/\d+/g) ?? []).slice(0, 3).map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`;
const HOUR = 3_600_000, DAY = 24 * HOUR;
/** How far ahead the widgets can go before the app has to be opened again. */
export const WIDGET_DAYS = 200;

export interface Reading { from: number; number: string; month: string; year: string }
export interface WidgetDay {
  date: string; weekday: number;
  /** What each calendar reads, and from which minute of the day. The main calendar comes first. */
  reads: { calendar: CalendarType; language: LanguageOption; /** The date a month page gives the whole day. */ day: string; at: Reading[] }[];
  /** The day in the main calendar's own words, where that is not the Gregorian one: "पौष शुक्ल ७", the same with its year, and only its month and year. */ said?: { date: string; dated: string; under: string };
  /** Starts a month of the main calendar. */ first: boolean; title: string; year: string;
  /** Minutes of the day; -1 when it does not happen. */ sunrise: number; sunset: number; moonrise: number; moonset: number;
  /** Heights of sun and moon in degrees, every hour from midnight to midnight. */ sun: number[]; moon: number[]; angle: number;
  color: string; /** The same colour in the other of light and dark, for a widget that does not go with the app. */ other?: string; events: { title: string; at: number; color: string; other?: string; holiday: boolean; mine: boolean; /** Whose day it is, where a calendar marks it. */ calendar?: CalendarType; icon: string; /** Its number in the phone's calendar, where it is Google's. */ google?: number }[];
}
export interface WidgetData { design: Design; light: boolean; south: boolean; place: string; week: number; /** The names of the weekdays from Sunday on, where they are not in English. */ weekdays?: { full: string[]; short: string[] }; sky: [string, string][]; days: WidgetDay[] }

const minuteOf = (sun: SunDay) => (t: number | null | undefined) => (t == null ? -1 : Math.round((t - sun.start) / 60_000));

/** What a calendar reads through one day, midnight to midnight, and from which minute. */
function readings(d: DayData, next: DayData, sun: SunDay, calendar: CalendarType, s: Settings): Reading[] {
  const { language } = s[`${calendar}Settings`], minute = minuteOf(sun);
  const year = (x: DayData) => convertNumber(calendar === 'gregorian' ? x.gregorian.year : calendar === 'hijri' ? x.hijri.year : x.panchang.samvat, numeralsOf(language));
  const plain = (x: DayData, from: number): Reading => ({ from, number: dayNumberOf(x, calendar, language), month: monthNameOf(x, calendar, language), year: year(x) });
  if (calendar === 'hijri') return [plain(d, 0), plain(next, sun.sunset === null ? 1440 : minute(sun.sunset))];
  if (calendar !== 'panchang') return [plain(d, 0)];
  const paksha = (x: DayData) => `${pakshaName(x.panchang.tithi.paksha, language)} ${monthNameOf(x, calendar, language)}`;
  if (s.panchangAdjustment !== 0) return [{ ...plain(d, 0), month: paksha(d) }];
  return tithisBetween(sun.start, sun.start + DAY).map((t) => {
    const day = t.name === next.panchang.tithi.name && t.paksha === next.panchang.tithi.paksha ? next : d;
    return { from: Math.max(0, minute(t.from)), number: convertNumber(t.number, numeralsOf(language)), month: `${pakshaName(t.paksha, language)} ${monthNameOf(day, calendar, language)}`, year: year(day) };
  });
}

/** What a calendar reads at a moment: after sunset, Hijri has moved on. */
export function readsAt(at: Date, calendar: CalendarType, s: Settings): Reading {
  const sun = sunDay(at, s.userLocation), minute = minuteOf(sun)(at.getTime()), all = readings(describeDay(at, [], s), describeDay(addDays(at, 1), [], s), sun, calendar, s);
  return all.filter((r) => r.from <= minute).at(-1) ?? all[0];
}

export function widgetData(from: Date, events: CalendarEvent[], s: Settings, length = WIDGET_DAYS): WidgetData {
  const main = s.primaryCalendar, place = s.userLocation, order = [main, ...s.enabledCalendars.filter((c) => c !== main)];
  const first = addDays(monthAround(from, main, s).first, -6), light = s.theme === 'light';
  const both = (c: string | null | undefined) => (c ? { color: plainHex(softColor(c, s.theme)), other: plainHex(softColor(c, light ? 'dark' : 'light')) } : { color: '' });
  const about = Array.from({ length: length + 8 }, (_, i) => describeDay(addDays(first, i), events, s));
  let title = { months: '', year: '' };
  const days = about.slice(0, -1).map((d, i): WidgetDay => {
    const next = about[i + 1], sun = sunDay(d.date, place), moon = moonRiseSet(sun.start, place), minute = minuteOf(sun);
    const starts = startsMonth(d, main, s);
    if (starts || !i) title = spanTitle(monthAround(d.date, main, s), main, s[`${main}Settings`].language, 'full', s);
    const reads = order.map((calendar) => ({ calendar, language: s[`${calendar}Settings`].language, day: dayNumberOf(d, calendar, s[`${calendar}Settings`].language), at: readings(d, next, sun, calendar, s) }));
    const mine = d.events.map((e) => ({ title: e.title, at: e.time ? Number(e.time.slice(0, 2)) * 60 + Number(e.time.slice(3, 5)) : -1, ...both(e.color), holiday: !!e.holiday, mine: true, icon: e.emoji ?? '', ...(e.google && { google: e.google.event }) }));
    const known = keyDays(d, order, s).filter((k) => !LUNAR_DAYS.has(k.name)).map((k) => ({ title: k.name, at: -1, color: '', holiday: false, mine: false, calendar: k.calendar, icon: '' }));
    const tint = both(s.weekdayColorMode === 'text' ? weekdayColor(d.dayOfWeek, s.weekdayColors) : null);
    const own = s[`${main}Settings`].language, half = main === 'panchang' ? ` ${pakshaName(d.panchang.tithi.paksha, own)}` : '', year = yearIn(d.date, s);
    const said = main === 'gregorian' ? undefined : { date: dateIn(d.date, s, main, { day: 'numeric', month: 'long' }), dated: dateIn(d.date, s, main, { day: 'numeric', month: 'long', year: 'numeric' }), under: `${monthIn(d.date, s)}${half} ${year}` };
    const hourly = (height: (t: number) => number) => Array.from({ length: 25 }, (_, h) => Math.round(height(sun.start + h * HOUR) * 10) / 10);
    return {
      date: toISODateString(d.date), weekday: d.dayOfWeek, reads, ...(said && { said }), first: starts, title: title.months, year: title.year,
      sunrise: minute(sun.sunrise), sunset: minute(sun.sunset), moonrise: minute(moon.rise), moonset: minute(moon.set),
      sun: hourly((t) => sunAltitude(t, place)), moon: hourly((t) => moonAltitude(t, place)), angle: Math.round(getMoonPhase(d.date, place).angle),
      ...tint, events: [...mine, ...known],
    };
  });
  // The colours of the sky by the height of the sun, from -20 to 70 in steps of two degrees.
  const sky = Array.from({ length: 46 }, (_, i) => skyAround(-20 + i * 2).map(hex) as [string, string]);
  const names = weekdayNames[weekdayLanguage(s)];
  return { design: s.design, light, south: place.latitude < 0, place: place.name, week: s.firstDayOfWeek, ...(names !== weekdayNames.english && { weekdays: { full: names.full, short: names.short } }), sky, days };
}
