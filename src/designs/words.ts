import type { CalendarType, DayData, Settings } from '../types';
import { convertNumber, numeralsOf } from '../utils/numberSystems';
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
/** A word too long for one day of the month may break once, with a hyphen, instead of being cut. */
const breakable = (text: string) => text.replace(/\bIndependence\b/, 'Indepen\u00addence').replace(/[a-z]{12,}/gi, (w) => `${w.slice(0, Math.ceil(w.length / 2))}\u00ad${w.slice(Math.ceil(w.length / 2))}`);
export const printable = (n: Named) => { const text = n.name.split(', ')[0].replace(/ \(.*\)$/, '').replace(/^Dr\. B\. R\. /, ''); return n.of === 'yours' || (text.length <= 22 && !/^(Purnima|Amavasya|Gurupushya)$/.test(text)) ? breakable(text) : null; };

type Beside = { months: string; year: string | number; language: string };
/** The other months beside the name of the month. A long pair, such as Jumada al-Thani and Rajab, takes a line for each. */
export const besideLines = ({ months, year }: Beside, long = 16) => { const text = `${months} ${year}`, [from, to] = months.split(' – '); return to && text.length > long ? [`${from} –`, `${to} ${year}`] : [text]; };
/** How much of the line they take, so that the two never meet. */
export const besideWidth = (others: Beside[], px: number, long = 16) => Math.max(0, ...others.flatMap((o) => besideLines(o, long).map((l) => l.length * px * (/urdu|arabic/.test(o.language) ? 0.52 : 0.56))));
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
