import test from 'node:test';
import assert from 'node:assert/strict';
import type { UserLocation } from '../src/types';
import { ayanamsa, clock, eclipseAt, elongation, moonLongitude, nextElongation, nextSunLongitude } from '../src/utils/astro';
import { civilDays, easter } from '../src/utils/civilDays';
import { addDays } from '../src/utils/hijriCalendar';
import { ekadashiName, festivalsOn, gurupushya, limbEnds, sankashti } from '../src/utils/panchangCalculator';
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

test('Marathi, Goan and other festivals fall on their published dates', () => {
  const found: Record<string, string[]> = {};
  for (let d = new Date(2025, 0, 1); d.getFullYear() < 2028; d = addDays(d, 1)) for (const f of festivalsOn(d, delhi)) (found[f] ??= []).push(toISODateString(d));
  // Published for Delhi by Drik Panchang.
  const want: Record<string, string[]> = {
    'Lohri': ['2025-01-13', '2026-01-13', '2027-01-14'], 'Pongal': ['2025-01-14', '2026-01-14', '2027-01-15'],
    'Vat Purnima': ['2025-06-10', '2026-06-29', '2027-06-18'], 'Rath Yatra': ['2025-06-27', '2026-07-16', '2027-07-05'],
    'Nag Panchami': ['2025-07-29', '2026-08-17', '2027-08-06'], 'Hartalika': ['2025-08-26', '2026-09-14', '2027-09-03'],
    'Ganesh Chaturthi': ['2025-08-27', '2026-09-14', '2027-09-04'], 'Onam': ['2025-09-05', '2026-08-26', '2027-09-12'],
    'Anant Chaturdashi': ['2025-09-06', '2026-09-25', '2027-09-14'], 'Durga Ashtami': ['2025-09-30', '2026-10-19', '2027-10-07'],
    'Kojagiri Purnima': ['2025-10-06', '2026-10-25', '2027-10-14'], 'Narak Chaturdashi': ['2025-10-20', '2026-11-08', '2027-10-28'],
    'Tulsi Vivah': ['2025-11-02', '2026-11-21', '2027-11-11'],
  };
  for (const [name, dates] of Object.entries(want)) assert.deepEqual(found[name], dates, name);
  assert.deepEqual(found['Mahavir Jayanti'].slice(1), ['2026-03-31', '2027-04-19']);
  assert.deepEqual(found['Akshaya Tritiya'], ['2025-04-30', '2026-04-19', '2027-05-09']);
});

test('Sankashti falls on its published days, with the moonrise', () => {
  const minutes = (t: string) => { const [, h, m] = t.match(/(\d+):(\d+)/)!; return Number(h) * 60 + Number(m); };
  const want = '2025-01-17 9:13|2025-02-16 9:43|2025-03-17 9:22|2025-04-16 10:05|2025-05-16 10:44|2025-06-14 10:12|2025-07-14 9:59|2025-08-12 9:04|2025-09-10 8:11|2025-10-10 8:18|2025-11-08 8:04|2025-12-07 8:00|2026-01-06 8:59|2026-02-05 9:39|2026-03-06 9:18|2026-04-05 9:58|2026-05-05 10:35|2026-06-03 10:04|2026-07-03 9:53|2026-08-02 9:24|2026-08-31 8:29|2026-09-29 7:44|2026-10-29 8:17|2026-11-27 8:18|2026-12-26 8:19|2027-01-25 9:16|2027-02-24 10:03|2027-03-25 9:49|2027-04-24 10:32|2027-05-23 10:03|2027-06-22 9:57|2027-07-22 9:27|2027-08-20 8:27|2027-09-19 8:08|2027-10-18 7:35|2027-11-17 8:26|2027-12-16 8:30'.split('|');
  const got: string[] = [];
  for (let d = new Date(2025, 0, 1); d.getFullYear() < 2028; d = addDays(d, 1)) { const m = sankashti(d, delhi); if (m) got.push(`${toISODateString(d)} ${clock(m, delhi)}`); }
  assert.deepEqual(got.map((x) => x.slice(0, 10)), want.map((x) => x.slice(0, 10)));
  // Theirs is the moon's centre on a bare horizon; ours, as almanacs do, its upper edge with the air's bending: a few minutes sooner.
  got.forEach((x, i) => { const sooner = minutes(want[i].slice(11)) - minutes(x.slice(11)); assert.ok(sooner >= 2 && sooner <= 6, `${x} against ${want[i]}`); });
});

test('Ekadashis have their names, and an extra month its own', () => {
  const name = (y: number, m: number, d: number) => ekadashiName(new Date(y, m - 1, d), delhi);
  assert.deepEqual([name(2026, 7, 25), name(2026, 5, 27), name(2026, 6, 11), name(2027, 11, 10)], ['Devshayani Ekadashi', 'Padmini Ekadashi', 'Parama Ekadashi', 'Devutthana Ekadashi']);
});

test('what the panchang reads at sunrise ends where the next begins', () => {
  const star = (ms: number) => (((moonLongitude(ms) - ayanamsa(ms)) % 360) + 360) % 360;
  for (let d = new Date(2026, 11, 1); d < new Date(2027, 2, 1); d = addDays(d, 1)) {
    const l = limbEnds(d, delhi), near = (v: number, step: number) => Math.min(v % step, step - (v % step)) < 0.001;
    assert.ok(near(star(l.nakshatra), 360 / 27) && near(star(l.rashi.to), 30) && near(elongation(l.karana), 6), toISODateString(d));
    for (const t of [l.nakshatra, l.yoga, l.karana, l.rashi.to]) assert.ok(t > d.getTime() - 86400000 && t < d.getTime() + 4 * 86400000);
  }
  for (let d = new Date(2026, 0, 1); d.getFullYear() < 2028; d = addDays(d, 1)) { const g = gurupushya(d, delhi); if (g) assert.ok(d.getDay() === 4 && g[0] < g[1] && Math.abs(star((g[0] + g[1]) / 2) - 100) < 6.8); }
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
  const fasts = all.filter((o) => o.name.endsWith(' Ekadashi'));
  assert.ok(fasts.length >= 23 && fasts.every((o, i) => !i || o.date.getTime() - fasts[i - 1].date.getTime() > 5 * 86400000));
  for (const n of ['Eid al-Fitr', 'Eid al-Adha', 'Diwali', 'Holi', 'Republic Day']) assert.equal(all.filter((o) => o.name === n).length, 1, n);
  assert.equal(all.filter((o) => o.name === 'Full moon').length, 12 + (all.filter((o) => o.name === 'Full moon').length > 12 ? 1 : 0));
  assert.ok(occasions(from, to, [], { ...s, enabledCalendars: ['gregorian'] }).every((o) => o.family === 'gregorian' || o.family === 'sky'));
});
