import assert from 'node:assert/strict';
import test from 'node:test';
import { shareOut } from '../src/designs/room';
import { fitWide, layNames, middleOf, shortName } from '../src/designs/wide';
import { fitOf, seaPath, type Shore } from '../src/designs/sea';

const DESIGNS = ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles'] as const;
const PHONES = [[640, 360], [740, 360], [800, 360], [864, 389], [915, 412], [926, 421]], TABLETS = [[960, 600], [1024, 768], [1218, 768], [1280, 800], [1480, 924]];

test('an upright phone is shared out as it always was: one page over the whole width', () => {
  for (const [w, h] of [[320, 640], [360, 800], [412, 915], [430, 932]]) for (const d of DESIGNS) { const r = shareOut(w, h, d); assert.ok(!r.side && !r.low); assert.deepEqual([r.month, r.place, r.page], [w, w, w]); }
});

test('a tablet that is held upright has one page, and water and pictures reach its edges', () => {
  for (const d of DESIGNS) { const r = shareOut(800, 1280, d); assert.ok(!r.side); assert.equal(r.month, d === 'tide' || d === 'wall' ? 800 : 680); assert.equal(r.page, 520); }
});

test('on its side the day and the month fill the screen exactly, and the choices leave the month more than half', () => {
  for (const [w, h] of [...PHONES, ...TABLETS]) for (const left of [0, 45]) for (const right of [0, 48]) {
    const r = shareOut(w, h, 'marble', { left, right, foot: 24 }), c = shareOut(w, h, 'marble', { left, right, foot: 24 }, true);
    assert.ok(r.side, `${w} x ${h}`); assert.equal(r.low, h < 560); assert.equal(r.aside + r.field, w); assert.ok(r.aside - left >= 178 && r.field > r.aside); assert.equal(r.page, r.field);
    assert.ok(c.page < (w - left - right) / 2 && c.page >= Math.min(360, (w - left - right) * 0.47));
  }
});

const fits = (run: (f: ReturnType<typeof fitWide>, o: { w: number; h: number; weeks: number; design: (typeof DESIGNS)[number]; field: number; right: number; foot: number; clock: number }) => void) => {
  for (const [w, h] of [...PHONES, ...TABLETS]) for (const design of DESIGNS) for (const weeks of [4, 5, 6]) for (const [left, right, foot] of [[45, 0, 24], [0, 45, 24], [0, 48, 0], [0, 0, 24]]) {
    const r = shareOut(w, h, design, { left, right, foot }), clock = 24;
    run(fitWide({ design, height: h, low: r.low, field: r.field, left, right, clock, foot, weeks, narrow: 2 }), { w, h, weeks, design, field: r.field, right, foot, clock });
  }
};

test('the whole month is in view, and its last names are clear of what the phone lays over the foot', () => fits((f, { h, weeks, design, foot, clock }) => {
  const end = clock + f.bar + f.names + (weeks - 1) * f.row + f.under + f.line * f.lines;
  assert.ok(end <= h - foot + 0.01, `${design} ${h} ${weeks}: ${end}`);
}));

test('a name is never smaller than can be read, and is clear of its own date and of the next week', () => fits((f, { design, weeks, h, field, right }) => {
  assert.ok(f.name >= 10.5 && f.num >= 9 && f.sub >= 9.5); assert.ok(f.under + f.line * f.lines <= f.row + 0.01, `${design} ${h} ${weeks}: ${f.under + f.line * f.lines} in ${f.row}`);
  assert.ok(f.mid - Math.max(f.num / 2, design === 'marble' ? f.r * 1.1 : 0) >= -1.5); assert.ok(middleOf(6, f) + f.pitch / 2 <= field - right + 0.01);
}));

const wide = (t: string) => t.length * 0.56, at = { pitch: 88, side: 8, spill: 14, name: 11.5, lines: 1 };
const say = (...names: (string | 0)[]) => Array.from({ length: 7 }, (_, i) => (names[i] ? { text: names[i] as string, tail: '' } : null));
test("the last day's names keep off the phone's own buttons", () => {
  for (const design of ['marble', 'tide', 'poster', 'matter'] as const) for (const right of [0, 24, 48]) {
    const fit = fitWide({ design, height: 412, low: true, field: 700, left: 40, right, clock: 24, foot: 8, weeks: 6 }), week = Array.from({ length: 7 }, (_, i) => (i === 6 ? { text: 'Independence Day', tail: ' +3' } : null));
    const name = layNames(week, fit, true, wide)[6]!, edge = middleOf(6, fit) + name.off + (Math.max(...name.lines.map(wide)) * name.px) / 2;
    assert.ok(700 - edge >= Math.max(16, right + 4) - 0.5, `${design} ${right}: ${700 - edge}`);
  }
});
test('names have a clear gap between them, and a long one uses the room of a day that has none', () => {
  for (const fit of [at, { ...at, lines: 2 }, { ...at, pitch: 62, name: 10 }]) for (const spread of [true, false]) for (const week of [say('Republic Day', 'Sara’s birthday', 'Makar Sankranti', 'Yoga', 'Independence Day', 'Parent teacher meeting', 'Sankashti Chaturthi'), say('Sankashti Chaturthi', 0, 'Independence Day', 0, 'Parent teacher meeting', 0, 'Shab-e-Barat')]) {
    const laid = layNames(week, fit, spread, wide), box = laid.map((w, i) => w && { l: middleOf(i, fit) + w.off - Math.max(...w.lines.map(wide)) * w.px / 2, r: middleOf(i, fit) + w.off + Math.max(...w.lines.map(wide)) * w.px / 2 });
    let last = -Infinity;
    for (const b of box) if (b) { assert.ok(b.l - last >= 8, `gap ${b.l - last}`); assert.ok(b.l >= 0 && b.r <= 7 * fit.pitch + fit.side + fit.spill + 0.01); last = b.r; }
    for (const w of laid) if (w) assert.ok(w.px >= 9.5 || w.px >= fit.name * 0.86 - 0.01);
  }
  assert.deepEqual(layNames(say(0, 0, 'Sankashti Chaturthi'), at, true, wide)[2], { lines: ['Sankashti Chaturthi'], px: 11.5, off: 0 });
  assert.deepEqual(layNames([null, null, { text: 'Yoga', tail: ' +1' }, null, null, null, null], at, true, wide)[2]?.lines, ['Yoga +1']);
  assert.match(layNames(say('Republic Day', 'Parent teacher meeting', 'Independence Day'), at, true, wide)[1]!.lines[0], /…$/);
  const beside = layNames(say(0, 0, 0, 0, 0, 'Yoga', 'Saphala Ekadashi'), { ...at, lines: 2 }, true, wide, 10, (i) => i === 5)[6]!;
  assert.ok(beside.off - Math.max(...beside.lines.map(wide)) * beside.px / 2 >= -at.pitch / 2, 'a name stays out of a day that is filled');
  assert.equal(shortName('Id-Ul-Fitr (Ramzan Id)'), 'Id-Ul-Fitr');
});

test('the dry days begin with a round corner at the water that the chosen day stands in', () => {
  const shore: Shore = { width: 648, height: 350, top: 24, row: 62, rows: 5, columns: 7, side: 8, end: 27, cove: true }, { half, radius, y } = fitOf(shore, 3), corner = (week: number) => ` 0 0 0 0 ${Math.round((y(week) - half + radius) * 1000) / 1000}Z`;
  assert.ok(seaPath(0, shore, 3).includes(corner(0))); assert.ok(seaPath(2, shore, 3).includes(corner(2))); assert.ok(seaPath(2 + 3 / 7, shore, 3).includes(corner(3))); assert.ok(!seaPath(6, shore, 3).includes('A'));
  assert.equal(seaPath(-1, { ...shore, cove: false }, 3), 'M0 0Z');
});

test('a month of six weeks on a phone has room for two lines of a name, but on the rails of Marbles', () => {
  for (const design of DESIGNS) for (const [w, h] of [[915, 412], [640, 360]]) { const r = shareOut(w, h, design, { left: 30, right: 0, foot: 24 }), f = fitWide({ design, height: h, low: true, field: r.field, left: 30, right: 0, clock: 24, foot: 24, weeks: w > 700 ? 6 : 5, narrow: 2 }); assert.equal(f.lines, design === 'marble' ? 1 : 2, `${design} ${w} ${f.row}`); assert.ok(f.under + f.lines * f.line <= f.row + 0.5, `${design} fits`); }
});
