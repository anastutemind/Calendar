import type { LanguageOption } from '../types';
import { pakshaName, panchangOf } from './monthView';
import { dateIn, dayIn, everyday, inLine, languageOf, monthIn, weekdayLanguage, weekdayName, written, yearIn, type DateSettings } from './written';

/*
 * How the Day pages and the lines about a chosen day write a date. Each comes as its words with the language of each, as the weekday can be
 * in another one than the date. With Gregorian as the main calendar every one of them is written as it always was.
 */
export interface Word { text: string; language: LanguageOption }
type How = 'short' | 'long';

const inEnglish = (d: Date, o: Intl.DateTimeFormatOptions): Word[] => [{ text: d.toLocaleDateString('en-US', o), language: 'english' }];
/** Words of one language become one piece, so that Urdu runs on from right to left. */
const joined = (words: Word[]) => words.reduce<Word[]>((all, w) => { const last = all[all.length - 1]; return last?.language === w.language ? [...all.slice(0, -1), { ...w, text: `${last.text} ${w.text}` }] : [...all, w]; }, []);
const comma = (w: Word): Word => ({ ...w, text: `${w.text}${w.language === 'urdu' || w.language === 'arabic' ? '،' : ','}` });
const plain = (s: DateSettings) => s.primaryCalendar === 'gregorian';
const half = (d: Date, s: DateSettings) => pakshaName(panchangOf(d, s).tithi.paksha, languageOf(s));

/** The weekday by itself, and the language it is in. */
export const weekdayIn = (s: DateSettings): LanguageOption => (plain(s) ? 'english' : weekdayLanguage(s));
export const weekdayOf = (d: Date, how: How, s: DateSettings) => (plain(s) ? inEnglish(d, { weekday: how })[0].text : weekdayName(d.getDay(), how, s));
const weekday = (d: Date, how: How, s: DateSettings): Word => ({ text: weekdayOf(d, how, s), language: weekdayIn(s) });
/** A line for a list that has the day's number already: the weekday, and the half where the calendar has two of them. */
export const weekdayHalf = (d: Date, how: How, s: DateSettings): Word[] => (s.primaryCalendar === 'panchang' ? joined([comma(weekday(d, how, s)), { text: half(d, s), language: languageOf(s) }]) : [weekday(d, how, s)]);

/** What a day is called at the head of a page: "Sunday 3 January", "रविवार पौष कृष्ण १०". Under the month its name is left out. */
export function called(d: Date, s: DateSettings, month = true): Word[] {
  if (plain(s)) return [{ text: `${d.toLocaleDateString('en-US', { weekday: 'long' })} ${d.getDate()}${month ? ` ${d.toLocaleDateString('en-US', { month: 'long' })}` : ''}`, language: 'english' }];
  return joined([weekday(d, 'long', s), { text: dateIn(d, s, s.primaryCalendar, { day: 'numeric', month: month ? 'long' : undefined }), language: languageOf(s) }]);
}
/** The day, month and year beside a weekday that is written large. */
export const fullDate = (d: Date, s: DateSettings): Word => (plain(s) ? { text: `${dayIn(d, s)} ${monthOf(d, s)}`, language: languageOf(s) } : { text: written(d, s, { day: 'numeric', month: 'long', year: 'numeric' }), language: languageOf(s) });
/** The month and year beside a day's number that is drawn large. `halved` adds the half of a lunar month, where the number does not show it. */
export function monthOf(d: Date, s: DateSettings, halved = true, year = true): string {
  if (plain(s)) return inEnglish(d, { month: 'long', year: year ? 'numeric' : undefined })[0].text;
  const two = halved && s.primaryCalendar === 'panchang', name = `${monthIn(d, s)}${two ? ` ${half(d, s)}` : ''}`;
  return year ? `${name}${two ? (languageOf(s) === 'english' ? ', ' : ' · ') : ' '}${yearIn(d, s)}` : name;
}

/** "Mon, 22 Mar". A lunar date is long already, and goes without its weekday. */
export function shortDay(d: Date, s: DateSettings): Word[] {
  if (plain(s)) return [{ text: `${d.toLocaleDateString('en-US', { weekday: 'short' })}, ${d.getDate()} ${d.toLocaleDateString('en-US', { month: 'short' })}`, language: 'english' }];
  return s.primaryCalendar === 'panchang' ? [dayAndMonth(d, s)] : dated(d, s);
}
/** "Fri, Jan 15", or with the whole weekday in Gregorian, as there is room for it there. */
export function dated(d: Date, s: DateSettings, how: How = 'short'): Word[] {
  return plain(s) ? inEnglish(d, { weekday: how, day: 'numeric', month: 'short' }) : joined([comma(weekday(d, 'short', s)), dayAndMonth(d, s)]);
}
/** The same without the month, where that stands over it already. */
export const dayAlone = (d: Date, s: DateSettings): Word[] => joined([comma(weekday(d, 'short', s)), { text: dateIn(d, s, s.primaryCalendar, { day: 'numeric' }), language: languageOf(s) }]);
export const dayAndMonth = (d: Date, s: DateSettings): Word => (plain(s) ? inEnglish(d, { day: 'numeric', month: 'short' })[0] : { text: written(d, s, { day: 'numeric', month: 'short' }), language: languageOf(s) });
/** The same on two lines, for a narrow place: "मार्गशीर्ष" and "कृष्ण १४", "24 Jumada" and "al-Thani". Urdu and Arabic take little width and stay whole. */
export function dateLines(d: Date, s: DateSettings): string[] {
  const { text, language } = dayAndMonth(d, s);
  if (s.primaryCalendar === 'panchang') return [monthIn(d, s), dateIn(d, s, 'panchang', { day: 'numeric' })];
  return s.primaryCalendar === 'hijri' && language === 'english' ? text.split(/ (?=al-)/) : [text];
}

/**
 * The day of a moment that lies between two sunrises or sunsets, such as the end of a tithi at 3 in the morning. A lunar date would name
 * the day that has not begun yet, so where another calendar than the Gregorian one leads, it is told by its weekday.
 */
export const dayOfMoment = (d: Date, s: DateSettings, o: Intl.DateTimeFormatOptions, how: How = 'short'): Word[] => (plain(s) ? inEnglish(d, o) : [weekday(d, how, s)]);

/** What stands by the number of a day in a list under the month: the everyday date where that calendar is on, and otherwise the weekday. */
export function listed(d: Date, s: DateSettings, long: boolean): string | Word[] {
  if (plain(s)) return weekdayOf(d, long ? 'long' : 'short', s);
  return everyday(d, s, { weekday: long ? 'short' : undefined, day: 'numeric', month: 'short' }) ?? (long ? weekdayHalf(d, s.primaryCalendar === 'panchang' ? 'short' : 'long', s) : [weekday(d, 'short', s)]);
}

/** For a label that is read aloud. */
export const aloud = (words: Word[]) => words.map((w) => inLine(w.text, w.language)).join(' ');
/** The whole date, as a label says it: "Friday, January 15". */
export const spokenDay = (d: Date, s: DateSettings, year = false) => aloud(plain(s) ? inEnglish(d, { weekday: 'long', day: 'numeric', month: 'long', ...(year && { year: 'numeric' }) })
  : joined([comma(weekday(d, 'long', s)), { text: written(d, s, { day: 'numeric', month: 'long', ...(year && { year: 'numeric' }) }), language: languageOf(s) }]));
