import test from 'node:test';
import assert from 'node:assert/strict';
import { AHEAD, accountOf, againOf, byMoon, canSplit, extraFor, fromGoogle, fromMade, named, nameFor, nearestColor, nextDates, onceEach, partOf, plain, ruleFor, shelvesOf, windowAround, type PhoneCalendar, type PhoneEvent } from '../src/utils/google';
import { dueAlerts } from '../src/utils/alerts';
import { addDays } from '../src/utils/hijriCalendar';
import { describeDay, eventsOn, fallsOn, parseISODateString, toISODateString } from '../src/utils/monthView';
import { occasions } from '../src/utils/upcoming';
import { defaultSettings } from '../src/utils/settings';
import type { CalendarEvent } from '../src/types';

const ours = (x: Partial<CalendarEvent>): CalendarEvent => ({ id: 'a', title: 'Event', date: '2027-01-15', recurring: 'none', calendarType: 'gregorian', ...x });
const phone = (x: Partial<PhoneCalendar>): PhoneCalendar => ({ id: 1, account: 'one@example.com', name: 'one@example.com', color: '#dcae58', write: true, visible: true, owner: 'one@example.com', ...x });
const at = (s: string) => new Date(s).getTime(), day = (s: string) => Date.parse(`${s}T00:00:00Z`);
const theirs = (x: Partial<PhoneEvent>): PhoneEvent => ({ event: 7, begin: at('2027-01-04T11:00'), end: at('2027-01-04T12:00'), allDay: false, title: 'Team review', color: '#2b6fb3', calendar: 1, ...x });
const s = defaultSettings;

test('calendars are listed by a name that means something, and holidays start switched off', () => {
  const one = shelvesOf([phone({}), phone({ id: 2, name: 'Family', owner: 'f@group.calendar.google.com' }), phone({ id: 3, name: 'Holidays in India', owner: 'en.indian#holiday@group.v.calendar.google.com', write: false }), phone({ id: 4, name: 'Birthdays', owner: 'x#contacts@group.v.calendar.google.com', write: false })]);
  assert.deepEqual(one.map((c) => c.name), ['Main calendar', 'Family', 'Holidays in India', 'Birthdays']);
  assert.deepEqual(one.map((c) => c.first), [true, true, false, true]);
  assert.deepEqual(one.map((c) => c.about), [undefined, undefined, 'This app already has them', 'Read only']);
  const two = shelvesOf([phone({}), phone({ id: 2, account: 'two@work.example', name: 'two@work.example', owner: 'two@work.example' })]);
  assert.deepEqual(two.map((c) => c.name), ['one', 'two']);
  assert.equal(new Set(two.map((c) => c.key)).size, 2);
});
test('accounts are told apart in as few words as will do', () => {
  assert.equal(accountOf('a@gmail.com', ['a@gmail.com']), 'Google');
  assert.equal(accountOf('a@gmail.com', ['a@gmail.com', 'b@work.example']), 'gmail.com');
  assert.equal(accountOf('a@gmail.com', ['a@gmail.com', 'b@gmail.com']), 'a@gmail.com');
});

test('an emoji in front of a name goes out and comes back as the picture of the event', () => {
  for (const [emoji, title] of [['🎂', 'Dad’s birthday'], ['❤️', 'Anniversary'], ['✈️', 'Goa'], ['👨‍👩‍👧', 'Family day'], ['🇮🇳', 'Republic Day'], ['🕯️', 'Diwali']]) assert.deepEqual(named(nameFor({ emoji, title })), { emoji, title });
  for (const plainName of ['Lunch', '2 pizzas', '#1 priority', '* star', '🎂', '']) assert.equal(named(plainName).emoji, undefined, plainName);
  assert.equal(named('').title, 'No title');
});
test('the HTML of a note becomes words', () => {
  assert.equal(plain('Hello <b>you</b><br>two &amp; three'), 'Hello you\ntwo & three');
  assert.equal(plain('a < b and c > d'), 'a < b and c > d');
});

/** What Google would make of a rule, for the few kinds that are written here. */
function falls(rule: string, first: string, d: Date): boolean {
  if (rule.includes('\n')) return rule.split('\n').some((r) => falls(r, first, d));
  const p = Object.fromEntries(rule.split(';').map((x) => x.split('='))) as Record<string, string>, from = parseISODateString(first), last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  if (d < from) return false;
  if (p.FREQ === 'WEEKLY') return ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][d.getDay()] === p.BYDAY;
  const by = p.BYMONTHDAY ? Number(p.BYMONTHDAY) : from.getDate(), on = d.getDate() === (by < 0 ? last + 1 + by : by);
  return p.FREQ === 'MONTHLY' ? on && (!p.BYMONTH || d.getMonth() === Number(p.BYMONTH) - 1) : on && d.getMonth() === (p.BYMONTH ? Number(p.BYMONTH) - 1 : from.getMonth());
}
test('Google repeats an event on the very days this app does', () => {
  for (const date of ['2027-01-04', '2027-01-28', '2027-01-30', '2027-01-31', '2028-02-29', '2027-12-31']) for (const recurring of ['weekly', 'monthly', 'yearly'] as const) {
    const e = ours({ date, recurring }), rule = ruleFor(e)!;
    for (let i = 0; i < 1500; i++) { const d = addDays(parseISODateString(date), i); assert.equal(falls(rule, date, d), fallsOn(e, d, s), `${recurring} from ${date} on ${toISODateString(d)}, ${rule}`); }
    assert.equal(againOf(rule), recurring);
  }
  assert.equal(ruleFor(ours({})), null);
});
test('finer ways of coming back stay Google Calendar’s to change', () => {
  for (const r of ['FREQ=DAILY', 'FREQ=WEEKLY;INTERVAL=2;BYDAY=MO', 'FREQ=WEEKLY;BYDAY=MO,WE', 'FREQ=MONTHLY;BYDAY=2TU', 'FREQ=YEARLY;UNTIL=20300101', 'FREQ=WEEKLY;COUNT=4;BYDAY=MO']) assert.equal(againOf(r), 'other', r);
  for (const [r, a] of [['FREQ=WEEKLY;WKST=SU;BYDAY=MO', 'weekly'], ['FREQ=YEARLY;WKST=MO', 'yearly'], ['FREQ=MONTHLY;BYMONTHDAY=4', 'monthly']]) assert.equal(againOf(r), a, r);
});

test('an event that follows the moon is given its next dates, all of them right', () => {
  const today = parseISODateString('2027-01-02');
  for (const calendarType of ['hijri', 'panchang'] as const) for (const recurring of ['monthly', 'yearly'] as const) {
    const e = ours({ date: '2026-03-20', recurring, calendarType }), dates = nextDates(e, today, s), ahead = dates.filter((d) => d >= '2027-01-02');
    assert.equal(ahead.length, AHEAD, `${calendarType} ${recurring}`);
    const all: string[] = [], last = parseISODateString(dates.at(-1)!);
    for (let d = parseISODateString('2026-03-20'); d <= last; d = addDays(d, 1)) if (fallsOn(e, d, s)) all.push(toISODateString(d));
    // None is left out. Where a lunar day stretches over two dates the first of them counts.
    for (const d of all) assert.ok(dates.includes(d) || dates.includes(toISODateString(addDays(parseISODateString(d), -1))), `${calendarType} ${recurring} misses ${d}`);
    for (const d of dates) assert.ok(all.includes(d));
    assert.ok(byMoon(e));
  }
  assert.ok(!byMoon(ours({ recurring: 'weekly', calendarType: 'hijri' })));
});
test('past the dates Google was given, the app goes on by itself and shows nothing twice', () => {
  const rule = { recurring: 'yearly' as const, calendarType: 'hijri' as const, date: '2026-03-20' }, dates = nextDates({ ...rule }, parseISODateString('2027-01-02'), s);
  const seen = dates.slice(0, 2).map((d) => theirs({ begin: day(d), end: day(d) + 864e5, allDay: true, title: 'Eid lunch', dates: dates.join(','), mine: 'k' }));
  const all = fromGoogle(seen, shelvesOf([phone({})]), { k: { event: 7, rule, dates } });
  for (const d of dates.slice(0, 2)) assert.equal(eventsOn(all, parseISODateString(d), s).length, 1, d);
  const later = nextDates({ ...rule }, parseISODateString('2027-01-02'), s, 12).at(-1)!;
  assert.ok(later > dates.at(-1)!); assert.equal(eventsOn(all, parseISODateString(later), s).length, 1);
  assert.equal(canSplit(eventsOn(all, parseISODateString(later), s)[0]), false);
});

test('Google’s events come in with their day, hours and calendar', () => {
  const shelves = shelvesOf([phone({ name: 'Work' })]);
  const [meeting, ...trip] = fromGoogle([theirs({ rule: 'FREQ=WEEKLY;BYDAY=MO', alerted: true }), theirs({ event: 8, begin: day('2027-01-22'), end: day('2027-01-25'), allDay: true, title: '🎈 Goa trip' })], shelves, {});
  assert.equal(meeting.date, '2027-01-04'); assert.equal(meeting.time, '11:00'); assert.equal(meeting.google?.again, 'weekly'); assert.ok(meeting.google?.often); assert.ok(canSplit(meeting));
  assert.deepEqual(trip.map((e) => [e.date, e.time, e.emoji, partOf(e.google!)]), [['2027-01-22', undefined, '🎈', 'Work, day 1 of 3'], ['2027-01-23', undefined, '🎈', 'Work, day 2 of 3'], ['2027-01-24', undefined, '🎈', 'Work, day 3 of 3']]);
  assert.equal(new Set([meeting, ...trip].map((e) => e.id)).size, 4);
  const listed = (from: string) => occasions(parseISODateString(from), parseISODateString('2027-02-01'), trip, s).filter((o) => o.family === 'yours').map((o) => [toISODateString(o.date), o.note]);
  assert.deepEqual(listed('2027-01-02'), [['2027-01-22', 'Work, 3 days']], 'in a list it stands once'); assert.deepEqual(listed('2027-01-23'), [['2027-01-23', 'Work, day 2 of 3']]);
  const late = fromGoogle([theirs({ begin: at('2027-01-04T22:00'), end: at('2027-01-05T00:00') })], shelves, {});
  assert.equal(late.length, 1, 'an event that ends at midnight is not on the next day');
  assert.equal(fromGoogle([theirs({ guests: true })], shelves, {})[0].google?.fixed, 'guests');
  assert.equal(fromGoogle([theirs({})], shelvesOf([phone({ write: false })]), {})[0].google?.fixed, 'calendar');
  assert.equal(fromGoogle([theirs({ calendar: 9 })], shelves, {}).length, 0);
  assert.ok(describeDay(parseISODateString('2027-01-23'), trip, s).events.some((e) => e.title === 'Goa trip'));
});
test('what Google has no place for is found again, also on another phone', () => {
  const x = { k: { event: 7, sync: 'abc', alerts: [60], color: '#123456', given: '#2b6fb3' } };
  assert.equal(extraFor({ event: 99, sync: 'abc' }, x)?.[0], 'k'); assert.equal(extraFor({ event: 7 }, x)?.[0], 'k'); assert.equal(extraFor({ event: 99, mine: 'k' }, x)?.[0], 'k');
  assert.equal(extraFor({ event: 7, sync: 'other' }, x), null);
  const [e] = fromGoogle([theirs({ sync: 'abc' })], shelvesOf([phone({})]), x);
  assert.deepEqual(e.alerts, [60]); assert.equal(e.color, '#123456');
  assert.equal(fromGoogle([theirs({ sync: 'abc', color: '#ff0000' })], shelvesOf([phone({})]), x)[0].color, '#ff0000', 'a colour changed in Google wins');
});
test('this app alerts for its own events in Google, at their new time if they are moved', () => {
  const x = { k: { event: 7, alerts: [60] } }, now = new Date('2027-01-04T08:00'), due = (begin: string) => dueAlerts(fromGoogle([theirs({ mine: 'k', begin: at(begin), end: at(begin) + 36e5 })], shelvesOf([phone({})]), x), now, s);
  assert.equal(due('2027-01-04T11:00')[0].at, '2027-01-04T10:00'); assert.equal(due('2027-01-04T15:00')[0].at, '2027-01-04T14:00');
  assert.equal(dueAlerts(fromGoogle([theirs({ alerted: true })], shelvesOf([phone({})]), {}), now, s).length, 0, 'the others are Google Calendar’s');
});
test('an event made here comes back whole when the sync is stopped', () => {
  const back = fromMade({ event: 7, title: '🎂 Dad’s birthday', note: 'Cake', begin: day('1962-01-14'), allDay: true, rule: 'FREQ=YEARLY', dates: '', mine: 'k', calendar: 1 }, 'k', { event: 7, alerts: [1440] }, '#dcae58');
  assert.deepEqual({ ...back }, { id: 'k', title: 'Dad’s birthday', emoji: '🎂', date: '1962-01-14', time: undefined, recurring: 'yearly', calendarType: 'gregorian', description: 'Cake', color: '#dcae58', imageUrl: undefined, holiday: undefined, list: undefined, alerts: [1440], ring: undefined });
});
test('the list of your own events has each of them once, at its next date', () => {
  const again = (d: string) => theirs({ begin: at(`${d}T07:00`), end: at(`${d}T08:00`), title: 'Yoga', rule: 'FREQ=WEEKLY;BYDAY=MO', mine: 'k' }), x = { k: { event: 7 } };
  const all = [ours({}), ...fromGoogle([again('2026-12-28'), again('2027-01-04'), again('2027-01-11'), theirs({ event: 9 })], shelvesOf([phone({})]), x)];
  assert.deepEqual(onceEach(all, '2027-01-02').map((e) => [e.title, e.date]), [['Event', '2027-01-15'], ['Yoga', '2027-01-04']]); assert.deepEqual(onceEach(all, '2027-02-01').map((e) => e.date), ['2027-01-15', '2027-01-11']);
});
test('a colour goes out as the nearest one Google has', () => {
  const colors = [['1', '#a4bdfc'], ['10', '#51b749'], ['11', '#dc2127']].map(([key, color]) => ({ account: 'one@example.com', key, color }));
  assert.equal(nearestColor('#b3402c', 'one@example.com', colors)?.key, '11'); assert.equal(nearestColor('#2f8a4b', 'one@example.com', colors)?.key, '10');
  assert.equal(nearestColor('#b3402c', 'other@example.com', colors), null);
});
test('the days that are read grow where someone goes to look', () => {
  const today = parseISODateString('2027-01-02'), near = windowAround(today), far = windowAround(today, [parseISODateString('2029-05-01')]);
  assert.ok(near.to < parseISODateString('2029-05-01')); assert.ok(far.to > parseISODateString('2029-07-01')); assert.deepEqual(far.from, near.from);
});
test('the index of a list of events finds the same as asking each of them', () => {
  const list = [ours({}), ours({ id: 'b', recurring: 'weekly' }), ours({ id: 'c', recurring: 'yearly', calendarType: 'hijri' }), ours({ id: 'd', date: '2027-01-22' })];
  for (let i = 0; i < 400; i++) { const d = addDays(parseISODateString('2027-01-01'), i); assert.deepEqual(eventsOn(list, d, s).map((e) => e.id), list.filter((e) => fallsOn(e, d, s)).map((e) => e.id), toISODateString(d)); }
});
