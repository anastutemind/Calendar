import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { GROWS, reaches } from '../src/designs/rack';

test('the stones are drawn as far down as the month reaches, also where its height changed without a turn', () => {
  // While the box grows or shrinks they follow it, and are drawn again.
  assert.deepEqual(reaches(518, 604, 100), { h: 518, still: false });
  assert.deepEqual(reaches(604, 518, 100), { h: 604, still: false });
  // Once it has had its time they end where the month ends, whatever the box was when they were last drawn.
  assert.deepEqual(reaches(518, 604, GROWS), { h: 604, still: true });
  assert.deepEqual(reaches(604, 604, 0), { h: 604, still: true });
});

test('a name of a month is cut at its sides only, never through its letters', () => {
  const css = readFileSync(new URL('../src/designs/month.css', import.meta.url), 'utf8');
  const rules = [...css.matchAll(/([^{}]*\.big-title[^{}]*)\{([^}]*)\}/g)].map((m) => m[2]);
  assert.ok(rules.length > 0); assert.ok(rules.some((r) => /overflow-x: clip/.test(r)));
  for (const file of ['month.css', 'marble.css', 'flat.css', 'sideways.css', 'matter.css', 'wall.css', 'tiles.css']) {
    let text = ''; try { text = readFileSync(new URL(`../src/designs/${file}`, import.meta.url), 'utf8'); } catch { continue; }
    for (const m of text.matchAll(/([^{}]*\.(?:big|wall|wide)-title[^{}]*)\{([^}]*)\}/g)) assert.doesNotMatch(m[2], /overflow(-y)?: (hidden|clip)/, `${file} ${m[1].trim()}`);
  }
});
