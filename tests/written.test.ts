import assert from 'node:assert/strict';
import test from 'node:test';
import { dateIn, dayIn, everyday, isPure, spoken, weekdayName, written, type DateSettings } from '../src/utils/written';
import { describeDay, dayNumberOf, monthNameOf } from '../src/utils/monthView';
import { defaultSettings } from '../src/utils/settings';

const at = (o: Partial<DateSettings>): DateSettings => ({ ...defaultSettings, hijriSettings: { ...defaultSettings.hijriSettings, language: 'urdu' }, panchangSettings: { ...defaultSettings.panchangSettings, language: 'hindi' }, ...o });
const panchang = at({ primaryCalendar: 'panchang', enabledCalendars: ['panchang'] }), hijri = at({ primaryCalendar: 'hijri', enabledCalendars: ['hijri'] }), plain = at({ primaryCalendar: 'gregorian', enabledCalendars: ['gregorian', 'hijri'] });
const year = Array.from({ length: 400 }, (_, i) => new Date(2027, 0, 1 + i));

test('a Gregorian date is written as it always was', () => {
  for (const d of year) for (const o of [{ weekday: 'short', day: 'numeric', month: 'short' }, { weekday: 'long' }, { day: 'numeric', month: 'long', year: 'numeric' }] as const) assert.equal(written(d, plain, o), d.toLocaleDateString('en-US', o));
});
test('with one calendar switched on, no date has an English or Gregorian word in it', () => {
  assert.ok(isPure(panchang) && isPure(hijri) && !isPure(plain));
  for (const s of [panchang, hijri]) for (const d of year) {
    const text = written(d, s, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    assert.ok(!/[A-Za-z0-9]/.test(text), text); assert.equal(everyday(d, s, { day: 'numeric', month: 'short' }), null);
  }
  assert.equal(weekdayName(0, 'long', panchang), 'रविवार'); assert.equal(weekdayName(0, 'long', hijri), 'اتوار');
});
test('a date in a list is the same day as in the month, through repeated and missing tithis and leap months', () => {
  for (const [s, c] of [[panchang, 'panchang'], [hijri, 'hijri']] as const) for (const d of year) {
    const day = describeDay(d, [], s), l = s[`${c}Settings`].language, text = written(d, s, { day: 'numeric', month: 'long' });
    assert.equal(dayIn(d, s), dayNumberOf(day, c, l)); assert.ok(text.includes(monthNameOf(day, c, l)) && text.includes(dayNumberOf(day, c, l)), text);
  }
});
test('beside other calendars the weekday stays English, and the everyday date can follow', () => {
  const s = at({ primaryCalendar: 'panchang', enabledCalendars: ['panchang', 'gregorian'] }), d = new Date(2027, 0, 15);
  assert.equal(weekdayName(5, 'short', s), 'Fri'); assert.equal(everyday(d, s, { day: 'numeric', month: 'short' }), 'Jan 15');
  assert.equal(dateIn(d, s, 'panchang', { day: 'numeric', month: 'long' }), 'पौष शुक्ल ७');
  assert.match(spoken(d, hijri, { day: 'numeric', month: 'long' }), /^\u2068.*\u2069$/);
});
