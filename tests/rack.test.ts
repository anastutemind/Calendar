import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rests, roll, type Stone } from '../src/designs/rack.ts';

const week = (): Stone[] => Array.from({ length: 7 }, (_, i) => ({ x: 50 + i * 52, r: 21, o: 0, v: 0 }));
const apart = (r: Stone[]) => Math.min(...r.slice(1).map((b, i) => b.x + b.o - r[i].x - r[i].o - b.r - r[i].r));

test('a tapped stone knocks its neighbour, and every stone comes back to its place', () => {
  const r = week(); r[2].v = 330;
  let hard = 0, far = 0, t = 0;
  for (; t < 6 && !rests(r); t += 1 / 60) { hard = Math.max(hard, roll(r, 1 / 60)); far = Math.max(far, r[3].o); assert.ok(apart(r) > -0.5, `two stones ran into each other at ${t}`); }
  assert.ok(hard > 0.05, `only met at ${hard}`); assert.ok(far > 3); assert.ok(t < 2.5, `still moving after ${t}`);
  assert.deepEqual(r.map((s) => [s.o, s.v]), week().map(() => [0, 0]));
});
test('a stone in the hand pushes the whole week before it and never goes through one', () => {
  const r = week();
  for (let t = 0; t < 1; t += 1 / 60) { r[0].v = 200; r[0].o += 200 / 60; roll(r, 1 / 60, 0); assert.ok(apart(r) > -1, `overlap ${apart(r)}`); }
  assert.ok(Math.abs(r[0].o - 200) < 5); assert.ok(r[6].o > 20);
  let t = 0; for (; t < 6 && !rests(r); t += 1 / 60) roll(r, 1 / 60);
  assert.ok(t < 3, `still moving after ${t}`);
});
test('a slow phone gives the same end', () => { const r = week(); r[5].v = -900; let t = 0; for (; t < 6 && !rests(r); t += 0.034) roll(r, 0.034); assert.ok(t < 3.5); });
