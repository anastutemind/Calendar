import { fonts } from './fonts';
import { FIGURES } from './numerals';

/** A number set in the big figures: its parts side by side, and what is seen of the whole, at a size of 100. */
function numberOf(text: string, language: string) {
  const zero = { urdu: 0x6f0, arabic: 0x660, hindi: 0x966 }[language], script = zero && text.codePointAt(0)! >= zero ? language : 'latin', first = script === 'latin' ? 48 : zero!, { english, hindi, urdu } = fonts();
  const figures = FIGURES[script === 'hindi' ? hindi : script === 'urdu' ? urdu : script === 'arabic' || english === 'own' ? script : english];
  // Set as close as big figures want to be, whatever room their typeface leaves around them.
  const gap = (figures.reduce((most, f) => Math.max(most, f.up), 0)) * (script === 'latin' ? 0.075 : 0.1);
  const parts = [...text].map((c) => figures[c.codePointAt(0)! - first]).filter((f) => !!f), at: number[] = [];
  let x = 0; parts.forEach((f, i) => { if (i) x += gap; at.push(x); x += f.wide; });
  const up = Math.max(...parts.map((f) => f.up)), down = Math.max(...parts.map((f) => f.down));
  return { parts, at, wide: x, up, down };
}

/** How high a number can be, so that it is no wider than this and no higher than the most. */
export const heightFor = (text: string, language: string, width: number, most: number) => Math.floor(Math.min(most, width / (layNumber(text, language, 9999, 100, undefined, 0).seen / 100)));

/** Lays a number out as big as its room, on the line that comes down from its place in the week. */
export function layNumber(text: string, language: string, width: number, height: number, from: number | undefined, reach: number) {
  const { parts, at, wide, up, down } = numberOf(text, language), drop = from === undefined ? 0 : 0.8 * reach, most = Math.min((height - drop) / (up + down), (width - 1.45 * reach) / wide), edge = 0.25 * reach, side = 0.6 * reach;
  let k = most, seen = wide * k, tall = (up + down) * k, top = drop + (height - drop - tall) / 2, left = (width - seen) / 2, touch = 0;
  if (from !== undefined) {
    // The line comes down on the top of a figure and never beside it. The number stands as near the middle as that allows, and at
    // the edge of the page it is set a little smaller when only that brings a top under the line.
    const ink = parts.flatMap((f, i) => f.sky.map((y, n) => ({ x: at[i] + n * 2 + 1, y: y < 0 ? -1 : up - f.up + y }))).filter((p) => p.y >= 0);
    let best = Infinity;
    for (const size of [1, 0.93, 0.86, 0.79, 0.72, 0.66, 0.6, 0.55]) for (const p of ink) {
      const s = most * size, w = wide * s, l = from - p.x * s, over = Math.max(0, edge - l, l + w - width + edge), cost = Math.max(0, p.y - 0.07 * (up + down)) * 8 + Math.abs(l + w / 2 - width / 2) * 0.2 + over * 1000 + Math.max(0, side - l, l + w - width + side) * 12 + (1 - size) * 400;
      if (cost < best) { best = cost; k = s; seen = w; tall = (up + down) * k; left = l; top = drop + (height - drop - tall) / 2; touch = top + p.y * k + 2; }
    }
  }
  return { parts, at, k, left, top, seen, tall, line: top + up * k, touch };
}
