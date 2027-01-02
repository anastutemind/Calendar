import { useSyncExternalStore } from 'react';

/**
 * How the screen is shared out.
 * Upright there is one page, with the way between the pages along its foot. On its side a screen is wide and low:
 * the way between the pages stands along the left edge, and where there is room for two, the month stays in view
 * beside the page that is open. Each of the two is then about as wide as a phone, which is what the pages are drawn for.
 */
export interface Room { /** The screen lies on its side. */ side: boolean; /** The month and the open page stand side by side. */ paired: boolean; /** A phone on its side: too low for a picture over the month. */ low: boolean; /** Width of the way between the pages. */ rail: number; /** Width of the month. */ month: number; /** Width of what it stands in. */ place: number; /** Width of any other page. */ page: number; /** The way between the pages stands along the right edge, where the phone's camera is. */ turned: boolean; /** The line to swipe on, that lies over the foot of the page. */ foot: number; /** Everything begins below the phone's own bar, which has one colour from edge to edge. */ capped: boolean }

/** The least a page can be, as it was drawn, and the least a month can be read in. */
const PAGE = 392, MONTH = 276;
/** The most either of them grows to, on a tablet. */
const WIDEST_MONTH = 680, WIDEST_PAGE = 520;

/** A month whose colours reach the edges, as water and as a picture, fills a tablet that is held upright. */
const FULL = new Set(['tide', 'wall']);

/** What lies over the edges of the screen on its side. */
export interface Edges { left: number; right: number; foot: number; turned: boolean }
const NONE: Edges = { left: 0, right: 0, foot: 0, turned: false };

export function shareOut(width: number, height: number, design = '', edges = NONE): Room {
  const side = width > height * 1.12 && width >= 560, low = side && height < 560, rest = { turned: side && edges.turned, foot: side ? edges.foot : 0, capped: low || side && FULL.has(design) };
  if (!side) return { ...rest, side, paired: false, low: false, rail: 0, month: Math.min(width, FULL.has(design) ? 1100 : WIDEST_MONTH), place: width, page: Math.min(width, WIDEST_PAGE) };
  const rail = low ? 68 : 92, room = width - edges.left - edges.right - rail;
  // Room for one page only. What it leaves goes to the way between the pages, so that no bare strip is left at its sides.
  if (room < PAGE + MONTH) { const one = Math.min(room, WIDEST_PAGE); return { ...rest, side, paired: false, low, rail: rail + room - one, month: one, place: one, page: one }; }
  const page = Math.round(Math.min(WIDEST_PAGE, Math.max(PAGE, room * 0.48)));
  return { ...rest, side, paired: true, low, rail, month: Math.min(room - page, WIDEST_MONTH), place: room - page, page };
}

// The keyboard takes height away while something is written. That does not lay the screen on its side, so the most that was seen at this width counts.
const tallest = new Map<number, number>();
let last: Room | null = null, was = '';
export function roomNow(): Room {
  const { innerWidth: w, innerHeight: h } = window, whole = Math.max(h, tallest.get(w) ?? 0), { dataset: { design }, style } = document.documentElement, of = (name: string) => parseFloat(style.getPropertyValue(name)) || 0;
  const edges = { left: of('--cut-left'), right: of('--cut-right'), foot: of('--foot'), turned: of('--turned') === 1 }, key = `${w} ${whole} ${design} ${Object.values(edges).join()}`;
  tallest.set(w, whole);
  if (!last || key !== was) { was = key; last = shareOut(w, whole, design, edges); }
  return last;
}
const listen = (tell: () => void) => {
  const look = new MutationObserver(tell); look.observe(document.documentElement, { attributeFilter: ['data-design'] });
  window.addEventListener('resize', tell);
  return () => { look.disconnect(); window.removeEventListener('resize', tell); };
};
/** The room there is. Whatever uses it is drawn again when the phone is turned. */
export const useShare = () => useSyncExternalStore(listen, roomNow);
export const usePageWidth = () => useSyncExternalStore(listen, () => roomNow().page);
export const useMonthWidth = () => useSyncExternalStore(listen, () => roomNow().month);
/** What the phone's own bar takes from the top of a page. Where the screen is capped, every page begins below that bar. */
export const clockRoom = () => (roomNow().capped ? 0 : parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--status-bar')) || 0);
