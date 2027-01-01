import test from 'node:test';
import assert from 'node:assert/strict';
import { names } from '../src/print/draw';
import { pageHeight, PAPERS } from '../src/print/output';
import { weekHeight } from '../src/print/designs';
import { fitted, LIST, NARROWEST, rowsOf, SIZE } from '../src/print/list';
import { printMonth } from '../src/print/pages';
import { defaultSettings } from '../src/utils/settings';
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

test('the list beside the dates has one line for every name of the month, on both papers', () => {
  const ctx = { font: '', wordSpacing: '', measureText(t: string) { return { width: t.length * Number(/([\d.]+)px/.exec(this.font)![1]) * 0.52 }; } } as never;
  const shown = { main: 'gregorian', beside: [], events: true, holidays: true, festivals: ['gregorian', 'hijri'], icons: true, starts: false, spans: false, colors: 'none', english: false, moon: false, sunTimes: false, moonTimes: false, list: true } as const;
  const said = ['Dentist', 'School parents meeting with the class teacher', 'Flight to Goa'], event = (day: number, title: string) => ({ id: `${day}${title}`, title, date: `2027-02-${String(day).padStart(2, '0')}`, recurring: 'none', calendarType: 'gregorian' });
  const busy = [...Array.from({ length: 28 }, (_, i) => event(i + 1, said[i % 3])), event(3, 'Exams'), event(4, 'Exams'), event(5, 'Exams')];
  const month = printMonth(new Date(2027, 1, 1), 1, defaultSettings, busy as never, shown as never), rows = rowsOf(month), all = month.days.filter((d) => d.inside).flatMap((d) => d.marks);
  assert.ok(month.listed); assert.equal(rows.length, all.length - 2); assert.deepEqual(rows.filter((r) => r.mark.name === 'Exams').map((r) => [r.from, r.to]), [['3', '5']]);
  for (const paper of PAPERS) {
    const room = 54 + weekHeight({ month, height: pageHeight(paper) } as never) * month.rows - 24, l = fitted(ctx, rows, LIST, room), few = fitted(ctx, rows.slice(0, 12), LIST, room);
    assert.ok(l.tall <= room && l.rows.length === rows.length, `${paper.id} has a line for every name`); assert.ok((l.size * paper.width) / 1200 >= 1.75, `${paper.id}: letters under 5 points, ${l.size}`);
    assert.equal(few.size, SIZE, 'the letters are one size in every ordinary month');
    for (const r of l.rows) { const wide = r.text.length * l.size * 0.52 * r.k; assert.ok(r.k >= NARROWEST - 0.001 && wide <= LIST - l.days + 0.01, `${r.text} stays on its line`); assert.ok(r.text === r.row.mark.name || r.text.endsWith('…')); }
  }
  assert.ok(!printMonth(new Date(2027, 1, 1), 1, defaultSettings, [], { ...shown, festivals: [] } as never).listed, 'an empty month has its dates to itself');
  assert.ok(!printMonth(new Date(2027, 1, 1), 1, defaultSettings, busy as never, { ...shown, list: false } as never).listed);
});
