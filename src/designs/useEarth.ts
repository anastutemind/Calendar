import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, type PointerEvent } from 'react';
import type { UserLocation } from '../types';
import { between, seen, spotOf, sunOverhead, viewOf, type Spot, type View } from './globe';
import { easeInOut, prefersStill } from './motion';
import { feel } from './sound';

/** An earth that turns to a new place when one is chosen, and can be turned by hand; let go, it comes back. How it looks is the design's own. */
export function useEarth(place: UserLocation, size: number, mark: number, draw: (c: HTMLCanvasElement, view: View, sun: Spot, /** Standing still, so that it may take longer. */ fine: boolean) => void) {
  const face = useRef<HTMLCanvasElement>(null), pin = useRef<HTMLSpanElement>(null), now = useRef<View>(viewOf(place)), frame = useRef(0);
  const sun = useMemo(() => sunOverhead(Date.now()), []), { latitude, longitude } = place, r = size / 2, grip = useRef<{ x: number; from: number } | null>(null);
  const show = (fine: boolean) => {
    const [x, y, z] = seen(spotOf(latitude, longitude), now.current), s = pin.current;
    if (s) { s.style.transform = `translate(${r + x * r - mark / 2}px, ${r - y * r - mark / 2}px)`; s.style.opacity = String(Math.max(0, Math.min(1, z * 6))); }
    if (face.current) draw(face.current, now.current, sun, fine);
  };
  const latest = useRef(show); useLayoutEffect(() => { latest.current = show; });
  const go = (to: View) => {
    cancelAnimationFrame(frame.current);
    const from = { ...now.current }, far = Math.hypot(to.latitude - from.latitude, between(from, to, 1).longitude - from.longitude);
    if (far < 0.05 || prefersStill()) { now.current = to; latest.current(true); return; }
    const long = 420 + Math.min(900, far * 9); let start = 0;
    const step = (t: number) => { start ||= t; const k = Math.min(1, (t - start) / long); now.current = between(from, to, easeInOut(k)); latest.current(k === 1); if (k < 1) frame.current = requestAnimationFrame(step); };
    frame.current = requestAnimationFrame(step);
  };
  const turn = useRef(go); useLayoutEffect(() => { turn.current = go; });
  const again = useCallback(() => latest.current(true), []);
  useLayoutEffect(() => { latest.current(true); }, [size]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  useEffect(() => { turn.current(viewOf({ latitude, longitude })); }, [latitude, longitude]);
  const onPointerDown = (e: PointerEvent) => { if (!e.isPrimary) return; cancelAnimationFrame(frame.current); grip.current = { x: e.clientX, from: now.current.longitude }; e.currentTarget.setPointerCapture(e.pointerId); };
  const onPointerMove = (e: PointerEvent) => { const h = grip.current; if (!h) return; now.current = { ...now.current, longitude: h.from - ((e.clientX - h.x) / r) * 57.3 }; cancelAnimationFrame(frame.current); frame.current = requestAnimationFrame(() => latest.current(false)); };
  const onPointerUp = () => { if (!grip.current) return; grip.current = null; feel(); go(viewOf(place)); };
  return { face, pin, again, held: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp } };
}
