/** How the sky looks for a given height of the sun. */
const STOPS: [altitude: number, r: number, g: number, b: number][] = [
  [-18, 17, 21, 32], [-12, 31, 38, 58], [-7, 61, 70, 98], [-3, 124, 102, 122], [0, 187, 138, 114], [4, 208, 178, 140], [10, 146, 174, 195], [35, 108, 145, 178],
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
  day: { name: 'Daylight', looks: 'Full, clear light', scene: ['#6c93b4', '#c6d6df'], land: '#526b5b', stars: 0, sun: 11 },
  golden: { name: 'Golden hour', looks: 'Low sun, long shadows', scene: ['#92abbe', '#dfc59a'], land: '#635940', stars: 0, sun: 27 },
  civil: { name: 'Civil twilight', looks: 'Sun is down, still easy to see', scene: ['#5d688c', '#c4967c'], land: '#373848', stars: 1, sun: null },
  nautical: { name: 'Nautical twilight', looks: 'Only outlines are left', scene: ['#2c3553', '#7b687f'], land: '#1b1e2c', stars: 4, sun: null },
  astronomical: { name: 'Astronomical twilight', looks: 'A last trace of glow', scene: ['#191f32', '#373f5a'], land: '#10131d', stars: 6, sun: null },
  night: { name: 'Night', looks: 'Fully dark, all stars out', scene: ['#0c0f17', '#191e2c'], land: '#07090d', stars: 8, sun: null },
};

export const stageAt = (altitude: number): StageName =>
  altitude >= 6 ? 'day' : altitude >= -0.833 ? 'golden' : altitude >= -6 ? 'civil' : altitude >= -12 ? 'nautical' : altitude >= -18 ? 'astronomical' : 'night';
