import assert from 'node:assert/strict';
import test from 'node:test';
import { aloud, called, dated, dateLines, dayAlone, dayAndMonth, dayOfMoment, fullDate, listed, monthOf, shortDay, spokenDay, weekdayHalf, weekdayIn, weekdayOf } from '../src/utils/ownDay';
import { dayIn, monthIn, type DateSettings } from '../src/utils/written';
import { defaultSettings } from '../src/utils/settings';

const at = (o: Partial<DateSettings>): DateSettings => ({ ...defaultSettings, hijriSettings: { ...defaultSettings.hijriSettings, language: 'urdu' }, panchangSettings: { ...defaultSettings.panchangSettings, language: 'hindi' }, ...o });
const english = { hijriSettings: { ...defaultSettings.hijriSettings, language: 'english' as const }, panchangSettings: { ...defaultSettings.panchangSettings, language: 'english' as const } };
const panchang = at({ primaryCalendar: 'panchang', enabledCalendars: ['panchang'] }), hijri = at({ primaryCalendar: 'hijri', enabledCalendars: ['hijri'] });
const year = Array.from({ length: 400 }, (_, i) => new Date(2027, 0, 1 + i)), en = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', o);

test('with Gregorian as the main calendar every line reads as it always did', () => {
  for (const enabledCalendars of [['gregorian'], ['gregorian', 'hijri', 'panchang']] as DateSettings['enabledCalendars'][]) {
    const s = at({ primaryCalendar: 'gregorian', enabledCalendars });
    for (const d of year) {
      const short = en(d, { weekday: 'short', day: 'numeric', month: 'short' });
      assert.equal(aloud(called(d, s)), `${en(d, { weekday: 'long' })} ${d.getDate()} ${en(d, { month: 'long' })}`); assert.equal(aloud(called(d, s, false)), `${en(d, { weekday: 'long' })} ${d.getDate()}`);
      assert.equal(aloud(shortDay(d, s)), `${en(d, { weekday: 'short' })}, ${d.getDate()} ${en(d, { month: 'short' })}`);
      assert.equal(aloud(dated(d, s)), short); assert.equal(aloud(dated(d, s, 'long')), en(d, { weekday: 'long', day: 'numeric', month: 'short' }));
      assert.equal(aloud([dayAndMonth(d, s)]), en(d, { day: 'numeric', month: 'short' })); assert.deepEqual(dateLines(d, s), [en(d, { day: 'numeric', month: 'short' })]);
      assert.equal(monthOf(d, s), en(d, { month: 'long', year: 'numeric' })); assert.equal(fullDate(d, s).text, `${d.getDate()} ${en(d, { month: 'long', year: 'numeric' })}`);
      assert.equal(listed(d, s, true), en(d, { weekday: 'long' })); assert.equal(listed(d, s, false), en(d, { weekday: 'short' }));
      assert.equal(aloud(dayOfMoment(d, s, { day: 'numeric', month: 'short' })), en(d, { day: 'numeric', month: 'short' }));
      assert.equal(spokenDay(d, s), en(d, { weekday: 'long', day: 'numeric', month: 'long' })); assert.equal(spokenDay(d, s, true), en(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
      assert.equal(weekdayOf(d, 'long', s), en(d, { weekday: 'long' })); assert.equal(aloud(weekdayHalf(d, 'long', s)), en(d, { weekday: 'long' }));
    }
    assert.equal(weekdayIn(s), 'english');
  }
});
test('with one other calendar switched on, no line has an English word or a western figure in it', () => {
  for (const s of [panchang, hijri]) for (const d of year) {
    const beside = listed(d, s, true); assert.ok(typeof beside !== 'string');
    const all = [called(d, s), called(d, s, false), dated(d, s), dayAlone(d, s), shortDay(d, s), dayOfMoment(d, s, {}), beside, [fullDate(d, s)]];
    // One language runs on as one piece, so that Urdu is read from right to left throughout.
    for (const words of all) { assert.equal(words.length, 1); assert.ok(!/[A-Za-z0-9]/.test(aloud(words)), aloud(words)); }
    for (const text of [monthOf(d, s), spokenDay(d, s, true), ...dateLines(d, s)]) assert.ok(!/[A-Za-z0-9]/.test(text), text);
    assert.ok(fullDate(d, s).text.includes(monthIn(d, s)) && fullDate(d, s).text.includes(dayIn(d, s)));
  }
});
test('the words are in the order the calendar has them', () => {
  const d = new Date(2027, 0, 15);
  assert.equal(aloud(shortDay(d, panchang)), 'पौष शुक्ल ७'); assert.equal(aloud(dated(d, panchang)), 'शुक्र, पौष शुक्ल ७'); assert.equal(aloud(called(d, panchang)), 'शुक्रवार पौष शुक्ल ७');
  assert.deepEqual(dateLines(d, panchang), ['पौष', 'शुक्ल ७']); assert.equal(monthOf(d, panchang), 'पौष शुक्ल · २०८३'); assert.equal(monthOf(d, panchang, false), 'पौष २०८३');
  assert.match(shortDay(d, hijri)[0].text, /^جمعہ، /);
  const s = at({ ...english, primaryCalendar: 'hijri', enabledCalendars: ['hijri'] });
  for (const x of year) { const lines = dateLines(x, s); assert.ok(lines.length <= 2 && lines.every((l) => l.length <= 14), lines.join('|')); }
});
test('beside other calendars the weekday stays English, and the everyday date is told only where it is switched on', () => {
  const d = new Date(2027, 0, 15), on = at({ primaryCalendar: 'panchang', enabledCalendars: ['panchang', 'gregorian'] }), off = at({ primaryCalendar: 'panchang', enabledCalendars: ['panchang', 'hijri'] });
  assert.deepEqual(called(d, on), [{ text: 'Friday', language: 'english' }, { text: 'पौष शुक्ल ७', language: 'hindi' }]);
  assert.equal(listed(d, on, true), 'Fri, Jan 15'); assert.equal(listed(d, on, false), 'Jan 15');
  assert.deepEqual(listed(d, off, true), [{ text: 'Fri,', language: 'english' }, { text: 'शुक्ल', language: 'hindi' }]);
});
