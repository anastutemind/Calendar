import { HijriDate, HijriAdjustment } from '../types';
import { hijriMonthNames } from './numberSystems';

/**
 * Hijri Calendar Conversion
 * Based on the Umm al-Qura calendar algorithm
 * This is an approximation; for religious purposes, local moon sighting should be consulted
 */

// Julian Day Number for Islamic calendar epoch (July 16, 622 CE Julian / July 19, 622 CE Gregorian)
const HIJRI_EPOCH = 1948439.5;

/**
 * Convert Gregorian date to Julian Day Number
 */
function gregorianToJulian(year: number, month: number, day: number): number {
  // Month is 0-indexed for consistency with JavaScript Date
  const m = month + 1;
  const y = year;

  const a = Math.floor((14 - m) / 12);
  const yAdj = y + 4800 - a;
  const mAdj = m + 12 * a - 3;

  // Gregorian calendar
  const jdn =
    day +
    Math.floor((153 * mAdj + 2) / 5) +
    365 * yAdj +
    Math.floor(yAdj / 4) -
    Math.floor(yAdj / 100) +
    Math.floor(yAdj / 400) -
    32045;

  return jdn;
}

/**
 * Convert Julian Day Number to Hijri date
 * Using the tabular Islamic calendar (arithmetic approximation)
 */
function julianToHijri(jd: number): { year: number; month: number; day: number } {
  const jdn = Math.floor(jd) + 0.5;
  const l = Math.floor(jdn - HIJRI_EPOCH) + 10632;
  const n = Math.floor((l - 1) / 10631);
  const lAdj = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - lAdj) / 5316) *
      Math.floor((50 * lAdj) / 17719) +
    Math.floor(lAdj / 5670) *
      Math.floor((43 * lAdj) / 15238);
  const lFinal =
    lAdj -
    Math.floor((30 - j) / 15) *
      Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) *
      Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * lFinal) / 709);
  const day = lFinal - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;

  return { year, month, day };
}

/**
 * Convert Gregorian date to Hijri date
 * @param date - The Gregorian date to convert
 * @param adjustment - Days to add/subtract for moon sighting variations (-2 to +2)
 */
export function gregorianToHijri(date: Date, adjustment: HijriAdjustment = 0): HijriDate {
  // Apply adjustment for moon sighting variations
  const adjustedDate = new Date(date);
  adjustedDate.setDate(adjustedDate.getDate() + adjustment);

  const jd = gregorianToJulian(adjustedDate.getFullYear(), adjustedDate.getMonth(), adjustedDate.getDate());
  const hijri = julianToHijri(jd);

  return {
    year: hijri.year,
    month: hijri.month,
    day: hijri.day,
    monthName: hijriMonthNames.english[hijri.month - 1] || '',
    monthNameArabic: hijriMonthNames.arabic[hijri.month - 1] || '',
  };
}

/**
 * Convert Hijri date to Gregorian date
 */
export function hijriToGregorian(year: number, month: number, day: number): Date {
  // Calculate Julian Day Number from Hijri date
  const n = Math.floor((11 * year + 3) / 30);
  const q = Math.floor(year / 30);
  const r = year % 30;
  const a = Math.floor((r * 11 + 3) / 30);
  const w = 404 * year + 10331;
  const q1 = Math.floor((w - 7219 + a) / 1096);
  const q2 = Math.floor(Math.floor((w - 7219 + a) / 10631));

  const jd =
    day +
    Math.ceil(29.5001 * (month - 1)) +
    (year - 1) * 354 +
    Math.floor((3 + 11 * year) / 30) +
    HIJRI_EPOCH -
    1;

  // Convert Julian Day to Gregorian
  const z = Math.floor(jd + 0.5);
  const alpha = Math.floor((z - 1867216.25) / 36524.25);
  const aGr = z + 1 + alpha - Math.floor(alpha / 4);
  const b = aGr + 1524;
  const c = Math.floor((b - 122.1) / 365.25);
  const d = Math.floor(365.25 * c);
  const e = Math.floor((b - d) / 30.6001);

  const dayGr = b - d - Math.floor(30.6001 * e);
  const monthGr = e < 14 ? e - 1 : e - 13;
  const yearGr = monthGr > 2 ? c - 4716 : c - 4715;

  return new Date(yearGr, monthGr - 1, dayGr);
}

/**
 * Get days in Hijri month (alternating 30 and 29 days, with adjustment for leap years)
 */
export function getDaysInHijriMonth(year: number, month: number): number {
  // Months alternate between 30 and 29 days
  // Odd months have 30 days, even months have 29 days
  // In leap years, the 12th month (Dhul Hijjah) has 30 days
  if (month % 2 === 1) {
    return 30;
  } else if (month === 12 && isHijriLeapYear(year)) {
    return 30;
  }
  return 29;
}

/**
 * Check if a Hijri year is a leap year
 * In the 30-year cycle, years 2, 5, 7, 10, 13, 16, 18, 21, 24, 26, and 29 are leap years
 */
export function isHijriLeapYear(year: number): boolean {
  const leapYears = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29];
  return leapYears.includes(((year - 1) % 30) + 1);
}

/**
 * Get the number of days in a Hijri year
 */
export function getDaysInHijriYear(year: number): number {
  return isHijriLeapYear(year) ? 355 : 354;
}

/**
 * Format Hijri date as string
 */
export function formatHijriDate(hijri: HijriDate, useArabicMonth: boolean = false): string {
  const monthName = useArabicMonth ? hijri.monthNameArabic : hijri.monthName;
  return `${hijri.day} ${monthName} ${hijri.year}`;
}

/**
 * Get Hijri month name
 */
export function getHijriMonthName(month: number, language: 'english' | 'arabic' | 'urdu' = 'english'): string {
  const names = hijriMonthNames[language] || hijriMonthNames.english;
  return names[month - 1] || '';
}
