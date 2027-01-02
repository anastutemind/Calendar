import { useSettings } from '../context/SettingsContext';
import { statusBar, useShare } from './room';
import { fitWide } from './wide';

/** The place a page has where the month was, on a screen that lies on its side. */
export interface Beside {
  /** A phone. */ low: boolean; /** From the day at the left to the edge of the screen. */ page: number; /** From under the buttons to the foot of the screen. */ tall: number;
  /** What a page keeps clear at either side, as --edge does. */ edge: number; /** What the phone's own buttons take of the right edge: a track goes on under them, and nothing else does. */ right: number; /** What the line to swipe on takes of the foot. */ foot: number; /** There is room for two things side by side. */ two: boolean;
  /** How wide the next big day is beside the list of the others, where that leaves the list enough. */ lead: number | null;
}

/** The narrowest screen, in points, on which a page puts two things side by side. The style sheets say the same. */
const TWO = 720;
/** The keyboard takes height away while something is written. A page is laid out for the height it has without it. */
const tallest = new Map<number, number>();

/** Nothing while the screen stands upright. */
export function useBeside(): Beside | null {
  const { settings: { design } } = useSettings(), { side, low, page, field, left, right, foot } = useShare();
  if (!side) return null;
  const { innerWidth: w, innerHeight: h } = window, height = Math.max(h, tallest.get(w) ?? 0), clock = statusBar();
  tallest.set(w, height);
  const { bar } = fitWide({ design, height, low, field, left, right, clock, foot, weeks: 5 });
  const edge = Math.max(24, right + 12, (page - 940) / 2), free = page - 2 * edge;
  return { low, page, tall: height - clock - bar, edge, right, foot, two: w >= TWO, lead: free < 540 ? null : low ? Math.round(Math.min(240, free * 0.37)) : 300 };
}
