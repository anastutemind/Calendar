/** National and international days on the everyday calendar. */
import type { UserLocation } from '../types';

const EVERYWHERE: Record<string, string> = {
  '1-1': "New Year's Day", '3-8': "Women's Day", '4-22': 'Earth Day', '5-1': 'Labour Day', '12-25': 'Christmas',
};
const INDIA: Record<string, string> = {
  '1-26': 'Republic Day', '4-14': 'Ambedkar Jayanti', '8-15': 'Independence Day', '9-5': "Teachers' Day", '10-2': 'Gandhi Jayanti', '11-14': "Children's Day",
};

/** Western Easter Sunday, by the Gregorian church reckoning. */
export function easter(year: number): Date {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}

export function civilDays(date: Date, place: UserLocation): string[] {
  const key = `${date.getMonth() + 1}-${date.getDate()}`, out: string[] = [];
  if (EVERYWHERE[key]) out.push(EVERYWHERE[key]);
  if (INDIA[key] && /^Asia\/(Kolkata|Calcutta)$/.test(place.timezone)) out.push(INDIA[key]);
  if (date.getMonth() === 2 || date.getMonth() === 3) {
    const e = easter(date.getFullYear()), gap = Math.round((e.getTime() - date.getTime()) / 86_400_000);
    if (gap === 2) out.push('Good Friday');
    if (gap === 0) out.push('Easter');
  }
  return out;
}

const MINOR: Record<string, string> = {
  '2-14': "Valentine's Day", '3-20': 'Day of Happiness', '3-22': 'Water Day', '4-7': 'World Health Day', '4-23': 'Book Day', '5-31': 'No Tobacco Day', '6-5': 'Environment Day',
  '6-21': 'Yoga Day', '7-11': 'Population Day', '8-19': 'Photography Day', '9-21': 'Day of Peace', '10-5': "World Teachers' Day", '10-10': 'Mental Health Day', '10-31': 'Halloween',
  '11-19': "Men's Day", '12-1': 'AIDS Day', '12-3': 'Day of Persons with Disabilities', '12-10': 'Human Rights Day', '12-24': 'Christmas Eve', '12-31': "New Year's Eve",
};
const MINOR_INDIA: Record<string, string> = {
  '1-12': 'National Youth Day', '1-15': 'Army Day', '1-23': 'Netaji Jayanti', '1-25': "Voters' Day", '1-30': "Martyrs' Day", '2-28': 'Science Day', '4-24': 'Panchayati Raj Day',
  '5-11': 'Technology Day', '7-1': "Doctors' Day", '7-26': 'Kargil Victory Day', '8-7': 'Handloom Day', '8-29': 'Sports Day', '9-14': 'Hindi Diwas', '9-15': "Engineers' Day",
  '10-8': 'Air Force Day', '10-31': 'National Unity Day', '11-26': 'Constitution Day', '12-4': 'Navy Day', '12-16': 'Victory Day', '12-23': "Farmers' Day",
};

/** Smaller observances, for the events list only. */
export function minorDays(date: Date, place: UserLocation): string[] {
  const m = date.getMonth() + 1, d = date.getDate(), key = `${m}-${d}`, out: string[] = [];
  if (MINOR[key]) out.push(MINOR[key]);
  if (MINOR_INDIA[key] && /^Asia\/(Kolkata|Calcutta)$/.test(place.timezone)) out.push(MINOR_INDIA[key]);
  if (date.getDay() === 0) {
    const nth = Math.ceil(d / 7);
    if (m === 5 && nth === 2) out.push("Mother's Day");
    if (m === 6 && nth === 3) out.push("Father's Day");
    if (m === 8 && nth === 1) out.push('Friendship Day');
  }
  return out;
}
