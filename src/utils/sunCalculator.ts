/**
 * Sun Position and Sunrise/Sunset Calculator
 * Based on NOAA Solar Calculator algorithms
 *
 * Uses VSOP87 for accurate sun position
 */

import { getSunLongitudeVSOP87, getObliquity } from './vsop87';

// Convert degrees to radians
function rad(deg: number): number {
  return deg * Math.PI / 180;
}

// Convert radians to degrees
function deg(rad: number): number {
  return rad * 180 / Math.PI;
}

/**
 * Calculate Julian Day from Date
 */
export function getJulianDay(date: Date): number {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  const minute = date.getMinutes();
  const second = date.getSeconds();

  const dayFraction = (hour + minute / 60 + second / 3600) / 24;

  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;

  const jd = day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045 +
    dayFraction - 0.5;

  return jd;
}

/**
 * Convert Julian Day to Date
 */
export function julianToDate(jd: number): Date {
  const z = Math.floor(jd + 0.5);
  const f = jd + 0.5 - z;

  let a: number;
  if (z < 2299161) {
    a = z;
  } else {
    const alpha = Math.floor((z - 1867216.25) / 36524.25);
    a = z + 1 + alpha - Math.floor(alpha / 4);
  }

  const b = a + 1524;
  const c = Math.floor((b - 122.1) / 365.25);
  const d = Math.floor(365.25 * c);
  const e = Math.floor((b - d) / 30.6001);

  const day = b - d - Math.floor(30.6001 * e) + f;
  const month = e < 14 ? e - 1 : e - 13;
  const year = month > 2 ? c - 4716 : c - 4715;

  const dayInt = Math.floor(day);
  const dayFrac = day - dayInt;
  const hours = dayFrac * 24;
  const hourInt = Math.floor(hours);
  const minFrac = (hours - hourInt) * 60;
  const minInt = Math.floor(minFrac);
  const sec = Math.floor((minFrac - minInt) * 60);

  return new Date(year, month - 1, dayInt, hourInt, minInt, sec);
}

/**
 * Calculate Sun's right ascension and declination
 */
function getSunPosition(jd: number): { ra: number; dec: number } {
  const sunLong = getSunLongitudeVSOP87(jd);
  const obliquity = getObliquity(jd);

  const lambda = rad(sunLong);
  const epsilon = rad(obliquity);

  // Right ascension
  let ra = Math.atan2(Math.cos(epsilon) * Math.sin(lambda), Math.cos(lambda));
  ra = deg(ra);
  if (ra < 0) ra += 360;

  // Declination
  const dec = Math.asin(Math.sin(epsilon) * Math.sin(lambda));

  return { ra, dec: deg(dec) };
}

/**
 * Calculate Equation of Time (in minutes)
 */
function getEquationOfTime(jd: number): number {
  const t = (jd - 2451545.0) / 36525;

  const L0 = 280.46646 + 36000.76983 * t; // Mean longitude
  const M = 357.52911 + 35999.05029 * t;  // Mean anomaly
  const e = 0.016708634 - 0.000042037 * t; // Eccentricity

  const L0rad = rad(L0 % 360);
  const Mrad = rad(M % 360);
  const obliquity = rad(getObliquity(jd));

  const y = Math.tan(obliquity / 2) ** 2;

  const eot = y * Math.sin(2 * L0rad) -
              2 * e * Math.sin(Mrad) +
              4 * e * y * Math.sin(Mrad) * Math.cos(2 * L0rad) -
              0.5 * y * y * Math.sin(4 * L0rad) -
              1.25 * e * e * Math.sin(2 * Mrad);

  return deg(eot) * 4; // Convert to minutes
}

/**
 * Calculate hour angle for sunrise/sunset
 * @param lat - Latitude in degrees
 * @param dec - Sun's declination in degrees
 * @param altitude - Sun's altitude angle (default -0.833 for sunrise/sunset with refraction)
 * @returns Hour angle in degrees, or null if sun doesn't rise/set
 */
function getHourAngle(lat: number, dec: number, altitude: number = -0.833): number | null {
  const latRad = rad(lat);
  const decRad = rad(dec);
  const altRad = rad(altitude);

  const cosH = (Math.sin(altRad) - Math.sin(latRad) * Math.sin(decRad)) /
               (Math.cos(latRad) * Math.cos(decRad));

  if (cosH > 1) return null;  // Sun never rises
  if (cosH < -1) return null; // Sun never sets (midnight sun)

  return deg(Math.acos(cosH));
}

/**
 * Calculate sunrise time
 * @param date - Date for calculation
 * @param latitude - Latitude in degrees
 * @param longitude - Longitude in degrees
 * @param timezoneOffset - Timezone offset in hours from UTC
 * @returns Sunrise time as Date, or null if no sunrise
 */
export function getSunrise(
  date: Date,
  latitude: number,
  longitude: number,
  timezoneOffset: number
): Date | null {
  // Calculate for noon on the given date
  const noon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
  const jd = getJulianDay(noon);

  const { dec } = getSunPosition(jd);
  const hourAngle = getHourAngle(latitude, dec);

  if (hourAngle === null) return null;

  const eot = getEquationOfTime(jd);

  // Solar noon in minutes from midnight (UTC)
  const solarNoon = 720 - 4 * longitude - eot;

  // Sunrise in minutes from midnight (UTC)
  const sunriseUTC = solarNoon - hourAngle * 4;

  // Convert to local time
  const sunriseLocal = sunriseUTC + timezoneOffset * 60;

  // Convert to Date
  const sunriseHour = Math.floor(sunriseLocal / 60);
  const sunriseMin = Math.floor(sunriseLocal % 60);

  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), sunriseHour, sunriseMin);
}

/**
 * Calculate sunset time
 * @param date - Date for calculation
 * @param latitude - Latitude in degrees
 * @param longitude - Longitude in degrees
 * @param timezoneOffset - Timezone offset in hours from UTC
 * @returns Sunset time as Date, or null if no sunset
 */
export function getSunset(
  date: Date,
  latitude: number,
  longitude: number,
  timezoneOffset: number
): Date | null {
  const noon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
  const jd = getJulianDay(noon);

  const { dec } = getSunPosition(jd);
  const hourAngle = getHourAngle(latitude, dec);

  if (hourAngle === null) return null;

  const eot = getEquationOfTime(jd);
  const solarNoon = 720 - 4 * longitude - eot;
  const sunsetUTC = solarNoon + hourAngle * 4;
  const sunsetLocal = sunsetUTC + timezoneOffset * 60;

  const sunsetHour = Math.floor(sunsetLocal / 60);
  const sunsetMin = Math.floor(sunsetLocal % 60);

  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), sunsetHour, sunsetMin);
}

/**
 * Calculate solar noon
 */
export function getSolarNoon(
  date: Date,
  longitude: number,
  timezoneOffset: number
): Date {
  const noon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
  const jd = getJulianDay(noon);

  const eot = getEquationOfTime(jd);
  const solarNoonUTC = 720 - 4 * longitude - eot;
  const solarNoonLocal = solarNoonUTC + timezoneOffset * 60;

  const noonHour = Math.floor(solarNoonLocal / 60);
  const noonMin = Math.floor(solarNoonLocal % 60);

  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), noonHour, noonMin);
}

/**
 * Calculate day length in hours
 */
export function getDayLength(date: Date, latitude: number): number | null {
  const noon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
  const jd = getJulianDay(noon);

  const { dec } = getSunPosition(jd);
  const hourAngle = getHourAngle(latitude, dec);

  if (hourAngle === null) return null;

  return hourAngle * 2 / 15; // Convert degrees to hours
}

/**
 * Get twilight times
 * @param date - Date for calculation
 * @param latitude - Latitude in degrees
 * @param longitude - Longitude in degrees
 * @param timezoneOffset - Timezone offset in hours
 * @param type - 'civil' (-6°), 'nautical' (-12°), or 'astronomical' (-18°)
 */
export function getTwilight(
  date: Date,
  latitude: number,
  longitude: number,
  timezoneOffset: number,
  type: 'civil' | 'nautical' | 'astronomical' = 'civil'
): { dawn: Date | null; dusk: Date | null } {
  const altitudes = {
    civil: -6,
    nautical: -12,
    astronomical: -18,
  };

  const noon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
  const jd = getJulianDay(noon);

  const { dec } = getSunPosition(jd);
  const hourAngle = getHourAngle(latitude, dec, altitudes[type]);

  if (hourAngle === null) {
    return { dawn: null, dusk: null };
  }

  const eot = getEquationOfTime(jd);
  const solarNoon = 720 - 4 * longitude - eot;

  const dawnUTC = solarNoon - hourAngle * 4;
  const duskUTC = solarNoon + hourAngle * 4;

  const dawnLocal = dawnUTC + timezoneOffset * 60;
  const duskLocal = duskUTC + timezoneOffset * 60;

  const dawn = new Date(date.getFullYear(), date.getMonth(), date.getDate(),
    Math.floor(dawnLocal / 60), Math.floor(dawnLocal % 60));

  const dusk = new Date(date.getFullYear(), date.getMonth(), date.getDate(),
    Math.floor(duskLocal / 60), Math.floor(duskLocal % 60));

  return { dawn, dusk };
}
