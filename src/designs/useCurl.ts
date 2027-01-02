import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { PAPER, cut, drawCurl, shapeOf, type Sheet } from './curl';
import { clamp, easeInOut, easeOut, prefersStill } from './motion';
import { landing, rustle } from './sound';
import type { Follower } from './usePager';

/** What shows faintly through the paper: the big number and the dates, where they stand on the page. */
function ghostOf(page: HTMLElement): (c: CanvasRenderingContext2D) => void {
  const at = page.getBoundingClientRect(), words: { text: string; font: string; color: string; x: number; y: number }[] = [], big: { d: Path2D; m: number[]; color: string }[] = [];
  page.querySelectorAll<SVGSVGElement>('.big-number').forEach((svg) => {
    const box = svg.getBoundingClientRect(), color = getComputedStyle(svg).fill;
    svg.querySelectorAll<SVGPathElement>('.number path').forEach((p) => { const m = p.getCTM(); if (m) big.push({ d: new Path2D(p.getAttribute('d') ?? ''), m: [m.a, m.b, m.c, m.d, m.e + box.left - at.left, m.f + box.top - at.top], color }); });
  });
  page.querySelectorAll<HTMLElement>('.cell-main, .wide-date b, .big-title, .poster-line b, h2').forEach((e) => { const b = e.getBoundingClientRect(), s = getComputedStyle(e); if (b.width) words.push({ text: e.textContent ?? '', font: `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`, color: s.color, x: b.left - at.left + b.width / 2, y: b.top - at.top + b.height / 2 }); });
  return (c) => {
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const b of big) { c.save(); c.transform(b.m[0], b.m[1], b.m[2], b.m[3], b.m[4], b.m[5]); c.fillStyle = b.color; c.fill(b.d); c.restore(); }
    for (const w of words) { c.font = w.font; c.fillStyle = w.color; c.fillText(w.text, w.x, w.y); }
  };
}

const ABOVE = 96;

/**
 * Turns pages like sheets of paper on a pad. The pages never slide: the one that is turned rolls off the next, which has been
 * lying under it all along. Going back, the sheet comes over again from the left.
 * Everything here follows one number, x: how far the finger has pulled, or how much of the turn is left.
 */
export function useCurl({ pad, theme, sheetOf }: { /** What holds the element with the pages in it. */ pad: RefObject<HTMLElement | null>; theme: 'light' | 'dark'; /** Where the sheet is now, in the page's own measures. */ sheetOf: (page: HTMLElement) => Sheet }) {
  const live = useRef({ x: 0, frame: 0, slant: 0, last: 0, when: 0, lands: 0, canvas: null as HTMLCanvasElement | null, ghosts: new WeakMap<HTMLElement, ReturnType<typeof ghostOf>>(), sheet: null as Sheet | null }), args = useRef({ theme, sheetOf });
  useEffect(() => { args.current = { theme, sheetOf }; });
  const follow = useMemo<Follower & { stop: () => void }>(() => {
    const s = live.current, track = { get current() { return pad.current?.querySelector<HTMLElement>(':scope > [data-pad]') ?? null; } }, pages = () => [...(track.current?.querySelectorAll<HTMLElement>(':scope > [data-side]') ?? [])];
    const clear = () => { cancelAnimationFrame(s.frame); s.frame = 0; s.x = 0; s.sheet = null; s.slant = 0; s.canvas?.remove(); pages().forEach((e) => { delete e.dataset.curl; e.style.clipPath = ''; }); rustle(0); };
    const draw = (x: number) => {
      const all = pages(), one = all.find((e) => e.dataset.side === '0'), wide = track.current?.clientWidth || window.innerWidth;
      s.x = x;
      if (!one || !track.current) return;
      s.sheet ??= args.current.sheetOf(one);
      const top = x < 0 ? one : all.find((e) => e.dataset.side === '-1'), under = x < 0 ? all.find((e) => e.dataset.side === '1') : one, p = clamp(x < 0 ? -x / wide : 1 - x / wide), { sheet } = s, high = sheet.bottom - sheet.top + 2 * ABOVE;
      all.forEach((e) => { const to = e === top ? 'top' : e === under ? 'under' : ''; if ((e.dataset.curl ?? '') !== to) { if (to) e.dataset.curl = to; else delete e.dataset.curl; } if (e !== top) e.style.clipPath = ''; });
      if (!s.canvas) { s.canvas = document.createElement('canvas'); s.canvas.className = 'curl'; s.canvas.setAttribute('aria-hidden', 'true'); }
      const c = s.canvas, px = Math.min(2, window.devicePixelRatio || 1);
      if (c.parentElement !== track.current) track.current.append(c);
      if (c.width !== Math.round(wide * px) || c.height !== Math.round(high * px)) { c.width = Math.round(wide * px); c.height = Math.round(high * px); }
      c.style.cssText = `top:${sheet.top - ABOVE}px;width:${wide}px;height:${high}px`;
      const g = c.getContext('2d');
      if (!g) return;
      g.setTransform(px, 0, 0, px, 0, 0); g.clearRect(0, 0, wide, high); g.translate(0, ABOVE - sheet.top);
      const shape = shapeOf(sheet, { p, slant: s.slant || 0.16 });
      if (!top) return;
      top.style.clipPath = cut(shape.flat);
      let ghost = s.ghosts.get(top);
      if (!ghost) { ghost = ghostOf(top); s.ghosts.set(top, ghost); }
      drawCurl(g, sheet, shape, PAPER[args.current.theme], ghost);
      // Paper is as loud as it is quick.
      const now = performance.now(), quick = Math.abs(x - s.last) / Math.max(8, now - s.when); s.last = x; s.when = now;
      // As it comes down, its landing is what is heard.
      rustle(clamp(quick / 1.6) * (p > 0.02 && p < 0.98 ? 1 : 0) * (s.lands - now < 420 && s.lands > now ? 0.2 : 1));
    };
    return {
      still: true,
      at: () => s.x,
      move: (x, y) => {
        cancelAnimationFrame(s.frame); s.frame = 0; s.lands = 0;
        if (!s.slant) { const h = window.innerHeight; s.slant = clamp(((y ?? h * 0.75) / h - 0.42) * 0.75, -0.2, 0.22); if (Math.abs(s.slant) < 0.06) s.slant = 0.06; s.last = x; s.when = performance.now(); }
        if (Math.abs(x) < 0.5) x = 0.5 * (x < 0 ? -1 : 1);
        draw(x);
      },
      settle: (from) => {
        cancelAnimationFrame(s.frame);
        if (Math.abs(from) < 1 || prefersStill()) { clear(); return true; }
        const wide = track.current?.clientWidth || window.innerWidth, whole = Math.abs(from) > wide * 0.97, t0 = performance.now(), long = whole ? 760 : 260 + (420 * Math.abs(from)) / wide, ease = whole ? easeInOut : easeOut;
        if (whole) s.slant = 0.18;
        landing(long / 1000, Math.abs(from) < wide / 2 ? 0.6 : 1);
        s.lands = t0 + long;
        // On its way out the sheet is let go at the end; on its way back it is laid down.
        const step = (t: number) => { const k = clamp((t - t0) / long); if (k >= 1) { clear(); return; } draw(from * (1 - ease(k))); s.frame = requestAnimationFrame(step); };
        s.last = from; s.when = t0; draw(from); s.frame = requestAnimationFrame(step);
        return true;
      },
      stop: clear,
    };
  }, [pad]);
  useEffect(() => follow.stop, [follow]);
  return follow;
}
