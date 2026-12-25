import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultSettings, readSettings } from '../src/utils/settings';
import { getMoonPhase } from '../src/utils/moonPhase';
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
  assert.ok(!('position' in s.gregorianSettings));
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
