import test from 'node:test';
import assert from 'node:assert/strict';
import type { CalendarType, LanguageOption } from '../src/types';
import { DESIGNS, defaultSettings } from '../src/utils/settings';
import { convertNumber, monthName, numeralsOf } from '../src/utils/numberSystems';
import { weekdayName } from '../src/utils/written';
import { fitHeading, HEADINGS, headingWidth, lineOf, type Heading, type Ruler } from '../src/designs/fit';

/** As wide as the widest of the typefaces sets them, with the space that Urdu has between words; the year is never counted as narrower than the name. */
const ruler = (language: string): Ruler => {
  const each = language === 'english' ? 0.66 : language === 'hindi' ? 0.56 : 0.6;
  return { wide: (t) => [...t].reduce((n, c) => n + (c === ' ' ? 0.3 + (language === 'urdu' ? 0.18 : 0) : c === '–' ? 0.6 : /\p{M}/u.test(c) ? 0.1 : each), 0), up: () => (language === 'english' ? 0.75 : language === 'urdu' ? 1.83 : 1.08) };
};
const LANGUAGES: Record<CalendarType, LanguageOption[]> = { gregorian: ['english', 'hindi', 'urdu'], hijri: ['english', 'urdu', 'arabic'], panchang: ['english', 'hindi'] };
const YEAR = { gregorian: 2027, hijri: 1448, panchang: 2083 };
const WIDTHS = [360, 412];
/** What stands beside the heading when two more calendars are on. */
const BESIDE = 120;

function every(tell: (h: Heading, name: string) => void) {
  for (const c of Object.keys(LANGUAGES) as CalendarType[]) for (const language of LANGUAGES[c]) for (let m = 1; m <= 12; m++) {
    const digits = (n: number) => convertNumber(n, numeralsOf(language)), name = monthName(c, m, language), next = monthName(c, (m % 12) + 1, language), year = digits(YEAR[c]), two = `${year} – ${digits(YEAR[c] + 1)}`;
    const extra = c === 'panchang' ? [language === 'hindi' ? `अधिक ${name}` : `Adhik ${name}`] : [];
    for (const months of [name, ...extra]) tell({ months, year, language }, `${months} ${year}`);
    tell({ months: `${name} – ${next}`, year, language, one: `${name} ${year}` }, `${name} – ${next} ${year}`);
    tell({ months: `${name} – ${next}`, year: two, language, one: `${next} ${digits(YEAR[c] + 1)}` }, `${name} – ${next} ${two}`);
  }
}

test('month and year fit their line together, in every design, calendar and language', () => {
  for (const design of DESIGNS) for (const width of WIDTHS) for (const beside of [0, BESIDE]) every((h, name) => {
    const set = HEADINGS[design], r = ruler(h.language), room = width - set.taken - beside, line = lineOf(set, h.language), high = 53;
    if (beside && ['matter', 'wall', 'tiles'].includes(design)) return;
    const t = fitHeading(h, { most: set.most[h.language], room, high, line, mid: set.mid, box: set.box }, r), where = `${design} ${width} ${beside}: ${name} at ${t.px.toFixed(1)}`;
    assert.ok(headingWidth(t, r) * t.px <= room + 0.01, `${where} is wider than ${room}`);
    assert.ok(t.px <= set.most[h.language], where);
    // From the foot of its line up to the top of its tallest letter.
    assert.ok(Math.max(set.box, line * t.px) / 2 + (r.up(t.months) - set.mid) * t.px <= high + 0.01, `${where} reaches what is over it`);
    assert.ok(t.px >= (beside ? 9.5 : 12), `${where} is too small`);
    assert.ok(t.year && !t.months.endsWith(' '), where);
  });
});

test('two months give way to the one of the chosen day only where they would be too small', () => {
  const r = ruler('english'), span = { months: 'Rabi al-Awwal – Rabi al-Thani', year: '1448', language: 'english', one: 'Rabi al-Thani 1448' };
  assert.deepEqual([fitHeading(span, { most: 40, room: 180 }, r)].map((t) => [t.months, t.year]), [['Rabi al-Thani', '1448']]);
  assert.equal(fitHeading(span, { most: 40, room: 400 }, r).months, span.months);
  // The days of a week stay, and only the year they end in is given.
  const week = { months: '29 Dec – 4 Jan', year: '2026 – 2027', language: 'english', one: 'January 2027' }, t = fitHeading(week, { most: 40, room: 200 }, r);
  assert.deepEqual([t.months, t.year], ['29 Dec – 4 Jan', '2027']);
  // A heading without a year, as chosen in Settings, is the month alone.
  assert.deepEqual(fitHeading({ months: 'January', year: '', language: 'english', one: 'January ' }, { most: 40, room: 20 }, r).months, 'January');
});

test('over the month the weekdays are English beside other calendars, and follow the only one there is', () => {
  const only = { ...defaultSettings, primaryCalendar: 'panchang' as const, enabledCalendars: ['panchang' as const], panchangSettings: { ...defaultSettings.panchangSettings, language: 'hindi' as const } };
  assert.equal(weekdayName(5, 'short', only), 'शुक्र');
  assert.equal(weekdayName(5, 'short', { ...only, enabledCalendars: ['panchang', 'gregorian'] }), 'Fri');
  assert.equal(weekdayName(5, 'narrow', defaultSettings), 'F');
});
