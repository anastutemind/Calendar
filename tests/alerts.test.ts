import test from 'node:test';
import assert from 'node:assert/strict';
import type { CalendarEvent } from '../src/types';
import { byTime, dueAlerts, nextEvent } from '../src/utils/alerts';
import { defaultSettings } from '../src/utils/settings';

const event = (u: Partial<CalendarEvent>): CalendarEvent => ({ id: 'a', title: 'Dinner', date: '2026-12-29', recurring: 'none', calendarType: 'gregorian', ...u });
const now = new Date(2026, 11, 27, 20, 0);
const at = (e: Partial<CalendarEvent>) => dueAlerts([event(e)], now, defaultSettings).map((a) => `${a.at} ${a.text}`);

test('an event with a time is announced before and at it, in words that fit the moment', () => {
  assert.deepEqual(at({ time: '19:00', alerts: [0, 10, 60, 1440] }), [
    '2026-12-28T19:00 Tomorrow at 7:00 PM', '2026-12-29T18:00 In 1 hour, at 7:00 PM', '2026-12-29T18:50 In 10 minutes, at 7:00 PM', '2026-12-29T19:00 Now, 7:00 PM',
  ]);
});
test('an event without a time is announced at nine', () => {
  assert.deepEqual(at({ alerts: [0, 1440] }), ['2026-12-28T09:00 Tomorrow', '2026-12-29T09:00 Today']);
});
test('a lead that crosses midnight falls on the day before', () => assert.deepEqual(at({ time: '00:05', alerts: [10] }), ['2026-12-28T23:55 In 10 minutes, at 12:05 AM']));
test('what is past, or not asked for, is left out', () => {
  assert.deepEqual(at({ date: '2026-12-27', alerts: [0] }), []);
  assert.deepEqual(at({}), []);
});
test('repeating events are announced each time, by their own calendar', () => {
  assert.equal(at({ date: '2026-01-04', recurring: 'weekly', alerts: [0] }).length, 57);
  const hijri = dueAlerts([event({ date: '2026-03-20', recurring: 'yearly', calendarType: 'hijri', alerts: [0] })], now, defaultSettings);
  assert.equal(hijri.length, 1);
  assert.match(hijri[0].at, /^2027-03-(09|10|11)T09:00$/);
});
test('every alert has its own id', () => {
  const ids = dueAlerts([event({ recurring: 'weekly', alerts: [0, 1440] })], now, defaultSettings).map((a) => a.id);
  assert.equal(new Set(ids).size, ids.length);
});
test('the next event is the soonest, today included', () => {
  const list = [event({ id: 'x', date: '2027-01-09' }), event({ id: 'y', date: '2020-01-01', recurring: 'yearly' }), event({ id: 'z', date: '2026-12-01' })];
  const next = nextEvent(list, new Date(2026, 11, 27), defaultSettings)!;
  assert.equal(next.event.id, 'y'); assert.equal(next.days, 5);
  assert.equal(nextEvent([event({ date: '2026-12-27' })], new Date(2026, 11, 27), defaultSettings)!.days, 0);
  assert.equal(nextEvent([list[2]], new Date(2026, 11, 27), defaultSettings), null);
});
test('all-day events come before timed ones', () => assert.deepEqual([event({ time: '18:00' }), event({ time: '09:30' }), event({})].sort(byTime).map((e) => e.time), [undefined, '09:30', '18:00']));
