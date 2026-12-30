import type { ThemeMode } from '../types';

const MOST_CHROMA = 0.145;
const linear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

/**
 * A colour someone picked, calmed to sit with the theme: the hue is theirs, the strength is
 * limited. Greys come back as they are, and so do quiet colours that can be read on the page.
 */
export function softColor(hex: string, theme: ThemeMode): string {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return hex;
  const [r, g, b] = [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16) / 255));
  // sRGB to OKLab, where equal steps look equal.
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const light = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const c = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const chroma = Math.hypot(a, c), [low, high] = theme === 'dark' ? [0.72, 0.82] : [0.46, 0.54];
  if (chroma <= 0.05 || (chroma <= MOST_CHROMA && (theme === 'dark' ? light > 0.62 : light < 0.62))) return hex;
  const hue = ((Math.atan2(c, a) * 180) / Math.PI + 360) % 360;
  return `oklch(${Math.min(high, Math.max(low, light)).toFixed(3)} ${Math.min(chroma, MOST_CHROMA).toFixed(3)} ${hue.toFixed(1)})`;
}
