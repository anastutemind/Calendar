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
