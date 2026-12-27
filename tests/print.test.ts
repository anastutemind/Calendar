import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { toInk } from '../src/print/ink';
import { CmykJpeg } from '../src/print/jpeg';
import { CmykPdf } from '../src/print/pdf';

const ink = (...rgb: number[]) => [...toInk(Uint8ClampedArray.from([...rgb, 255]))];

test('greys and black text are black ink alone, and white is bare paper', () => {
  assert.deepEqual(ink(255, 255, 255), [0, 0, 0, 0]);
  for (let v = 0; v < 255; v += 3) { const [c, m, y, k] = ink(v, v, v); assert.ok(c + m + y <= 6 && k > 0, `${v}: ${c} ${m} ${y} ${k}`); }
  assert.ok(ink(0, 0, 0)[3] > 245);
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
    const jpeg = new CmykJpeg(64, 48, 93), px = new Uint8ClampedArray(64 * 48 * 4);
    for (let i = 0; i < px.length; i += 4) px.set([(i / 48) % 256, 90, 160, 255], i);
    jpeg.band(toInk(px), 48); await pdf.page(jpeg.finish(), 64, 48);
  }
  await pdf.end();
  const file = Buffer.concat(parts), text = file.toString('latin1');
  assert.match(text, /\/MediaBox \[0 0 612\.283 858\.898\]/); assert.match(text, /\/TrimBox \[8\.504 8\.504 603\.78 850\.394\]/);
  assert.equal(text.match(/\/DeviceCMYK/g)?.length, 2);
  const start = Number(/startxref\n(\d+)/.exec(text)![1]);
  assert.equal(text.slice(start, start + 4), 'xref');
  text.slice(start).match(/\d{10} 00000 n/g)!.forEach((line, i) => assert.ok(text.slice(Number(line.slice(0, 10))).startsWith(`${i + 1} 0 obj`), `object ${i + 1}`));
  if (process.env.PRINT_OUT) { mkdirSync(process.env.PRINT_OUT, { recursive: true }); writeFileSync(`${process.env.PRINT_OUT}/tiny.pdf`, file); }
});
