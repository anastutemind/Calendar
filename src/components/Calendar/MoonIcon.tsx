import { memo } from 'react';
import type { MoonPhase } from '../../utils/moonPhase';
import type { MoonIconStyle } from '../../types';
// The near side as photographed by NASA's Lunar Reconnaissance Orbiter. Inlined, so it also survives export.
import face from '../../assets/moon.webp?inline';
import smallFace from '../../assets/moon-small.webp?inline';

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

export const MoonIcon = memo(function MoonIcon({ phase, angle, style, size = 16, south = false }: MoonIconProps) {
  if (style === 'emoji') return <span aria-hidden style={{ fontSize: size * 0.9, lineHeight: 1 }}>{EMOJI[phase]}</span>;

  const r = style === 'realistic' ? 48 : 46, a = ((angle % 360) + 360) % 360;
  const waxing = a < 180, bulge = Math.abs(Math.cos((a * Math.PI) / 180)) * r;
  const crescent = a < 90 || a > 270;
  // Right limb down, then back up along the edge of the shadow.
  const lit = `M50 ${50 - r}A${r} ${r} 0 0 1 50 ${50 + r}A${bulge} ${r} 0 0 ${crescent ? 0 : 1} 50 ${50 - r}Z`;
  const turned = south ? { transform: 'rotate(180deg)' } : undefined, mirrored = waxing ? undefined : 'matrix(-1 0 0 1 100 0)';
  if (style !== 'realistic') {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="shrink-0 block" style={turned}>
        <circle cx="50" cy="50" r={r} fill="var(--moon-dark)" />
        <path d={lit} transform={mirrored} fill="var(--moon-lit)" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--moon-dark)" strokeWidth={6} />
      </svg>
    );
  }
  const large = size >= 24, id = `moon-${Math.round(a * 10)}-${large ? 'l' : 's'}`, photo = large ? face : smallFace;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="shrink-0 block" style={turned}>
      <defs>
        <clipPath id={`${id}-disc`}><circle cx="50" cy="50" r={r} /></clipPath>
        {large && <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={crescent ? 1.1 : 2.4} /></filter>}
        {/* The edge of night on the moon is soft, because the ground there is lit from low down. */}
        <mask id={`${id}-lit`}><path d={lit} transform={mirrored} fill="#fff" stroke="#fff" strokeWidth={large ? 1 : 3} filter={large ? `url(#${id}-soft)` : undefined} /></mask>
      </defs>
      <circle cx="50" cy="50" r={r} fill="#10151f" />
      <g clipPath={`url(#${id}-disc)`}>
        <image href={photo} width="100" height="100" opacity={large ? 0.2 : 0.3} />
        <image href={photo} width="100" height="100" mask={`url(#${id}-lit)`} />
      </g>
      <circle cx="50" cy="50" r={r} fill="none" stroke="var(--moon-rim)" strokeWidth={large ? 0.8 : 3} />
    </svg>
  );
});
