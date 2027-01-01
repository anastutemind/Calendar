import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../types';
import { useSettings } from '../context/SettingsContext';
import { ready } from './rails';

const INKS: Record<ThemeMode, string> = { dark: '243,241,237', light: '18,18,20' };
export interface Body { x: number; y: number; r: number }

/** Dark matter's thin lines over a strip of the page: each body pushes the lines that pass it aside. */
export function Field({ bodies, width, height, gap = 6, strength = 0.42 }: { bodies: Body[]; width: number; height: number; gap?: number; strength?: number }) {
  const { settings: { theme } } = useSettings(), canvas = useRef<HTMLCanvasElement>(null), key = JSON.stringify(bodies);
  useEffect(() => {
    const g = ready(canvas.current, width, height); if (!g) return;
    const all = JSON.parse(key) as Body[], rows = Math.floor(height / gap);
    for (let n = 0; n <= rows; n++) {
      const base = n * gap + (height - rows * gap) / 2, edge = Math.sin((Math.PI * (n + 0.5)) / (rows + 1)) ** 0.7;
      g.lineWidth = 0.8; g.strokeStyle = `rgba(${INKS[theme]},${strength * edge})`; g.beginPath();
      for (let x = 0; x <= width; x += 3) {
        let y = base;
        // The nearest body decides which way a line goes; what it is pushed by dies away with the distance.
        for (const b of all) { const off = base - b.y || 0.01, past = x - b.x; y += Math.sign(off) * (b.r + 4) * Math.exp(-(past * past) / (2 * (b.r * 1.05 + 6) ** 2)) * Math.exp(-Math.abs(off) / (b.r * 1.25 + 8)); }
        g.lineTo(x, y);
      }
      g.stroke();
    }
  }, [key, width, height, gap, strength, theme]);
  return <canvas ref={canvas} className="field-lines" style={{ width, height }} aria-hidden />;
}
