import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import type { DayData, Design, ThemeMode } from '../src/types';
import { DESIGNS, defaultSettings, readSettings, startingSettings } from '../src/utils/settings';
import { holidaysLeft } from '../src/utils/holidays';
import { DOCK, fitDesign } from '../src/designs/fit';
import { layNumber } from '../src/designs/bigNumber';
import { levelOf, seaPath } from '../src/designs/sea';
import { INK } from '../src/designs/palettes';

const THEMES: ThemeMode[] = ['light', 'dark'];

test('an update gives everyone a design and leaves their own light or dark side alone', () => {
  const old = { hijriRule: 'local', theme: 'light', cellShape: 'tall', firstDayOfWeek: 0, enabledCalendars: ['gregorian', 'hijri'] };
  const s = readSettings(old);
  assert.equal(s.design, 'matter');
  assert.deepEqual([s.theme, s.cellShape, s.firstDayOfWeek, s.enabledCalendars], ['light', 'tall', 0, ['gregorian', 'hijri']]);
  assert.equal(s.moonRing, true);
});

test('a chosen design and the moon in the ring are kept; one that is not known falls back', () => {
  for (const design of DESIGNS) assert.equal(readSettings({ hijriRule: 'local', design }).design, design);
  assert.equal(readSettings({ hijriRule: 'local', design: 'night' }).design, 'matter');
  assert.equal(readSettings({ hijriRule: 'local', moonRing: false }).moonRing, false);
});

test('a new install starts on Marbles, in the light', () => {
  const s = readSettings(startingSettings(false));
  assert.deepEqual([s.design, s.theme], ['marble', 'light']);
  assert.equal(DESIGNS[0], 'marble');
  assert.deepEqual([defaultSettings.design, defaultSettings.theme], ['marble', 'light']);
});

test('whoever had the app before keeps the look they had, also when they never chose one', () => {
  const look = (x: unknown) => { const s = readSettings(x); return [s.design, s.theme]; };
  assert.deepEqual(look(startingSettings(true)), ['matter', 'dark']);
  assert.deepEqual(look({ hijriRule: 'local' }), ['matter', 'dark']);
  assert.deepEqual(look({ hijriRule: 'local', theme: 'light' }), ['matter', 'light']);
  // What 4.0 to 4.4.0 wrote down at their first start.
  assert.deepEqual(look({ ...defaultSettings, design: 'matter', theme: 'dark' }), ['matter', 'dark']);
  assert.deepEqual(look({ ...defaultSettings, design: 'tide', theme: 'dark' }), ['tide', 'dark']);
});

test('changing the design changes nothing else', () => {
  const s = readSettings({ hijriRule: 'local', theme: 'light', dayTimes: true, primaryCalendar: 'hijri' });
  for (const design of DESIGNS) assert.deepEqual({ ...readSettings({ ...s, design }), design: 'x' }, { ...s, design: 'x' });
});

test('the whole month is in view when the app opens, whatever its number of weeks', () => {
  for (const design of DESIGNS) for (const [width, height, bar] of [[360, 740, 24], [384, 784, 30], [393, 852, 40], [412, 915, 34], [430, 932, 44]]) for (const weeks of [4, 5, 6]) {
    // The wall calendar's own bar stands below the page; the other two float over it.
    const room = design === 'wall' ? height - 64 : height, f = fitDesign(design, { width, height: room, weeks, tall: false, bar, others: true });
    const top = design === 'matter' ? f.head + 48 + 22 + 21 : design === 'wall' ? f.head + 30 : design === 'marble' ? f.head + 24 + 26 + 82 : design === 'tide' ? f.head + 80 + 34 + 82 : design === 'poster' ? f.head + 30 + 44 : f.head, bottom = top + weeks * f.row + f.card;
    assert.ok(bottom <= room - (design === 'wall' ? 0 : DOCK) + 2, `${design} ${width}x${height}, ${weeks} weeks: ${bottom} of ${room}`);
    assert.ok(f.row >= 50 && f.scale > 0.6, `${design} ${width}x${height}, ${weeks} weeks: rows of ${f.row}, scale ${f.scale}`);
  }
});

test('days off still to come count each date once, today included', () => {
  const day = (date: string, holiday = true, recurring: 'none' | 'yearly' = 'none') => ({ date, holiday, recurring });
  const list = [day('2027-01-26'), day('2027-03-22'), day('2027-03-22'), day('2027-04-05', false), day('2020-08-15', true, 'yearly'), day('2028-01-26')];
  assert.deepEqual(holidaysLeft(list, '2027-03-22'), { left: 2, sundays: 1 });
  assert.deepEqual(holidaysLeft([], '2027-03-22'), { left: 0, sundays: 0 });
});

// ---------- can it be read? ----------

const css = readFileSync('src/designs/tokens.css', 'utf8');
function tokens(design: Design, theme: ThemeMode): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const s = selector.replace(/\/\*[\s\S]*?\*\//g, '').trim();
    if (s === ':root' || s === `[data-design='${design}']` || s === `[data-design='${design}'][data-theme='${theme}']`) for (const [, k, v] of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) out[k] = v.trim();
  }
  const read = (v: string): string => { const m = /^var\(--([\w-]+)(?:, ([^)]+))?\)$/.exec(v); return m ? read(out[m[1]] ?? m[2]) : v; };
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, read(v)]));
}
const light = (hex: string) => {
  const h = hex.slice(1), full = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test('every colour that text is written in can be read on what it stands on', () => {
  const pairs: [string, string][] = [
    ...['text-primary', 'text-secondary', 'text-muted', 'hijri', 'panchang', 'holiday', 'gregorian'].flatMap((t) => [[t, 'backdrop'], [t, 'bg-card']] as [string, string][]),
    ['on-accent', 'accent-fill'], ['on-hijri', 'hijri-fill'], ['on-panchang', 'panchang-fill'], ['on-gregorian', 'gregorian-fill'], ['dock-off', 'dock'],
  ];
  const weak: string[] = [];
  for (const design of DESIGNS) for (const theme of THEMES) {
    const t = tokens(design, theme);
    for (const [ink, on] of pairs) {
      if (!t[ink]?.startsWith('#') || !t[on]?.startsWith('#')) continue;
      const c = contrast(t[ink], t[on]);
      if (c < 4.5) weak.push(`${design} ${theme}: ${ink} on ${on} is ${c.toFixed(2)}`);
    }
    if (contrast('#ffffff', t['holiday-fill']) < 4.2) weak.push(`${design} ${theme}: white on a holiday is ${contrast('#ffffff', t['holiday-fill']).toFixed(2)}`);
  }
  assert.deepEqual(weak, []);
});

test('what is drawn uses the same page colour as what is styled', () => {
  for (const design of DESIGNS) for (const theme of THEMES) {
    const t = tokens(design, theme), long = (h: string) => (h.length === 4 ? `#${[...h.slice(1)].map((c) => c + c).join('')}` : h);
    assert.equal(INK[design][theme].page, long(t.backdrop));
    assert.equal(INK[design][theme].ink, t['text-primary']);
  }
});

test('the water of Tide stands at today, covers a month that is over and leaves one to come dry', () => {
  const month = (over: number, at: number) => Array.from({ length: 35 }, (_, i) => ({ isCurrentMonth: i > 1 && i < 33, isToday: i === at, isPast: i < over }) as unknown as DayData);
  assert.equal(levelOf(month(20, 20)), 20 / 7);
  assert.equal(levelOf(month(35, -1)), 6);
  assert.equal(levelOf(month(0, -1)), -1);
  // A day at the edge of the page that belongs to another month does not count as this one's.
  assert.equal(levelOf(month(0, 0)), -1);
  const shore = { width: 412, height: 915, top: 196, row: 98, rows: 5, columns: 7, side: 8 };
  for (let l = -1.2; l < 6.2; l += 0.013) assert.ok(/^M0 0(Z|H[\d.]+V)/.test(seaPath(l, shore)) && !/NaN|-\d/.test(seaPath(l, shore)), `${l}: ${seaPath(l, shore)}`);
});

test('every date of the Poster fits its room, and its line meets the ink', () => {
  for (const [language, first] of [['english', 48], ['hindi', 0x966], ['urdu', 0x6f0], ['arabic', 0x660]] as const) for (let n = 1; n <= 31; n++) for (let column = 0; column < 7; column++) {
    const text = [...`${n}`].map((c) => String.fromCodePoint(first + Number(c))).join(''), from = 14 + (384 / 7) * (column + 0.5), g = layNumber(text, language, 412, 250, from, 30);
    assert.ok(g.parts.length === text.length && g.left >= 7 && g.left + g.seen <= 405 && g.top >= 0 && g.top + g.tall <= 250.5, `${language} ${n}, column ${column}: ${g.left} ${g.seen}`);
    assert.ok(from >= g.left - 1 && from <= g.left + g.seen + 1 && g.touch >= g.top && g.touch < g.top + g.tall * (language === 'english' && column > 0 && column < 6 ? 0.2 : 0.75), `${language} ${n}, column ${column}: line at ${from}`);
  }
});
