import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { Design } from '../../types';
import { easeInOut, prefersStill } from '../../designs/motion';
import { knock, play, rolling, rustle, washing } from '../../designs/sound';
import type { Follower } from '../../designs/usePager';
import { draw, grainsOf, inksOf, placeOf, type Press, type Scene } from './hang';
import { piecesOf, type Pieces } from './pieces';

/** A print on its way: how many pages, each as it will look, and how far the real file is. */
export interface Printing { pages: number; page(k: number): Promise<ImageBitmap>; made: { /** Of the whole file, 0 to 1. */ part: number; over: boolean }; done(): void; at(part: number): void }

/** How long one page takes when it is the only one, and when it is one of many. */
const LONG: Record<Design, [number, number]> = { marble: [6200, 1500], tide: [4600, 1300], poster: [6400, 1200], matter: [4600, 1300], wall: [2200, 900], tiles: [4800, 1500] };
const OUT = 170, IN = 260, FLIP = 560;

export function useHanging({ design, dark, aspect, blank, printing }: { design: Design; dark: boolean; aspect: number; blank: string; printing: Printing | null }) {
  const room = useRef<HTMLDivElement>(null), free = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0, wide: false, tight: false, low: false, across: 0 }), [sheet, setSheet] = useState<CSSProperties>({});
  const pieces = useRef<{ design: Design; all: Pieces } | null>(null), asked = useRef(0), look = useRef({ design, dark, aspect, blank });
  // What hangs there, and what it is doing: moved a frame at a time, so it is kept out of React.
  const now = useRef<{ sheet: ImageBitmap | null; shift: number; press: Press | null; time: number; move: number; /** Turned, and waiting for the next page. */ waits: { from: number } | null; next: ImageBitmap | null; busy: boolean }>({ sheet: null, shift: 0, press: null, time: 0, move: 0, waits: null, next: null, busy: false });
  useLayoutEffect(() => { look.current = { design, dark, aspect, blank }; });

  /** Lays the wall out as it is at this moment and draws it. */
  const paint = useCallback(() => {
    const r = room.current, f = free.current, c = canvas.current, { design: d, dark: night, aspect: shape, blank: clean } = look.current, n = now.current;
    if (!r || !f || !c || pieces.current?.design !== d) return;
    const a = r.getBoundingClientRect(), b = f.getBoundingClientRect(), px = Math.min(3, window.devicePixelRatio || 1);
    if (!a.width || !b.height) return;
    const width = a.width, height = a.height, w = Math.round(width * px), h = Math.round(height * px);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const side = height < (width >= 620 && width > height * 1.05 ? 520 : 690) ? 44 : 0, space = { width, height, left: b.left - a.left + side, right: b.right - a.left - side, top: b.top - a.top, bottom: b.bottom - a.top }, place = placeOf(d, space, shape, px), ctx = c.getContext('2d')!;
    ctx.setTransform(px, 0, 0, px, 0, 0);
    const scene: Scene = { design: d, dark: night, room: space, place, px, pieces: pieces.current.all, sheet: n.sheet, blank: clean, shift: n.shift, press: n.press, time: n.time };
    draw(ctx, scene);
    // Where the sheet is, for the checks on phones.
    const at = [place.x, place.y, place.w, place.h].map((v) => v.toFixed(1)).join(' '); if (r.dataset.sheet !== at) r.dataset.sheet = at;
    return { place, left: b.left - a.left, top: b.top - a.top };
  }, []);
  const soon = useCallback(() => { if (!asked.current) asked.current = requestAnimationFrame(() => { asked.current = 0; paint(); }); }, [paint]);

  useEffect(() => { let on = true; piecesOf(design).then((all) => { if (!on) return; pieces.current = { design, all }; soon(); }).catch(() => undefined); return () => { on = false; }; }, [design, soon]);
  useEffect(soon, [soon, dark, aspect, blank, sheet]);

  useLayoutEffect(() => {
    const r = room.current, f = free.current;
    if (!r || !f) return;
    const see = () => {
      const { width, height } = r.getBoundingClientRect(), wide = width >= 620 && width > height * 1.05, tight = height < (wide ? 520 : 690), shape = look.current.aspect, px = Math.min(3, window.devicePixelRatio || 1);
      const across = Math.round(Math.min(1100, Math.max(360, (wide ? Math.min(width * 0.4, (height * 0.8) / shape) : Math.min(width * 0.74, (height * 0.5) / shape)) * px)));
      setSize((s) => (s.width === width && s.height === height && s.across === across && s.wide === wide && s.tight === tight ? s : { width, height, wide, tight, low: height < 620, across }));
      const at = paint(); if (!at) return;
      const { place, left, top } = at; setSheet((s) => (s.left === place.x - left && s.top === place.y - top && s.width === place.w ? s : { left: place.x - left, top: place.y - top, width: place.w, height: place.h * 0.56 }));
    };
    const o = new ResizeObserver(see); o.observe(r); o.observe(f); see();
    return () => o.disconnect();
  }, [paint, design, aspect]);
  useEffect(() => () => { cancelAnimationFrame(asked.current); asked.current = 0; cancelAnimationFrame(now.current.move); }, []);

  /** Moves something from 0 to 1 over a while, one thing at a time. */
  const run = useCallback((ms: number, step: (k: number) => void, end?: () => void) => {
    const n = now.current; cancelAnimationFrame(n.move); const t0 = performance.now();
    const go = () => { const k = Math.min(1, (performance.now() - t0) / ms); step(k); paint(); if (k < 1) n.move = requestAnimationFrame(go); else end?.(); };
    n.move = requestAnimationFrame(go);
  }, [paint]);

  /** The next page is ready: it comes in from the side the last one left. */
  const enter = useCallback((image: ImageBitmap) => {
    const n = now.current, from = n.waits?.from ?? 0, old = n.sheet; n.waits = null; n.next = null;
    if (look.current.design === 'wall' && old) {
      // Here a month is a leaf: the next one drops over the wire, and the one before is turned back up.
      const ahead = from > 0; n.shift = 0; n.press = { p: ahead ? 0 : 1, quick: true, from: ahead ? old : image, to: ahead ? image : old };
      run(FLIP, (k) => { n.press!.p = ahead ? easeInOut(k) : 1 - easeInOut(k); }, () => { n.press = null; n.sheet = image; old.close(); paint(); }); return;
    }
    n.sheet = image; old?.close(); run(IN, (k) => { n.shift = from * (1 - (1 - (1 - k) ** 3)); });
  }, [run, paint]);

  const hang = useCallback((image: ImageBitmap) => {
    const n = now.current;
    if (n.waits) { n.next?.close(); n.next = image; if (!n.busy) enter(image); return; }
    if (n.press) { n.press = null; cancelAnimationFrame(n.move); }
    n.sheet?.close(); n.sheet = image; soon();
  }, [enter, soon]);

  const follow = useMemo<Follower>(() => ({
    still: true, at: () => now.current.shift,
    move: (x) => { const n = now.current; if (n.waits || n.press) return; n.shift = look.current.design === 'wall' ? 0 : x; soon(); },
    settle: (from, { duration }) => {
      const n = now.current, turned = Math.abs(from) > 1 && Math.abs(from - n.shift) > 1;
      if (!turned) { const at = n.shift; if (duration && at) run(duration, (k) => { n.shift = at * (1 - k) ** 3; }); else { n.shift = 0; soon(); } return true; }
      if (n.press) { const p = n.press; n.press = null; cancelAnimationFrame(n.move); n.sheet = p.to; }
      // Off the wall altogether, however narrow the strip is that the finger moved on.
      const far = Math.sign(from) * Math.max(Math.abs(from), room.current?.getBoundingClientRect().width ?? 0); n.waits = { from: far };
      if (look.current.design === 'wall' || !duration) { n.busy = false; if (n.next) enter(n.next); return true; }
      const at = n.shift; n.busy = true; run(OUT, (k) => { n.shift = at + (-far - at) * k * k; }, () => { n.busy = false; if (n.next) enter(n.next); });
      return true;
    },
  }), [run, soon, enter]);

  // The print itself. The sheet on the wall is printed as the file is made, and never gets ahead of it.
  useEffect(() => {
    if (!printing) return;
    const n = now.current, { pages, made, at, done } = printing, quick = pages > 1, still = prefersStill(), kind = look.current.design, ms = LONG[kind][quick ? 1 : 0];
    let on = true, frame = 0, told = -1;
    const tell = (v: number) => { if (made.over) return; const whole = Math.floor(v * 100); if (whole !== told) { told = whole; at(whole / 100); } };
    const wait = () => new Promise<number>((next) => { frame = requestAnimationFrame(next); });
    void (async () => {
      cancelAnimationFrame(n.move); n.shift = 0; n.waits = null; n.next?.close(); n.next = null;
      let coming = printing.page(0);
      for (let k = 0; k < pages && on; k++) {
        const to = await coming.catch(() => null); if (!on) { to?.close(); return; }
        if (k + 1 < pages) { coming = printing.page(k + 1); coming.catch(() => undefined); }
        if (!to) continue;
        const press: Press = { p: 0, quick, from: n.sheet, to };
        if (kind === 'poster') press.inks = await inksOf(to, look.current.blank, quick ? 420 : 720); else if (kind === 'matter') press.grains = grainsOf(to);
        if (!on) { to.close(); return; }
        let last = performance.now(), heard = 0; n.press = still ? null : press;
        if (kind === 'wall') play('press', 'press', 0.8); else if (kind === 'matter') play('light', 'light-bend', 0.7);
        while (press.p < 1 && on && !made.over) {
          await wait(); const t = performance.now(), dt = Math.min(100, t - last); last = t;
          const ahead = made.part * pages - k, free_ = made.part >= 1 || ahead >= 1, speed = free_ ? 1 / ms : Math.min(1 / ms, Math.max(0, ahead - press.p) / 700 + 0.04 / ms);
          press.p = Math.min(free_ ? 1 : 0.985, press.p + (still && free_ ? 1 : dt * speed)); n.time += dt / 1000;
          const moving = Math.min(1, speed * ms);
          // For looking at one moment of it while the app is being made.
          if (import.meta.env.DEV) { const w = window as unknown as { __hold?: number; __held?: boolean }; if (w.__hold !== undefined && k + press.p >= w.__hold) { press.p = w.__hold - k; paint(); tell((k + press.p) / pages); w.__held = true; while (on && w.__hold !== undefined) await wait(); } }
          if (kind === 'marble') { if (press.p > 0.14 && press.p < 0.94) rolling(0.55 * moving); } else if (kind === 'tide') washing(0.6 * moving); else if (kind === 'poster') { if (press.p > 0.12) rustle(0.35 * moving); }
          else if (kind === 'tiles' && press.p > 0.2 && press.p < 0.92 && t - heard > (quick ? 130 : 170)) { heard = t; play('tile', `tile-${1 + Math.floor(Math.random() * 3)}` as 'tile-1', 0.28); }
          paint(); tell((k + press.p) / pages);
        }
        if (kind === 'marble' && press.p >= 1) knock(0.35);
        press.inks?.forEach((i) => i.close());
        if (!on || made.over) { to.close(); break; }
        n.press = null; n.sheet?.close(); n.sheet = to; paint();
      }
      while (on && !made.over && made.part < 1) await wait();
      if (on && !made.over) { tell(1); done(); }
    })();
    return () => { on = false; cancelAnimationFrame(frame); n.press = null; done(); soon(); };
  }, [printing, paint, soon]);

  return { room, free, canvas, hang, follow, sheet, ...size };
}
