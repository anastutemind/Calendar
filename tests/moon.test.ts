import assert from 'node:assert/strict';
import { test } from 'node:test';
import { halvings } from '../src/utils/halvings.ts';

test('the moon is brought down to its size in halves', () => {
  assert.deepEqual(halvings(512, 100), [256, 128, 100]);
  assert.deepEqual(halvings(512, 128), [256, 128]);
  assert.deepEqual(halvings(512, 600), [600]);
  for (let size = 1; size < 700; size++) { const all = halvings(512, size); assert.equal(all[all.length - 1], size); assert.equal(new Set(all).size, all.length); assert.ok(all.length < 11); }
});
test('a page without any width yet asks for no moon, and is never kept waiting', () => {
  for (const size of [0, -1, -40, 0.4, NaN]) assert.deepEqual(halvings(512, size), []);
});
