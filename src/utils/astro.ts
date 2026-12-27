/**
 * Sun and moon for one place on one day.
 *
 * Everything here works on real instants (milliseconds since 1970, UTC). Wall-clock
 * times only appear when something is shown, through `clock()`.
 */
import type { UserLocation } from '../types';
import { getSunLongitudeVSOP87, getSunDistance, getObliquity, getNutation } from './vsop87';
import { getMoonApparentLongitude, getMoonLatitudeELP, getMoonDistanceELP } from './elp2000';

const DAY = 86_400_000;
const RAD = Math.PI / 180;
const sin = (d: number) => Math.sin(d * RAD);
const cos = (d: number) => Math.cos(d * RAD);
const norm = (d: number) => ((d % 360) + 360) % 360;
const signed = (d: number) => norm(d + 180) - 180;

export const jdOf = (ms: number) => ms / DAY + 2440587.5;
export const msOf = (jd: number) => (jd - 2440587.5) * DAY;

/** Earth's slowing rotation: how far uniform time runs ahead of clock time, in days. */
function deltaT(jd: number): number {
  const y = 2000 + (jd - 2451545) / 365.25;
  const t = y - 2000;
  const u = (y - 1820) / 100;
  let s: number;
  if (y >= 2005 && y < 2050) s = 62.92 + 0.32217 * t + 0.005589 * t * t;
  else if (y >= 1986 && y < 2005) s = 63.86 + 0.3345 * t - 0.060374 * t * t + 0.0017275 * t ** 3;
  else if (y >= 1950 && y < 1986) {
    const v = y - 1975;
    s = 45.45 + 1.067 * v - (v * v) / 260 - v ** 3 / 718;
  } else s = -20 + 32 * u * u - (y >= 2050 && y < 2150 ? 0.5628 * (2150 - y) : 0);
  return s / 86400;
}

/** Apparent longitude of the sun, with the light-travel correction the raw series leaves out. */
export function sunLongitude(ms: number): number {
  const jd = jdOf(ms) + deltaT(jdOf(ms));
  return norm(getSunLongitudeVSOP87(jd) - 20.4898 / 3600 / getSunDistance(jd));
}

export function moonLongitude(ms: number): number {
  return getMoonApparentLongitude(jdOf(ms) + deltaT(jdOf(ms)));
}

/** 0 at new moon, 180 at full moon. */
export const elongation = (ms: number) => norm(moonLongitude(ms) - sunLongitude(ms));

/** Lahiri ayanamsa: the gap between the seasons' zodiac and the fixed-star one. */
export function ayanamsa(ms: number): number {
  const jd = jdOf(ms);
  const t = (jd - 2451545) / 36525;
  return 23.857092 + 1.396971 * t + 0.0003086 * t * t + getNutation(jd).deltaPsi / RAD;
}

/* ---------- time zones ---------- */

const zoneFormats = new Map<string, Intl.DateTimeFormat | null>();

/** Hours ahead of UTC at this place on this day, daylight saving included. */
export function utcOffset(place: UserLocation, ms: number): number {
  let f = zoneFormats.get(place.timezone);
  if (f === undefined) {
    try {
      f = new Intl.DateTimeFormat('en-US', {
        timeZone: place.timezone, hourCycle: 'h23', year: 'numeric', month: 'numeric',
        day: 'numeric', hour: 'numeric', minute: 'numeric',
      });
    } catch {
      f = null; // a hand-entered place has no named zone
    }
    zoneFormats.set(place.timezone, f);
  }
  if (!f) return place.timezoneOffset;
  const p: Record<string, number> = {};
  for (const { type, value } of f.formatToParts(ms)) p[type] = Number(value);
  const wall = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  return Math.round((wall - Math.floor(ms / 60000) * 60000) / 60000) / 60;
}

/** The instant local midnight starts the calendar day held in `date`. */
export function dayStart(date: Date, place: UserLocation): number {
  const utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const first = utc - utcOffset(place, utc) * 3_600_000;
  return utc - utcOffset(place, first) * 3_600_000;
}

/** "6:59 AM" at the place. */
export function clock(ms: number | null, place: UserLocation, compact = false): string {
  if (ms === null) return '—';
  const local = new Date(Math.round(ms / 60000) * 60000 + utcOffset(place, ms) * 3_600_000);
  const h = local.getUTCHours();
  const m = String(local.getUTCMinutes()).padStart(2, '0');
  return `${h % 12 || 12}:${m}${compact ? '' : h < 12 ? ' AM' : ' PM'}`;
}

/* ---------- positions in the sky ---------- */

interface Equatorial { ra: number; dec: number; km: number }

function toEquatorial(lon: number, lat: number, eps: number, km: number): Equatorial {
  const dec = Math.asin(sin(lat) * cos(eps) + cos(lat) * sin(eps) * sin(lon)) / RAD;
  const ra = norm(Math.atan2(sin(lon) * cos(eps) - (sin(lat) / cos(lat)) * sin(eps), cos(lon)) / RAD);
  return { ra, dec, km };
}

function sunEq(ms: number): Equatorial {
  const jd = jdOf(ms);
  return toEquatorial(sunLongitude(ms), 0, getObliquity(jd), getSunDistance(jd) * 149_597_870.7);
}

function moonEq(ms: number): Equatorial {
  const jd = jdOf(ms) + deltaT(jdOf(ms));
  return toEquatorial(moonLongitude(ms), getMoonLatitudeELP(jd), getObliquity(jd), getMoonDistanceELP(jd));
}

/** Sidereal time at the place, in degrees. */
function siderealTime(ms: number, lng: number): number {
  const d = jdOf(ms) - 2451545;
  const { deltaPsi, epsilon } = getNutation(jdOf(ms));
  return norm(280.46061837 + 360.98564736629 * d + (deltaPsi / RAD) * Math.cos(epsilon) + lng);
}

interface Seen { alt: number; az: number; ra: number; dec: number; km: number }

/** Direction of a body from the ground, without refraction. */
function seenFrom(body: Equatorial, ms: number, place: UserLocation): Seen {
  const lst = siderealTime(ms, place.longitude);
  const u = Math.atan(0.99664719 * Math.tan(place.latitude * RAD));
  const R = 6378.14;
  const ox = R * Math.cos(u) * cos(lst), oy = R * Math.cos(u) * sin(lst), oz = R * 0.99664719 * Math.sin(u);
  const x = body.km * cos(body.dec) * cos(body.ra) - ox;
  const y = body.km * cos(body.dec) * sin(body.ra) - oy;
  const z = body.km * sin(body.dec) - oz;
  const km = Math.hypot(x, y, z);
  const ra = norm(Math.atan2(y, x) / RAD), dec = Math.asin(z / km) / RAD;
  const h = lst - ra;
  const alt = Math.asin(sin(place.latitude) * sin(dec) + cos(place.latitude) * cos(dec) * cos(h)) / RAD;
  const az = norm(Math.atan2(-cos(dec) * sin(h), sin(dec) * cos(place.latitude) - cos(dec) * cos(h) * sin(place.latitude)) / RAD);
  return { alt, az, ra, dec, km };
}

/** When the sun crosses an altitude, before (`-1`) or after (`1`) midday. Null if it never does. */
function sunCrossing(start: number, place: UserLocation, altitude: number, side: -1 | 1): number | null {
  let t = start + DAY / 2;
  for (let i = 0; i < 5; i++) {
    const { ra, dec } = sunEq(t);
    const c = (sin(altitude) - sin(place.latitude) * sin(dec)) / (cos(place.latitude) * cos(dec));
    if (Math.abs(c) > 1) return null;
    const target = (side * Math.acos(c)) / RAD;
    const now = signed(siderealTime(t, place.longitude) - ra);
    t += (signed(target - now) / 360.985647) * DAY;
  }
  return t;
}

export interface SunDay {
  start: number;
  sunrise: number | null;
  sunset: number | null;
  noon: number;
  /** Sun 6, 12 and 18 degrees down. */
  civil: [number | null, number | null];
  nautical: [number | null, number | null];
  astronomical: [number | null, number | null];
  /** End of the morning golden hour and start of the evening one. */
  golden: [number | null, number | null];
}

function memo<T>(limit: number) {
  const store = new Map<string, T>();
  return (key: string, make: () => T): T => {
    const hit = store.get(key);
    if (hit !== undefined) return hit;
    if (store.size >= limit) store.clear();
    const value = make();
    store.set(key, value);
    return value;
  };
}
export { memo };

export const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const placeKey = (p: UserLocation) => `${p.latitude},${p.longitude},${p.timezone},${p.timezoneOffset}`;

const riseSetCache = memo<{ start: number; sunrise: number | null; sunset: number | null }>(1500);

/** Sunrise and sunset only: what every cell of a month needs. */
export function riseSet(date: Date, place: UserLocation) {
  return riseSetCache(`${dayKey(date)}|${placeKey(place)}`, () => {
    const start = dayStart(date, place);
    return {
      start,
      sunrise: sunCrossing(start, place, -0.833, -1),
      sunset: sunCrossing(start, place, -0.833, 1),
    };
  });
}

export function sunDay(date: Date, place: UserLocation): SunDay {
  const { start, sunrise, sunset } = riseSet(date, place);
  let noon = start + DAY / 2;
  for (let i = 0; i < 3; i++) {
    noon -= (signed(siderealTime(noon, place.longitude) - sunEq(noon).ra) / 360.985647) * DAY;
  }
  const pair = (alt: number): [number | null, number | null] =>
    [sunCrossing(start, place, alt, -1), sunCrossing(start, place, alt, 1)];
  return { start, sunrise, sunset, noon, civil: pair(-6), nautical: pair(-12), astronomical: pair(-18), golden: pair(6) };
}

/* ---------- moon ---------- */

const SYNODIC = 29.530588861;

/** Finds when the moon reaches an elongation, starting from a guess within a week of it. */
function refinePhase(guess: number, target: number): number {
  let t = guess;
  for (let i = 0; i < 12; i++) {
    const step = (signed(target - elongation(t)) / 12.1907) * DAY;
    t += step;
    if (Math.abs(step) < 1000) break;
  }
  return t;
}

const newMoons = new Map<number, number>();

/** New moon number `k`, counted from January 2000. */
export function newMoon(k: number): number {
  let t = newMoons.get(k);
  if (t === undefined) {
    t = refinePhase(msOf(2451550.09766 + SYNODIC * k), 0);
    newMoons.set(k, t);
  }
  return t;
}

/** Number of the last new moon at or before this instant. */
export function lunation(ms: number): number {
  let k = Math.round((jdOf(ms) - 2451550.09766) / SYNODIC);
  while (newMoon(k) > ms) k--;
  while (newMoon(k + 1) <= ms) k++;
  return k;
}

/** The first instant at or after `ms` when the moon reaches this elongation. */
export function nextElongation(ms: number, target: number): number {
  const gap = norm(target - elongation(ms));
  return refinePhase(ms + (gap / 360) * SYNODIC * DAY, target);
}

export const moonAltitude = (ms: number, place: UserLocation) => seenFrom(moonEq(ms), ms, place).alt;

/** Moonrise and moonset inside one window; either can be missing on a given day. */
export function moonRiseSet(from: number, place: UserLocation, hours = 24): { rise: number | null; set: number | null } {
  const horizon = -0.833;
  let rise: number | null = null, set: number | null = null;
  let t0 = from, a0 = moonAltitude(t0, place) - horizon;
  for (let i = 1; i <= hours && (rise === null || set === null); i++) {
    const t1 = from + i * 3_600_000, a1 = moonAltitude(t1, place) - horizon;
    if (a0 < 0 !== a1 < 0) {
      let lo = t0, hi = t1;
      for (let j = 0; j < 12; j++) {
        const mid = (lo + hi) / 2;
        if (moonAltitude(mid, place) - horizon < 0 === a0 < 0) lo = mid; else hi = mid;
      }
      if (a0 < 0) rise ??= (lo + hi) / 2; else set ??= (lo + hi) / 2;
    }
    t0 = t1; a0 = a1;
  }
  return { rise, set };
}

export type CrescentBand = 'eye' | 'likely' | 'optical' | 'none';

export interface Crescent {
  band: CrescentBand;
  /** Odeh's visibility number. */
  v: number;
  sunset: number;
  bestTime: number;
  ageHours: number;
  altitude: number;
  elongation: number;
  /** Minutes the moon stays up after sunset. */
  lagMinutes: number;
}

const crescentCache = memo<Crescent | null>(600);

/**
 * The young crescent on one evening, scored the way Odeh (2004) scored his
 * observations: airless, from the ground, four ninths of the way from sunset to
 * moonset. The Jantri app uses the same rule, so the two always agree.
 */
export function crescent(date: Date, place: UserLocation): Crescent | null {
  return crescentCache(`${dayKey(date)}|${placeKey(place)}`, () => {
    const { sunset } = riseSet(date, place);
    if (sunset === null) return null;
    const conjunction = newMoon(Math.round((jdOf(sunset) - 2451550.09766) / SYNODIC));
    const up = moonAltitude(sunset, place) > -0.833;
    const moonset = up ? moonRiseSet(sunset, place, 14).set : null;
    const lag = moonset === null ? 0 : (moonset - sunset) / 60000;
    const best = sunset + lag * 60000 * 4 / 9;
    const sun = seenFrom(sunEq(best), best, place), moon = seenFrom(moonEq(best), best, place);
    const arc = Math.acos(Math.min(1, sin(sun.dec) * sin(moon.dec) + cos(sun.dec) * cos(moon.dec) * cos(sun.ra - moon.ra))) / RAD;
    const w = Math.asin(1737.4 / moon.km) / RAD * 60 * (1 - cos(arc));
    const v = moon.alt - sun.alt - (-0.1018 * w ** 3 + 0.7319 * w ** 2 - 6.3226 * w + 7.1651);
    const hidden = !up || conjunction > sunset;
    const band: CrescentBand = hidden || v < -0.96 ? 'none' : v < 2 ? 'optical' : v < 5.65 ? 'likely' : 'eye';
    return {
      band, v, sunset, bestTime: best, ageHours: (sunset - conjunction) / 3_600_000,
      altitude: moonAltitude(sunset, place), elongation: arc, lagMinutes: lag,
    };
  });
}

/* ---------- the sun through a day ---------- */

/** Degrees above the horizon, negative once the sun is down. */
export const sunAltitude = (ms: number, place: UserLocation) => seenFrom(sunEq(ms), ms, place).alt;

/** The next moment the sun reaches a longitude: 0, 90, 180 and 270 open the seasons. */
export function nextSunLongitude(ms: number, target: number): number {
  let t = ms + norm(target - sunLongitude(ms)) / 0.98565 * DAY;
  for (let i = 0; i < 6; i++) t += signed(target - sunLongitude(t)) / 0.98565 * DAY;
  return t;
}

/** The calendar date at a place, as a plain local Date. */
export function dateAt(ms: number, place: UserLocation): Date {
  const d = new Date(ms + utcOffset(place, ms) * 3_600_000);
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

/* ---------- eclipses ---------- */

const SUN_KM = 696_000, MOON_KM = 1737.4, EARTH_KM = 6378.14;
const size = (radius: number, km: number) => Math.asin(radius / km) / RAD;
/** Angle between two directions. */
const apart = (a: { ra: number; dec: number }, b: { ra: number; dec: number }) =>
  2 * Math.asin(Math.sqrt(sin((a.dec - b.dec) / 2) ** 2 + cos(a.dec) * cos(b.dec) * sin((a.ra - b.ra) / 2) ** 2)) / RAD;

export interface Eclipse { at: number; body: 'sun' | 'moon'; total: boolean; seen: boolean }

/** An eclipse at this new or full moon, if there is one, and whether any of it can be seen from the place. */
export function eclipseAt(ms: number, body: 'sun' | 'moon', place: UserLocation): Eclipse | null {
  let least = Infinity, at = ms, seen = false, total = false;
  for (let t = ms - 3.5 * 3_600_000; t <= ms + 3.5 * 3_600_000; t += 300_000) {
    const sun = sunEq(t), moon = moonEq(t);
    if (body === 'moon') {
      const shadow = { ra: norm(sun.ra + 180), dec: -sun.dec };
      const umbra = 1.02 * (0.99834 * size(EARTH_KM, moon.km) + size(EARTH_KM, sun.km) - size(SUN_KM, sun.km));
      const gap = apart(shadow, moon), own = size(MOON_KM, moon.km);
      if (gap - umbra - own < least) { least = gap - umbra - own; at = t; total = gap + own < umbra; }
      if (gap < umbra + own && seenFrom(moon, t, place).alt > 0) seen = true;
    } else {
      // Somewhere on Earth, the moon can be shifted by up to its parallax.
      const gap = apart(sun, moon) - size(EARTH_KM, moon.km) + size(EARTH_KM, sun.km) - size(SUN_KM, sun.km) - size(MOON_KM, moon.km);
      if (gap < least) { least = gap; at = t; }
      const s = seenFrom(sun, t, place), m = seenFrom(moon, t, place), touch = size(SUN_KM, s.km) + size(MOON_KM, m.km);
      if (s.alt > 0 && apart(s, m) < touch) { seen = true; if (apart(s, m) < size(MOON_KM, m.km) - size(SUN_KM, s.km)) total = true; }
    }
  }
  return least < 0 ? { at, body, total, seen } : null;
}
