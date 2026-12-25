import { memo } from 'react';
import type { MoonPhase } from '../../utils/moonPhase';
import type { MoonIconStyle } from '../../types';

const EMOJI: Record<MoonPhase, string> = {
  'new': '🌑', 'waxing-crescent': '🌒', 'first-quarter': '🌓', 'waxing-gibbous': '🌔',
  'full': '🌕', 'waning-gibbous': '🌖', 'last-quarter': '🌗', 'waning-crescent': '🌘',
};

// Dark plains, roughly where they sit on the near side.
const MARIA = [[36, 34, 13], [58, 32, 9], [66, 44, 8], [27, 53, 11], [45, 62, 8], [73, 56, 6]];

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

  const r = 46, a = ((angle % 360) + 360) % 360;
  const waxing = a < 180, bulge = Math.abs(Math.cos((a * Math.PI) / 180)) * r;
  const crescent = a < 90 || a > 270;
  // Right limb down, then back up along the edge of the shadow.
  const lit = `M50 ${50 - r}A${r} ${r} 0 0 1 50 ${50 + r}A${bulge} ${r} 0 0 ${crescent ? 0 : 1} 50 ${50 - r}Z`;
  const clip = `moon-${Math.round(a * 10)}`;
  const real = style === 'realistic';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="shrink-0 block"
      style={south ? { transform: 'rotate(180deg)' } : undefined}>
      <circle cx="50" cy="50" r={r} fill={real ? 'var(--moon-dark)' : 'none'} stroke="var(--moon-rim)" strokeWidth={real ? 2 : 5} />
      <g transform={waxing ? undefined : 'matrix(-1 0 0 1 100 0)'}>
        <clipPath id={clip}><path d={lit} /></clipPath>
        <path d={lit} fill={real ? 'var(--moon-lit)' : 'currentColor'} />
        {real && size >= 24 && (
          <g clipPath={`url(#${clip})`} fill="#6f6a60" opacity="0.34">
            {MARIA.map(([x, y, m]) => <circle key={x} cx={waxing ? x : 100 - x} cy={y} r={m} />)}
          </g>
        )}
      </g>
    </svg>
  );
});
