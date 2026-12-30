import type { CalendarType, DayData, Settings } from '../types';
import { convertNumber, monthName, numeralsOf } from '../utils/numberSystems';
import { dayNumberOf, keyDays, monthNameOf, pakshaName } from '../utils/monthView';
import { phaseAt } from '../utils/moonPhase';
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
export const printable = (n: Named) => (n.of === 'yours' || (n.name.length <= 22 && !/^(Purnima|Amavasya|Gurupushya)$/.test(n.name)) ? n.name.split(', ')[0].replace(/ \(.*\)$/, '') : null);

export const mainOthers = (s: Settings) => s.enabledCalendars.filter((c) => c !== s.primaryCalendar);
/** "13 Shawwal", or "Phalguna Purnima", in the calendar's own language. */
export function readsOn(day: DayData, c: CalendarType, s: Settings): string {
  const { language } = s[`${c}Settings`];
  if (c !== 'panchang') return `${dayNumberOf(day, c, language)} ${monthNameOf(day, c, language)}`;
  const t = day.panchang.tithi;
  return `${monthNameOf(day, c, language)} ${language === 'hindi' ? t.nameHindi : t.name}`;
}
export const halfOf = (day: DayData, s: Settings) => pakshaName(day.panchang.tithi.paksha, s.panchangSettings.language);

/** The month's name again in another script, as Indian wall calendars print it. */
export function otherScript(day: DayData, s: Settings): { text: string; language: 'english' | 'urdu' | 'hindi' } | null {
  if (s.englishOnly) return null;
  const c = s.primaryCalendar, own = s[`${c}Settings`].language, month = c === 'gregorian' ? day.gregorian.month + 1 : c === 'hijri' ? day.hijri.month : day.panchang.masa.month;
  const language = own !== 'english' ? 'english' : c === 'hijri' ? 'urdu' : 'hindi';
  return { language, text: monthName(c, month, language) };
}

/** The sky of a day: when things rise and set, and the moon as it is that evening. */
export function skyOf(date: Date, s: Settings) {
  const sun = sunDay(date, s.userLocation), rise = moonRiseSet(sun.start, s.userLocation);
  return { sun, rise, moon: phaseAt(sun.sunset ?? sun.start + 18 * 3_600_000) };
}
export const inDigits = (n: number, s: Settings, c: CalendarType) => convertNumber(n, numeralsOf(s[`${c}Settings`].language));

/** The colour a day opens in: red for a day off, otherwise that of the calendar whose festival it is. */
export const tileOf = (day: DayData, name?: { of: string }) => (day.events.some((e) => e.holiday) ? 'holiday' : !name || name.of === 'yours' ? 'gregorian' : name.of);
