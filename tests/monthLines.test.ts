import assert from 'node:assert/strict';
import { test } from 'node:test';
import { gridOf, gutters, linesOf, rounded, shadeOf, type Point } from '../src/utils/monthLines';

const g = { width: 700, height: 300, tops: [0, 117, 200], bottoms: [100, 200, 300] };
const one = (start: number, roomy = false) => linesOf([[start]], g, roomy)[0].points;

test('a month that begins mid-week has one unbroken border with both corners rounded', () => {
  const d = rounded(one(11), 12);
  assert.equal(d, 'M0 200L388 200Q400 200 400 188L400 129Q400 117 412 117L700 117');
  assert.equal((d.match(/M/g) ?? []).length, 1);
});

test('a month that begins on the first day of a week is a straight line above it', () => {
  assert.equal(rounded(one(7), 12), 'M0 117L700 117');
});

test('the shade stops at the month after next', () => {
  assert.ok(shadeOf([one(3)], g, 12).endsWith('L700 300L0 300Z'));
  const both = shadeOf([one(3), one(17)], g, 12);
  assert.ok(!both.includes('700 300') && both.includes('L700 200'));
});

test('with gutters no line enters the days, and each stays inside its gutter', () => {
  for (const starts of [[[8]], [[8], [12]], [[12], [8]], [[10], [10]], [[7], [11]]]) {
    const room = gutters(starts.map((s) => s[0] % 7));
    for (const { points } of linesOf(starts, g, true)) for (const [x, y] of points) {
      assert.ok(y <= g.tops[1] - 3 || y >= g.bottoms[1] + 3, `${starts} at ${x},${y}`);
      assert.ok(y >= g.tops[1] - room.above && y <= g.bottoms[1] + room.below);
    }
  }
});

test('lines that share a week never cross or meet', () => {
  const cross = ([a, b]: Point[], [c, d]: Point[]) => {
    const over = (p: number, q: number, r: number, s: number) => Math.min(p, q) <= Math.max(r, s) && Math.min(r, s) <= Math.max(p, q);
    return over(a[0], b[0], c[0], d[0]) && over(a[1], b[1], c[1], d[1]);
  };
  for (let i = 7; i < 14; i++) for (let j = 7; j < 14; j++) for (const roomy of [true, false]) {
    const [a, b] = linesOf([[i], [j]], g, roomy).map((l) => l.points);
    for (let m = 1; m < a.length; m++) for (let n = 1; n < b.length; n++) assert.ok(!cross([a[m - 1], a[m]], [b[n - 1], b[n]]), `${i} and ${j}`);
  }
});

test('a week that is folded away leaves no step in the shade', () => {
  // Only the last week is open; the month began on the Friday of the folded second one.
  const folded = { width: 700, height: 84, tops: [0, 0, 0], bottoms: [0, 0, 84] };
  const [{ points }] = linesOf([[11]], folded, true);
  assert.ok(points.every(([, y]) => y === 0), JSON.stringify(points));
  // And a month that begins below the open week shades nothing in it.
  const above = { width: 700, height: 84, tops: [0, 84, 84], bottoms: [84, 84, 84] };
  assert.ok(linesOf([[11]], above, true)[0].points.every(([, y]) => y === 84));
});

test('the grid joins a month line instead of doubling it, and leaves names clear', () => {
  const g = { width: 700, height: 220, tops: [0, 70, 150], bottoms: [50, 120, 220] };
  const plain = gridOf([], g);
  assert.equal(plain.match(/H/g)?.length, 4); assert.equal(plain.match(/V/g)?.length, 24);
  const lines = linesOf([[11]], g, true), d = gridOf(lines, g);
  assert.ok(d.includes('M0 67H400') && d.includes('M400 123H700'), d);
  assert.ok(!d.includes('M400 67V'), 'the month line itself is the edge there');
  const named = gridOf(lines, g, [{ left: 410, right: 520, top: 50, bottom: 66 }]);
  assert.ok(named.includes('M500 0V50') && named.includes('M500 66V67'), named);
});
