import test from 'node:test';
import assert from 'node:assert/strict';
import { searchLocations, typedCoordinates, DEFAULT_LOCATION } from '../src/utils/locations';
import { readFileSync } from 'node:fs';
import { planImport, readHolidays } from '../src/utils/holidays';
import { readTracker, span } from '../src/utils/trackers';
import { defaultSettings, inEffect, readSettings } from '../src/utils/settings';
import { occasions } from '../src/utils/upcoming';
import { describeDay } from '../src/utils/monthView';
import type { CalendarEvent, Tracker } from '../src/types';

const first = (q: string) => searchLocations(q)[0];

test('towns and cities are found by any usual spelling', () => {
  for (const [typed, name] of [['bhopal', 'Bhopal'], ['BANGALORE', 'Bangalore'], ['panjim', 'Panaji'], ['mapusa', 'Mapusa'], ['margao', 'Margao'], ['london', 'London'], ['sao paulo', 'Sao Paulo'], ['jeddah', 'Jeddah'], ['new del', 'New Delhi']]) {
    assert.equal(first(typed)?.name, name, typed);
  }
  assert.ok(searchLocations('goa').some((p) => p.country.startsWith('Goa')));
  assert.equal(searchLocations('zzzz').length, 0);
  assert.equal(DEFAULT_LOCATION.name, 'New Delhi');
});

test('every place has a usable position and clock', () => {
  for (const q of ['a', 'b', 'k', 'm', 's', 't']) for (const p of searchLocations(q, 400)) {
    assert.ok(Math.abs(p.latitude) <= 90 && Math.abs(p.longitude) <= 180, p.name);
    assert.ok(Number.isFinite(p.timezoneOffset) && Math.abs(p.timezoneOffset) <= 14, `${p.name} ${p.timezoneOffset}`);
    // A clock is within a few hours of the sun, except beside the date line.
    assert.ok(Math.abs(p.longitude / 15 - p.timezoneOffset) < 4 || Math.abs(p.longitude) > 150, `${p.name} ${p.longitude} ${p.timezoneOffset}`);
  }
  assert.deepEqual([typedCoordinates('15.49, 73.83')?.latitude, typedCoordinates('95, 10'), typedCoordinates('goa')], [15.49, null, null]);
});

test('a pasted holiday list is read however the dates are written', () => {
  const { found, missed } = readHolidays('26/01/2027 Republic Day\n1. 19 Dec Goa Liberation Day\n2027-08-15\tIndependence Day\nMarch 22, 2027 (Monday) - Holi\n25-12-27 Christmas\nId-ul-Fitr 10 March\n31 Feb Nothing\nnotes', 2027);
  assert.deepEqual(found.map((h) => `${h.date} ${h.title}`), ['2027-01-26 Republic Day', '2027-12-19 Goa Liberation Day', '2027-08-15 Independence Day', '2027-03-22 Holi', '2027-12-25 Christmas', '2027-03-10 Id-ul-Fitr']);
  assert.deepEqual(missed, ['31 Feb Nothing', 'notes']);
});

const GOA = readFileSync('tests/goa-holidays-2027.csv', 'utf8');
const GOA_PUBLIC = readFileSync('tests/goa-public-holidays-2027.csv', 'utf8');
const saved = (lines: ReturnType<typeof readHolidays>['found'], list?: string): CalendarEvent[] => lines.map((h, i) => ({ ...h, id: `${i}`, list, holiday: true, recurring: 'none', calendarType: 'gregorian' }));

test('a holiday CSV is read whole, names and kinds apart', () => {
  const { found, missed } = readHolidays(GOA, 2026), named = (date: string) => found.filter((h) => h.date === date).map((h) => h.title);
  assert.deepEqual([found.length, missed], [44, []]);
  assert.deepEqual([named('2027-03-25'), named('2027-03-26')], [['Maundy Thursday'], ['Good Friday']]);
  assert.deepEqual(named('2027-08-15'), ['Independence Day', 'Milad-Un-Nabi (Id-e-Milad)']);
  assert.equal(found.find((h) => h.date === '2027-03-10')?.description, 'Public holiday, subject to moon');
  const events = saved(found, 'Goa holidays');
  for (const h of found) assert.ok(describeDay(new Date(`${h.date}T12:00`), events, defaultSettings).events.some((e) => e.holiday && e.title === h.title), h.title);
  assert.equal(describeDay(new Date(2027, 3, 14), events, defaultSettings).events.length, 2);
});

test('the public holidays alone make a list of 18, and pasting them again adds nothing', () => {
  const { found, missed } = readHolidays(GOA_PUBLIC, 2026), events = saved(found, 'Goa holidays');
  assert.deepEqual([found.length, missed], [18, []]);
  assert.ok(found.every((h) => h.description?.startsWith('Public holiday')));
  for (const h of found) assert.ok(describeDay(new Date(`${h.date}T12:00`), events, defaultSettings).events.some((e) => e.holiday && e.title === h.title), h.title);
  const again = planImport(found, events, 'Goa holidays');
  assert.deepEqual([again.fresh.length, again.join.length, again.same], [0, 0, 18]);
});

test('odd CSV lines are reported and the rest still read', () => {
  const { found, missed } = readHolidays('\uFEFFname;date;note\r\n"Holi; second day";22/03/2027;\r\n"The ""big"" day";2027-05-01;Office shut\r\nNo date;;\r\n;2027-01-26;\r\nNever;2027-02-30;\r\nshort', 2027);
  assert.deepEqual(found, [{ title: 'Holi; second day', date: '2027-03-22', description: undefined }, { title: 'The "big" day', date: '2027-05-01', description: 'Office shut' }]);
  assert.deepEqual(missed, ['No date;;', ';2027-01-26;', 'Never;2027-02-30;', 'short']);
});

test('pasting a list twice adds nothing, and holidays without a list join it', () => {
  const { found } = readHolidays(GOA, 2027), again = planImport(found, saved(found, 'Goa holidays'), 'Goa holidays');
  assert.deepEqual([again.fresh.length, again.join.length, again.same], [0, 0, 44]);
  const yearly: CalendarEvent = { id: 'x', title: 'Goa liberation day', date: '2026-12-19', recurring: 'yearly', calendarType: 'gregorian', holiday: true };
  const first = planImport([...found, found[0]], [yearly], 'Goa holidays');
  assert.deepEqual([first.fresh.length, first.join.map((j) => j.id), first.same], [43, ['x'], 1]);
});

test('Good Friday keeps its Friday in a plain list', () => {
  assert.deepEqual(readHolidays('26 March 2027 Good Friday (Friday)\nMonday 22 March Holi', 2027).found.map((h) => h.title), ['Good Friday', 'Holi']);
});

test('trackers count up and down', () => {
  const t = (o: Partial<Tracker>): Tracker => ({ id: '1', title: 'x', date: '1990-03-31', kind: 'up', yearly: false, ...o }), today = new Date(2026, 11, 26);
  assert.deepEqual(span(new Date(1990, 2, 31), today), { years: 36, months: 8, days: 26 });
  assert.equal(readTracker(t({}), today).line, '36 years, 8 months, 26 days');
  assert.equal(readTracker(t({ date: '2026-12-26' }), today).line, '0 days');
  assert.deepEqual([readTracker(t({ kind: 'down', date: '2027-01-01' }), today).value, readTracker(t({ kind: 'down', date: '2026-12-26' }), today).value], ['6', 'Today']);
  assert.equal(readTracker(t({ kind: 'down', yearly: true, date: '2020-12-25' }), today).value, '364');
  assert.equal(readTracker(t({ kind: 'down', date: '2026-12-20' }), today).unit, 'days ago');
  assert.equal(readTracker(t({ date: '2024-02-29' }), new Date(2025, 1, 28)).line, '1 year');
});

test('one switch puts every calendar in English and gives the choice back', () => {
  const s = readSettings({ ...defaultSettings, englishOnly: true, hijriSettings: { ...defaultSettings.hijriSettings, language: 'urdu' } });
  assert.equal(s.hijriSettings.language, 'urdu');
  assert.equal(inEffect(s).hijriSettings.language, 'english');
  assert.equal(inEffect({ ...s, englishOnly: false }).hijriSettings.language, 'urdu');
  assert.equal(defaultSettings.englishOnly, false);
});

test('an own holiday is on its day, and smaller days are in the events list', () => {
  const e: CalendarEvent = { id: '1', title: 'Goa Liberation Day', date: '2026-12-19', recurring: 'yearly', calendarType: 'gregorian', holiday: true };
  assert.ok(describeDay(new Date(2027, 11, 19), [e], defaultSettings).events[0].holiday);
  const names = occasions(new Date(2027, 4, 1), new Date(2027, 5, 1), [e], defaultSettings).map((o) => o.name);
  assert.ok(names.includes("Mother's Day"));
});
