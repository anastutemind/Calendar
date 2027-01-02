import { useSyncExternalStore } from 'react';
import type { DayData } from '../types';

/** Tide: the day that the water is being led to. The line under the month reads that day for as long as the finger holds the water. */
let led: DayData | null = null;
const heard = new Set<() => void>();
export function leadTo(day: DayData | null) { if (day === led) return; led = day; heard.forEach((f) => f()); }
export const useLed = () => useSyncExternalStore((f) => { heard.add(f); return () => { heard.delete(f); }; }, () => led);
