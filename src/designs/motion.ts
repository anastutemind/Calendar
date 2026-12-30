import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';
const watch = (tell: () => void) => { const m = window.matchMedia(QUERY); m.addEventListener('change', tell); return () => m.removeEventListener('change', tell); };
export const prefersStill = () => window.matchMedia(QUERY).matches;

/** Whether the phone is set to remove animations. Everything then appears where it belongs, at once. */
export const useStill = () => useSyncExternalStore(watch, prefersStill, () => false);

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const easeOut = (k: number) => 1 - (1 - clamp(k)) ** 3;
export const easeInOut = (k: number) => { const x = clamp(k); return x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2; };
