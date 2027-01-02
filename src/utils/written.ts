import type { CalendarType, LanguageOption, Settings } from '../types';
import { convertNumber, monthName, numeralsOf, weekdayNames } from './numberSystems';
import { hijriOf, pakshaName, panchangOf } from './monthView';

/*
 * Every date a person reads is written here: in the main calendar, in the language, figures and letters chosen for it.
 * A date of the main calendar Gregorian is written exactly as toLocaleDateString('en-US') writes it.
 */
export type DateSettings = Pick<Settings, 'primaryCalendar' | 'enabledCalendars' | 'gregorianSettings' | 'hijriSettings' | 'panchangSettings' | 'hijriAdjustment' | 'hijriRule' | 'monthSystem' | 'panchangAdjustment' | 'userLocation'>;
/** Which parts of a date are written. They are the same words as for toLocaleDateString. */
export interface Parts { weekday?: 'short' | 'long' | 'narrow'; day?: 'numeric'; month?: 'short' | 'long'; year?: 'numeric' }

export const languageOf = (s: DateSettings, c: CalendarType = s.primaryCalendar): LanguageOption => s[`${c}Settings`].language;
/** Only the main calendar is switched on. Everything then follows it, the names of the weekdays too. */
export const isPure = (s: Pick<DateSettings, 'primaryCalendar' | 'enabledCalendars'>) => !s.enabledCalendars.some((c) => c !== s.primaryCalendar);
/** The language of the weekdays: that of the only calendar there is, and otherwise the app's own. Beside Gregorian dates, or alone with them, they are English as they always were. */
export const weekdayLanguage = (s: DateSettings): LanguageOption => (isPure(s) && s.primaryCalendar !== 'gregorian' ? languageOf(s) : 'english');
export const weekdayName = (day: number, how: 'short' | 'long' | 'narrow', s: DateSettings) => weekdayNames[weekdayLanguage(s)][how === 'long' ? 'full' : how === 'short' ? 'short' : 'letter'][day];

/** The day's own number in a calendar: the tithi in the panchang. */
export const dayIn = (d: Date, s: DateSettings, c: CalendarType = s.primaryCalendar) => convertNumber(c === 'gregorian' ? d.getDate() : c === 'hijri' ? hijriOf(d, s).day : panchangOf(d, s).tithi.number, numeralsOf(languageOf(s, c)));
/** The month a day is in, such as Rajab, or Adhik Jyeshtha. */
export function monthIn(d: Date, s: DateSettings, c: CalendarType = s.primaryCalendar, how: 'short' | 'long' = 'long'): string {
  const l = languageOf(s, c);
  if (c === 'gregorian') return l === 'english' ? d.toLocaleDateString('en-US', { month: how }) : monthName(c, d.getMonth() + 1, l);
  if (c === 'hijri') return monthName(c, hijriOf(d, s).month, l);
  const { month, isAdhik } = panchangOf(d, s).masa;
  return `${isAdhik ? (l === 'hindi' ? 'अधिक ' : 'Adhik ') : ''}${monthName(c, month, l)}`;
}
export const yearIn = (d: Date, s: DateSettings, c: CalendarType = s.primaryCalendar) => convertNumber(c === 'gregorian' ? d.getFullYear() : c === 'hijri' ? hijriOf(d, s).year : panchangOf(d, s).samvat, numeralsOf(languageOf(s, c)));

/**
 * A date in one calendar: "Fri, Jan 15", "24 Rajab 1448", "शुक्र, पौष शुक्ल ७". The panchang gives the half of the month with the tithi, as
 * the same number comes twice in a month. A tithi that lasts over two days, or is passed over, reads as it does in the month itself.
 */
export function dateIn(d: Date, s: DateSettings, c: CalendarType, o: Parts): string {
  const l = languageOf(s, c);
  if (c === 'gregorian' && l === 'english') return d.toLocaleDateString('en-US', o);
  const words: string[] = [];
  if (o.day && c !== 'panchang') words.push(dayIn(d, s, c));
  if (o.month) words.push(monthIn(d, s, c, o.month));
  if (o.day && c === 'panchang') words.push(pakshaName(panchangOf(d, s).tithi.paksha, l), dayIn(d, s, c));
  if (o.year) words.push(c === 'panchang' && o.day ? `${l === 'english' ? ', ' : ' · '}${yearIn(d, s, c)}` : yearIn(d, s, c));
  const date = words.join(' ').replace(/ (, | · )/, '$1');
  if (!o.weekday) return date;
  const names = weekdayNames[l], day = names[o.weekday === 'long' ? 'full' : o.weekday === 'short' ? 'short' : 'letter'][d.getDay()];
  return date ? `${day}${l === 'urdu' || l === 'arabic' ? '،' : ','} ${date}` : day;
}
/** A date as the person reads their calendar: always the main one. */
export function written(d: Date, s: DateSettings, o: Parts): string {
  // Whatever letters its numbers have in the month, a Gregorian date in words stays as it was.
  if (s.primaryCalendar === 'gregorian') return d.toLocaleDateString('en-US', o);
  // A weekday alone, beside other calendars, stays in the app's own words.
  if (o.weekday && !o.day && !o.month && !o.year) return weekdayName(d.getDay(), o.weekday, s);
  return dateIn(d, s, s.primaryCalendar, o);
}
/** The language its letters are in, for the class that gives them their font. */
export const writtenIn = (s: DateSettings, o: Parts): LanguageOption => (s.primaryCalendar === 'gregorian' ? 'english' : o.weekday && !o.day && !o.month && !o.year ? weekdayLanguage(s) : languageOf(s));
/** The everyday date, to stand beside one of another calendar: only where that calendar is switched on and is not the main one. */
export const everyday = (d: Date, s: DateSettings, o: Parts): string | null => (s.primaryCalendar !== 'gregorian' && s.enabledCalendars.includes('gregorian') ? dateIn(d, s, 'gregorian', o) : null);
/** For a sentence, or a label that is read aloud: Urdu and Arabic keep their own direction inside it. */
export const inLine = (text: string, language: LanguageOption) => (language === 'urdu' || language === 'arabic' ? `\u2068${text}\u2069` : text);
export const spoken = (d: Date, s: DateSettings, o: Parts) => inLine(written(d, s, o), writtenIn(s, o));
