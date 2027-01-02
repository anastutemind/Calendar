import assert from 'node:assert/strict';
import test from 'node:test';
import { isValidElement, type ReactNode } from 'react';
import { halfAlone, itemOf, under } from '../src/designs/inner';
import { monthsOfYear, printMonth, type Shown } from '../src/print/pages';
import type { CalendarEvent, Settings } from '../src/types';
import { dueAlerts } from '../src/utils/alerts';
import { addDays } from '../src/utils/hijriCalendar';
import { holidaysLeft, holidayMonths, lastOfYear } from '../src/utils/holidays';
import { holidayYear } from '../src/utils/holidayYear';
import { describeDay, toISODateString, yearOf } from '../src/utils/monthView';
import { defaultSettings } from '../src/utils/settings';
import { widgetData } from '../src/utils/widgetData';
import { dayIn, monthIn, written } from '../src/utils/written';

const at = (o: Partial<Settings>): Settings => ({ ...defaultSettings, hijriSettings: { ...defaultSettings.hijriSettings, language: 'urdu' }, panchangSettings: { ...defaultSettings.panchangSettings, language: 'hindi' }, ...o });
const plain = at({ primaryCalendar: 'gregorian', enabledCalendars: ['gregorian', 'hijri'] }), panchang = at({ primaryCalendar: 'panchang', enabledCalendars: ['panchang'] }), hijri = at({ primaryCalendar: 'hijri', enabledCalendars: ['hijri'] }), both = at({ primaryCalendar: 'panchang', enabledCalendars: ['panchang', 'gregorian'] });
const today = new Date(2027, 0, 3), year = Array.from({ length: 400 }, (_, i) => new Date(2027, 0, 1 + i)), en = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', o);
const text = (n: ReactNode): string => (Array.isArray(n) ? n.map(text).join('') : isValidElement<{ children?: ReactNode }>(n) ? text(n.props.children) : typeof n === 'string' || typeof n === 'number' ? String(n) : '');
const event = (o: Partial<CalendarEvent>): CalendarEvent => ({ id: String(o.title), title: '', date: '2027-01-26', calendarType: 'gregorian', recurring: 'none', ...o });
const off = (date: string, title: string, recurring: 'none' | 'yearly' = 'none') => event({ date, title, recurring, holiday: true });
const mine = [off('2026-01-26', 'Republic Day', 'yearly'), off('2027-03-10', 'Eid'), off('2027-03-22', 'Holi'), off('2027-04-07', 'Padwa'), off('2026-08-15', 'Independence Day', 'yearly'), off('2027-10-29', 'Diwali'), off('2026-12-19', 'Liberation', 'yearly'), off('2026-12-25', 'Christmas', 'yearly')];
const occasion = (date: Date) => ({ date, name: 'Republic Day', family: 'yours' as const, regular: false, event: mine[0] });

test('with the Gregorian calendar leading, a line of the events says what it always said', () => {
  for (const d of year) for (const long of [false, true]) {
    const i = itemOf(occasion(d), plain, today, () => undefined, { long, away: 'In 3 days' });
    assert.equal(i.sub, en(d, { weekday: long ? 'long' : 'short' })); assert.equal(i.number, String(d.getDate()));
    assert.equal(i.say, `Republic Day, ${en(d, { weekday: 'long', day: 'numeric', month: 'long' })}, day off, In 3 days`);
  }
  const letters = at({ primaryCalendar: 'gregorian', enabledCalendars: ['gregorian'], gregorianSettings: { ...defaultSettings.gregorianSettings, language: 'hindi' } });
  for (const d of year) assert.equal(written(d, letters, { weekday: 'long', day: 'numeric', month: 'long' }), en(d, { weekday: 'long', day: 'numeric', month: 'long' }));
});
test('with one other calendar, a line of the events has no Gregorian word or figure', () => {
  for (const s of [panchang, hijri]) for (const d of year) for (const long of [false, true]) {
    const i = itemOf(occasion(d), s, today, () => undefined, { long });
    assert.ok(text(i.sub) && !/[A-Za-z0-9]/.test(text(i.sub)), text(i.sub)); assert.equal(i.number, dayIn(d, s));
    assert.ok(!/[A-Za-z0-9]/.test(i.say.replace('Republic Day, ', '').replace(', day off', '')), i.say);
  }
  assert.equal(text(halfAlone(new Date(2027, 0, 15), panchang)), 'शुक्ल पक्ष'); assert.equal(halfAlone(new Date(2027, 0, 15), hijri), null);
});
test('the everyday date stays small beside another calendar for as long as it is switched on', () => {
  assert.deepEqual(under(new Date(2027, 0, 15), both), { text: 'Jan 15', language: 'english' }); assert.deepEqual(under(new Date(2027, 0, 15), both, true), { text: 'Fri, Jan 15', language: 'english' });
  assert.equal(halfAlone(new Date(2027, 0, 15), both), null);
});

test('the days off left are counted to the end of the main calendar’s year', () => {
  assert.deepEqual(holidaysLeft(mine, '2027-01-03', toISODateString(lastOfYear(today, plain))), holidaysLeft(mine, '2027-01-03')); assert.equal(holidaysLeft(mine, '2027-01-03').left, 8);
  for (const s of [panchang, hijri]) {
    const last = lastOfYear(today, s), c = s.primaryCalendar; assert.equal(yearOf(last, c, s), yearOf(today, c, s)); assert.equal(yearOf(addDays(last, 1), c, s), yearOf(today, c, s) + 1);
  }
  // Vikram Samvat 2083 ends the day before Gudi Padwa, 7 April 2027.
  assert.equal(toISODateString(lastOfYear(today, panchang)), '2027-04-06'); assert.equal(holidaysLeft(mine, '2027-01-03', '2027-04-06').left, 3);
  assert.equal(holidaysLeft([mine[6]], '2027-12-20', '2028-04-01').left, 0); assert.equal(holidaysLeft([mine[0]], '2027-12-20', '2028-04-01').left, 1);
});
test('the picture of the year’s days off has the months of the main calendar, and every holiday in its own', () => {
  const g = holidayYear(mine, '2027-01-26', plain);
  assert.equal(g.year, '2027'); assert.equal(g.at, 0); assert.deepEqual(g.months.map((m) => m.off), holidayMonths(mine, 2027)); assert.deepEqual(g.months.slice(0, 2).map((m) => [m.narrow, m.short, m.long]), [['J', 'Jan', 'January'], ['F', 'Feb', 'February']]);
  for (const s of [panchang, hijri, at({ ...panchang, monthSystem: 'amanta' })]) for (const day of ['2026-04-02', '2026-06-01', '2027-01-26', '2027-03-25', '2027-04-07', '2027-06-05', '2027-06-08']) {
    const y = holidayYear(mine, day, s), d = new Date(`${day}T00:00`);
    assert.ok(y.months.length === 12 || y.months.length === 13); assert.equal(y.months[y.at].long, monthIn(d, s), `${day} ${s.primaryCalendar} ${s.monthSystem}`);
    assert.ok(!/[A-Za-z0-9]/.test([y.year, ...y.months.flatMap((m) => [m.narrow, m.short, m.long])].join('')));
    assert.ok(holidayYear([off(day, 'x')], day, s).months[y.at].off === 1); assert.equal(holidayYear([off(day, 'x')], day, s).months.reduce((n, m) => n + m.off, 0), 1);
  }
  for (const s of [panchang, at({ ...panchang, monthSystem: 'amanta' })]) { const own = holidayYear([], '2026-06-01', s).months.map((m) => m.long); assert.equal(own.length, 13); assert.equal(own[12], 'फाल्गुन'); }
  const long = holidayYear(mine, '2026-06-01', panchang); assert.equal(long.months.length, 13); assert.equal(long.months.filter((m) => m.long.startsWith('अधिक')).length, 1);
});

test('an alert names the day in the main calendar, and is the same alert in any of them', () => {
  const list = [event({ id: 'a', title: 'Dinner', date: '2027-01-26', time: '19:00', alerts: [0, 1440, 7 * 1440] }), event({ id: 'b', title: 'Fair', date: '2027-02-10', alerts: [2 * 1440] })];
  const g = dueAlerts(list, today, plain), day = new Date(2027, 0, 26);
  assert.equal(g[0].text, `${en(day, { weekday: 'long', day: 'numeric', month: 'long' })} at 7:00 PM`); assert.ok(g.some((a) => a.text === `${en(new Date(2027, 1, 10), { weekday: 'long', day: 'numeric', month: 'long' })}, in 2 days`));
  for (const s of [panchang, hijri]) {
    const own = dueAlerts(list, today, s);
    assert.deepEqual(own.map((a) => ({ ...a, text: '' })), g.map((a) => ({ ...a, text: '' })), 'only the words change');
    assert.ok(own[0].text.includes(written(day, s, { weekday: 'long', day: 'numeric', month: 'long' }))); assert.ok(!/[A-Za-z]/.test(own[0].text.replace(' at 7:00 PM', '')), own[0].text);
  }
});

test('a widget is given the words of the main calendar only where it is not the Gregorian one', () => {
  const g = widgetData(today, mine, plain, 40); assert.ok(!('weekdays' in g) && g.days.every((d) => !('said' in d)));
  for (const s of [panchang, hijri]) {
    const w = widgetData(today, [], s, 60); assert.equal(w.weekdays!.full.length, 7);
    for (const d of w.days) { const on = new Date(`${d.date}T00:00`); assert.equal(d.said!.date, written(on, s, { day: 'numeric', month: 'long' })); assert.ok(!/[A-Za-z0-9]/.test(Object.values(d.said!).join('') + w.weekdays!.short.join(''))); }
  }
  assert.ok(!('weekdays' in widgetData(today, [], both, 40)));
});

const shown = (main: Shown['main'], beside: Shown['beside'] = []): Shown => ({ main, beside, events: true, holidays: true, festivals: [], icons: false, starts: true, spans: true, colors: 'none', english: false, moon: false, list: true, sunTimes: false, moonTimes: false });
test('a printed month has the weekdays of its only calendar, and the name of its file has its month', () => {
  const page = (s: Settings, p: Shown, d: Date) => printMonth(d, 0, s, mine, p);
  const g = page(plain, shown('gregorian'), today); assert.deepEqual(g.weekdays.map((w) => w.name).sort(), ['Fri', 'Mon', 'Sat', 'Sun', 'Thu', 'Tue', 'Wed']); assert.equal(g.key, '2027-01'); assert.equal(g.weekdaysIn, 'english');
  for (const s of [panchang, hijri]) {
    const m = page(s, shown(s.primaryCalendar), today), words = [m.title, m.year, ...m.weekdays.map((w) => w.name), ...m.days.flatMap((d) => [d.number, ...d.others.map((o) => o.text)])];
    assert.ok(!/[A-Za-z0-9]/.test(words.join('')), words.join(' ')); assert.equal(m.spans.length, 0);
    assert.equal(page(s, shown(s.primaryCalendar, ['gregorian']), today).weekdaysIn, 'english');
    const settings = { ...s }, keys = monthsOfYear(settings, yearOf(new Date(2026, 5, 1), s.primaryCalendar, s)).map((d) => page(s, shown(s.primaryCalendar), d).key);
    assert.equal(new Set(keys).size, keys.length, keys.join()); assert.ok(keys.every((k) => k.startsWith(keys[0].slice(0, 4)) && /^\d{4}-\d{2}[ab]?$/.test(k)), keys.join());
  }
  assert.ok(describeDay(today, mine, plain).events.length === 0);
});
