import { FIGURES } from './numerals';

/** A number set in the big figures: its parts side by side, and what is seen of the whole, at a size of 100. */
function numberOf(text: string, language: string) {
  const zero = { urdu: 0x6f0, arabic: 0x660, hindi: 0x966 }[language], script = zero && text.codePointAt(0)! >= zero ? (language as 'urdu') : 'latin', first = script === 'latin' ? 48 : zero!, figures = FIGURES[script], tight = { latin: -3, hindi: 0, urdu: -15, arabic: -15 }[script];
  const parts = [...text].map((c) => figures[c.codePointAt(0)! - first]).filter((f) => !!f), at: number[] = [];
  let x = 0; parts.forEach((f, i) => { if (i) x += parts[i - 1].after + f.before + tight; at.push(x); x += f.wide; });
  const up = Math.max(...parts.map((f) => f.up)), down = Math.max(...parts.map((f) => f.down));
  return { parts, at, wide: x, up, down };
}

/** Lays a number out as big as its room, on the line that comes down from its place in the week. */
export function layNumber(text: string, language: string, width: number, height: number, from: number | undefined, reach: number) {
  const { parts, at, wide, up, down } = numberOf(text, language), drop = from === undefined ? 0 : 0.8 * reach, k = Math.min((height - drop) / (up + down), (width - 1.45 * reach) / wide), seen = wide * k, tall = (up + down) * k;
  // The number stands in the middle, and moves over only as far as it must for the line to meet it.
  const middle = from === undefined ? width / 2 : Math.min(width - seen / 2 - 0.6 * reach, Math.max(seen / 2 + 0.6 * reach, Math.min(from + seen / 2 - 0.4 * reach, Math.max(from - seen / 2 + 0.4 * reach, width / 2)))), top = drop + (height - drop - tall) / 2, left = middle - seen / 2;
  let touch = 0;
  if (from !== undefined) {
    // It comes down to the ink under it. Between two figures it stops at the height of the nearest.
    const x = (from - left) / k, ink = parts.flatMap((f, i) => f.sky.map((y, n) => ({ x: at[i] + n * 2, y: y < 0 ? -1 : up - f.up + y }))).filter((p) => p.y >= 0).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    touch = top + (ink?.y ?? 0) * k + 2;
  }
  return { parts, at, k, left, top, seen, tall, line: top + up * k, touch };
}
