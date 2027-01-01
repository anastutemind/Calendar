import assert from 'node:assert/strict';
import test from 'node:test';
import { between, land, landOver, seen, spotOf, sunOverhead, viewOf } from '../src/designs/globe';

test('a chosen place is in sight, near the middle, wherever it is', () => {
  for (let latitude = -89; latitude <= 89; latitude += 7) for (let longitude = -180; longitude <= 180; longitude += 30) {
    const [x, y, z] = seen(spotOf(latitude, longitude), viewOf({ latitude, longitude }));
    assert.ok(z > 0.85 && Math.hypot(x, y) < 0.5, `${latitude}, ${longitude}`);
    assert.ok(y * latitude >= -1e-9, 'north of the middle in the north, south of it in the south');
  }
});

test('the earth turns by the shorter side', () => {
  assert.equal(between({ latitude: 0, longitude: 170 }, { latitude: 0, longitude: -170 }, 1).longitude, 190);
  assert.equal(between({ latitude: 10, longitude: 73 }, { latitude: 30, longitude: -74 }, 0.5).latitude, 20);
});

test('the coasts are all there, and the sun stands over the right half of the earth', () => {
  const coasts = land(); assert.equal(coasts.length, 252); assert.ok(coasts.every((c) => c.way !== 0 && c.ring.length > 3));
  const s = sunOverhead(Date.parse('2027-06-21T12:00:00Z')); assert.ok(s[0] > 0.9 && Math.abs(s[1]) < 0.05 && Math.abs((Math.asin(s[2]) * 180) / Math.PI - 23.4) < 0.3);
});

test('no view of the earth has its land and sea changed over', () => {
  // Known places on land and at sea, from every side.
  const dry = [spotOf(23, 79), spotOf(50, 100), spotOf(40, -100), spotOf(-10, -55), spotOf(-25, 135), spotOf(10, 20), spotOf(-82, 60)], wet = [spotOf(-20, 80), spotOf(30, -40), spotOf(-30, -15), spotOf(10, -150), spotOf(-45, -130), spotOf(40, 175), spotOf(85, 0)];
  for (let latitude = -60; latitude <= 60; latitude += 10) for (let longitude = -180; longitude < 180; longitude += 12) {
    const view = { latitude, longitude }, over = landOver(view);
    for (const [spots, is] of [[dry, true], [wet, false]] as const) for (const s of spots) { const [x, y, z] = seen(s, view); if (z > 0.1) assert.equal(over(x, -y), is, `${latitude}, ${longitude}`); }
  }
});
