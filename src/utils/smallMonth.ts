/** Where the days of a small month stand. A ring round today has room on every side: in the first row and the last, beside a day off and at the edge. */
export const DOTS = { across: 14, down: 12, edge: 7, day: 2.4, off: 3.8, ring: 5.8, line: 1.4, width: 98, height: 74 };
export const dotAt = (place: number) => ({ x: DOTS.edge + (place % 7) * DOTS.across, y: DOTS.edge + Math.floor(place / 7) * DOTS.down });
