import assert from 'node:assert/strict';
import test from 'node:test';
import { twoUp } from '../src/designs/halves';
import { edgeOf } from '../src/designs/edge.ts';
import { shareOut } from '../src/designs/room';

test('a page is halved only where each half has room for what is written in it, and never upright', () => {
  const of = (w: number, h: number, left = 0, right = 0) => shareOut(w, h, 'poster', { left, right, foot: 24 });
  for (const [w, h] of [[360, 800], [412, 915], [800, 1280]]) assert.ok(!twoUp(of(w, h)), `${w} x ${h} upright`);
  for (const [w, h] of [[640, 360], [667, 375]]) assert.ok(!twoUp(of(w, h)), `${w} x ${h}`);
  for (const [w, h] of [[800, 360], [915, 412], [960, 600], [1280, 800]]) for (const right of [0, 48]) { const r = of(w, h, 36, right); if (w > 800 || !right) assert.ok(twoUp(r), `${w} x ${h}, ${right}`); if (twoUp(r)) assert.ok((r.page - 2 * edgeOf(r) - 32) / 2 >= 229); }
});
