import { memo, useLayoutEffect, useRef } from 'react';
import type { MoonPhase } from '../../utils/moonPhase';
import type { MoonIconStyle } from '../../types';
import { drawMoon, whenReady } from './moonPhoto';

const EMOJI: Record<MoonPhase, string> = {
  'new': '🌑', 'waxing-crescent': '🌒', 'first-quarter': '🌓', 'waxing-gibbous': '🌔',
  'full': '🌕', 'waning-gibbous': '🌖', 'last-quarter': '🌗', 'waning-crescent': '🌘',
};

interface MoonIconProps {
  phase: MoonPhase;
  /** 0 at new moon, 180 at full moon: draws the exact shape, not one of eight. */
  angle: number;
  style: MoonIconStyle;
  size?: number;
  /** South of the equator the moon is seen the other way up. */
  south?: boolean;
}

/** The photograph, drawn in the screen's own pixels so that it is sharp at every size. */
function MoonPhoto({ angle, size, south }: { angle: number; size: number; south: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const draw = () => { if (canvas.current) drawMoon(canvas.current, Math.round(size * Math.min(4, window.devicePixelRatio || 1)), angle, south); };
    draw();
    return whenReady(draw);
  }, [angle, size, south]);
  return <canvas ref={canvas} width={1} height={1} aria-hidden className="moon-photo shrink-0 block" style={{ width: size, height: size }} />;
}

export const MoonIcon = memo(function MoonIcon({ phase, angle, style, size = 16, south = false }: MoonIconProps) {
  if (style === 'emoji') return <span aria-hidden style={{ fontSize: size * 0.9, lineHeight: 1 }}>{EMOJI[phase]}</span>;
  if (style === 'realistic') return <MoonPhoto angle={angle} size={size} south={south} />;

  const r = 46, a = ((angle % 360) + 360) % 360, waxing = a < 180, bulge = Math.abs(Math.cos((a * Math.PI) / 180)) * r, crescent = a < 90 || a > 270;
  // Right limb down, then back up along the edge of the shadow.
  const lit = `M50 ${50 - r}A${r} ${r} 0 0 1 50 ${50 + r}A${bulge} ${r} 0 0 ${crescent ? 0 : 1} 50 ${50 - r}Z`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="shrink-0 block" style={south ? { transform: 'rotate(180deg)' } : undefined}>
      <circle cx="50" cy="50" r={r} fill="var(--moon-dark)" />
      <path d={lit} transform={waxing ? undefined : 'matrix(-1 0 0 1 100 0)'} fill="var(--moon-lit)" />
      <circle cx="50" cy="50" r={r} fill="none" stroke="var(--moon-dark)" strokeWidth={6} />
    </svg>
  );
});
