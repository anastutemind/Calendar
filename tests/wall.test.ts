import test from 'node:test';
import assert from 'node:assert/strict';
import { names } from '../src/print/draw';
import { PAPERS } from '../src/print/output';
import { placeOf } from '../src/print/wall/hang';
import type { Design } from '../src/types';

const DESIGNS: Design[] = ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles'];

test('the whole sheet hangs in the free wall, on every screen, paper and design', () => {
  for (const design of DESIGNS) for (const paper of PAPERS) for (const [width, top, bottom, side] of [[412, 60, 500, 8], [360, 60, 300, 52], [320, 60, 236, 52], [360, 56, 268, 52], [800, 84, 640, 8], [412, 84, 220, 52]]) for (const px of [1, 2, 2.625, 3]) {
    const aspect = paper.height / paper.width, { x, y, w, h } = placeOf(design, { width, height: bottom + 300, left: side, right: width - side, top, bottom }, aspect, px), where = `${design} ${paper.id} ${width}x${bottom - top}`;
    assert.ok(x >= side && x + w <= width - side, `${where} is inside from side to side`);
    assert.ok(y >= top && y + h <= bottom, `${where} is inside from top to bottom`);
    assert.ok(Math.abs(h / w - aspect) < 0.05 && w > 40, `${where} keeps its shape`);
  }
});

test('names on a printed day are whole, however long', () => {
  // A letter is about half as wide as it is high.
  const ctx = { font: '', wordSpacing: '', measureText(t: string) { return { width: t.length * parseFloat(/([\d.]+)px/.exec(this.font)![1]) * 0.52 }; } } as unknown as CanvasRenderingContext2D;
  for (const list of [['Independence Day', 'Milad-Un-Nabi (Id-e-Milad)'], ['Islamic new year'], ['Feast of Immaculate Conception of Mary'], ['Dr. Babasaheb Ambedkar Birth Anniversary', 'Vaisakhi / Vishu']]) {
    const { rows, count } = names(ctx, list.map((name) => ({ name })) as never, 150, 62, 17);
    assert.equal(count, list.length);
    assert.equal(rows.map((r) => r.text).join(' ').replace(/\s+/g, ' '), list.join(' '));
  }
});
