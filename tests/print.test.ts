import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { toInk } from '../src/print/ink';
import { CmykJpeg } from '../src/print/jpeg';
import { printMonth, settingsFor } from '../src/print/pages';
import { defaultSettings } from '../src/utils/settings';
import { shuffled, weekHeight } from '../src/print/designs';
import { placeAt, searchLocations } from '../src/utils/locations';
import { monthName } from '../src/utils/numberSystems';
import { CmykPdf } from '../src/print/pdf';
import { PAPERS, sheetOf } from '../src/print/output';

const ink = (...rgb: number[]) => [...toInk(Uint8ClampedArray.from([...rgb, 255]))], type = (v: number) => [...toInk(Uint8ClampedArray.from([v, v, v, 255]), 0)];

test('small grey and black type is black ink alone, and white is bare paper', () => {
  assert.deepEqual(ink(255, 255, 255), [0, 0, 0, 0]);
  for (let v = 0; v < 255; v += 3) { const [c, m, y, k] = type(v); assert.ok(c + m + y === 0 && k > 0, `${v}: ${c} ${m} ${y} ${k}`); }
  assert.ok(type(0)[3] > 245);
});

test('shadows in photographs change smoothly, with no ink jumping between neighbours', () => {
  for (const [r, g, b] of [[1, 1, 1], [1, 0.85, 0.7], [0.6, 1, 0.8], [0.6, 0.8, 1], [1, 0.7, 0.9]]) {
    let was = ink(0, 0, 0);
    for (let v = 1; v < 200; v++) { const now = ink(v * r, v * g, v * b); now.forEach((x, i) => assert.ok(Math.abs(x - was[i]) <= 9, `${v} of ${[r, g, b]}: ink ${i} went ${was[i]} to ${x}`)); was = now; }
  }
  // Black in a picture is all four inks: one ink alone looks brown and flat beside them.
  assert.ok(ink(0, 0, 0).every((x) => x > 130));
});

test('no colour puts down more ink than coated paper can take', () => {
  const all: number[] = [];
  for (let r = 0; r < 256; r += 15) for (let g = 0; g < 256; g += 15) for (let b = 0; b < 256; b += 15) all.push(r, g, b, 255);
  const out = toInk(Uint8ClampedArray.from(all));
  let most = 0;
  for (let i = 0; i < out.length; i += 4) most = Math.max(most, (out[i] + out[i + 1] + out[i + 2] + out[i + 3]) / 2.55);
  assert.ok(most <= 301, `${most}%`);
});

test('colours go to the inks they are made of', () => {
  const [c, m, y] = [ink(0, 160, 220), ink(220, 30, 130), ink(255, 230, 0)];
  assert.ok(c[0] > 160 && c[2] < 60); assert.ok(m[1] > 200 && m[0] < 60); assert.ok(y[2] > 200 && y[0] < 20 && y[1] < 50);
});

test('the PDF says its true size, its trim and where everything is', async () => {
  const parts: Uint8Array[] = [], pdf = new CmykPdf({ write: (b) => { parts.push(b.slice()); } }, { width: 210, height: 297, bleed: 3 }, 'Calendar 2027');
  await pdf.begin();
  for (let p = 0; p < 2; p++) {
    const jpeg = new CmykJpeg(64, 48, 90, p === 0), px = new Uint8ClampedArray(64 * 48 * 4);
    for (let i = 0; i < px.length; i += 4) px.set([(i / 48) % 256, 90, 160, 255], i);
    jpeg.band(toInk(px), 48); await pdf.page([{ jpeg: jpeg.finish(), photo: p === 0, width: 64, height: 48, top: 0, tall: 1 }]);
  }
  await pdf.end();
  const file = Buffer.concat(parts), text = file.toString('latin1');
  assert.match(text, /\/MediaBox \[0 0 612\.283 858\.898\]/); assert.match(text, /\/TrimBox \[8\.504 8\.504 603\.78 850\.394\]/);
  assert.equal(text.match(/\/ColorSpace \[\/ICCBased 5 0 R\]/g)?.length, 2);
  const start = Number(/startxref\n(\d+)/.exec(text)![1]);
  assert.equal(text.slice(start, start + 4), 'xref');
  text.slice(start).match(/\d{10} 00000 n/g)!.forEach((line, i) => assert.ok(text.slice(Number(line.slice(0, 10))).startsWith(`${i + 1} 0 obj`), `object ${i + 1}`));
  if (process.env.PRINT_OUT) { mkdirSync(process.env.PRINT_OUT, { recursive: true }); writeFileSync(`${process.env.PRINT_OUT}/tiny.pdf`, file); }
});

test('a phone in or near a town is named after it, and one far from any gets its coordinates', () => {
  assert.equal(placeAt(23.2599, 77.4126, 'Asia/Kolkata', 5.5).name, 'Bhopal');
  assert.match(placeAt(0, -140, 'Etc/GMT+9', -9).name, /^0° N, 140° W$/);
  const p = placeAt(15.4912345, 73.8278, 'Asia/Kolkata', 5.5); assert.equal(p.latitude, 15.49);
});

test('Urdu names keep every letter when spaced out', () => {
  assert.equal(monthName('hijri', 7, 'urdu').replace(/[\u2009\u200a]/g, ''), 'رجب'); assert.notEqual(monthName('hijri', 7, 'urdu'), 'رجب');
});

test('shuffling gives each of twelve months its own style, the same every time', () => {
  for (const seed of [1, 7, 4821]) { assert.equal(new Set(shuffled(seed)).size, 12); assert.deepEqual(shuffled(seed), shuffled(seed)); }
  assert.notDeepEqual(shuffled(1), shuffled(2));
});

test('the places of pilgrimage and large cities abroad are found by either name', () => {
  for (const [typed, zone] of [['makkah', 'Asia/Riyadh'], ['madinah', 'Asia/Riyadh'], ['lahore', 'Asia/Karachi'], ['doha', 'Asia/Qatar']]) assert.equal(searchLocations(typed)[0]?.timezone, zone, typed);
});

test('a page carries exactly what was chosen for it', () => {
  const none = { main: 'gregorian', beside: [], events: false, holidays: false, festivals: [], icons: false, starts: false, spans: false, colors: 'none', english: false, moon: false, sunTimes: false, moonTimes: false } as const;
  const events = [{ id: '1', title: 'Dinner', date: '2027-01-26', recurring: 'none', calendarType: 'gregorian' }, { id: '2', title: 'Office closed', date: '2027-01-27', holiday: true, recurring: 'none', calendarType: 'gregorian' }] as never;
  const page = (more: object) => printMonth(new Date(2027, 0, 1), 0, defaultSettings, events, { ...none, ...more } as never), said = (m: ReturnType<typeof page>) => m.days.filter((d) => d.inside).flatMap((d) => d.marks.map((x) => x.name));
  const bare = page({});
  assert.ok(bare.days.every((d) => !d.others.length && !d.marks.length && !d.sun && !d.lunar && !d.tint)); assert.equal(bare.spans.length, 0);
  assert.deepEqual(said(page({ events: true })), ['Dinner']); assert.deepEqual(said(page({ holidays: true })), ['Office closed']);
  assert.ok(said(page({ festivals: ['gregorian'] })).includes('Republic Day')); assert.ok(!said(page({ festivals: ['hijri'] })).includes('Republic Day'));
  const both = page({ beside: ['panchang', 'hijri'], starts: true, spans: true });
  assert.ok(both.days.every((d) => d.others.length === 2)); assert.equal(both.spans.length, 2); assert.ok(both.days.some((d) => d.others.some((o) => o.starts)));
  assert.equal(settingsFor(defaultSettings, { main: 'hijri', beside: ['hijri'], english: true }).enabledCalendars.length, 1);
});

test('a week is as tall in every month of the year, so all its dates are one size', () => {
  const shown = { main: 'gregorian', beside: ['hijri'], events: true, holidays: true, festivals: ['gregorian'], icons: true, starts: true, spans: true, colors: 'none', english: false, moon: false, sunTimes: true, moonTimes: false } as const;
  const months = Array.from({ length: 12 }, (_, i) => printMonth(new Date(2027, i, 1), i, defaultSettings, [], shown as never));
  assert.ok(new Set(months.map((m) => m.rows)).size > 1); assert.equal(new Set(months.map((month) => weekHeight({ month, height: 1800 } as never))).size, 1); assert.ok(months.every((m) => m.named));
});

test('the extra edge makes the sheet 3 mm larger on every side', () => {
  assert.deepEqual(PAPERS.map((p) => [sheetOf(p, false).note, sheetOf(p, true).note]), [['21 × 29.7 cm', '21.6 × 30.3 cm'], ['30.5 × 45.7 cm', '31.1 × 46.3 cm']]);
  assert.deepEqual([sheetOf(PAPERS[0], true).width, sheetOf(PAPERS[0], true).height], [216, 303]);
});
