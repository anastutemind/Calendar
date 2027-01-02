import assert from 'node:assert/strict';
import test from 'node:test';
import { fitDesign } from '../src/designs/fit';
import { shareOut } from '../src/designs/room';

const DESIGNS = ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles'] as const;

test('an upright phone is shared out as it always was: one page over the whole width', () => {
  for (const [w, h] of [[320, 640], [360, 800], [412, 915], [430, 932]]) for (const d of DESIGNS) assert.deepEqual(shareOut(w, h, d), { side: false, paired: false, low: false, rail: 0, month: w, place: w, page: w });
});

test('on its side the strip, the month and the open page fill the screen exactly, and each has the room it needs', () => {
  for (const [w, h] of [[740, 320], [800, 360], [864, 389], [915, 412], [960, 600], [1218, 768], [1280, 800], [1480, 924]]) {
    const r = shareOut(w, h);
    assert.ok(r.side && r.paired, `${w} x ${h}`); assert.equal(r.low, h < 560);
    assert.equal(r.rail + r.place + r.page, w); assert.ok(r.month <= r.place && r.month >= 276); assert.ok(r.page >= 392 && r.page <= 520);
  }
  const narrow = shareOut(640, 360); assert.ok(narrow.side && !narrow.paired); assert.ok(narrow.page <= 640 - narrow.rail);
});

test('a tablet that is held upright has one page, and water and pictures reach its edges', () => {
  for (const d of DESIGNS) { const r = shareOut(800, 1280, d); assert.ok(!r.side && !r.paired); assert.equal(r.month, d === 'tide' || d === 'wall' ? 800 : 680); assert.equal(r.page, 520); }
});

test('on a phone on its side all weeks of the month are in view', () => {
  for (const design of DESIGNS) for (const height of [365, 388, 405]) for (const weeks of [4, 5]) {
    const f = fitDesign(design, { height, width: 398, weeks, tall: false, bar: 0, others: true, dock: 14, low: true, beside: design === 'poster' || design === 'tiles' });
    const inside = design === 'tide' || design === 'poster', used = (inside ? f.title : f.head) + f.names + weeks * f.row - (design === 'marble' ? 32 : 0) - (design === 'tiles' ? 24 : 0);
    assert.ok(used <= height, `${design}, ${height} high, ${weeks} weeks: ${used}`); assert.ok(f.row >= 43, design);
  }
});
