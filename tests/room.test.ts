import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fitDesign, monthIn, noteDrop, DOCK } from '../src/designs/fit';
import { edgeOf, isBroad } from '../src/designs/edge';
import { sunWide, sunOver } from '../src/designs/WallPages';
import { layOthers } from '../src/designs/words';
import { DOTS, dotAt } from '../src/utils/smallMonth';

test('the ring round today is whole in every place of a small month, and touches no other day', () => {
  const ring = DOTS.ring + DOTS.line / 2;
  for (let a = 0; a < 42; a++) {
    const p = dotAt(a);
    assert.ok(p.x - ring >= 0 && p.x + ring <= DOTS.width && p.y - ring >= 0 && p.y + ring <= DOTS.height, `place ${a}`);
    for (let b = 0; b < 42; b++) if (a !== b) { const q = dotAt(b); assert.ok(Math.hypot(p.x - q.x, p.y - q.y) - ring - DOTS.off > 1, `places ${a} and ${b}`); }
  }
});

// What a stylesheet says of one thing, in the sizes of a day.
const css = readFileSync('src/designs/month.css', 'utf8');
const rule = (selector: string) => { const at = css.indexOf(`\n[data-design='matter'] ${selector} {`); assert.ok(at >= 0, selector); return css.slice(at, css.indexOf('}', at)); };
const u = (text: string, name: string) => Number(new RegExp(`${name}: (?:max\\([\\d.]+px, )?calc\\((-?[\\d.]+)px \\* var\\(--u\\)\\)`).exec(text)?.[1]);

test('Dark matter: the chosen day stays inside its lines, and the moon stands in the middle of its round end', () => {
  const inset = /inset: calc\(([\d.]+)px \* var\(--u\)\) max\(([\d.]+)px, calc\(50% - ([\d.]+)px/.exec(rule('.grid-puck::before'))!.slice(1).map(Number), [edge, , half] = inset;
  const moon = rule('.cell-moon'), size = u(moon, 'width'), top = u(rule('.cell'), 'padding-top');
  assert.equal(top + size / 2, edge + half);
  const marks = u(rule('.cell-marks'), 'top'); assert.equal(marks, top + size / 2);
  for (const width of [320, 360, 384, 393, 412, 430, 480]) for (const height of [640, 740, 800, 870, 915, 960]) for (const weeks of [4, 5, 6]) {
    const f = fitDesign('matter', { height, width, weeks, tall: false, bar: 34, others: true }), s = f.scale, day = (width - 28) / 7, aside = Math.max(2.5, day / 2 - half * s);
    assert.ok(edge * s >= 2, 'clear of the line above and below'); assert.ok(aside >= 2.4, 'clear of the lines at its sides');
    // The ring of a day off, the number, and the dates under it, one below the other inside the day.
    const ring = (top + size + 4) * s, number = (top + size + 4 + 10) * s, tallest = (Math.max(13, 17 * s) * 0.7) / 2;
    assert.ok(number - tallest - ring > 1.4, `${width} x ${height}, ${weeks} weeks: the ring is ${(number - tallest - ring).toFixed(1)} from the number`);
    const dates = (top + size + 4 + 20 - 4 + 9) * s, small = (Math.max(11, 14 * s) * 0.74) / 2;
    assert.ok(dates - small - number - tallest > 0.6, 'the dates are clear of the number'); assert.ok(dates + small < f.row - edge * s, 'and inside the chosen day');
    // The name of a month that opens stands on a plate there instead.
    const plate = u(rule('.cell-opens'), 'margin-top'), above = (top + size + 4 + 20 + plate) * s;
    assert.ok(above - number - tallest > 1.5, `${width} x ${height}, ${weeks} weeks: the plate is ${(above - number - tallest).toFixed(1)} from the number`); assert.ok(above + 15.5 * s < f.row - 2, 'and clear of the line below');
  }
});

test('the lines about the chosen day are never cut by the bar', () => {
  for (const design of ['marble', 'tide'] as const) for (const height of [600, 667, 720, 800, 908, 960]) for (const weeks of [4, 5, 6]) {
    const f = fitDesign(design, { height, width: 380, weeks, tall: false, bar: 30, others: true }), drop = noteDrop(design, { height, weeks }, f), above = f.head + weeks * f.row + (design === 'marble' ? 64 : 128);
    assert.ok(drop === 0 ? above + 72 <= height - DOCK || above >= height - DOCK : above + drop >= height - DOCK, `${design} ${height} ${weeks}`);
  }
});

test('the printed sun never touches the word below it, and the word never leaves the page', () => {
  let most = 0;
  for (const width of [320, 360, 384, 412, 480]) for (let k = 0; k <= 1; k += 0.005) {
    // The sun's height at that part of a day of eleven or thirteen hours, as part of its highest.
    const up = Math.max(0, Math.sin(Math.PI * k)), { x, y, aside } = sunOver(width, k, up), left = width / 2 + aside - 58, right = left + 116, top = 232 - 84;
    const dx = Math.max(left - x, 0, x - right), dy = Math.max(top - y, 0);
    if (y < 232 - 34) assert.ok(Math.hypot(dx, dy) >= 34, `${width}, ${k.toFixed(2)}: ${Math.hypot(dx, dy).toFixed(1)}`);
    most = Math.max(most, Math.abs(aside) + 58 - width / 2 + 14);
  }
  assert.ok(most <= 0, `over the edge by ${most.toFixed(1)}`);
});

test('on its side the printed sun is never under a hill or over a word, by day and by night', () => {
  // The kinds of light of a day, in hours, from midnight to midnight.
  const moments = [0, 5.6, 6.1, 6.6, 7, 7.5, 17.7, 18.2, 18.6, 19, 19.5, 24], noon = 12.6;
  for (const [page, right, low] of [[462, 0, true], [573, 0, true], [640, 0, true], [661, 48, true], [870, 0, false]] as const) {
    const edge = edgeOf({ page, right }), sky = low ? 180 : 232, row = low ? 50 : 92, at = { width: page, edge, sky, row, flat: low };
    for (let t = 0.1; t < 24; t += 0.1) {
      const day = t >= 7 && t <= 18.2, k = (t - 7) / 11.2, { x, y, aside } = sunWide({ at: t, moments, noon }, at, k, day ? Math.max(0, Math.sin(Math.PI * k)) : undefined), where = `${page}, ${t.toFixed(1)}: ${x.toFixed(0)}, ${y.toFixed(0)}`;
      if (day) {
        assert.ok(y - 34 >= 0 && y + 34 <= sky - 24, `${where} is over the hills`); assert.ok(x - 34 >= edge + 72 && x + 34 <= page - edge - 72, `${where} is between the times`);
        const left = page / 2 + aside - 58, dx = Math.max(left - x, 0, x - left - 116), dy = Math.max(sky - 84 - y, 0); assert.ok(Math.hypot(dx, dy) >= 34 && left >= edge + 72 && left + 116 <= page - edge - 72, `${where} leaves the word alone`);
      } else {
        // The times are 86 wide on one line, the longest name 172 in its smaller letters and 215 in the others.
        const name = !low || page >= 548 ? 215 : 172, out = Math.min(x, page - x), inner = page / 2 - out; assert.ok(out - 13 >= edge + (low ? 86 : 60), `${where} keeps off the time`); assert.ok(inner - 13 >= name / 2, `${where} keeps off the name`);
        assert.ok(y > sky && y < sky - 14 + 5 * row, `${where} is in its hill`);
      }
    }
  }
  assert.ok(isBroad({ side: true, page: 640, right: 0 }) && !isBroad({ side: true, page: 462, right: 0 }) && !isBroad({ side: false, page: 640, right: 0 }));
});

test('the whole month stays in its place above the look options, on any phone', () => {
  for (const [width, height] of [[320, 560], [360, 666], [412, 892], [600, 900], [892, 412]]) for (const foot of [0, DOCK]) {
    const seat = { left: 16, top: 96, width: width - 32, height: (height - 96) * 0.56 - 22 }, page = { width, height, top: 24, foot }, f = monthIn(seat, page);
    const top = f.y + page.top * f.scale, bottom = f.y + (height - foot) * f.scale;
    assert.ok(f.x >= seat.left - 0.01 && f.x + width * f.scale <= seat.left + seat.width + 0.01, `${width} wide`);
    assert.ok(top >= seat.top - 0.01 && bottom <= seat.top + seat.height + 0.01, `${height} high`);
  }
});

test('the other calendar stands on one line beside the month when there is room for it', () => {
  const hijri = { calendar: 'hijri' as const, language: 'urdu' as const, months: 'ذوالقعدہ – ذوالحجہ', year: '۱۴۴۸', one: 'ذوالحجہ ۱۴۴۸' };
  assert.equal(layOthers([hijri], 14, 200, { split: 16 }).lines[0].length, 1);
  assert.equal(layOthers([hijri], 14, 90, { split: 16 }).lines[0].length, 2);
});

test('the trails fade out above the words, and the big moon among them stays whole', () => {
  const css = readFileSync('src/designs/month.css', 'utf8'), halo = css.split('\n').filter((l) => /\.halo\b.*mask-image/.test(l));
  assert.ok(halo.length > 0 && halo.every((l) => l.includes('.halo > canvas')));
});

test('a chosen card that takes the accent as its ground takes the letters that go with it', () => {
  const css = readFileSync('src/designs/event-pages.css', 'utf8');
  for (const design of ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles']) {
    const of = (end: string) => css.split('\n').join(' ').split('}').filter((r) => r.includes(`[data-design='${design}']`) && r.includes(".repeat-by [aria-checked='true']") && r.includes(end));
    if (of('background: var(--accent-fill)').length) assert.ok(of(':is(b, small) { color: var(--on-accent)').length, design);
  }
});

test('on a small phone the mark under the chosen tab stays clear of the word beside it', () => {
  const css = readFileSync('src/designs/flat.css', 'utf8'), small = css.slice(css.indexOf('@media (max-width: 379px) { :is(.dock-tide'));
  const mark = (w: number) => (w <= 379 ? Math.min(Number(/width: min\((\d+)px/.exec(small)![1]), (Number(/calc\((\d+) \* var\(--pw\)\)/.exec(small)![1]) * w) / 100) : Number(/\.dock-on::before \{[^}]*width: (\d+)px/.exec(css)![1]));
  // "Settings" is the widest word: 3.95 of its own size in the widest of the English letters.
  const word = (w: number) => 3.95 * 16 * (w <= 379 ? Number(/font-size: ([\d.]+)rem/.exec(small)![1]) : 0.875);
  for (const width of [320, 340, 360, 379, 380, 393, 412, 480]) assert.ok((width - 20) / 5 - mark(width) / 2 - word(width) / 2 > 4, `${width}`);
});

test('a switch keeps its hidden box to itself, and a page with the month above it cannot be slid away', () => {
  const all = ['src/index.css', 'src/designs/pages.css', 'src/designs/settings-pages.css'].map((f) => readFileSync(f, 'utf8')).join('\n');
  // Each hidden box stands in the thing that holds it: with the focus it would take the page to wherever else it stood.
  const held = [...all.matchAll(/^\s*([^\s{},]+) input \{ position: absolute/gm)].map((m) => m[1]);
  assert.ok(held.includes('.toggle') && held.length >= 3);
  for (const h of held) assert.match(all, new RegExp(`^\\s*${h.replace('.', '\\.')}(?: label)? \\{ position: relative`, 'm'), h);
  assert.match(all, /\.look-body \{ position: relative/); assert.match(all, /\.phone-page\.look-page, \.phone-app:has\(\.look-page\)\) \{ overflow: clip/);
});

test('a picture never takes the finger from the choice under it', () => {
  const css = readFileSync('src/index.css', 'utf8');
  assert.match(css, /\n\[aria-hidden='true'\] \{ pointer-events: none; \}/);
  // The stones over "Comes back" and the track under the week are only there to be looked at.
  const parts = readFileSync('src/designs/EventParts.tsx', 'utf8');
  assert.match(parts, /className="repeat-stones" aria-hidden/);
});
