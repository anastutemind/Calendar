import assert from 'node:assert/strict';
import { test } from 'node:test';
import { borderOf, rounded, shadeOf } from '../src/utils/monthLines';

const g = { width: 700, height: 300, tops: [0, 117, 200], bottoms: [100, 200, 300] };

test('a month that begins mid-week has one unbroken border with both corners rounded', () => {
  const d = rounded(borderOf(11, g), 12);
  assert.equal(d, 'M0 200L388 200Q400 200 400 188L400 129Q400 117 412 117L700 117');
  assert.equal((d.match(/M/g) ?? []).length, 1);
});

test('a month that begins on the first day of a week is a straight line above it', () => {
  assert.equal(rounded(borderOf(7, g), 12), 'M0 117L700 117');
});

test('the shade stops at the month after next', () => {
  assert.ok(shadeOf([3], g, 12).endsWith('L700 300L0 300Z'));
  const both = shadeOf([3, 17], g, 12);
  assert.ok(!both.includes('700 300') && both.includes('L700 200'));
});
