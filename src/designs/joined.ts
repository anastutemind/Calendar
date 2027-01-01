/**
 * Colour tiles: the chosen day and the card that opens under it, as one shape.
 *
 * Between any two tiles there is the same gap. Where the day meets the card the outline turns inwards round the corner of the tile
 * beside it: that curve has the same centre as the tile's own corner and is larger by the gap, so the gap keeps its width all the way.
 * Every straight line lies on a whole pixel of the screen.
 */
export interface Join { /** Width of the seven columns. */ width: number; column: number; /** Height of one week, and of the card's place. */ row: number; card: number; gap: number; corner: number }
const n = (x: number) => String(Math.round(x * 1000) / 1000);

export function joinedPath({ width, column, row, card, gap, corner: r }: Join, dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1): string {
  const snap = (x: number) => Math.round(x * dpr) / dpr, half = snap(gap / 2), wide = width / 7, a = snap(column * wide) + half, b = snap((column + 1) * wide) - half, left = half, right = snap(width) - half;
  const top = 0, neck = snap(row), foot = snap(row + card) - 2 * half, into = r + 2 * half, big = Math.min(22, card / 3), arc = (q: number, turn: 0 | 1, x: number, y: number) => `A${n(q)} ${n(q)} 0 0 ${turn} ${n(x)} ${n(y)}`;
  const down = column === 6 ? `V${n(foot - big)}` : `V${n(neck - into)}${arc(into, 0, b + into, neck)}H${n(right - big)}${arc(big, 1, right, neck + big)}V${n(foot - big)}`;
  const up = column === 0 ? `V${n(top + r)}` : `V${n(neck + big)}${arc(big, 1, left + big, neck)}H${n(a - into)}${arc(into, 0, a, neck - into)}V${n(top + r)}`;
  return `M${n(a + r)} ${n(top)}H${n(b - r)}${arc(r, 1, b, top + r)}${down}${arc(big, 1, right - big, foot)}H${n(left + big)}${arc(big, 1, left, foot - big)}${up}${arc(r, 1, a + r, top)}Z`;
}
