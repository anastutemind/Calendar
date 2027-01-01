import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { bento, changes } from '../src/designs/inner';
import { heightOf } from '../src/designs/InnerParts';
import { sunAltitude, sunDay } from '../src/utils/astro';

const panaji = { name: 'Panaji', latitude: 15.4909, longitude: 73.8278, timezone: 'Asia/Kolkata', timezoneOffset: 5.5 } as never;

describe('blocks that fill their rows', () => {
  it('fills every row to the edge, whatever comes', () => {
    for (let n = 0; n < 512; n++) for (let long = 0; long <= 9; long++) {
      const wide = bento(Array.from({ length: long }, (_, i) => !!((n >> i) & 1)));
      assert.equal(wide.length, long);
      let row = 0; for (const w of wide) { row += w; assert.ok(row <= 6); if (row === 6) row = 0; }
      assert.equal(row, 0);
    }
  });
  it('gives a day off more room than the day beside it', () => assert.deepEqual(bento([false, true]), [2, 4]));
});

describe('the light of a day', () => {
  it('goes from one kind of light to the next in order, and back', () => {
    const all = changes(sunDay(new Date(2027, 0, 1), panaji))!;
    assert.equal(all.length, 12);
    all.forEach((t, i) => { if (i) assert.ok(t > all[i - 1]); });
  });
  it('says nothing of a day that has not every kind', () => assert.equal(changes(sunDay(new Date(2027, 5, 21), { ...(panaji as object), latitude: 64 } as never)), null));
  it('draws the sun on the ground when it rises and at the top at noon', () => {
    const sun = sunDay(new Date(2027, 0, 1), panaji), noon = sunAltitude(sun.noon, panaji);
    assert.ok(Math.abs(heightOf(sunAltitude(sun.sunrise!, panaji), noon, 272, 48)) < 1);
    assert.ok(Math.abs(heightOf(noon, noon, 272, 48) - 272) < 1e-6);
    assert.ok(Math.abs(heightOf(6, noon, 272, 48) - 48) < 1e-6);
  });
});
