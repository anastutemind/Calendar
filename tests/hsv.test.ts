import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isHex, toHex, toHsv } from '../src/utils/hsv';

test('a colour comes back the same after a trip through hue, strength and light', () => {
  for (const c of ['#000000', '#ffffff', '#c0262d', '#0f766e', '#1d4ed8', '#808080', '#00ff7f', '#ff00fe']) assert.equal(toHex(toHsv(c)), c);
});

test('only six digit colours are accepted', () => {
  assert.ok(isHex('#17599D'));
  for (const c of ['17599d', '#175', '#17599g', '']) assert.ok(!isHex(c));
});
