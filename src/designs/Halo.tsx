import { useEffect, useRef, type ReactNode } from 'react';
import { useSettings } from '../context/SettingsContext';
import { drawHalo, type HaloFrame } from './trails';
import { clamp, easeInOut, easeOut, useStill } from './motion';
import { play } from './sound';

const GATHER = 1900, SWIRL = 1500;

/**
 * The trails of light round whatever is given as children. They gather when the page opens and swirl when `stir`
 * changes, then come to rest: nothing is drawn while nothing happens, so the battery is left alone.
 */
export function Halo({ x, y, r, height, floor = height, stir = '', strength = 1, className = '', children }: {
  /** Middle of the body, across and down. */ x: number; y: number; r: number; height: number; floor?: number; /** Any change of this sets the trails moving. */ stir?: string | number; strength?: number; className?: string; children?: ReactNode;
}) {
  const { settings: { theme } } = useSettings(), still = useStill();
  const box = useRef<HTMLDivElement>(null), back = useRef<HTMLCanvasElement>(null), front = useRef<HTMLCanvasElement>(null);
  // What the picture has come to, kept from one movement to the next.
  const at = useRef({ turn: 2.7, share: 1, opened: false, stir });

  useEffect(() => {
    const kept = at.current, canvases = [back.current!, front.current!], ctx = canvases.map((c) => c.getContext('2d'));
    if (!ctx[0] || !ctx[1]) return;
    const scale = Math.min(3, window.devicePixelRatio || 1);
    let frame = 0, on = true;
    const draw = (gather: number, turn: number, pull: number) => {
      const width = box.current?.clientWidth || window.innerWidth;
      for (const [i, c] of canvases.entries()) {
        const w = Math.round(width * scale), h = Math.round(height * scale);
        if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
        ctx[i]!.setTransform(scale, 0, 0, scale, 0, 0); ctx[i]!.clearRect(0, 0, width, height);
      }
      const o: HaloFrame = { x: x * width, y, r, gather, turn, pull, floor, color: theme === 'dark' ? '#e9e6df' : '#1a1a1c', strength: strength * (theme === 'dark' ? 1 : 0.8), share: kept.share };
      drawHalo(ctx[0]!, ctx[1]!, o);
    };
    const opening = !kept.opened, stirred = kept.stir !== stir;
    kept.stir = stir;
    if (still || (!opening && !stirred)) { kept.opened = true; draw(1, kept.turn, 0); return; }

    // The month may still be sliding in, and has the phone to itself until it is there.
    const start = performance.now() + (opening ? 0 : 340), from = kept.turn, lasts = opening ? GATHER : SWIRL;
    let slow = 0, heard = opening;
    const step = (now: number) => {
      if (!on) return;
      if (now < start) { frame = requestAnimationFrame(step); return; }
      const t = now - start, k = clamp(t / lasts);
      if (!heard) { heard = true; play('light', 'light-bend', 0.9); }
      const turn = from + (opening ? 1.1 : 1.7) * easeOut(k);
      const began = performance.now();
      draw(opening ? easeOut(k) : 1, turn, opening ? 0 : Math.sin(Math.PI * easeInOut(k)));
      // A phone that needs too long for a frame gets fewer trails, not a slower picture.
      if (performance.now() - began > 9 && ++slow > 2) { kept.share = Math.max(0.3, kept.share * 0.7); slow = 0; }
      kept.turn = turn;
      if (k < 1) frame = requestAnimationFrame(step); else kept.opened = true;
    };
    frame = requestAnimationFrame(step);
    return () => { on = false; cancelAnimationFrame(frame); kept.opened = true; };
  }, [x, y, r, height, floor, stir, strength, theme, still]);

  return (
    <div ref={box} className={`halo ${className}`} style={{ height }} >
      <canvas ref={back} aria-hidden />
      {children}
      <canvas ref={front} aria-hidden />
    </div>
  );
}
