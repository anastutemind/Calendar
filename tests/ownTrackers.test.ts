import assert from 'node:assert/strict';
import test from 'node:test';
import type { CalendarEvent, Settings, Tracker } from '../src/types';
import { addDays, dayNumber, getDaysInHijriMonth } from '../src/utils/hijriCalendar';
import { fallsOn, findMonth, hijriOf, holdsTithi, panchangOf, parseISODateString, toISODateString } from '../src/utils/monthView';
import { ownCalendar, reckon } from '../src/utils/ownCalendar';
import { defaultSettings } from '../src/utils/settings';
import { anniversary, readTracker, span } from '../src/utils/trackers';

const pure = (c: 'hijri' | 'panchang', o: Partial<Settings> = {}): Settings => ({ ...defaultSettings, primaryCalendar: c, enabledCalendars: [c], ...o });
const hijri = pure('hijri'), panchang = pure('panchang'), day = parseISODateString, iso = toISODateString;
const tracker = (o: Partial<Tracker>): Tracker => ({ id: '1', title: 'x', date: '1986-04-15', kind: 'up', yearly: false, ...o });
const yearly = (date: string, calendarType: 'hijri' | 'panchang', recurring: CalendarEvent['recurring'] = 'yearly'): CalendarEvent => ({ id: '1', title: 'x', date, recurring, calendarType });
/** The day a date comes round on. Saved yearly Panchang events keep the older rule of fallsOn, which misses a passed over first tithi. */
const comesRound = (e: CalendarEvent, d: Date, s: Settings) => { if (e.calendarType !== 'panchang' || e.recurring !== 'yearly') return fallsOn(e, d, s); const a = panchangOf(day(e.date), s); return dayNumber(d) - dayNumber(day(e.date)) >= 300 && holdsTithi(d, a.tithi, s, a.masa.month); };
/** The plain, slow way: looks at every day. */
const walk = (e: CalendarEvent, from: Date, by: 1 | -1, s: Settings) => { for (let i = 0; i < 800; i++) { const d = addDays(from, i * by); if (iso(d) === e.date || comesRound(e, d, s)) return d; } throw new Error(`${e.date} never comes round from ${iso(from)}`); };

test('beside the Gregorian calendar a tracker reads as it always did', () => {
  const today = new Date(2027, 0, 3);
  for (const s of [defaultSettings, { ...defaultSettings, enabledCalendars: ['gregorian'] }, pure('hijri', { enabledCalendars: ['gregorian', 'hijri'] }), pure('panchang', { enabledCalendars: ['gregorian', 'panchang'] })] as Settings[]) {
    assert.equal(ownCalendar(s), null);
    for (let i = 0; i < 60; i++) for (const o of [{ kind: 'up' }, { kind: 'down' }, { kind: 'down', yearly: true }] as const) {
      const t = tracker({ date: iso(addDays(today, 200 - i * 311)), ...o });
      assert.deepEqual(readTracker(t, today, s), readTracker(t, today));
    }
  }
  assert.deepEqual(span(day('1990-03-31'), new Date(2026, 11, 26)), { years: 36, months: 8, days: 26 });
  assert.equal(iso(anniversary(day('2024-02-29'), new Date(2027, 0, 3))), '2027-02-28');
  const r = readTracker(tracker({ kind: 'down', date: '2027-01-15' }), today);
  assert.deepEqual(r, { value: '12', unit: 'days left', line: 'Friday, January 15, 2027', note: '1 week and 5 days', part: null });
});

test('a Hijri tracker counts Hijri years, and day 30 is kept on the last day of a shorter month', () => {
  for (const rule of ['local', 'umalqura'] as const) {
    const s = pure('hijri', { hijriRule: rule }); let short = 0;
    for (let i = 0; i < 260; i++) {
      const date = addDays(new Date(1984, 1, 3), i * 53), today = addDays(new Date(2026, 10, 1), i * 3), a = hijriOf(date, s), t = hijriOf(today, s), r = reckon(date, today, 'hijri', s), n = hijriOf(r.next, s), last = getDaysInHijriMonth(n.year, n.month, { rule, place: s.userLocation });
      assert.equal(n.month, a.month); assert.equal(n.day, Math.min(a.day, last)); if (a.day > last) short++;
      assert.ok(r.next >= today && r.before < today && hijriOf(r.before, s).year === n.year - 1);
      assert.ok(r.months < 12 && r.days >= 0 && r.days < 30);
      // Put together again, the years, months and days end at today.
      const at = a.year * 12 + a.month - 1 + r.years * 12 + r.months, opens = findMonth('hijri', Math.floor(at / 12), (at % 12) + 1, s), long = getDaysInHijriMonth(Math.floor(at / 12), (at % 12) + 1, { rule, place: s.userLocation });
      assert.equal(iso(addDays(opens, Math.min(a.day, long) - 1 + r.days)), iso(today));
      assert.equal(n.year - a.year - (iso(r.next) === iso(today) ? 0 : 1), r.years); assert.ok(t.year >= a.year);
      assert.equal(iso(r.next), iso(walk(yearly(iso(date), 'hijri'), today, 1, s)));
    }
    assert.ok(short > 0);
  }
});

test('a Panchang tracker comes round on its lunar day, year after year', () => {
  const seen = { adhik: 0, repeated: 0, skipped: 0 };
  for (const monthSystem of ['purnimanta', 'amanta'] as const) {
    const s = pure('panchang', { monthSystem });
    for (let i = 0; i < 150; i++) {
      const date = addDays(new Date(2022, 0, 1), i * 11), e = yearly(iso(date), 'panchang'), today = addDays(new Date(2026, 9, 1), i * 9);
      if (today < date) continue;
      const r = reckon(date, today, 'panchang', s), a = panchangOf(date, s), n = panchangOf(r.next, s), text = `${iso(date)} ${iso(today)} ${monthSystem}`;
      if (a.masa.isAdhik) seen.adhik++;
      if (panchangOf(addDays(r.next, 1), s).repeated) seen.repeated++;
      assert.equal(iso(r.next), iso(walk(e, today, 1, s)), text);
      assert.equal(iso(r.before), iso(walk(e, addDays(r.next, -1), -1, s)), text);
      if (n.tithi.name === a.tithi.name && n.tithi.paksha === a.tithi.paksha) assert.ok(n.masa.month === a.masa.month && !n.masa.isAdhik && !n.repeated, text);
      else { seen.skipped++; assert.ok(n.skipped?.number === a.tithi.number && n.skipped.paksha === a.tithi.paksha, text); }
      // Years, then whole lunar months, then days.
      const year = walk(e, today, -1, s), month = walk(yearly(iso(date), 'panchang', 'monthly'), today, -1, s);
      let months = 0; for (let d = month; dayNumber(d) > dayNumber(year); d = walk(yearly(iso(date), 'panchang', 'monthly'), addDays(d, -1), -1, s)) months++;
      assert.deepEqual([r.months, r.days], [months, dayNumber(today) - dayNumber(month)], text);
      let years = 0; for (let d = year; dayNumber(d) > dayNumber(date); d = walk(e, addDays(d, -1), -1, s)) years++;
      assert.equal(r.years, years, text);
    }
  }
  assert.ok(seen.adhik > 0 && seen.repeated > 0 && seen.skipped > 0, JSON.stringify(seen));
});

test('a Panchang anniversary comes exactly once in every year, in leap years and where its tithi is passed over', () => {
  let passed = 0;
  for (const monthSystem of ['purnimanta', 'amanta'] as const) {
    const s = pure('panchang', { monthSystem }), from = new Date(2026, 3, 20), dates = Array.from({ length: 384 }, (_, i) => addDays(from, i));
    for (const date of dates) {
      const e = yearly(iso(date), 'panchang'); let at = date;
      for (let y = 0; y < 3; y++) {
        // Found through the tracker, and made sure of day by day where the half of a month begins.
        const next = reckon(date, addDays(at, 1), 'panchang', s).next, gap = dayNumber(next) - dayNumber(at), a = panchangOf(date, s);
        assert.ok(gap > 320 && gap < 400, `${iso(date)} ${iso(at)} ${iso(next)} ${monthSystem}`); assert.ok(comesRound(e, next, s));
        if (a.tithi.number === 1) { assert.equal(iso(walk(e, addDays(at, 1), 1, s)), iso(next)); if (panchangOf(next, s).skipped) passed++; }
        at = next;
      }
    }
  }
  assert.ok(passed > 0);
});

test('what began in the leap month of 2026 is kept in the ordinary Jyeshtha from the next year on', () => {
  const date = '2026-05-25', a = panchangOf(day(date), panchang); assert.ok(a.masa.isAdhik);
  const next = reckon(day(date), day('2026-06-01'), 'panchang', panchang).next, n = panchangOf(next, panchang);
  assert.equal(next.getFullYear(), 2027); assert.deepEqual([n.masa.month, n.masa.isAdhik, n.tithi.name], [a.masa.month, false, a.tithi.name]);
  assert.equal(readTracker(tracker({ date }), next, panchang).line, '1 year');
});

test('on the day itself, before it and long after it', () => {
  for (const s of [hijri, panchang]) {
    const today = new Date(2027, 0, 3), r = readTracker(tracker({}), today, s);
    assert.match(r.line, /^4[012] years(, \d+ months?)?(, \d+ days?)?$/); assert.match(r.note, /^14,873 days in all\. Next anniversary /); assert.ok(r.part! >= 0 && r.part! <= 1);
    assert.equal(r.date, undefined);
    assert.equal(readTracker(tracker({ date: '2027-01-03' }), today, s).line, '0 days');
    const down = readTracker(tracker({ kind: 'down', date: '2027-01-15' }), today, s);
    assert.equal(down.value, '12'); assert.equal(iso(down.date!), '2027-01-15'); assert.ok(!/[A-Za-z0-9]/.test(down.line), down.line);
    const own = reckon(day('1986-04-15'), today, s.primaryCalendar as 'hijri', s), again = readTracker(tracker({ kind: 'down', yearly: true }), today, s);
    assert.equal(iso(again.date!), iso(own.next)); assert.equal(readTracker(tracker({}), own.next, s).note.endsWith('Next anniversary today'), true);
    assert.equal(readTracker(tracker({ kind: 'down', yearly: true }), own.next, s).value, 'Today');
  }
});
