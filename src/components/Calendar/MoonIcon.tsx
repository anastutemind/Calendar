import { memo } from 'react';
import { MoonPhase } from '../../utils/moonPhase';
import { MoonIconStyle } from '../../types';

interface MoonIconProps {
  phase: MoonPhase;
  style: MoonIconStyle;
  size?: number;
  className?: string;
}

/**
 * Realistic moon phase SVG component
 * Renders accurate moon illumination based on phase
 */
export const MoonIcon = memo(function MoonIcon({ phase, style, size = 14, className = '' }: MoonIconProps) {
  // For emoji style, just return the emoji
  if (style === 'emoji') {
    const emojis: Record<MoonPhase, string> = {
      'new': '🌑',
      'waxing-crescent': '🌒',
      'first-quarter': '🌓',
      'waxing-gibbous': '🌔',
      'full': '🌕',
      'waning-gibbous': '🌖',
      'last-quarter': '🌗',
      'waning-crescent': '🌘',
    };
    return <span className={className}>{emojis[phase]}</span>;
  }

  // Colors based on style
  const colors = style === 'realistic'
    ? { lit: '#F5E6C8', dark: '#1a1a2e', shadow: '#2d2d44', glow: 'rgba(245, 230, 200, 0.3)' }
    : { lit: '#e2e8f0', dark: '#1e293b', shadow: '#334155', glow: 'rgba(255,255,255,0.1)' };

  // Calculate the illuminated portion based on phase
  const getMoonPath = () => {
    const r = 45; // Radius
    const cx = 50; // Center x
    const cy = 50; // Center y

    switch (phase) {
      case 'new':
        // Completely dark
        return null;

      case 'waxing-crescent':
        // Right side lit, small crescent
        return `M ${cx} ${cy - r}
                A ${r} ${r} 0 1 1 ${cx} ${cy + r}
                A ${r * 0.7} ${r} 0 0 0 ${cx} ${cy - r}`;

      case 'first-quarter':
        // Right half lit
        return `M ${cx} ${cy - r}
                A ${r} ${r} 0 1 1 ${cx} ${cy + r}
                L ${cx} ${cy - r}`;

      case 'waxing-gibbous':
        // Right side mostly lit
        return `M ${cx} ${cy - r}
                A ${r} ${r} 0 1 1 ${cx} ${cy + r}
                A ${r * 0.5} ${r} 0 0 1 ${cx} ${cy - r}`;

      case 'full':
        // Completely lit
        return `M ${cx} ${cy - r}
                A ${r} ${r} 0 1 1 ${cx} ${cy + r}
                A ${r} ${r} 0 1 1 ${cx} ${cy - r}`;

      case 'waning-gibbous':
        // Left side mostly lit
        return `M ${cx} ${cy - r}
                A ${r} ${r} 0 1 0 ${cx} ${cy + r}
                A ${r * 0.5} ${r} 0 0 0 ${cx} ${cy - r}`;

      case 'last-quarter':
        // Left half lit
        return `M ${cx} ${cy - r}
                A ${r} ${r} 0 1 0 ${cx} ${cy + r}
                L ${cx} ${cy - r}`;

      case 'waning-crescent':
        // Left side lit, small crescent
        return `M ${cx} ${cy - r}
                A ${r} ${r} 0 1 0 ${cx} ${cy + r}
                A ${r * 0.7} ${r} 0 0 1 ${cx} ${cy - r}`;

      default:
        return null;
    }
  };

  const litPath = getMoonPath();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={{ display: 'block' }}
    >
      {/* Subtle glow for realistic style */}
      {style === 'realistic' && (
        <defs>
          <radialGradient id={`moonGlow-${phase}`} cx="50%" cy="50%" r="50%">
            <stop offset="70%" stopColor={colors.glow} />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <radialGradient id={`moonSurface-${phase}`} cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor={colors.lit} />
            <stop offset="100%" stopColor="#d4c4a8" />
          </radialGradient>
        </defs>
      )}

      {/* Glow effect */}
      {style === 'realistic' && phase !== 'new' && (
        <circle cx="50" cy="50" r="48" fill={`url(#moonGlow-${phase})`} />
      )}

      {/* Dark base (shadow side) */}
      <circle
        cx="50"
        cy="50"
        r="45"
        fill={colors.dark}
        stroke={style === 'bw' ? colors.lit : 'none'}
        strokeWidth={style === 'bw' ? 2 : 0}
      />

      {/* Lit portion */}
      {litPath && (
        <path
          d={litPath}
          fill={style === 'realistic' ? `url(#moonSurface-${phase})` : colors.lit}
        />
      )}

      {/* Crater details for realistic style */}
      {style === 'realistic' && phase !== 'new' && (
        <>
          <circle cx="35" cy="40" r="6" fill="rgba(0,0,0,0.1)" />
          <circle cx="60" cy="55" r="8" fill="rgba(0,0,0,0.08)" />
          <circle cx="45" cy="65" r="5" fill="rgba(0,0,0,0.1)" />
          <circle cx="55" cy="35" r="4" fill="rgba(0,0,0,0.08)" />
        </>
      )}
    </svg>
  );
});
