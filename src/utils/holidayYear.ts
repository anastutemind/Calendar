import type { CalendarEvent } from '../types';
import { monthsOfYear } from '../print/pages';
import { addDays, dayNumber } from './hijriCalendar';
import { holidayMonths, holidaysBetween } from './holidays';
import { findMonth, hijriOf, panchangOf, parseISODateString, toISODateString, yearOf } from './monthView';
import { convertNumber, numeralsOf } from './numberSystems';
import { languageOf, monthIn, type DateSettings } from './written';

/** One month of the year's picture: how many days off it has, and its name for a narrow column, for a small leaf and in full. */
export interface YearMonth { off: number; narrow: string; short: string; long: string }
export interface HolidayYear { year: string; language: string; months: YearMonth[]; /** Which of them the day is in. */ at: number }

/** As short as January is made Jan. The months of the panchang are cut after their first letters. */
const HIJRI = ['Muh', 'Saf', 'Rab I', 'Rab II', 'Jum I', 'Jum II', 'Raj', 'Sha', 'Ram', 'Shaw', 'Dhu Q', 'Dhu H'];
const few = (name: string) => name.replace(/[\u2009\u200a]/g, '').replace(/ (الاول|الأول|الأولى)$/, ' ۱').replace(/ (الثانی|الثاني|الآخرة)$/, ' ۲');

/** The days off of the year a day is in, over the months of the main calendar. A year of the panchang can have thirteen. */
export function holidayYear(mine: Pick<CalendarEvent, 'date' | 'recurring'>[], day: string, s: DateSettings): HolidayYear {
  const d = parseISODateString(day), c = s.primaryCalendar, language = languageOf(s);
  if (c === 'gregorian') {
    const y = d.getFullYear(), name = (m: number, how: 'narrow' | 'short' | 'long') => new Date(y, m, 1).toLocaleDateString('en-US', { month: how });
    return { year: `${y}`, language: 'english', at: d.getMonth(), months: holidayMonths(mine, y).map((off, m) => ({ off, narrow: name(m, 'narrow'), short: name(m, 'short'), long: name(m, 'long') })) };
  }
  // Where a month begins with its dark half, the first days of the year's first month still count to the year before.
  let y = yearOf(d, c, s), next = findMonth(c, y + 1, 1, s);
  if (dayNumber(d) >= dayNumber(next)) next = findMonth(c, ++y + 1, 1, s);
  const starts = monthsOfYear(s as Parameters<typeof monthsOfYear>[0], y), digits = numeralsOf(language);
  const split = starts.map((first, i): YearMonth => {
    // The middle of a month is in it, whatever its first day is called.
    const last = addDays(starts[i + 1] ?? next, -1), mid = addDays(first, 12), long = monthIn(mid, s), off = holidaysBetween(mine, toISODateString(first), toISODateString(last)).size;
    if (c === 'hijri') { const { month } = hijriOf(mid, s); return { off, long, narrow: convertNumber(month, digits), short: language === 'english' ? HIJRI[month - 1] : few(long) }; }
    const { month, isAdhik } = panchangOf(mid, s).masa;
    return { off, long, narrow: isAdhik ? (language === 'hindi' ? 'अ' : 'A') : convertNumber(month, digits), short: isAdhik ? long.split(' ')[0] : language === 'english' ? long.slice(0, 5) : long };
  });
  // An extra month can stand inside its namesake, whose two halves are one month here.
  const months: YearMonth[] = [], place = split.map((m) => { const same = months.find((x) => x.long === m.long); if (same) same.off += m.off; else months.push(m); return months.indexOf(same ?? m); });
  return { year: convertNumber(y, digits), language, months, at: place[starts.filter((first) => dayNumber(first) <= dayNumber(d)).length - 1] };
}
