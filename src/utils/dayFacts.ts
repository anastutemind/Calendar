/** Small facts about one day: where it stands in the year, its light, and what the sky does next. */
import type { UserLocation } from '../types';
import { clock, dateAt, moonRiseSet, riseSet, sunDay, type SunDay } from './astro';
import { addDays, dayNumber } from './hijriCalendar';

export function placeInYear(d: Date): { day: number; of: number; week: number } {
  const first = dayNumber(new Date(d.getFullYear(), 0, 1)), of = dayNumber(new Date(d.getFullYear() + 1, 0, 1)) - first;
  // The week belongs to the year that holds its Thursday.
  const thursday = addDays(d, 3 - ((d.getDay() + 6) % 7));
  const week = Math.floor((dayNumber(thursday) - dayNumber(new Date(thursday.getFullYear(), 0, 1))) / 7) + 1;
  return { day: dayNumber(d) - first + 1, of, week };
}

/** How far a day is from today, in words. */
export function howFar(d: Date, today: Date): string {
  const n = dayNumber(d) - dayNumber(today);
  return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n === -1 ? 'Yesterday' : n > 0 ? `In ${n} days` : `${-n} days ago`;
}

export function hoursAndMinutes(ms: number): string {
  const all = Math.max(0, Math.round(ms / 60_000)), h = Math.floor(all / 60), m = all % 60;
  return h === 0 ? `${m} min` : m === 0 ? `${h} h` : `${h} h ${m} min`;
}

/** Daylight of a day and how it compares with the day before; null where the sun does not both rise and set. */
export function daylight(d: Date, place: UserLocation): { length: number; change: string } | null {
  const light = (day: Date) => { const { sunrise, sunset } = sunDay(day, place); return sunrise !== null && sunset !== null ? sunset - sunrise : null; };
  const length = light(d), before = light(addDays(d, -1));
  if (length === null) return null;
  if (before === null) return { length, change: '' };
  const s = Math.round((length - before) / 1000), n = Math.abs(s);
  const size = n < 60 ? `${n} s` : `${Math.floor(n / 60)} min${n % 60 ? ` ${n % 60} s` : ''}`;
  return { length, change: n < 5 ? 'Same as the day before' : `${size} ${s > 0 ? 'longer' : 'shorter'} than the day before` };
}

/** The next rising or setting after a moment. */
export function nextInSky(now: number, place: UserLocation): { name: string; at: number } | null {
  const today = dateAt(now, place);
  const all = [0, 1].flatMap((n) => {
    const sun = sunDay(addDays(today, n), place), moon = moonRiseSet(sun.start, place);
    return [{ name: 'Sunrise', at: sun.sunrise }, { name: 'Sunset', at: sun.sunset }, { name: 'Moonrise', at: moon.rise }, { name: 'Moonset', at: moon.set }];
  });
  return all.filter((x): x is { name: string; at: number } => x.at !== null && x.at > now).sort((a, b) => a.at - b.at)[0] ?? null;
}

export interface SkyTime { name: string; body: 'sun' | 'moon'; up: boolean; text: string }

/** The four times of a day, short enough for its square: "7:00a". The moon misses one of its two about once a month. */
export function skyTimes(d: Date, place: UserLocation): SkyTime[] {
  const sun = riseSet(d, place), moon = moonRiseSet(sun.start, place);
  const say = (t: number | null) => clock(t, place).replace(' AM', 'a').replace(' PM', 'p');
  return [
    { name: 'Sunrise', body: 'sun', up: true, text: say(sun.sunrise) }, { name: 'Sunset', body: 'sun', up: false, text: say(sun.sunset) },
    { name: 'Moonrise', body: 'moon', up: true, text: say(moon.rise) }, { name: 'Moonset', body: 'moon', up: false, text: say(moon.set) },
  ];
}

/** Every dawn with its dusk, from the first trace of light to the sun itself. Far north or south, some never come. */
export function dawnsAndDusks(sun: SunDay, place: UserLocation): { name: string; means: string; dawn: string; dusk: string }[] {
  const row = (name: string, means: string, pair: readonly [number | null, number | null]) => ({ name, means, dawn: clock(pair[0], place), dusk: clock(pair[1], place) });
  return [
    row('Astronomical', 'First and last trace of light', sun.astronomical),
    row('Nautical', 'The horizon can be made out', sun.nautical),
    row('Civil', 'Light enough to see outside', sun.civil),
    row('Sunrise and sunset', 'The sun meets the horizon', [sun.sunrise, sun.sunset]),
  ];
}
