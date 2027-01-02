/**
 * Preset locations for astronomical calculations
 * Includes major cities across India and other countries
 */

import type { PresetLocation, UserLocation } from '../types';
import { INDIA, WORLD } from '../data/cities';

// Default location (New Delhi, India)
export const DEFAULT_LOCATION: UserLocation = {
  name: 'New Delhi',
  latitude: 28.6139,
  longitude: 77.2090,
  timezone: 'Asia/Kolkata',
  timezoneOffset: 5.5,
};

// Preset locations organized by country
export const PRESET_LOCATIONS: PresetLocation[] = [
  // India - Major Cities
  {
    id: 'new-delhi',
    name: 'New Delhi',
    country: 'India',
    latitude: 28.6139,
    longitude: 77.2090,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    country: 'India',
    latitude: 19.0760,
    longitude: 72.8777,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    country: 'India',
    latitude: 22.5726,
    longitude: 88.3639,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'chennai',
    name: 'Chennai',
    country: 'India',
    latitude: 13.0827,
    longitude: 80.2707,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    country: 'India',
    latitude: 12.9716,
    longitude: 77.5946,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    country: 'India',
    latitude: 17.3850,
    longitude: 78.4867,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    country: 'India',
    latitude: 23.0225,
    longitude: 72.5714,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'pune',
    name: 'Pune',
    country: 'India',
    latitude: 18.5204,
    longitude: 73.8567,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    country: 'India',
    latitude: 26.9124,
    longitude: 75.7873,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'lucknow',
    name: 'Lucknow',
    country: 'India',
    latitude: 26.8467,
    longitude: 80.9462,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    country: 'India',
    latitude: 25.3176,
    longitude: 82.9739,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'ujjain',
    name: 'Ujjain',
    country: 'India',
    latitude: 23.1765,
    longitude: 75.7885,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },
  {
    id: 'patna',
    name: 'Patna',
    country: 'India',
    latitude: 25.5941,
    longitude: 85.1376,
    timezone: 'Asia/Kolkata',
    timezoneOffset: 5.5,
  },

  // Pakistan
  {
    id: 'karachi',
    name: 'Karachi',
    country: 'Pakistan',
    latitude: 24.8607,
    longitude: 67.0011,
    timezone: 'Asia/Karachi',
    timezoneOffset: 5,
  },
  {
    id: 'lahore',
    name: 'Lahore',
    country: 'Pakistan',
    latitude: 31.5497,
    longitude: 74.3436,
    timezone: 'Asia/Karachi',
    timezoneOffset: 5,
  },
  {
    id: 'islamabad',
    name: 'Islamabad',
    country: 'Pakistan',
    latitude: 33.6844,
    longitude: 73.0479,
    timezone: 'Asia/Karachi',
    timezoneOffset: 5,
  },

  // Bangladesh
  {
    id: 'dhaka',
    name: 'Dhaka',
    country: 'Bangladesh',
    latitude: 23.8103,
    longitude: 90.4125,
    timezone: 'Asia/Dhaka',
    timezoneOffset: 6,
  },

  // Nepal
  {
    id: 'kathmandu',
    name: 'Kathmandu',
    country: 'Nepal',
    latitude: 27.7172,
    longitude: 85.3240,
    timezone: 'Asia/Kathmandu',
    timezoneOffset: 5.75,
  },

  // Sri Lanka
  {
    id: 'colombo',
    name: 'Colombo',
    country: 'Sri Lanka',
    latitude: 6.9271,
    longitude: 79.8612,
    timezone: 'Asia/Colombo',
    timezoneOffset: 5.5,
  },

  // Middle East
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    latitude: 25.2048,
    longitude: 55.2708,
    timezone: 'Asia/Dubai',
    timezoneOffset: 4,
  },
  {
    id: 'riyadh',
    name: 'Riyadh',
    country: 'Saudi Arabia',
    latitude: 24.7136,
    longitude: 46.6753,
    timezone: 'Asia/Riyadh',
    timezoneOffset: 3,
  },
  {
    id: 'mecca',
    name: 'Mecca',
    country: 'Saudi Arabia',
    latitude: 21.4225,
    longitude: 39.8262,
    timezone: 'Asia/Riyadh',
    timezoneOffset: 3,
  },

  // Southeast Asia
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    latitude: 1.3521,
    longitude: 103.8198,
    timezone: 'Asia/Singapore',
    timezoneOffset: 8,
  },
  {
    id: 'kuala-lumpur',
    name: 'Kuala Lumpur',
    country: 'Malaysia',
    latitude: 3.1390,
    longitude: 101.6869,
    timezone: 'Asia/Kuala_Lumpur',
    timezoneOffset: 8,
  },
  {
    id: 'jakarta',
    name: 'Jakarta',
    country: 'Indonesia',
    latitude: -6.2088,
    longitude: 106.8456,
    timezone: 'Asia/Jakarta',
    timezoneOffset: 7,
  },

  // UK/Europe
  {
    id: 'london',
    name: 'London',
    country: 'UK',
    latitude: 51.5074,
    longitude: -0.1278,
    timezone: 'Europe/London',
    timezoneOffset: 0,
  },

  // North America
  {
    id: 'new-york',
    name: 'New York',
    country: 'USA',
    latitude: 40.7128,
    longitude: -74.0060,
    timezone: 'America/New_York',
    timezoneOffset: -5,
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    country: 'USA',
    latitude: 34.0522,
    longitude: -118.2437,
    timezone: 'America/Los_Angeles',
    timezoneOffset: -8,
  },
  {
    id: 'toronto',
    name: 'Toronto',
    country: 'Canada',
    latitude: 43.6532,
    longitude: -79.3832,
    timezone: 'America/Toronto',
    timezoneOffset: -5,
  },

  // Australia
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    latitude: -33.8688,
    longitude: 151.2093,
    timezone: 'Australia/Sydney',
    timezoneOffset: 11,
  },
  {
    id: 'melbourne',
    name: 'Melbourne',
    country: 'Australia',
    latitude: -37.8136,
    longitude: 144.9631,
    timezone: 'Australia/Melbourne',
    timezoneOffset: 11,
  },

  // Africa
  {
    id: 'johannesburg',
    name: 'Johannesburg',
    country: 'South Africa',
    latitude: -26.2041,
    longitude: 28.0473,
    timezone: 'Africa/Johannesburg',
    timezoneOffset: 2,
  },
  {
    id: 'nairobi',
    name: 'Nairobi',
    country: 'Kenya',
    latitude: -1.2921,
    longitude: 36.8219,
    timezone: 'Africa/Nairobi',
    timezoneOffset: 3,
  },
];

const ALIASES: Record<string, string> = {
  bengaluru: 'bangalore', bangalore: 'bengaluru', bombay: 'mumbai', calcutta: 'kolkata', madras: 'chennai', gurgaon: 'gurugram', gurugram: 'gurgaon',
  allahabad: 'prayagraj', prayagraj: 'allahabad', baroda: 'vadodara', mysore: 'mysuru', mysuru: 'mysore', panjim: 'panaji', madgaon: 'margao',
  trivandrum: 'thiruvananthapuram', poona: 'pune', benares: 'varanasi', banaras: 'varanasi', kashi: 'varanasi', cochin: 'kochi', kochi: 'cochin', calicut: 'kozhikode',
  mangalore: 'mangaluru', mangaluru: 'mangalore', pondicherry: 'puducherry', simla: 'shimla', vizag: 'visakhapatnam', sholapur: 'solapur', chanda: 'chandrapur', tumkur: 'tumakuru', buldana: 'buldhana',
  ahmednagar: 'ahilyanagar', osmanabad: 'dharashiv', sambhajinagar: 'aurangabad', 'chhatrapati sambhajinagar': 'aurangabad', belgaum: 'belagavi', hubli: 'hubballi', gulbarga: 'kalaburagi',
  bijapur: 'vijayapura', bellary: 'ballari', shimoga: 'shivamogga', makkah: 'mecca', madinah: 'medina',
};

// Places people look for that the lists leave out.
const EXTRA = `Panaji|Goa|15.499|73.828
Margao|Goa|15.273|73.958
Ponda|Goa|15.403|74.015
Bicholim|Goa|15.589|73.947
Canacona|Goa|15.01|74.05
Curchorem|Goa|15.263|74.109
Sawantwadi|Maharashtra|15.905|73.821
Malvan|Maharashtra|16.059|73.463`;
const EXTRA_WORLD = 'Dammam|Saudi Arabia|26.42|50.089|Asia/Riyadh\nRawalpindi|Pakistan|33.566|73.016|Asia/Karachi\nFaisalabad|Pakistan|31.45|73.135|Asia/Karachi\nMultan|Pakistan|30.157|71.525|Asia/Karachi\nPeshawar|Pakistan|34.015|71.525|Asia/Karachi\nQuetta|Pakistan|30.18|66.975|Asia/Karachi\nHyderabad|Pakistan|25.396|68.358|Asia/Karachi\nChittagong|Bangladesh|22.357|91.783|Asia/Dhaka\nSylhet|Bangladesh|24.895|91.869|Asia/Dhaka\nDoha|Qatar|25.285|51.531|Asia/Qatar\nAnkara|Turkey|39.933|32.86|Europe/Istanbul\nAlexandria|Egypt|31.2|29.919|Africa/Cairo\nMedina|Saudi Arabia|24.469|39.611|Asia/Riyadh\nJeddah|Saudi Arabia|21.543|39.173|Asia/Riyadh\nAbu Dhabi|United Arab Emirates|24.454|54.377|Asia/Dubai\nSharjah|United Arab Emirates|25.346|55.421|Asia/Dubai\nBirmingham|Britain (UK)|52.486|-1.89|Europe/London\nManchester|Britain (UK)|53.481|-2.242|Europe/London\nSan Francisco|United States|37.775|-122.419|America/Los_Angeles\nHouston|United States|29.76|-95.37|America/Chicago\nWashington|United States|38.907|-77.037|America/New_York';

/** Small letters without accents or punctuation, so "sao paulo" finds São Paulo. */
const plain = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Hours ahead of UTC now, for a named zone. */
export function offsetOf(timezone: string, at = new Date()): number {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: timezone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' })
      .formatToParts(at).map((x) => [x.type, Number(x.value)]));
    return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - at.getTime()) / 900_000) / 4;
  } catch { return 0; }
}

interface Found { place: PresetLocation; name: string; region: string }
let all: Found[] | null = null;
function places(): Found[] {
  if (all) return all;
  const seen = new Set<string>(), out: Found[] = [];
  const add = (p: PresetLocation) => {
    const key = `${plain(p.name)}|${Math.round(p.latitude)}|${Math.round(p.longitude)}`;
    if (seen.has(key)) return;
    seen.add(key); out.push({ place: p, name: plain(p.name), region: plain(p.country) });
  };
  PRESET_LOCATIONS.forEach(add);
  const read = (text: string, zone?: string) => text.split('\n').forEach((line) => {
    const [name, region, lat, lng, tz = zone ?? 'UTC'] = line.split('|');
    add({ id: `${name}-${lat}-${lng}`, name, country: zone ? `${region}, India` : region, latitude: Number(lat), longitude: Number(lng), timezone: tz, timezoneOffset: zone ? 5.5 : NaN });
  });
  read(EXTRA, 'Asia/Kolkata'); read(INDIA, 'Asia/Kolkata'); read(EXTRA_WORLD); read(WORLD);
  return (all = out);
}

/** Cities by name, state or country. Names that start with what was typed come first, larger places before smaller. */
/** The place a phone reports, named after the nearest town the app knows. Kept to about a kilometre: the sun asks for no more. */
export function placeAt(latitude: number, longitude: number, timezone: string, timezoneOffset: number): UserLocation {
  const lat = Math.round(latitude * 100) / 100, lon = Math.round(longitude * 100) / 100, east = Math.cos((lat * Math.PI) / 180);
  let best: PresetLocation | undefined, near = Infinity;
  for (const { place: l } of places()) {
    let across = Math.abs(l.longitude - lon); if (across > 180) across = 360 - across;
    const km = Math.hypot(l.latitude - lat, across * east) * 111.2;
    if (km < near) { near = km; best = l; }
  }
  const name = best && near < 12 ? best.name : best && near < 80 ? `Near ${best.name}` : `${Math.abs(lat)}° ${lat < 0 ? 'S' : 'N'}, ${Math.abs(lon)}° ${lon < 0 ? 'W' : 'E'}`;
  return { name, latitude: lat, longitude: lon, timezone, timezoneOffset };
}

export function searchLocations(query: string, limit = 12): PresetLocation[] {
  const typed = plain(query);
  if (!typed) return [];
  // An old or new name is understood before it is typed to the end.
  const wanted = [typed, ...Object.keys(ALIASES).filter((k) => k === typed || (typed.length > 3 && k.startsWith(typed))).map((k) => ALIASES[k])];
  const score = (f: Found) => Math.min(...wanted.map((q) => (f.name === q ? 0 : f.name.startsWith(q) ? 1 : ` ${f.name}`.includes(` ${q}`) ? 2 : f.region.startsWith(q) ? 3 : f.name.includes(q) ? 4 : ` ${f.region}`.includes(` ${q}`) ? 5 : 9)));
  return places().map((f, i) => ({ f, i, s: score(f) })).filter((x) => x.s < 9).sort((a, b) => a.s - b.s || a.i - b.i).slice(0, limit)
    .map(({ f: { place } }) => (Number.isNaN(place.timezoneOffset) ? { ...place, timezoneOffset: offsetOf(place.timezone) } : place));
}

/** "15.49, 73.83" typed by hand, on this device's own clock. */
export function typedCoordinates(text: string): PresetLocation | null {
  const m = text.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);
  if (!m || !validateCoordinates(Number(m[1]), Number(m[2]))) return null;
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return { id: 'typed', name: `${m[1]}, ${m[2]}`, country: 'These coordinates', latitude: Number(m[1]), longitude: Number(m[2]), timezone, timezoneOffset: offsetOf(timezone) };
}

/**
 * Validate coordinates
 */
export function validateCoordinates(lat: number, lng: number): boolean {
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

/**
 * Format coordinates for display
 */
export function formatCoordinates(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lng).toFixed(4)}°${lngDir}`;
}
