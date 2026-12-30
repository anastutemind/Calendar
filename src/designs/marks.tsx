import { memo } from 'react';
import type { CalendarType } from '../types';

/** The moon as a ring that fills from the right as it grows, and empties from the right as it goes. */
export const PhaseRing = memo(function PhaseRing({ angle, size, width = 2.6, south = false, color = 'var(--arc)' }: { angle: number; size: number; width?: number; south?: boolean; color?: string }) {
  const r = 21.5, lit = (1 - Math.cos((angle * Math.PI) / 180)) / 2, half = lit * Math.PI, middle = (angle % 360) < 180 !== south ? 0 : Math.PI;
  const point = (a: number) => `${(25 + r * Math.cos(a)).toFixed(2)} ${(25 + r * Math.sin(a)).toFixed(2)}`;
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" fill="none" aria-hidden className="phase-ring">
      <circle cx="25" cy="25" r={r} style={{ stroke: 'var(--track)' }} strokeWidth={width * 0.7} />
      {lit > 0.985 ? <circle className="arc" cx="25" cy="25" r={r} style={{ stroke: color }} strokeWidth={width} />
        : lit > 0.012 && <path className="arc" d={`M${point(middle - half)}A${r} ${r} 0 ${lit > 0.5 ? 1 : 0} 1 ${point(middle + half)}`} style={{ stroke: color }} strokeWidth={width} strokeLinecap="round" />}
    </svg>
  );
});

export type ShapeName = CalendarType | 'star';
const SHAPES: Record<ShapeName, string> = {
  gregorian: 'M10 0A10 10 0 1 1 9.99 0Z',
  hijri: 'M14 .8A10 10 0 1 0 14 19.200 7.800 7.800 0 1 1 14 .8Z',
  panchang: 'M8.200 1.300Q10-.500 11.800 1.300L18.700 8.200Q20.500 10 18.700 11.800L11.800 18.700Q10 20.500 8.200 18.700L1.300 11.800Q-.500 10 1.300 8.200Z',
  star: 'M10 0L12.900 6.400 19.800 7 14.600 11.700 16.200 18.600 10 15 3.800 18.600 5.400 11.700.200 7 7.100 6.400Z',
};
/** Colour tiles gives each calendar a shape as well as a colour, so neither has to be told apart alone. */
export const Shape = ({ of, size = 16 }: { of: ShapeName; size?: number }) => <svg width={size} height={size} viewBox="-1 -1 22 22" fill="currentColor" aria-hidden className="shape-mark"><path d={SHAPES[of]} /></svg>;
