import { useSettings } from '../context/SettingsContext';
import { statusBar, useShare, type Room } from './room';
import { fitWide } from './wide';

/** What a page keeps clear at either side on a screen that lies on its side, as --edge does in the style sheets. */
export const edgeOf = ({ page, right }: Pick<Room, 'page' | 'right'>) => Math.max(24, right + 12, (page - 940) / 2);
/** Two things stand side by side where each of them then has the width it needs. The style sheets ask for .two-up. */
export const twoUp = (room: Pick<Room, 'side' | 'page' | 'right'>) => room.side && room.page - 2 * edgeOf(room) >= 490;
/** In Poster and in Colour tiles: the gap between the two halves, and how much of the rest the first one has where it is the smaller. */
export const GAP = { poster: 32, tiles: 8 } as const;
const SMALLER = { poster: 0.37, tiles: 0.4 } as const;

export interface Halves { /** A phone. */ low: boolean; /** The whole page, to the edge of the screen. */ page: number; edge: number; /** Between its edges. */ inner: number; /** From under the buttons to the foot of the screen. */ tall: number; /** What the line to swipe on lies over. */ foot: number; /** The smaller of two halves that are not alike. */ hero: number }

/** The keyboard takes height away while something is written. A page is laid out for the height it has without it. */
const tallest = new Map<number, number>();
/** How a page of Poster or Colour tiles is halved. Nothing while the screen stands upright, where there is no room for two, and in the other designs. */
export function useHalves(): Halves | null {
  const { settings: { design } } = useSettings(), room = useShare(), { low, page, field, left, right, foot } = room;
  if ((design !== 'poster' && design !== 'tiles') || !twoUp(room)) return null;
  const { innerWidth: w, innerHeight: h } = window, height = Math.max(h, tallest.get(w) ?? 0), clock = statusBar(), edge = edgeOf(room), inner = page - 2 * edge;
  tallest.set(w, height);
  const { bar } = fitWide({ design, height, low, field, left, right, clock, foot, weeks: 5 });
  return { low, page, edge, inner, tall: height - clock - bar, foot, hero: Math.round((inner - GAP[design]) * SMALLER[design]) };
}
