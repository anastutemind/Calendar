import assert from 'node:assert/strict';
import { test } from 'node:test';
import { defaultSettings } from '../src/utils/settings';
import { clock, sunDay } from '../src/utils/astro';
import { comingPhases } from '../src/utils/moonPhase';
import { dawnsAndDusks, daylight, hoursAndMinutes, howFar, nextInSky, placeInYear, skyTimes } from '../src/utils/dayFacts';

const panaji = { ...defaultSettings.userLocation, name: 'Panaji', latitude: 15.4909, longitude: 73.8278, timezone: 'Asia/Kolkata', timezoneOffset: 5.5 };

test('a day knows its place in the year, and its week by the Thursday rule', () => {
  assert.deepEqual(placeInYear(new Date(2026, 11, 29)), { day: 363, of: 365, week: 53 });
  assert.deepEqual(placeInYear(new Date(2027, 0, 1)), { day: 1, of: 365, week: 53 });
  assert.deepEqual(placeInYear(new Date(2027, 0, 4)), { day: 4, of: 365, week: 1 });
  assert.deepEqual(placeInYear(new Date(2028, 11, 31)), { day: 366, of: 366, week: 52 });
  assert.equal(placeInYear(new Date(2024, 11, 30)).week, 1);
});

test('distances and lengths read as words', () => {
  const t = new Date(2026, 11, 29);
  assert.deepEqual([-3, -1, 0, 1, 3].map((n) => howFar(new Date(2026, 11, 29 + n), t)), ['3 days ago', 'Yesterday', 'Today', 'Tomorrow', 'In 3 days']);
  assert.deepEqual([0, 59, 60, 673].map((m) => hoursAndMinutes(m * 60_000)), ['0 min', '59 min', '1 h', '11 h 13 min']);
});

test('days grow after the December solstice and shrink after the June one', () => {
  const winter = daylight(new Date(2026, 11, 29), panaji)!, summer = daylight(new Date(2026, 6, 20), panaji)!;
  assert.equal(hoursAndMinutes(winter.length), '11 h 13 min');
  assert.match(winter.change, /longer/); assert.match(summer.change, /shorter/);
  assert.equal(daylight(new Date(2026, 5, 21), { ...panaji, latitude: 78.2, longitude: 15.6 }), null);
});

test('late on 29 December the moon rises next, and after it the moon sets last', () => {
  const at = (iso: string) => nextInSky(new Date(iso).getTime(), panaji)!;
  const moon = at('2026-12-29T22:39:00+05:30');
  assert.equal(moon.name, 'Moonrise'); assert.equal(clock(moon.at, panaji), '11:42 PM');
  assert.equal(at('2026-12-29T23:50:00+05:30').name, 'Sunrise');
  assert.equal(at('2026-12-29T12:00:00+05:30').name, 'Sunset');
});

test('the four times of a day are short, and a day without a moonrise says so', () => {
  assert.deepEqual(skyTimes(new Date(2026, 11, 29), panaji).map((t) => `${t.name} ${t.text}`), ['Sunrise 7:00a', 'Sunset 6:13p', 'Moonrise 11:42p', `Moonset ${skyTimes(new Date(2026, 11, 29), panaji)[3].text}`]);
  const month = Array.from({ length: 31 }, (_, i) => skyTimes(new Date(2026, 11, i + 1), panaji));
  assert.ok(month.flat().every((t) => /^(\d{1,2}:\d\d[ap]|—)$/.test(t.text)));
  assert.equal(month.filter((t) => t[2].text === '—').length, 1);
});

test('the moons shown are the next four phases, in turn, never one already past', () => {
  const order = ['new', 'first-quarter', 'full', 'last-quarter'];
  for (let i = 0; i < 400; i += 3) {
    const from = new Date(2026, 11, 29 + i), next = comingPhases(from, panaji);
    assert.equal(next.length, 4);
    assert.ok(next[0].date >= from, `${from.toDateString()} shows ${next[0].date.toDateString()}`);
    next.slice(1).forEach((p, k) => assert.equal(order.indexOf(p.moon.phase), (order.indexOf(next[k].moon.phase) + 1) % 4, from.toDateString()));
  }
});

test('every dawn and dusk is named, in order, and one that never comes says so', () => {
  const say = (d: Date, place: typeof panaji) => dawnsAndDusks(sunDay(d, place), place).map((r) => `${r.name} ${r.dawn} ${r.dusk}`);
  assert.deepEqual(say(new Date(2026, 11, 29), panaji), [
    'Astronomical 5:43 AM 7:30 PM', 'Nautical 6:10 AM 7:03 PM', 'Civil 6:37 AM 6:37 PM', 'Sunrise and sunset 7:00 AM 6:13 PM',
  ]);
  const london = { ...panaji, name: 'London', latitude: 51.5074, longitude: -0.1278, timezone: 'Europe/London', timezoneOffset: 0 };
  assert.equal(say(new Date(2027, 5, 21), london)[0], 'Astronomical — —');
});
