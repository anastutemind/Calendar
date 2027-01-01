import assert from 'node:assert/strict';
import { test } from 'node:test';
import { facing, lean } from '../src/designs/field.ts';

test('a moon near the finger turns its bright side towards it, the short way round', () => {
  assert.ok(Math.abs(facing(40, 0, 0, 1)) < 1e-9);
  assert.ok(Math.abs(facing(0, 40, 0, 1) - 90) < 1e-9);
  assert.ok(Math.abs(facing(-40, 0, 180, 1)) < 1e-9);
  // Straight behind it, the moon goes on turning instead of jumping round.
  const before = facing(-40, 1, 0, 1, 178), after = facing(-40, -1, 0, 1, before);
  assert.ok(Math.abs(after - before) < 5, `${before} ${after}`);
  assert.ok(Math.abs(facing(300, 300, 0, lean('matter', 300, 300).near)) < 2, 'far moons stay as they are');
});

test('a pressed day gets smaller and never larger, so it cannot reach another', () => {
  for (const d of ['tiles', 'wall'] as const) for (let x = 0; x < 300; x += 7) {
    const l = lean(d, x, x / 2);
    assert.ok(l.scale <= 1 && l.scale > 0.8);
  }
});
