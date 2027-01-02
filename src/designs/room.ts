import { useSyncExternalStore } from 'react';

/**
 * How the screen is shared out.
 * Upright there is one page, with the way between the pages along its foot. On its side it is one wide scene: the chosen day stands at the
 * left, and the month fills the rest. Any other page opens where the month is, and the day stays beside it.
 */
export interface Room { /** The screen lies on its side. */ side: boolean; /** A phone on its side. */ low: boolean; /** Width of the day at the left, from the edge of the screen. */ aside: number; /** Width of all that is right of it, to the other edge. */ field: number; /** Width of what follows under a month. */ month: number; /** Width of what it stands in. */ place: number; /** Width of any other page. On its side that is all of the field, to the edge of the screen. */ page: number; /** What the phone's camera and buttons take at either side. */ left: number; right: number; /** The line to swipe on, that lies over the foot of the page. */ foot: number }

/** The most either of them grows to, on a tablet. */
const WIDEST_MONTH = 680, WIDEST_PAGE = 520;

/** A month whose colours reach the edges, as water and as a picture, fills a tablet that is held upright. */
const FULL = new Set(['tide', 'wall']);

/** What the page with the choices takes on a phone and on a tablet, while the month itself is seen whole beside it. */
const CHOICES = [360, 480];
let choosing = false;
const told = new Set<() => void>();
/** While the look of the month is being changed the page beside it is narrower, so that as much as can be is left for the month. */
export const setChoosing = (on: boolean) => { if (on === choosing) return; choosing = on; told.forEach((tell) => tell()); };

/** What lies over the edges of the screen on its side. */
export interface Edges { left: number; right: number; foot: number }
const NONE: Edges = { left: 0, right: 0, foot: 0 };
const between = (x: number, least: number, most: number) => Math.round(Math.min(most, Math.max(least, x)));

export function shareOut(width: number, height: number, design = '', { left, right, foot } = NONE, chosen = false): Room {
  const side = width > height * 1.12 && width >= 560, low = side && height < 560;
  if (!side) return { side, low: false, aside: 0, field: width, month: Math.min(width, FULL.has(design) ? 1100 : WIDEST_MONTH), place: width, page: Math.min(width, WIDEST_PAGE), left: 0, right: 0, foot: 0 };
  const free = width - left - right, aside = left + (low ? between(free * 0.265, 178, 260) : between(free * 0.315, 250, 440)), field = width - aside;
  return { side, low, aside, field, month: Math.min(field - right, WIDEST_MONTH), place: field - right, page: chosen ? Math.min(CHOICES[low ? 0 : 1], Math.round(free * 0.48)) : field, left, right, foot };
}

// The keyboard takes height away while something is written. That does not lay the screen on its side, so the most that was seen at this width counts.
const tallest = new Map<number, number>();
let last: Room | null = null, was = '';
export function roomNow(): Room {
  const { innerWidth: w, innerHeight: h } = window, whole = Math.max(h, tallest.get(w) ?? 0), { dataset: { design }, style } = document.documentElement, of = (name: string) => parseFloat(style.getPropertyValue(name)) || 0;
  const edges = { left: of('--cut-left'), right: of('--cut-right'), foot: of('--foot') }, key = `${w} ${whole} ${design} ${choosing} ${Object.values(edges).join()}`;
  tallest.set(w, whole);
  if (!last || key !== was) { was = key; last = shareOut(w, whole, design, edges, choosing); }
  return last;
}
const listen = (tell: () => void) => {
  const look = new MutationObserver(tell); look.observe(document.documentElement, { attributeFilter: ['data-design'] });
  window.addEventListener('resize', tell); told.add(tell);
  return () => { look.disconnect(); told.delete(tell); window.removeEventListener('resize', tell); };
};
/** The room there is. Whatever uses it is drawn again when the phone is turned. */
export const useShare = () => useSyncExternalStore(listen, roomNow);
export const usePageWidth = () => useSyncExternalStore(listen, () => roomNow().page);
export const useMonthWidth = () => useSyncExternalStore(listen, () => roomNow().month);
/** What the phone's own bar takes from the top of a page. On its side everything begins below that bar. */
export const clockRoom = () => (roomNow().side ? 0 : parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--status-bar')) || 0);
/** The same, whichever way the screen lies. */
export const statusBar = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--status-bar')) || 0;
