export type Point = readonly [number, number];
/** Where the weeks sit: the top and bottom of each row of days, and the width they share. */
export interface Rows { width: number; height: number; tops: number[]; bottoms: number[] }

/** Between two lines that share a week, and between a line and the days beside it. */
const APART = 4, CLEAR = 3;
/** Below this height a week is on its way to being folded. */
const FOLDING = 24;

/** Room a week needs for the lines that run through it: above its days, and below them. */
export function gutters(columns: readonly number[]): { above: number; below: number } {
  const n = columns.length;
  return { above: n * APART, below: columns.some((c) => c > 0) ? n * APART + 1 : 0 };
}

/**
 * The line along which a month begins: in from the left under the old month, up, and out to the right.
 * With `roomy` it runs in the gutters of its week, clear of every day; otherwise along the edges of the days.
 */
function along(row: number, column: number, g: Rows, rank: number, count: number, aside: number, roomy: boolean): Point[] {
  // A week that is folded away has no gutters either, so its step closes with it instead of leaving a notch.
  const open = Math.min(1, Math.max(0, g.bottoms[row] - g.tops[row]) / FOLDING), middle = (rank - (count - 1) / 2) * APART;
  const top = g.tops[row] + open * (roomy ? -CLEAR - (count - 1 - rank) * APART : middle), bottom = g.bottoms[row] + open * (roomy ? CLEAR + rank * APART : middle);
  const x = (column * g.width) / 7 + aside;
  return column === 0 ? [[0, top], [g.width, top]] : [[0, bottom], [x, bottom], [x, top], [g.width, top]];
}

/**
 * Every line on the page, for calendars whose months begin at the given days. Lines that share a week are
 * ordered by where they start, so that they never cross; two that begin on one day run side by side.
 */
export function linesOf(starts: readonly (readonly number[])[], g: Rows, roomy: boolean): { calendar: number; start: number; points: Point[] }[] {
  const each = starts.flatMap((list, calendar) => list.map((start) => ({ calendar, start })));
  return each.map(({ calendar, start }) => {
    const row = Math.floor(start / 7), mates = each.filter((m) => Math.floor(m.start / 7) === row).sort((a, b) => a.start - b.start || a.calendar - b.calendar);
    const rank = mates.findIndex((m) => m.calendar === calendar && m.start === start), twins = mates.filter((m) => m.start === start);
    const aside = twins.length > 1 ? (twins.findIndex((m) => m.calendar === calendar) - (twins.length - 1) / 2) * 3 : 0;
    return { calendar, start, points: along(row, start % 7, g, rank, mates.length, aside, roomy) };
  });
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
export function shadeOf(borders: readonly (readonly Point[])[], g: Rows, radius: number): string {
  let d = '';
  for (let i = 0; i < borders.length; i += 2) {
    const next = borders[i + 1];
    // Out along this border, back along the next one (or round the foot of the page).
    const back: Point[] = next === undefined ? [[g.width, g.height], [0, g.height]] : [...next].reverse();
    const line = rounded(borders[i], radius), home = rounded(back, radius);
    d += `${line}${home.replace('M', 'L')}Z`;
  }
  return d;
}

/** Turned on its side, for weeks that run downwards. */
export const turned = (points: readonly Point[]): Point[] => points.map(([x, y]) => [y, x]);

/** A name written between two weeks, which the grid leaves clear. */
export interface Label { left: number; right: number; top: number; bottom: number }

/**
 * The lines between the days. Where a month's own line already runs along the edge of a week, the grid stops at it
 * and carries on at the same height, so the two read as one drawing.
 */
export function gridOf(lines: readonly { start: number; points: readonly Point[] }[], g: Rows, labels: readonly Label[] = []): string {
  const n = (v: number) => String(Math.round(v * 100) / 100), weeks = g.tops.length;
  const edge = [...g.tops, g.height], from = edge.map(() => 0), to = edge.map(() => g.width);
  const inWeek = (row: number) => lines.filter((l) => Math.floor(l.start / 7) === row);
  for (let row = 0; row < weeks; row++) {
    for (const { points: p } of inWeek(row)) if (p.length === 4 && row + 1 < weeks) {
      edge[row + 1] = Math.max(edge[row + 1] === g.tops[row + 1] ? -Infinity : edge[row + 1], p[0][1]);
      from[row + 1] = Math.max(from[row + 1], p[1][0]);
    }
  }
  // The top of a month is settled last: it lies nearest the days it belongs to.
  for (let row = 0; row < weeks; row++) {
    const own = inWeek(row).map((l) => l.points);
    if (own.length) edge[row] = Math.min(...own.map((p) => p[p.length - 1][1]));
    for (const p of own) to[row] = Math.min(to[row], p.length === 4 ? p[2][0] : 0);
  }
  let d = '';
  edge.forEach((y, i) => { if (to[i] - from[i] > 0.5) d += `M${n(from[i])} ${n(y)}H${n(to[i])}`; });
  for (let row = 0; row < weeks; row++) {
    for (let column = 0; column <= 7; column++) {
      if (column > 0 && inWeek(row).some((l) => l.start % 7 === column)) continue;
      const x = (column * g.width) / 7;
      let y = edge[row];
      for (const l of labels.filter((l) => l.left < x && l.right > x && l.bottom > edge[row] && l.top < edge[row + 1]).sort((a, b) => a.top - b.top)) {
        if (l.top > y) d += `M${n(x)} ${n(y)}V${n(l.top)}`;
        y = Math.max(y, l.bottom);
      }
      if (edge[row + 1] - y > 0.5) d += `M${n(x)} ${n(y)}V${n(edge[row + 1])}`;
    }
  }
  return d;
}
