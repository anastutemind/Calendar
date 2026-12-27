/** How the sky looks for a given height of the sun. */
const STOPS: [altitude: number, r: number, g: number, b: number][] = [
  [-18, 12, 19, 38], [-12, 24, 36, 76], [-7, 53, 67, 120], [-3, 137, 99, 131], [0, 216, 138, 99], [4, 232, 184, 125], [10, 137, 182, 215], [35, 88, 150, 206],
];

export function skyAt(altitude: number): string {
  const i = STOPS.findIndex((s) => s[0] >= altitude);
  if (i === 0) return `rgb(${STOPS[0].slice(1).join(',')})`;
  if (i < 0) return `rgb(${STOPS[STOPS.length - 1].slice(1).join(',')})`;
  const a = STOPS[i - 1], b = STOPS[i], k = (altitude - a[0]) / (b[0] - a[0]);
  return `rgb(${[1, 2, 3].map((n) => Math.round(a[n] + (b[n] - a[n]) * k)).join(',')})`;
}

export type StageName = 'night' | 'astronomical' | 'nautical' | 'civil' | 'golden' | 'day';

export const STAGES: Record<StageName, { name: string; looks: string; scene: [string, string]; land: string; stars: number; sun: number | null }> = {
  day: { name: 'Daylight', looks: 'Full, clear light', scene: ['#5694ce', '#c1def0'], land: '#447153', stars: 0, sun: 11 },
  golden: { name: 'Golden hour', looks: 'Low sun, long shadows', scene: ['#84afd0', '#f7cd8e'], land: '#695a37', stars: 0, sun: 27 },
  civil: { name: 'Civil twilight', looks: 'Sun is down, still easy to see', scene: ['#5265a0', '#e59970'], land: '#34344e', stars: 1, sun: null },
  nautical: { name: 'Nautical twilight', looks: 'Only outlines are left', scene: ['#223063', '#86648c'], land: '#161b33', stars: 4, sun: null },
  astronomical: { name: 'Astronomical twilight', looks: 'A last trace of glow', scene: ['#121c3c', '#2e3a6a'], land: '#0c1124', stars: 6, sun: null },
  night: { name: 'Night', looks: 'Fully dark, all stars out', scene: ['#080d1c', '#131b35'], land: '#05080e', stars: 8, sun: null },
};

export const stageAt = (altitude: number): StageName =>
  altitude >= 6 ? 'day' : altitude >= -0.833 ? 'golden' : altitude >= -6 ? 'civil' : altitude >= -12 ? 'nautical' : altitude >= -18 ? 'astronomical' : 'night';

/** Overhead and at the horizon, by the height of the sun. Overhead stays deep enough for white text. */
const AROUND: [altitude: number, high: number[], low: number[]][] = [
  [-18, [6, 11, 25], [17, 27, 54]], [-12, [11, 20, 46], [38, 52, 98]], [-6, [27, 42, 88], [142, 96, 124]], [-1, [44, 70, 124], [226, 140, 92]],
  [4, [48, 90, 148], [243, 190, 128]], [12, [38, 98, 164], [176, 208, 228]], [40, [26, 92, 164], [132, 182, 222]],
];

export function skyAround(altitude: number): [string, string] {
  const last = AROUND[AROUND.length - 1], a = Math.min(last[0], Math.max(AROUND[0][0], altitude));
  const i = Math.max(1, AROUND.findIndex((s) => s[0] >= a)), p = AROUND[i - 1], q = AROUND[i], k = (a - p[0]) / (q[0] - p[0]);
  const mix = (u: number[], v: number[]) => `rgb(${u.map((n, j) => Math.round(n + (v[j] - n) * k)).join(',')})`;
  return [mix(p[1], q[1]), mix(p[2], q[2])];
}
