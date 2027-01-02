import type { UserLocation } from '../types';
import { dateAt, riseSet } from '../utils/astro';

export const lasting = (ms: number) => { const m = Math.max(1, Math.round(ms / 60_000)), h = Math.floor(m / 60); return [h && `${h} h`, m % 60 && `${m % 60} min`].filter(Boolean).join(' '); };

/** Where the sun is on its way at a place: over the ground or under it, how far along, and what comes next. */
export function sunway(place: UserLocation, now: number) {
  const d = dateAt(now, place), days = [-1, 0, 1].map((n) => riseSet(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), place)), { sunrise: rise, sunset: set } = days[1];
  const day = days.find((x) => x.sunrise !== null && x.sunset !== null && x.sunrise <= now && now <= x.sunset);
  if (day) return { up: true, k: (now - day.sunrise!) / (day.sunset! - day.sunrise!), rise, set, says: `The sun sets in ${lasting(day.sunset! - now)}` };
  const last = Math.max(...days.map((x) => (x.sunset !== null && x.sunset < now ? x.sunset : -Infinity))), next = Math.min(...days.map((x) => (x.sunrise !== null && x.sunrise > now ? x.sunrise : Infinity)));
  if (rise === null || set === null || !isFinite(last) || !isFinite(next)) return { up: false, k: 0.5, rise, set, says: 'The sun does not rise and set here today' };
  return { up: false, k: (now - last) / (next - last), rise, set, says: `The sun rises in ${lasting(next - now)}` };
}
/** A town and where it is, for a name such as “Panaji, Goa”. Two numbers are left together. */
export const nameParts = (name: string): [string, string] => { const i = name.indexOf(','); return i < 1 || /^-?[\d.]/.test(name) ? [name, ''] : [name.slice(0, i), name.slice(i + 1).trim()]; };
