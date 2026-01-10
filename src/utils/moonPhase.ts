/**
 * Moon Phase Calculator
 * Calculates lunar phase based on date
 */

import { MoonIconStyle } from '../types';

export type MoonPhase =
  | 'new'
  | 'waxing-crescent'
  | 'first-quarter'
  | 'waxing-gibbous'
  | 'full'
  | 'waning-gibbous'
  | 'last-quarter'
  | 'waning-crescent';

export type MoonDirection = 'waxing' | 'waning' | 'full' | 'new';

export interface MoonPhaseData {
  phase: MoonPhase;
  name: string;
  nameHindi: string;
  illumination: number; // 0-100
  daysIntoCycle: number;
  icon: string;
  direction: MoonDirection; // Ascending (waxing), descending (waning), or stationary (full/new)
  // Icon getters for different styles
  getIcon: (style: MoonIconStyle) => string;
}

// Synodic month length in days
const SYNODIC_MONTH = 29.53058867;

// Known new moon date (Jan 6, 2000 at 18:14 UTC)
const KNOWN_NEW_MOON = new Date(Date.UTC(2000, 0, 6, 18, 14, 0));

// Moon icons by style
const moonIcons: Record<MoonPhase, Record<MoonIconStyle, string>> = {
  'new': {
    emoji: '🌑',
    realistic: '●',
    bw: '○',
  },
  'waxing-crescent': {
    emoji: '🌒',
    realistic: '◐',
    bw: '◑',
  },
  'first-quarter': {
    emoji: '🌓',
    realistic: '◐',
    bw: '◐',
  },
  'waxing-gibbous': {
    emoji: '🌔',
    realistic: '◕',
    bw: '◕',
  },
  'full': {
    emoji: '🌕',
    realistic: '●',
    bw: '●',
  },
  'waning-gibbous': {
    emoji: '🌖',
    realistic: '◕',
    bw: '◔',
  },
  'last-quarter': {
    emoji: '🌗',
    realistic: '◑',
    bw: '◑',
  },
  'waning-crescent': {
    emoji: '🌘',
    realistic: '◔',
    bw: '◔',
  },
};

/**
 * Calculate the moon phase for a given date
 */
export function getMoonPhase(date: Date): MoonPhaseData {
  // Calculate days since known new moon
  const daysSinceNewMoon = (date.getTime() - KNOWN_NEW_MOON.getTime()) / (1000 * 60 * 60 * 24);

  // Get position in current cycle (0 to SYNODIC_MONTH)
  let daysIntoCycle = daysSinceNewMoon % SYNODIC_MONTH;
  if (daysIntoCycle < 0) daysIntoCycle += SYNODIC_MONTH;

  // Calculate illumination (approximate)
  // 0 at new moon, 100 at full moon
  const cyclePosition = daysIntoCycle / SYNODIC_MONTH;
  const illumination = Math.round(
    (1 - Math.cos(cyclePosition * 2 * Math.PI)) / 2 * 100
  );

  // Determine phase based on days into cycle
  // Phases are divided into 8 equal parts of ~3.69 days each
  // New and Full moon phases are tighter (~2 days) for accuracy
  let phase: MoonPhase;
  let name: string;
  let nameHindi: string;
  let icon: string;
  let direction: MoonDirection;

  // New Moon: ±1 day from conjunction (day 0)
  if (daysIntoCycle < 1.0 || daysIntoCycle > 28.53) {
    phase = 'new';
    name = 'New Moon';
    nameHindi = 'अमावस्या';
    icon = '🌑';
    direction = 'new';
  } else if (daysIntoCycle < 6.38) {
    phase = 'waxing-crescent';
    name = 'Waxing Crescent';
    nameHindi = 'शुक्ल प्रतिपदा';
    icon = '🌒';
    direction = 'waxing';
  } else if (daysIntoCycle < 9.22) {
    phase = 'first-quarter';
    name = 'First Quarter';
    nameHindi = 'शुक्ल अष्टमी';
    icon = '🌓';
    direction = 'waxing';
  } else if (daysIntoCycle < 13.76) {
    phase = 'waxing-gibbous';
    name = 'Waxing Gibbous';
    nameHindi = 'शुक्ल एकादशी';
    icon = '🌔';
    direction = 'waxing';
  } else if (daysIntoCycle < 15.76) {
    // Full Moon: ±1 day from opposition (day 14.76)
    phase = 'full';
    name = 'Full Moon';
    nameHindi = 'पूर्णिमा';
    icon = '🌕';
    direction = 'full';
  } else if (daysIntoCycle < 20.30) {
    phase = 'waning-gibbous';
    name = 'Waning Gibbous';
    nameHindi = 'कृष्ण तृतीया';
    icon = '🌖';
    direction = 'waning';
  } else if (daysIntoCycle < 23.99) {
    phase = 'last-quarter';
    name = 'Last Quarter';
    nameHindi = 'कृष्ण अष्टमी';
    icon = '🌗';
    direction = 'waning';
  } else {
    phase = 'waning-crescent';
    name = 'Waning Crescent';
    nameHindi = 'कृष्ण चतुर्दशी';
    icon = '🌘';
    direction = 'waning';
  }

  return {
    phase,
    name,
    nameHindi,
    illumination,
    daysIntoCycle: Math.round(daysIntoCycle * 10) / 10,
    icon,
    direction,
    getIcon: (style: MoonIconStyle) => moonIcons[phase][style],
  };
}

/**
 * Get Paksha (lunar fortnight) information
 */
export interface PakshaData {
  paksha: 'shukla' | 'krishna';
  name: string;
  nameHindi: string;
  shortName: string;
  shortNameHindi: string;
}

export function getPaksha(date: Date): PakshaData {
  const moonPhase = getMoonPhase(date);

  // Shukla Paksha: New Moon to Full Moon (waxing)
  // Krishna Paksha: Full Moon to New Moon (waning)
  const isShukla = moonPhase.daysIntoCycle < SYNODIC_MONTH / 2;

  return {
    paksha: isShukla ? 'shukla' : 'krishna',
    name: isShukla ? 'Shukla Paksha' : 'Krishna Paksha',
    nameHindi: isShukla ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष',
    shortName: isShukla ? 'Shukla' : 'Krishna',
    shortNameHindi: isShukla ? 'शुक्ल' : 'कृष्ण',
  };
}

/**
 * Panchang month system types
 * Amanta: Month ends on Amavasya (New Moon) - followed in South India
 * Purnimanta: Month ends on Purnima (Full Moon) - followed in North India
 */
export type MonthSystem = 'amanta' | 'purnimanta';

export interface PanchangMonthData {
  month: number; // 1-12
  name: string;
  nameHindi: string;
  system: MonthSystem;
  isAdhik: boolean; // Leap month
}

// Hindu months
const hinduMonths = [
  { name: 'Chaitra', nameHindi: 'चैत्र' },
  { name: 'Vaishakha', nameHindi: 'वैशाख' },
  { name: 'Jyeshtha', nameHindi: 'ज्येष्ठ' },
  { name: 'Ashadha', nameHindi: 'आषाढ़' },
  { name: 'Shravana', nameHindi: 'श्रावण' },
  { name: 'Bhadrapada', nameHindi: 'भाद्रपद' },
  { name: 'Ashwin', nameHindi: 'आश्विन' },
  { name: 'Kartik', nameHindi: 'कार्तिक' },
  { name: 'Margashirsha', nameHindi: 'मार्गशीर्ष' },
  { name: 'Pausha', nameHindi: 'पौष' },
  { name: 'Magha', nameHindi: 'माघ' },
  { name: 'Phalguna', nameHindi: 'फाल्गुन' },
];

/**
 * Get Panchang month based on system (Amanta/Purnimanta)
 * In Purnimanta, months start/end at Full Moon
 * In Amanta, months start/end at New Moon
 */
export function getPanchangMonth(date: Date, system: MonthSystem = 'purnimanta'): PanchangMonthData {
  const moonPhase = getMoonPhase(date);
  const paksha = getPaksha(date);

  // Approximate month calculation based on Gregorian date
  // This is simplified - actual calculation requires astronomical tables
  const gregorianMonth = date.getMonth();

  // Map Gregorian months to Hindu months (approximate)
  // Chaitra starts around March/April
  let hinduMonthIndex = (gregorianMonth + 9) % 12;

  // Adjust for Purnimanta vs Amanta
  if (system === 'purnimanta' && paksha.paksha === 'krishna') {
    // In Purnimanta, Krishna Paksha belongs to the next month
    hinduMonthIndex = (hinduMonthIndex + 1) % 12;
  }

  const month = hinduMonths[hinduMonthIndex];

  return {
    month: hinduMonthIndex + 1,
    name: month.name,
    nameHindi: month.nameHindi,
    system,
    isAdhik: false, // Simplified - would need proper calculation
  };
}

/**
 * Moon Sighting Visibility Calculator
 * Calculates probability of seeing the crescent moon with naked eye at sunset
 * Based on simplified Yallop/Odeh criteria
 */
export interface MoonSightingData {
  probability: number; // 0-100 percentage
  difficulty: 'impossible' | 'extremely_difficult' | 'difficult' | 'possible' | 'easy' | 'certain';
  description: string;
  moonAge: number; // hours since new moon
  elongation: number; // estimated angular distance from sun in degrees
  illuminationAtSunset: number; // illumination percentage at sunset
}

/**
 * Calculate moon sighting visibility at sunset
 * @param date - The date to calculate for
 * @param sunsetHour - Hour of sunset (0-24, e.g., 18.5 for 6:30 PM)
 */
export function getMoonSightingVisibility(date: Date, sunsetHour: number = 18): MoonSightingData {
  // Create date at sunset time
  const sunsetDate = new Date(date);
  sunsetDate.setHours(Math.floor(sunsetHour), Math.round((sunsetHour % 1) * 60), 0, 0);

  // Calculate days since new moon at sunset time
  const daysSinceNewMoon = (sunsetDate.getTime() - KNOWN_NEW_MOON.getTime()) / (1000 * 60 * 60 * 24);
  let daysIntoCycle = daysSinceNewMoon % SYNODIC_MONTH;
  if (daysIntoCycle < 0) daysIntoCycle += SYNODIC_MONTH;

  // Moon age in hours
  const moonAge = daysIntoCycle * 24;

  // Estimate elongation (angular separation from sun)
  // At new moon: 0°, increases ~12.2° per day
  const elongation = Math.min(daysIntoCycle * 12.2, 180);

  // Calculate illumination at sunset
  const cyclePosition = daysIntoCycle / SYNODIC_MONTH;
  const illuminationAtSunset = Math.round(
    (1 - Math.cos(cyclePosition * 2 * Math.PI)) / 2 * 100
  );

  // Calculate visibility probability using simplified criteria
  // Based on moon age and elongation
  let probability: number;
  let difficulty: MoonSightingData['difficulty'];
  let description: string;

  if (moonAge < 12 || elongation < 5) {
    probability = 0;
    difficulty = 'impossible';
    description = 'Moon too close to sun, not visible';
  } else if (moonAge < 15 || elongation < 7) {
    probability = 2;
    difficulty = 'impossible';
    description = 'Below Danjon limit, theoretically impossible';
  } else if (moonAge < 17) {
    probability = 5;
    difficulty = 'extremely_difficult';
    description = 'Record-setting, requires optical aid';
  } else if (moonAge < 20) {
    probability = 15;
    difficulty = 'extremely_difficult';
    description = 'Very rare naked-eye sighting';
  } else if (moonAge < 24) {
    probability = 30;
    difficulty = 'difficult';
    description = 'Difficult, requires clear horizon';
  } else if (moonAge < 30) {
    probability = 55;
    difficulty = 'possible';
    description = 'Possible with good conditions';
  } else if (moonAge < 36) {
    probability = 75;
    difficulty = 'possible';
    description = 'Good chance of sighting';
  } else if (moonAge < 48) {
    probability = 90;
    difficulty = 'easy';
    description = 'Easily visible after sunset';
  } else {
    probability = 98;
    difficulty = 'certain';
    description = 'Clearly visible crescent';
  }

  return {
    probability,
    difficulty,
    description,
    moonAge: Math.round(moonAge * 10) / 10,
    elongation: Math.round(elongation * 10) / 10,
    illuminationAtSunset,
  };
}
