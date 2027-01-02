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

/** A colour from softColor as "#0a1b2c", for Android, which reads no other kind. */
export function plainHex(color: string): string {
  const [light, chroma, hue] = (color.match(/^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/)?.slice(1) ?? []).map(Number);
  if (hue === undefined) return color;
  const a = chroma * Math.cos((hue * Math.PI) / 180), b = chroma * Math.sin((hue * Math.PI) / 180);
  const l = (light + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (light - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (light - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return `#${rgb.map((v) => Math.min(1, Math.max(0, v))).map((v) => Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)).toString(16).padStart(2, '0')).join('')}`;
}
