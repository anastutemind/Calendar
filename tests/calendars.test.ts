import test from 'node:test';
import assert from 'node:assert/strict';
import type { CalendarEvent, UserLocation } from '../src/types';
import { clock, crescent, moonRiseSet, newMoon, riseSet, sunDay, utcOffset } from '../src/utils/astro';
import { addDays, dayNumber, getDaysInHijriMonth, gregorianToHijri, hijriToGregorian } from '../src/utils/hijriCalendar';
import { calculatePanchang, karanaIndex, panchangKeyDay, tithisBetween } from '../src/utils/panchangCalculator';
import { fallsOn, findMonth, monthAround, monthGrid, shiftMonth, spanTitle, toISODateString, type Basis } from '../src/utils/monthView';

const india = (name: string, latitude: number, longitude: number): UserLocation =>
  ({ name, latitude, longitude, timezone: 'Asia/Kolkata', timezoneOffset: 5.5 });
const delhi = india('Delhi', 28.6139, 77.209);
const bhopal = india('Bhopal', 23.2599, 77.4126);
const london: UserLocation = { name: 'London', latitude: 51.5074, longitude: -0.1278, timezone: 'Europe/London', timezoneOffset: 0 };
const basis: Basis = { hijriAdjustment: 0, hijriRule: 'local', monthSystem: 'purnimanta', panchangAdjustment: 0, userLocation: delhi };
const near = (want: number, got: number, by: number, what: string) => assert.ok(Math.abs(want - got) <= by, `${what}: wanted ${want}, got ${got}`);
const day = (y: number, m: number, d: number) => new Date(y, m - 1, d);

test('new moon of 6 February 2027 is within two minutes of 15:56 UTC', () => {
  const k = Math.round((Date.UTC(2027, 1, 6) - newMoon(0)) / (29.530588861 * 86400000));
  near(Date.UTC(2027, 1, 6, 15, 56), newMoon(k), 120000, 'new moon');
});

test('daylight saving moves London clocks but not Indian ones', () => {
  assert.equal(utcOffset(london, Date.UTC(2026, 6, 1)), 1);
  assert.equal(utcOffset(london, Date.UTC(2026, 0, 1)), 0);
  assert.equal(utcOffset(delhi, Date.UTC(2026, 6, 1)), 5.5);
  assert.match(clock(riseSet(day(2026, 6, 21), london).sunrise, london), /^4:4\d AM$/);
  assert.match(clock(riseSet(day(2026, 6, 21), london).sunset, london), /^9:2\d PM$/);
});

test('sun events come in order and vanish where the sun does not set', () => {
  const s = sunDay(day(2026, 12, 25), bhopal);
  const order = [s.astronomical[0], s.nautical[0], s.civil[0], s.sunrise, s.golden[0], s.noon, s.golden[1], s.sunset, s.civil[1], s.nautical[1], s.astronomical[1]] as number[];
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  const tromso = { name: 'Tromso', latitude: 69.65, longitude: 18.96, timezone: 'Europe/Oslo', timezoneOffset: 1 };
  assert.equal(riseSet(day(2026, 6, 21), tromso).sunset, null);
  assert.ok(gregorianToHijri(day(2026, 6, 21), { place: tromso }).day >= 1);
});

// The same evenings, with the same expected values, as Jantri's CrescentTest.
test('crescent agrees with the Jantri app', () => {
  const hyderabad = crescent(day(2027, 2, 7), india('Hyderabad', 17.385, 78.4867))!;
  near(2.717, hyderabad.v, 0.1, 'Odeh V');
  near(7.838, hyderabad.altitude, 0.05, 'altitude');
  assert.equal(hyderabad.band, 'likely');
  assert.equal(crescent(day(2027, 2, 8), india('Hyderabad', 17.385, 78.4867))!.band, 'eye');
  assert.equal(crescent(day(2027, 2, 6), bhopal)!.band, 'none');
  const start = (m: number) => toISODateString(hijriToGregorian(1448, m, 1, { place: bhopal }));
  assert.equal(start(9), '2027-02-08');
  assert.equal(start(10), '2027-03-10');
  assert.equal(start(12), '2027-05-08');
});

test('Umm al-Qura follows the printed Saudi calendar', () => {
  assert.equal(toISODateString(hijriToGregorian(1447, 9, 1, { rule: 'umalqura' })), '2026-02-18');
  assert.equal(toISODateString(hijriToGregorian(1447, 12, 1, { rule: 'umalqura' })), '2026-05-18');
});

test('Hijri dates run without gaps and convert back, under every rule and adjustment', () => {
  for (const rule of ['local', 'umalqura'] as const) for (const adjustment of [-2, 0, 3] as const) {
    const o = { rule, adjustment, place: bhopal };
    let before = gregorianToHijri(day(2025, 1, 1), o);
    for (let i = 1; i < 1200; i++) {
      const d = addDays(day(2025, 1, 1), i), h = gregorianToHijri(d, o);
      assert.ok(h.day === before.day + 1 || h.day === 1, `gap at ${d.toDateString()}`);
      assert.equal(dayNumber(hijriToGregorian(h.year, h.month, h.day, o)), dayNumber(d));
      if (h.day === 1) assert.ok([29, 30].includes(getDaysInHijriMonth(h.year, h.month, o)), `length ${h.year}/${h.month}`);
      before = h;
    }
  }
});

test('2026 has an extra Jyeshtha from 17 May to 15 June', () => {
  for (const system of ['purnimanta', 'amanta'] as const) {
    const adhik: string[] = [];
    for (let i = 0; i < 365; i++) {
      const d = addDays(day(2026, 1, 1), i), p = calculatePanchang(d, system, delhi);
      if (p.masa.isAdhik) { assert.equal(p.masa.name, 'Jyeshtha'); adhik.push(toISODateString(d)); }
    }
    assert.deepEqual([adhik[0], adhik[adhik.length - 1]], ['2026-05-17', '2026-06-15']);
  }
});

test('month names, the two month systems and the year change', () => {
  const p = calculatePanchang(day(2026, 3, 3), 'purnimanta', delhi);
  assert.deepEqual([p.masa.name, p.tithi.name, p.samvat], ['Phalguna', 'Purnima', 2082]);
  assert.equal(calculatePanchang(day(2026, 3, 10), 'purnimanta', delhi).masa.name, 'Chaitra');
  assert.equal(calculatePanchang(day(2026, 3, 10), 'amanta', delhi).masa.name, 'Phalguna');
  assert.equal(calculatePanchang(day(2026, 3, 18), 'purnimanta', delhi).samvat, 2082);
  assert.equal(calculatePanchang(day(2026, 3, 20), 'purnimanta', delhi).samvat, 2083);
});

test('a lunar day that misses every sunrise still gets its observance', () => {
  const d = day(2026, 3, 19), p = calculatePanchang(d, 'purnimanta', delhi);
  assert.equal(p.tithi.name, 'Amavasya');
  assert.deepEqual([p.skipped?.number, p.skipped?.paksha], [1, 'shukla']);
  assert.equal(panchangKeyDay(p, d, delhi), 'Gudi Padwa, Ugadi');
});

test('Diwali falls once a year, on the expected dates', () => {
  const found: string[] = [];
  for (let i = 0; i < 1096; i++) {
    const d = addDays(day(2024, 1, 1), i);
    if (panchangKeyDay(calculatePanchang(d, 'purnimanta', delhi), d, delhi) === 'Diwali') found.push(toISODateString(d));
  }
  assert.deepEqual(found, ['2024-10-31', '2025-10-20', '2026-11-08']);
});

test('karanas: four fixed, seven repeating', () => {
  const names = Array.from({ length: 60 }, (_, i) => karanaIndex(i * 6 + 1));
  assert.equal(names[0], 10);
  assert.deepEqual(names.slice(57), [7, 8, 9]);
  for (let i = 1; i < 57; i++) assert.equal(names[i], (i - 1) % 7);
});

test('tithis join end to end and last 19 to 27 hours', () => {
  const from = Date.UTC(2026, 10, 1), spans = tithisBetween(from, from + 30 * 86400000);
  assert.ok(spans[0].from <= from && spans[0].to > from);
  for (const [i, s] of spans.entries()) {
    near(23, (s.to - s.from) / 3600000, 4, s.name);
    if (i) assert.equal(s.from, spans[i - 1].to);
  }
});

test('the moon rises about when the sun sets at full moon', () => {
  const s = riseSet(day(2026, 3, 3), delhi);
  near(0, (moonRiseSet(s.start, delhi).rise! - s.sunset!) / 60000, 30, 'minutes apart');
});

test('stepping through months visits every day once, in each calendar', () => {
  for (const calendar of ['gregorian', 'hijri', 'panchang'] as const) {
    let at = day(2026, 1, 10), end = monthAround(at, calendar, basis).last;
    for (let i = 0; i < 20; i++) {
      const next = shiftMonth(at, calendar, 1, basis), span = monthAround(next, calendar, basis);
      assert.equal(dayNumber(span.first), dayNumber(end) + 1);
      assert.equal(dayNumber(shiftMonth(next, calendar, -1, basis)), dayNumber(monthAround(at, calendar, basis).first));
      at = next; end = span.last;
    }
  }
});

test('month grids start on the chosen weekday and hold whole weeks', () => {
  for (const calendar of ['gregorian', 'hijri', 'panchang'] as const) for (const first of [0, 1, 6] as const) {
    const g = monthGrid(day(2026, 12, 25), calendar, first, [], basis);
    assert.equal(g.days.length % 7, 0);
    assert.equal(g.days[0].dayOfWeek, first);
  }
});

test('picking a month by name lands inside it', () => {
  for (let m = 1; m <= 12; m++) {
    const p = calculatePanchang(addDays(findMonth('panchang', 2083, m, basis), 0), 'purnimanta', delhi);
    assert.equal(p.masa.month, m);
    assert.equal(gregorianToHijri(findMonth('hijri', 1448, m, basis), { place: delhi }).month, m);
  }
});

test('months of far-off years are found too', () => {
  for (const year of [1250, 1366, 1600]) for (const m of [1, 9, 12]) {
    const h = gregorianToHijri(findMonth('hijri', year, m, basis), { place: delhi });
    assert.deepEqual([h.year, h.month, h.day], [year, m, 1]);
  }
  for (const year of [1890, 2004, 2250]) for (const m of [2, 7, 10]) {
    const p = calculatePanchang(findMonth('panchang', year, m, basis), 'purnimanta', delhi);
    assert.deepEqual([p.samvat, p.masa.month], [year, m]);
  }
});

test('titles name every month in view', () => {
  const span = monthAround(day(2026, 12, 25), 'gregorian', basis);
  assert.deepEqual(spanTitle(span, 'hijri', 'english', 'full', basis), { months: 'Jumada al-Thani – Rajab', year: '1448' });
  assert.equal(spanTitle(span, 'panchang', 'english', 'full', basis).months, 'Margashirsha – Pausha');
});

test('events repeat by their own calendar, never before they begin', () => {
  const make = (date: string, recurring: CalendarEvent['recurring'], calendarType: CalendarEvent['calendarType']): CalendarEvent =>
    ({ id: '1', title: 't', date, recurring, calendarType });
  assert.ok(!fallsOn(make('2026-06-10', 'weekly', 'gregorian'), day(2026, 6, 3), basis));
  assert.ok(fallsOn(make('2026-06-10', 'weekly', 'gregorian'), day(2026, 6, 17), basis));
  assert.ok(fallsOn(make('2026-01-31', 'monthly', 'gregorian'), day(2026, 2, 28), basis));
  const eid = make('2026-03-21', 'yearly', 'hijri'); // 1 Shawwal 1447 in Delhi
  assert.ok(fallsOn(eid, day(2027, 3, 10), basis));
  assert.ok(!fallsOn(eid, day(2027, 3, 21), basis));
  const purnima = make('2026-03-03', 'yearly', 'panchang');
  let hits = 0;
  for (let i = 1; i <= 400; i++) if (fallsOn(purnima, addDays(day(2026, 3, 3), i), basis)) hits++;
  assert.equal(hits, 1);
});
