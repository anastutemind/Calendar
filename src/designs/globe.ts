import { sunAltitude } from '../utils/astro';
import type { UserLocation } from '../types';
import { LAND } from './land';

/*
 * The earth as one great marble. It is seen from far away, so what lies on its far side is not seen; to fill the land rightly
 * the far side is folded out past the edge, where the drawing is cut off.
 */

export type Spot = [x: number, y: number, z: number];
const RAD = Math.PI / 180;
/** A place as a point on a ball of one: x towards 0°, y towards 90° east, z north. */
export const spotOf = (latitude: number, longitude: number): Spot => { const b = latitude * RAD, l = longitude * RAD; return [Math.cos(b) * Math.cos(l), Math.cos(b) * Math.sin(l), Math.sin(b)]; };

export interface View { latitude: number; longitude: number }
/** The point as it is seen: to the right, upwards, and towards the eye. */
export function seen(p: Spot, { latitude, longitude }: View): Spot {
  const l = longitude * RAD, b = latitude * RAD, along = p[0] * Math.cos(l) + p[1] * Math.sin(l);
  return [p[1] * Math.cos(l) - p[0] * Math.sin(l), p[2] * Math.cos(b) - along * Math.sin(b), along * Math.cos(b) + p[2] * Math.sin(b)];
}
/** From straight ahead the edge is at one; what is behind comes to lie outside it, and the far end at two. */
const fold = ([x, y, z]: Spot): [number, number] => { const d = Math.hypot(x, y); if (z >= 0) return [x, -y]; const k = d < 1e-6 ? 2e6 : (2 - d) / d; return [x * k, -y * k]; };
/** Twice the room a ring takes up, and by its sign which way round it goes. */
const turned = (ring: [number, number][]) => { let a = 0; for (let i = 0; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length]; a += p[0] * q[1] - q[0] * p[1]; } return a; };
/** A ring as it is seen, with more points where a straight line would cut over the front. */
function outline(ring: Spot[], view: View): [number, number][] {
  const out: [number, number][] = [], at = ring.map((p) => seen(p, view));
  for (let i = 0; i < at.length; i++) {
    const a = at[i], b = at[(i + 1) % at.length]; out.push(fold(a));
    if (a[2] >= 0 && b[2] >= 0) continue;
    const from = Math.atan2(a[1], a[0]), by = ((Math.atan2(b[1], b[0]) - from + 3 * Math.PI) % (2 * Math.PI)) - Math.PI, n = Math.floor(Math.abs(by) / 0.5);
    const ra = a[2] >= 0 ? Math.hypot(a[0], a[1]) : 2 - Math.hypot(a[0], a[1]), rb = b[2] >= 0 ? Math.hypot(b[0], b[1]) : 2 - Math.hypot(b[0], b[1]);
    for (let k = 1; k <= n; k++) { const t = k / (n + 1), r = ra + (rb - ra) * t, w = from + by * t; out.push([r * Math.cos(w), -r * Math.sin(w)]); }
  }
  return out;
}

interface Coast { ring: Spot[]; way: number }
let coasts: Coast[] | null = null;
/** Every piece of land, read once. */
export function land(): Coast[] {
  return (coasts ??= LAND.split(' ').map((line) => {
    const ring: Spot[] = [], at = [0, 0]; let i = 0, n = 0;
    while (i < line.length) {
      let v = 0, shift = 0, c; do { c = line.charCodeAt(i++) - 63; v |= (c & 31) << shift; shift += 5; } while (c >= 32);
      at[n % 2] += v & 1 ? ~(v >> 1) : v >> 1; if (n++ % 2) ring.push(spotOf(at[1] / 10, at[0] / 10));
    }
    // Seen from over its own middle, which way round it goes.
    const m = ring.reduce<Spot>((a, p) => [a[0] + p[0], a[1] + p[1], a[2] + p[2]], [0, 0, 0]), over = { latitude: Math.atan2(m[2], Math.hypot(m[0], m[1])) / RAD, longitude: Math.atan2(m[1], m[0]) / RAD };
    return { ring, way: turned(outline(ring, over)) };
  }));
}

/** Adds a ring to what is drawn. When it goes round the far end, it is everything outside its line, so the page round it is added too. */
function trace(c: { moveTo(x: number, y: number): void; lineTo(x: number, y: number): void; closePath(): void }, ring: [number, number][], r: number, outside: boolean) {
  ring.forEach(([x, y], i) => (i ? c.lineTo(r + x * r, r + y * r) : c.moveTo(r + x * r, r + y * r))); c.closePath();
  if (outside) { c.moveTo(-9 * r, -9 * r); c.lineTo(11 * r, -9 * r); c.lineTo(11 * r, 11 * r); c.lineTo(-9 * r, 11 * r); c.closePath(); }
}
/** Each coast as it is seen, and whether its land lies outside the line. */
const coastsOver = (view: View) => land().map(({ ring, way }) => { const o = outline(ring, view), by = turned(o); return { o, outside: by * way < 0 && Math.abs(by) > 0.5 }; });
/** The land as it is seen, on a ball as wide as twice r. It is to be filled by the even-odd rule. */
export function landPath(view: View, r: number): Path2D { const all = new Path2D(); for (const { o, outside } of coastsOver(view)) trace(all, o, r, outside); return all; }
/** Tells whether a point of the ball, as it is seen, is land. */
export function landOver(view: View) {
  const all = coastsOver(view);
  return (x: number, y: number) => all.reduce((is, { o, outside }) => { let inside = outside; for (let i = 0, j = o.length - 1; i < o.length; j = i++) { const a = o[i], b = o[j]; if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) inside = !inside; } return is !== inside; }, false);
}

/** Where the sun stands overhead, as a point on the ball. */
export function sunOverhead(ms: number): Spot {
  const high = (latitude: number, longitude: number) => Math.sin(sunAltitude(ms, { latitude, longitude } as UserLocation) * RAD), s: Spot = [high(0, 0), high(0, 90), high(90, 0)], n = Math.hypot(...s);
  return [s[0] / n, s[1] / n, s[2] / n];
}
/** The part of the ball on which the sun stands lower than this many degrees. */
export function darkPath(sun: Spot, below: number, view: View, r: number): Path2D {
  const [x, y, z] = sun, h = Math.hypot(x, y) || 1e-9, u: Spot = [-y / h, x / h, 0], w: Spot = [-z * u[1], z * u[0], x * u[1] - y * u[0]], up = Math.sin(below * RAD), out = Math.cos(below * RAD);
  const ring = Array.from({ length: 96 }, (_, i): Spot => { const a = (i / 96) * 2 * Math.PI, p = out * Math.cos(a), q = out * Math.sin(a); return [up * x + p * u[0] + q * w[0], up * y + p * u[1] + q * w[1], up * z + p * u[2] + q * w[2]]; });
  const far = -seen(sun, view)[2] < up, flat = outline(ring, view), path = new Path2D();
  trace(path, flat, r, far); return path;
}

/** The view that brings a place to the middle, a little lower than it, and never so far over a pole that the land is lost. */
export const viewOf = ({ latitude, longitude }: { latitude: number; longitude: number }): View => ({ latitude: Math.max(-62, Math.min(62, latitude * 0.86)), longitude });
/** On the way from one view to another, by the shorter side. */
export function between(a: View, b: View, k: number): View {
  const by = ((((b.longitude - a.longitude) % 360) + 540) % 360) - 180;
  return { latitude: a.latitude + (b.latitude - a.latitude) * k, longitude: a.longitude + by * k };
}
