export type Point = readonly [number, number];
/** Where the weeks sit: the top and bottom of each row of days, and the width they share. */
export interface Rows { width: number; height: number; tops: number[]; bottoms: number[] }

/** The line along which a month begins: in from the left under the old month, up, and out to the right. `inset` sets it inside another line. */
export function borderOf(start: number, g: Rows, inset = 0): Point[] {
  const row = Math.floor(start / 7), column = start % 7, top = g.tops[row] + inset, bottom = g.bottoms[row] + inset, x = (column * g.width) / 7 + inset;
  return column === 0 ? [[0, top], [g.width, top]] : [[0, bottom], [x, bottom], [x, top], [g.width, top]];
}

/** One unbroken path through the points, with every inner corner rounded. */
export function rounded(points: readonly Point[], radius: number, closed = false): string {
  const p = points.filter((a, i) => i === 0 || Math.hypot(a[0] - points[i - 1][0], a[1] - points[i - 1][1]) > 0.01);
  const n = (v: number) => String(Math.round(v * 100) / 100);
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) {
    const [a, b, c] = [p[i - 1], p[i], p[i + 1]];
    const before = Math.hypot(b[0] - a[0], b[1] - a[1]), after = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const r = Math.min(radius, before / 2, after / 2);
    d += `L${n(b[0] + ((a[0] - b[0]) / before) * r)} ${n(b[1] + ((a[1] - b[1]) / before) * r)}Q${n(b[0])} ${n(b[1])} ${n(b[0] + ((c[0] - b[0]) / after) * r)} ${n(b[1] + ((c[1] - b[1]) / after) * r)}`;
  }
  const last = p[p.length - 1];
  return `${d}L${n(last[0])} ${n(last[1])}${closed ? 'Z' : ''}`;
}

/** The ground of every second month, so neighbouring months are told apart by shade as well. */
export function shadeOf(starts: readonly number[], g: Rows, radius: number): string {
  let d = '';
  for (let i = 0; i < starts.length; i += 2) {
    const next = starts[i + 1];
    // Out along this border, back along the next one (or round the foot of the page).
    const back: Point[] = next === undefined ? [[g.width, g.height], [0, g.height]] : [...borderOf(next, g)].reverse();
    const line = rounded(borderOf(starts[i], g), radius), home = rounded(back, radius);
    d += `${line}${home.replace('M', 'L')}Z`;
  }
  return d;
}

/** Turned on its side, for weeks that run downwards. */
export const turned = (points: readonly Point[]): Point[] => points.map(([x, y]) => [y, x]);
