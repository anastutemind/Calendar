/** Moon phase from the moon's real position, not an average month. */
import type { UserLocation } from '../types';
import { dayKey, elongation, memo, placeKey, riseSet } from './astro';

export type MoonPhase =
  | 'new' | 'waxing-crescent' | 'first-quarter' | 'waxing-gibbous'
  | 'full' | 'waning-gibbous' | 'last-quarter' | 'waning-crescent';

export interface MoonPhaseData {
  phase: MoonPhase;
  name: string;
  /** Lit share of the disc, 0 to 100. */
  illumination: number;
  /** 0 at new moon, 180 at full moon. */
  angle: number;
  waxing: boolean;
}

const NAMES: Record<MoonPhase, string> = {
  'new': 'New Moon', 'waxing-crescent': 'Waxing Crescent', 'first-quarter': 'First Quarter',
  'waxing-gibbous': 'Waxing Gibbous', 'full': 'Full Moon', 'waning-gibbous': 'Waning Gibbous',
  'last-quarter': 'Last Quarter', 'waning-crescent': 'Waning Crescent',
};

export function phaseAt(ms: number): MoonPhaseData {
  const angle = elongation(ms);
  // A main phase belongs to the one evening whose surrounding 24 hours contain it.
  const from = elongation(ms - 43_200_000), span = (elongation(ms + 43_200_000) - from + 360) % 360;
  const near = (a: number) => (a - from + 360) % 360 < span;
  const phase: MoonPhase = near(0) ? 'new' : near(90) ? 'first-quarter' : near(180) ? 'full' : near(270) ? 'last-quarter'
    : angle < 90 ? 'waxing-crescent' : angle < 180 ? 'waxing-gibbous' : angle < 270 ? 'waning-gibbous' : 'waning-crescent';
  return {
    phase, name: NAMES[phase], angle, waxing: angle < 180,
    illumination: Math.round((1 - Math.cos((angle * Math.PI) / 180)) * 50),
  };
}

const evenings = memo<MoonPhaseData>(1500);

/** The moon as it stands at sunset, the moment people look for it. */
export function getMoonPhase(date: Date, place: UserLocation): MoonPhaseData {
  return evenings(`${dayKey(date)}|${placeKey(place)}`, () => {
    const { start, sunset } = riseSet(date, place);
    return phaseAt(sunset ?? start + 18 * 3_600_000);
  });
}

const MAIN_PHASES: ReadonlySet<MoonPhase> = new Set<MoonPhase>(['new', 'first-quarter', 'full', 'last-quarter']);

/** The next four main phases, the given day included. They are never more than ten days apart. */
export function comingPhases(from: Date, place: UserLocation): { date: Date; moon: MoonPhaseData }[] {
  const found: { date: Date; moon: MoonPhaseData }[] = [];
  for (let i = 0; i < 40 && found.length < 4; i++) {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i), moon = getMoonPhase(date, place);
    if (MAIN_PHASES.has(moon.phase)) found.push({ date, moon });
  }
  return found;
}
