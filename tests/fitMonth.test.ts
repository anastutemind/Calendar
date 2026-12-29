import test from 'node:test';
import assert from 'node:assert/strict';
import { fitMonth, LEAST_WEEK } from '../src/utils/fitMonth.ts';

test('a month never needs more than the room it was given, down to the smallest readable week', () => {
  for (const tall of [true, false]) for (const weeks of [4, 5, 6]) for (let free = LEAST_WEEK * weeks + 34; free < 900; free += 7) {
    const { week, arc } = fitMonth(free, weeks, tall);
    assert.ok(week * weeks + arc <= free, `${weeks} weeks in ${free}`);
    assert.ok(week >= LEAST_WEEK && arc >= 34 && arc <= 108);
  }
});

test('more room goes to the weeks first, then to the sky', () => {
  assert.deepEqual(fitMonth(400, 6, false), { week: 53, arc: 82 });
  assert.deepEqual(fitMonth(540, 6, false), { week: 72, arc: 108 });
  assert.equal(fitMonth(800, 5, false).week, 86);
  assert.ok(fitMonth(800, 5, true).week > 130);
});
