import test from 'node:test';
import assert from 'node:assert/strict';
import type { UserLocation } from '../src/types';
import { eclipseAt, nextElongation, nextSunLongitude } from '../src/utils/astro';
import { civilDays, easter } from '../src/utils/civilDays';
import { addDays } from '../src/utils/hijriCalendar';
import { festivalsOn } from '../src/utils/panchangCalculator';
import { toISODateString } from '../src/utils/monthView';
import { occasions } from '../src/utils/upcoming';
import { defaultSettings } from '../src/utils/settings';

const delhi: UserLocation = { name: 'Delhi', latitude: 28.6139, longitude: 77.209, timezone: 'Asia/Kolkata', timezoneOffset: 5.5 };

test('festivals fall on their published dates', () => {
  const found: Record<string, string[]> = {};
  for (let d = new Date(2025, 0, 1); d.getFullYear() < 2027; d = addDays(d, 1)) for (const f of festivalsOn(d, delhi)) (found[f] ??= []).push(toISODateString(d));
  const want: Record<string, string[]> = {
    'Makar Sankranti': ['2025-01-14', '2026-01-14'], 'Vasant Panchami': ['2025-02-02', '2026-01-23'], 'Maha Shivaratri': ['2025-02-26', '2026-02-15'],
    'Holi': ['2025-03-14', '2026-03-04'], 'Ram Navami': ['2025-04-06', '2026-03-26'], 'Hanuman Jayanti': ['2025-04-12', '2026-04-02'],
    'Buddha Purnima': ['2025-05-12', '2026-05-01'], 'Guru Purnima': ['2025-07-10', '2026-07-29'], 'Raksha Bandhan': ['2025-08-09', '2026-08-28'],
    'Janmashtami': ['2025-08-15', '2026-09-04'], 'Ganesh Chaturthi': ['2025-08-27', '2026-09-14'], 'Navratri begins': ['2025-09-22', '2026-10-11'],
    'Dussehra': ['2025-10-02', '2026-10-20'], 'Karwa Chauth': ['2025-10-10', '2026-10-29'], 'Dhanteras': ['2025-10-18', '2026-11-06'],
    'Govardhan Puja': ['2025-10-22', '2026-11-10'], 'Bhai Dooj': ['2025-10-23', '2026-11-11'], 'Chhath Puja': ['2025-10-27', '2026-11-15'],
    'Guru Nanak Jayanti': ['2025-11-05', '2026-11-24'],
  };
  for (const [name, dates] of Object.entries(want)) assert.deepEqual(found[name], dates, name);
});

test('Holi keeps its date in years when the full moon straddles two evenings', () => {
  const holi = (y: number) => { for (let d = new Date(y, 1, 20); ; d = addDays(d, 1)) if (festivalsOn(d, delhi).includes('Holi')) return toISODateString(d); };
  assert.deepEqual([2023, 2024, 2027].map(holi), ['2023-03-08', '2024-03-25', '2027-03-22']);
});

test('eclipses match the published list', () => {
  const list = (body: 'sun' | 'moon') => {
    const out: string[] = [], angle = body === 'sun' ? 0 : 180;
    for (let t = nextElongation(Date.UTC(2025, 0, 1), angle); t < Date.UTC(2028, 0, 1); t = nextElongation(t + 20 * 86400000, angle)) {
      const e = eclipseAt(t, body, delhi);
      if (e) out.push(`${new Date(e.at).toISOString().slice(0, 10)}${e.seen ? ' seen' : ''}`);
    }
    return out;
  };
  assert.deepEqual(list('moon'), ['2025-03-14', '2025-09-07 seen', '2026-03-03 seen', '2026-08-28']);
  assert.deepEqual(list('sun'), ['2025-03-29', '2025-09-21', '2026-02-17', '2026-08-12', '2027-02-06', '2027-08-02 seen']);
});

test('seasons, Easter and national days', () => {
  assert.ok(Math.abs(nextSunLongitude(Date.UTC(2026, 0, 1), 0) - Date.UTC(2026, 2, 20, 14, 46)) < 180000);
  assert.ok(Math.abs(nextSunLongitude(Date.UTC(2026, 0, 1), 270) - Date.UTC(2026, 11, 21, 20, 50)) < 180000);
  assert.deepEqual([2025, 2026, 2027].map((y) => toISODateString(easter(y))), ['2025-04-20', '2026-04-05', '2027-03-28']);
  assert.deepEqual(civilDays(new Date(2026, 7, 15), delhi), ['Independence Day']);
  assert.deepEqual(civilDays(new Date(2026, 7, 15), { ...delhi, timezone: 'Europe/London' }), []);
});

test('a year ahead is full, in order, and follows the calendars on show', () => {
  const s = { ...defaultSettings, userLocation: delhi, enabledCalendars: ['gregorian', 'hijri', 'panchang'] as const };
  const from = new Date(2026, 11, 26), to = new Date(2027, 11, 26), all = occasions(from, to, [], { ...s, enabledCalendars: [...s.enabledCalendars] });
  assert.ok(all.filter((o) => !o.regular).length > 45, `only ${all.filter((o) => !o.regular).length}`);
  for (let i = 1; i < all.length; i++) assert.ok(all[i].date >= all[i - 1].date);
  const fasts = all.filter((o) => o.name === 'Ekadashi');
  assert.ok(fasts.length >= 23 && fasts.every((o, i) => !i || o.date.getTime() - fasts[i - 1].date.getTime() > 5 * 86400000));
  for (const n of ['Eid al-Fitr', 'Eid al-Adha', 'Diwali', 'Holi', 'Republic Day']) assert.equal(all.filter((o) => o.name === n).length, 1, n);
  assert.equal(all.filter((o) => o.name === 'Full moon').length, 12 + (all.filter((o) => o.name === 'Full moon').length > 12 ? 1 : 0));
  assert.ok(occasions(from, to, [], { ...s, enabledCalendars: ['gregorian'] }).every((o) => o.family === 'gregorian' || o.family === 'sky'));
});
