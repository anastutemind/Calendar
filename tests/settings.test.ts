import test from 'node:test';
import assert from 'node:assert/strict';
import { besideWith, defaultSettings, leadWith, readSettings, startingSettings } from '../src/utils/settings';
import { getMoonPhase } from '../src/utils/moonPhase';
import { plainHex, softColor } from '../src/utils/softColor';
import { addDays } from '../src/utils/hijriCalendar';
import { DEFAULT_LOCATION } from '../src/utils/locations';

test('nothing saved, or something unreadable, gives the defaults', () => {
  for (const x of [undefined, null, {}, [], 'x', 4]) assert.deepEqual(readSettings(x), defaultSettings);
});

test('settings from the previous version keep choices and drop unreadable defaults', () => {
  const s = readSettings({
    theme: 'light', primaryCalendar: 'panchang', enabledCalendars: ['gregorian', 'panchang'], hijriAdjustment: 1,
    gregorianSettings: { position: 'center', fontFamily: '"Roboto", sans-serif', fontSize: 70, textColor: '#1f2937', language: 'english' },
    hijriSettings: { textColor: '#ff8800', fontSize: 40 },
    userLocation: { name: 'Bhopal', latitude: 23.25, longitude: 77.4, timezone: 'Asia/Kolkata', timezoneOffset: 5.5 },
  });
  assert.equal(s.theme, 'light');
  assert.equal(s.primaryCalendar, 'panchang');
  assert.equal(s.hijriAdjustment, 1);
  assert.equal(s.userLocation.name, 'Bhopal');
  assert.equal(s.gregorianSettings.textColor, '');
  assert.equal(s.gregorianSettings.fontSize, defaultSettings.gregorianSettings.fontSize);
  assert.ok(!('position' in s.gregorianSettings) && !('fontFamily' in s.gregorianSettings));
  assert.deepEqual([s.hijriSettings.textColor, s.hijriSettings.fontSize], ['#ff8800', 40]);
});

test('colours chosen in this version are never dropped, and the leading calendar stays on', () => {
  const s = readSettings({ ...defaultSettings, primaryCalendar: 'hijri', enabledCalendars: ['gregorian'], gregorianSettings: { ...defaultSettings.gregorianSettings, textColor: '#000000' } });
  assert.equal(s.gregorianSettings.textColor, '#000000');
  assert.ok(s.enabledCalendars.includes('hijri'));
});

test('each main moon phase names exactly one evening', () => {
  let last: Record<string, number> = {};
  for (let i = 0; i < 730; i++) {
    const { phase } = getMoonPhase(addDays(new Date(2026, 0, 1), i), DEFAULT_LOCATION);
    if (!['new', 'full', 'first-quarter', 'last-quarter'].includes(phase)) continue;
    if (phase in last) assert.ok([29, 30].includes(i - last[phase]), `${phase} after ${i - last[phase]} days`);
    last = { ...last, [phase]: i };
  }
});

test('cell shape is kept, and settings saved before it existed stay on the tall grid', () => {
  assert.equal(readSettings({ hijriRule: 'local', cellShape: 'square' }).cellShape, 'square');
  assert.equal(readSettings({ hijriRule: 'local' }).cellShape, 'tall');
});

test('one calendar on its own in the earlier version stays on its own', () => {
  const s = readSettings({ hijriRule: 'local', displayMode: 'single', primaryCalendar: 'hijri', enabledCalendars: ['gregorian', 'hijri', 'panchang'] });
  assert.deepEqual(s.enabledCalendars, ['hijri']);
  assert.ok(!('displayMode' in s));
});

test('none, one or both of the others can stand beside the main calendar', () => {
  let s = { ...defaultSettings, primaryCalendar: 'gregorian' as const, enabledCalendars: ['gregorian' as const] };
  const on = (c: 'hijri' | 'panchang' | 'gregorian', x: boolean) => { s = { ...s, ...besideWith(s, c, x) } as typeof s; return s.enabledCalendars as string[]; };
  assert.deepEqual(on('panchang', true), ['gregorian', 'panchang']);
  assert.deepEqual(on('hijri', true), ['gregorian', 'hijri', 'panchang']);
  assert.deepEqual(on('gregorian', false), ['gregorian', 'hijri', 'panchang']);
  assert.deepEqual(on('hijri', false), ['gregorian', 'panchang']);
});

test('changing the main calendar keeps the number on show', () => {
  const s = { ...defaultSettings, primaryCalendar: 'gregorian' as const, enabledCalendars: ['gregorian' as const, 'hijri' as const] };
  assert.deepEqual(leadWith(s, 'hijri'), { primaryCalendar: 'hijri', enabledCalendars: ['gregorian', 'hijri'] });
  assert.deepEqual(leadWith(s, 'panchang'), { primaryCalendar: 'panchang', enabledCalendars: ['hijri', 'panchang'] });
  assert.deepEqual(leadWith({ ...s, enabledCalendars: ['gregorian'] }, 'hijri').enabledCalendars, ['hijri']);
});

test('strong picked colours are calmed for each theme, quiet ones are left alone', () => {
  for (const theme of ['dark', 'light'] as const) {
    for (const hex of ['#00ff00', '#ff0000', '#0000ff']) assert.match(softColor(hex, theme), /^oklch\(0\.\d+ 0\.145 [\d.]+\)$/);
    for (const quiet of ['', '#ffffff', '#8795aa']) assert.equal(softColor(quiet, theme), quiet);
  }
  assert.notEqual(softColor('#00ff00', 'dark'), softColor('#00ff00', 'light'));
});

test('an update keeps the dark, tall look for someone who never saved a setting; a new install starts light, with square days', () => {
  const look = (s: ReturnType<typeof startingSettings>) => [s.theme, s.cellShape];
  assert.deepEqual(look(readSettings(startingSettings(true))), ['dark', 'tall']);
  assert.deepEqual(look(readSettings(startingSettings(false))), ['light', 'square']);
});

test('the grid and the times in each day start hidden, also after an update, and the choice is kept', () => {
  assert.equal(defaultSettings.gridLines, false);
  assert.equal(readSettings({ hijriRule: 'local' }).gridLines, false);
  assert.equal(readSettings({ hijriRule: 'local', gridLines: true }).gridLines, true);
  assert.equal(readSettings({ hijriRule: 'local' }).dayTimes, false);
  assert.equal(readSettings({ hijriRule: 'local', dayTimes: true }).dayTimes, true);
});

test('a softened colour can be written the way Android reads it', () => {
  assert.equal(plainHex('#17589a'), '#17589a'); assert.equal(plainHex(''), '');
  // White, and CSS's own red, as oklch.
  assert.equal(plainHex('oklch(1.000 0.000 0.0)'), '#ffffff'); assert.equal(plainHex('oklch(0.628 0.258 29.2)'), '#ff0000');
});
