import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { defaultSettings } from '../src/utils/settings';
import { readsAt, widgetData } from '../src/utils/widgetData';
import { dayNumberOf, describeDay } from '../src/utils/monthView';
import { convertNumber, numeralsOf } from '../src/utils/numberSystems';
import type { CalendarEvent, LanguageOption } from '../src/types';

const today = new Date(2026, 11, 27);
const event = (o: Partial<CalendarEvent>): CalendarEvent => ({ id: String(o.title), title: '', date: '2026-12-27', calendarType: 'gregorian', recurrence: 'none', color: '#17589a', ...o } as CalendarEvent);
const events = [event({ title: 'Dentist', date: '2026-12-27', time: '18:30' }), event({ title: "Sara's birthday", date: '2027-01-14', emoji: '🎂', color: '#b0418a' }), event({ title: 'Goa holiday', date: '2026-12-30', holiday: true })];
const settings = { ...defaultSettings, enabledCalendars: ['gregorian', 'hijri', 'panchang'] } as typeof defaultSettings;

test('the widgets are given every day from before the month to half a year ahead', () => {
  const t0 = performance.now(), data = widgetData(today, events, settings), took = performance.now() - t0;
  assert.ok(data.days[0].date < '2026-12-01' && data.days.at(-1)!.date > '2027-05-01');
  data.days.forEach((d, i) => { if (i) assert.equal(new Date(d.date).getTime() - new Date(data.days[i - 1].date).getTime(), 86_400_000); });
  assert.ok(took < 5000, `${took} ms`);
  assert.equal(data.sky.length, 46);
  assert.ok(data.sky.flat().every((c) => /^#[0-9a-f]{6}$/.test(c)));
});

test('a widget can wear the other of light and dark than the app, in colours made for it', () => {
  const [light, dark] = (['light', 'dark'] as const).map((theme) => widgetData(today, events, { ...settings, weekdayColorMode: 'text', theme, design: 'tide' }, 60));
  assert.equal(light.design, 'tide');
  let seen = 0;
  light.days.forEach((d, i) => {
    const n = dark.days[i];
    for (const x of [d, ...d.events]) for (const c of [x.color, x.other]) assert.match(c ?? '', /^(#[0-9a-f]{6})?$/, 'a colour Android can read');
    if (d.color) { seen += 1; assert.equal(d.other, n.color); assert.equal(n.other, d.color); }
    d.events.forEach((e, k) => { if (e.color) { seen += 1; assert.equal(e.other, n.events[k].color); assert.equal(n.events[k].other, e.color); } });
  });
  assert.ok(seen > 3);
});

test('each date turns when its calendar turns', () => {
  for (const d of widgetData(today, events, settings, 60).days) {
    assert.equal(d.reads.length, 3);
    const [g, h, p] = d.reads;
    assert.equal(g.at.length, 1);
    assert.deepEqual(h.at.map((r) => r.from), [0, d.sunset]);
    assert.notEqual(h.at[0].number, h.at[1].number);
    assert.equal(p.at[0].from, 0);
    p.at.forEach((r, i) => assert.ok(!i || (r.from > p.at[i - 1].from && r.from <= 1440)));
    assert.ok(d.sunrise > 240 && d.sunrise < 500 && d.sunset > 960 && d.sunset < 1200, `${d.date} ${d.sunrise} ${d.sunset}`);
    assert.equal(d.sun.length, 25);
    assert.ok(d.sun[12] > 20 && d.sun[0] < -30);
  }
});

test('a month on the home screen gives every day the date the app gives it', () => {
  const days = widgetData(today, events, settings).days; let turned = 0;
  for (const d of days) for (const r of d.reads) {
    const [y, m, n] = d.date.split('-').map(Number), shown = dayNumberOf(describeDay(new Date(y, m - 1, n), events, settings), r.calendar, r.language);
    assert.equal(r.day, shown, `${d.date} ${r.calendar}`);
    if (r.day !== r.at[0].number) turned++;
  }
  // A lunar day often turns between midnight and sunrise, which is why the two are kept apart.
  assert.ok(turned > 20, String(turned));
});

test('a widget knows the year of every date, and which calendar a marked day belongs to', () => {
  const days = widgetData(today, events, settings, 60).days, at = days.find((d) => d.date === '2027-01-02')!;
  assert.deepEqual(at.reads.map((r) => r.at[0].year), ['2027', '1448', '2083'].map((y, i) => dayNumberOfYear(y, at.reads[i].language)));
  for (const d of days) for (const e of d.events) assert.ok(e.mine || e.calendar, `${d.date} ${e.title}`);
});
const dayNumberOfYear = (y: string, language: LanguageOption) => convertNumber(Number(y), numeralsOf(language));

test('events and holidays reach the widgets', () => {
  const at = (date: string) => widgetData(today, events, settings, 60).days.find((d) => d.date === date)!;
  assert.deepEqual(at('2026-12-27').events.filter((e) => e.mine).map((e) => [e.title, e.at]), [['Dentist', 1110]]);
  assert.ok(at('2026-12-30').events.some((e) => e.title === 'Goa holiday' && e.holiday));
  assert.equal(at('2027-01-14').events[0].icon, '🎂');
  // What the drawing test on Android reads.
  if (process.env.WIDGET_TABLES) {
    mkdirSync(process.env.WIDGET_TABLES, { recursive: true });
    for (const theme of ['light', 'dark'] as const) writeFileSync(`${process.env.WIDGET_TABLES}/${theme}.json`, JSON.stringify(widgetData(today, events, { ...settings, theme })));
    writeFileSync(`${process.env.WIDGET_TABLES}/hijri.json`, JSON.stringify(widgetData(today, events, { ...settings, primaryCalendar: 'hijri', theme: 'light' })));
    writeFileSync(`${process.env.WIDGET_TABLES}/panchang.json`, JSON.stringify(widgetData(today, events, { ...settings, primaryCalendar: 'panchang', enabledCalendars: ['panchang'], panchangSettings: { ...settings.panchangSettings, language: 'hindi' }, theme: 'light' }, 60)));
    writeFileSync(`${process.env.WIDGET_TABLES}/hijri-alone.json`, JSON.stringify(widgetData(today, events, { ...settings, primaryCalendar: 'hijri', enabledCalendars: ['hijri'], hijriSettings: { ...settings.hijriSettings, language: 'urdu' }, theme: 'light' }, 60)));
  }
});

test('a calendar page reads what the sky reads, before and after sunset', () => {
  const noon = readsAt(new Date(2026, 11, 27, 12), 'hijri', settings), night = readsAt(new Date(2026, 11, 27, 22), 'hijri', settings), next = readsAt(new Date(2026, 11, 28, 12), 'hijri', settings);
  assert.notEqual(noon.number, night.number);
  assert.equal(night.number, next.number);
  assert.equal(readsAt(new Date(2026, 11, 27, 22), 'gregorian', settings).number, '27');
});
