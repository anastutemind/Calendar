/** How the sky looks for a given height of the sun. */
const STOPS: [altitude: number, r: number, g: number, b: number][] = [
  [-18, 11, 18, 40], [-12, 22, 36, 82], [-7, 50, 66, 128], [-3, 141, 98, 134], [0, 226, 138, 94], [4, 240, 186, 120], [10, 134, 184, 222], [35, 82, 152, 216],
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
  day: { name: 'Daylight', looks: 'Full, clear light', scene: ['#4f94d6', '#bfe0f5'], land: '#3f7350', stars: 0, sun: 11 },
  golden: { name: 'Golden hour', looks: 'Low sun, long shadows', scene: ['#7fb0d6', '#ffd08a'], land: '#6b5a34', stars: 0, sun: 27 },
  civil: { name: 'Civil twilight', looks: 'Sun is down, still easy to see', scene: ['#4f64a6', '#f09a6c'], land: '#333350', stars: 1, sun: null },
  nautical: { name: 'Nautical twilight', looks: 'Only outlines are left', scene: ['#1f2f68', '#8a6390'], land: '#151a35', stars: 4, sun: null },
  astronomical: { name: 'Astronomical twilight', looks: 'A last trace of glow', scene: ['#101b40', '#2b3870'], land: '#0b1026', stars: 6, sun: null },
  night: { name: 'Night', looks: 'Fully dark, all stars out', scene: ['#070c1e', '#111a38'], land: '#04070f', stars: 8, sun: null },
};

export const stageAt = (altitude: number): StageName =>
  altitude >= 6 ? 'day' : altitude >= -0.833 ? 'golden' : altitude >= -6 ? 'civil' : altitude >= -12 ? 'nautical' : altitude >= -18 ? 'astronomical' : 'night';
