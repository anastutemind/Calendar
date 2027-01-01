import { useCallback, useEffect, useLayoutEffect, useRef, type MouseEvent, type PointerEvent } from 'react';
import { prefersStill } from './motion';

const EASE = 'cubic-bezier(0.22, 0.9, 0.3, 1)';

/** Where a page stands across, also in the middle of a movement. */
const across = (e: HTMLElement) => { const m = /matrix(3d)?\(([^)]+)\)/.exec(getComputedStyle(e).transform), n = m?.[2].split(','); return n ? Number(n[m![1] ? 12 : 4]) || 0 : 0; };

/**
 * Turning pages with a finger. The page follows it, and when it lifts the turn is either made or taken back.
 *
 * A page can never come to rest half way. The turn is made at once, as a change of page; what slides afterwards is
 * only an animation that ends at nothing, on an element whose own place is always zero. Whatever cuts it short, such as
 * a call, a second finger or another swipe, leaves the page where it belongs.
 */
/** Something that moves with the pages, or in place of them. */
export interface Follower {
  /** Where the page stands now, across. */ at?: () => number;
  /** The finger has moved the page to here. */ move: (x: number, /** Where the finger is, down the screen. */ y?: number) => void;
  /** The pages themselves stay where they are, and all that moves is what follows. */ still?: boolean;
  /** It was let go here and goes back to nothing. True when the follower shows that by itself. */ settle: (from: number, timing: { duration: number; easing: string }) => boolean;
}

/** What a finger takes hold of when it rests on it a moment before it pulls. A swipe that begins at once always turns the page. */
export interface Grab { /** The finger has rested here. False when there is nothing to hold. */ take: (x: number, y: number) => boolean; pull: (dx: number, x: number, y: number) => void; /** Let go. Pulled right across, it still turns the page. */ free: (turned: boolean) => void }
export const REST = 210;

export function usePager({ page, onTurn, beside, onStart, follow, grab }: {
  grab?: Grab;
  /** Changes with the page on show. */ page: string | number; onTurn: (by: 1 | -1) => void;
  /** Whether the pages either side are drawn next to this one. Without them the page gives way a little and the new one comes in after it. */ beside: boolean; onStart?: () => void; follow?: Follower;
}) {
  const track = useRef<HTMLDivElement>(null);
  const finger = useRef<{ id: number; x: number; y: number; moving: boolean; from: number; last: { x: number; t: number }[]; rest: number; held?: boolean } | null>(null);
  const pulled = useRef(-1e9);
  const made = useRef<{ from: number; by: 1 | -1 } | null>(null);
  const led = useRef(follow), hand = useRef(grab);
  useLayoutEffect(() => { led.current = follow; hand.current = grab; });
  const place = (e: HTMLElement) => led.current?.at?.() ?? across(e);

  const slide = useCallback((from: number, fade = false) => {
    const e = track.current;
    if (!e) return;
    e.style.transform = '';
    const timing = { duration: 250 + Math.min(150, Math.abs(from) * 0.4), easing: EASE };
    if (led.current?.settle(prefersStill() ? 0 : from, timing)) return;
    if (Math.abs(from) < 1 || prefersStill() || !e.animate) return;
    e.animate([{ transform: `translate3d(${from}px,0,0)`, ...(fade && { opacity: 0 }) }, { transform: 'translate3d(0,0,0)', ...(fade && { opacity: 1 }) }], timing);
  }, []);

  // The new page is in its place. Show it coming from where the finger left it.
  useLayoutEffect(() => {
    const m = made.current, e = track.current;
    made.current = null;
    if (!m || !e) return;
    const wide = e.parentElement?.clientWidth || window.innerWidth;
    if (beside) slide(m.from + m.by * wide); else slide(m.by * wide * 0.3, true);
  }, [page, beside, slide]);

  const letGo = useCallback((by: 1 | -1 | 0) => {
    const e = track.current, f = finger.current;
    finger.current = null;
    if (f) clearTimeout(f.rest);
    if (f?.held) hand.current?.free(by !== 0);
    if (!e || !f?.moving) return;
    const at = place(e);
    e.style.transform = '';
    if (by) {
      made.current = { from: at, by };
      onTurn(by);
      // There may be no page that way.
      requestAnimationFrame(() => requestAnimationFrame(() => { if (made.current) { made.current = null; slide(at); } }));
    } else slide(at);
  }, [onTurn, slide]);

  /** Turns the page without a finger, in the same way. */
  const turn = useCallback((by: 1 | -1) => { made.current = { from: track.current ? place(track.current) : 0, by }; onTurn(by); }, [onTurn]);

  // Leaving the app in the middle of a swipe counts as taking it back.
  useEffect(() => {
    const drop = () => { if (finger.current) { clearTimeout(finger.current.rest); if (finger.current.held) hand.current?.free(false); } finger.current = null; made.current = null; if (track.current) track.current.style.transform = ''; led.current?.settle(0, { duration: 0, easing: '' }); };
    window.addEventListener('blur', drop); document.addEventListener('visibilitychange', drop);
    return () => { window.removeEventListener('blur', drop); document.removeEventListener('visibilitychange', drop); };
  }, []);

  const fingers = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (!e.isPrimary || e.pointerType === 'mouse' || (e.target as Element).closest?.('[data-own-drag], input, .family-picker')) return;
      letGo(0);
      const f = { id: e.pointerId, x: e.clientX, y: e.clientY, moving: false, from: 0, last: [{ x: e.clientX, t: e.timeStamp }], rest: 0, held: false };
      finger.current = f;
      if (hand.current) f.rest = window.setTimeout(() => { if (finger.current === f && !f.moving && hand.current?.take(f.x, f.y)) f.held = true; }, REST);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const f = finger.current, sheet = track.current;
      if (!f || !sheet || f.id !== e.pointerId) return;
      const dx = e.clientX - f.x, dy = e.clientY - f.y;
      if (!f.moving) {
        if (Math.hypot(dx, dy) < 9) return;
        if (Math.abs(dx) <= Math.abs(dy)) { letGo(0); return; }
        clearTimeout(f.rest);
        onStart?.();
        f.moving = true; f.from = place(sheet); f.x += Math.sign(dx) * 9;
        sheet.getAnimations?.().forEach((a) => a.cancel());
        e.currentTarget.setPointerCapture?.(e.pointerId);
      }
      f.last.push({ x: e.clientX, t: e.timeStamp });
      if (f.last.length > 6) f.last.shift();
      if (f.held) { hand.current?.pull(e.clientX - f.x, e.clientX, e.clientY); return; }
      const x = f.from + (e.clientX - f.x) * (beside ? 1 : 0.4);
      if (!led.current?.still) sheet.style.transform = `translate3d(${x}px,0,0)`;
      led.current?.move(x, e.clientY);
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => {
      const f = finger.current;
      if (!f || f.id !== e.pointerId) return;
      // A finger faster than the screen is drawn can come up without ever having been seen to move.
      if (!f.moving && Math.abs(e.clientX - f.x) > 40 && Math.abs(e.clientX - f.x) > Math.abs(e.clientY - f.y)) { onStart?.(); f.moving = true; }
      if (f.moving) pulled.current = e.timeStamp;
      const dx = e.clientX - f.x, old = f.last.find((p) => e.timeStamp - p.t < 120) ?? f.last[f.last.length - 1], speed = (e.clientX - old.x) / Math.max(16, e.timeStamp - old.t);
      // A flick is enough, and so is a slow pull past a fifth of the page. Flicking back takes it back,
      // also when the finger ends a little past where it began: that is not a turn the other way.
      const wide = track.current?.clientWidth || window.innerWidth, way = Math.abs(speed) > 0.35 && Math.abs(dx) > 24 ? Math.sign(speed) : Math.abs(dx) > wide * 0.2 && Math.abs(speed) <= 0.35 ? Math.sign(dx) : 0;
      if (f.held) { letGo(Math.abs(dx) > wide * 0.5 ? (dx < 0 ? 1 : -1) : 0); return; }
      letGo(way === Math.sign(dx) && way !== 0 ? (way < 0 ? 1 : -1) : 0);
    },
    // Letting go of a page is not a tap on the day under the finger.
    onClickCapture: (e: MouseEvent) => { if (e.timeStamp - pulled.current < 400) { e.preventDefault(); e.stopPropagation(); } },
    onPointerCancel: () => letGo(0),
    // Taking hold of the finger takes it from the day under it, and that day says so here as well.
    onLostPointerCapture: (e: PointerEvent<HTMLElement>) => { if (e.target === e.currentTarget) letGo(0); },
  };
  return { /** Goes on what moves. */ track, /** Go on what is touched, which holds it. */ fingers, turn };
}
