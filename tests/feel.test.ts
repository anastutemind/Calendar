import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sameOccasion } from '../src/utils/sameOccasion';
import { occasions } from '../src/utils/upcoming';
import { describeDay, keyDays } from '../src/utils/monthView';
import { readSettings } from '../src/utils/settings';
import { fitDesign } from '../src/designs/fit';
import { otherScript } from '../src/designs/words';
import type { CalendarEvent } from '../src/types';

const off = (title: string, date: string): CalendarEvent => ({ id: title, title, date, holiday: true, recurring: 'none', calendarType: 'gregorian', color: '#d9545c' });
const s = readSettings({ enabledCalendars: ['gregorian', 'hijri'] });

test('one occasion under two names is known as one', () => {
  for (const [a, b] of [['Good Friday', 'Good Friday'], ['Id-Ul-Fitr (Ramzan Id)', 'Eid al-Fitr'], ['Id-Ul-Zuha (Bakri Id)', 'Eid al-Adha'], ['Dussehra (Vijaya Dashmi)', 'Dussehra'], ['Diwali (Deepavali)', 'Diwali'],
    ['Dr. Babasaheb Ambedkar Birth Anniversary', 'Ambedkar Jayanti'], ['New Year', "New Year's Day"], ['Christmas Day', 'Christmas'], ['May Day', 'Labour Day'], ['Gudi Padava', 'Gudi Padwa'], ['Republic Day', 'Republic Day']]) assert.ok(sameOccasion(a, b), `${a} = ${b}`);
  for (const [a, b] of [['Christmas Eve', 'Christmas'], ['Ganesh Chaturthi (2nd Day)', 'Ganesh Chaturthi'], ["New Year's Eve", "New Year's Day"], ['Good Friday', 'Easter'], ['Dentist', 'Republic Day'], ['Day', 'The day'], ['Holika Dahan', 'Holi']]) assert.ok(!sameOccasion(a, b), `${a} is not ${b}`);
});

test('a holiday from a list and the day the app knows are shown once', () => {
  const list = occasions(new Date(2027, 2, 1), new Date(2027, 3, 1), [off('Good Friday', '2027-03-26'), off('Id-Ul-Fitr (Ramzan Id)', '2027-03-10')], s).filter((o) => !o.regular);
  assert.equal(list.filter((o) => o.name === 'Good Friday').length, 1);
  assert.equal(list.find((o) => o.name === 'Good Friday')?.also, 'gregorian');
  assert.ok(list.some((o) => o.name === 'Easter'));
  const day = describeDay(new Date(2027, 2, 26), [off('Good Friday', '2027-03-26')], s);
  assert.deepEqual(keyDays(day, ['gregorian', 'hijri'], s).map((k) => k.name), []);
  assert.deepEqual(keyDays({ ...day, events: [] }, ['gregorian'], s).map((k) => k.name), ['Good Friday']);
});

test('no script shows that is not in use', () => {
  const with_ = (o: object) => otherScript(readSettings(o));
  assert.equal(with_({ enabledCalendars: ['gregorian'] }), null);
  const h = readSettings({ enabledCalendars: ['gregorian', 'hijri'] });
  assert.equal(otherScript({ ...h, hijriSettings: { ...h.hijriSettings, language: 'urdu' } }), 'urdu');
  assert.equal(otherScript({ ...h, hijriSettings: { ...h.hijriSettings, language: 'english' } }), null);
});

test('the top of the month stands still while months are turned', () => {
  for (const design of ['matter', 'wall', 'tiles'] as const) for (const height of [640, 760, 844, 908]) {
    const heads = [4, 5, 6].map((weeks) => fitDesign(design, { height, width: 412, weeks, tall: false, bar: 44, others: true }).head);
    assert.equal(new Set(heads).size, 1, `${design} at ${height}: ${heads}`);
  }
});

test('Hindi figures come from a typeface that draws them in Hindi', () => {
  const css = readFileSync('src/fonts.css', 'utf8'), tokens = readFileSync('src/designs/tokens.css', 'utf8');
  const covers = (family: string) => css.split('@font-face').filter((f) => f.includes(`'${family}'`)).some((f) => /U\+0966-096F|U\+0900-097F/.test(f));
  // Rozha One has English figures where the Hindi ones belong.
  assert.equal(covers('Rozha Hindi'), false);
  assert.equal(covers('Hindi Digits'), true);
  for (const stack of tokens.match(/--(?:title|font): '[^;]+/g) ?? []) assert.ok([...stack.matchAll(/'([^']+)'/g)].some((m) => covers(m[1])), stack);
});
