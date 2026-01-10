/**
 * Panchang Calculator - Enhanced Version
 *
 * Calculates Hindu calendar elements including Tithi, Nakshatra, Yoga, Karana
 * Uses VSOP87 for Sun position and ELP2000 for Moon position
 *
 * Accuracy: ~10 arcseconds for Moon, ~1 arcsecond for Sun
 * Suitable for general Panchang display with potential ±1 tithi variance at boundaries
 */

import { PanchangData, MonthSystem, UserLocation, PanchangAdjustment } from '../types';
import { getSunLongitudeVSOP87 } from './vsop87';
import { getMoonLongitudeELP } from './elp2000';
import { getSunrise } from './sunCalculator';
import { DEFAULT_LOCATION } from './locations';

// Tithi names (30 tithis in a lunar month)
const tithiNames = {
  english: [
    'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
    'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
    'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima',
    'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
    'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
    'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Amavasya',
  ],
  hindi: [
    'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी',
    'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी',
    'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पूर्णिमा',
    'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी',
    'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी',
    'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'अमावस्या',
  ],
};

// 27 Nakshatras
const nakshatraNames = {
  english: [
    'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira',
    'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha',
    'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati',
    'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha',
    'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada',
    'Uttara Bhadrapada', 'Revati',
  ],
  hindi: [
    'अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा',
    'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा', 'मघा',
    'पूर्वाफाल्गुनी', 'उत्तराफाल्गुनी', 'हस्त', 'चित्रा', 'स्वाति',
    'विशाखा', 'अनुराधा', 'ज्येष्ठा', 'मूल', 'पूर्वाषाढ़ा',
    'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वाभाद्रपद',
    'उत्तराभाद्रपद', 'रेवती',
  ],
};

// 27 Yogas
const yogaNames = {
  english: [
    'Vishkumbha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana',
    'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda',
    'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra',
    'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva',
    'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma',
    'Indra', 'Vaidhriti',
  ],
  hindi: [
    'विष्कुम्भ', 'प्रीति', 'आयुष्मान', 'सौभाग्य', 'शोभन',
    'अतिगण्ड', 'सुकर्मा', 'धृति', 'शूल', 'गण्ड',
    'वृद्धि', 'ध्रुव', 'व्याघात', 'हर्षण', 'वज्र',
    'सिद्धि', 'व्यतीपात', 'वरीयान', 'परिघ', 'शिव',
    'सिद्ध', 'साध्य', 'शुभ', 'शुक्ल', 'ब्रह्म',
    'इन्द्र', 'वैधृति',
  ],
};

// 11 Karanas (repeating in pairs for 60 karanas per month)
const karanaNames = {
  english: [
    'Bava', 'Balava', 'Kaulava', 'Taitila', 'Garija',
    'Vanija', 'Vishti', 'Shakuni', 'Chatushpada', 'Naga', 'Kimstughna',
  ],
  hindi: [
    'बव', 'बालव', 'कौलव', 'तैतिल', 'गरज',
    'वणिज', 'विष्टि', 'शकुनि', 'चतुष्पद', 'नाग', 'किंस्तुघ्न',
  ],
};

// Vara (weekday) names
const varaNames = {
  english: ['Ravivara', 'Somavara', 'Mangalavara', 'Budhavara', 'Guruvara', 'Shukravara', 'Shanivara'],
  hindi: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
};

// Hindu month names
const masaNames = {
  english: [
    'Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha',
    'Shravana', 'Bhadrapada', 'Ashwin', 'Kartik',
    'Margashirsha', 'Pausha', 'Magha', 'Phalguna',
  ],
  hindi: [
    'चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़',
    'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक',
    'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन',
  ],
};

/**
 * Calculate Julian Day Number
 */
export function getJulianDay(date: Date): number {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  const minute = date.getMinutes();

  const dayFraction = (hour + minute / 60) / 24;

  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;

  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045 +
    dayFraction - 0.5
  );
}

/**
 * Calculate Tithi (lunar day) using VSOP87/ELP2000
 */
function calculateTithi(jd: number): { number: number; paksha: 'shukla' | 'krishna'; degree: number } {
  const sunLong = getSunLongitudeVSOP87(jd);
  const moonLong = getMoonLongitudeELP(jd);

  let diff = moonLong - sunLong;
  if (diff < 0) diff += 360;

  const tithiNum = Math.floor(diff / 12) + 1;
  const paksha = tithiNum <= 15 ? 'shukla' : 'krishna';
  const adjustedTithi = tithiNum > 15 ? tithiNum - 15 : tithiNum;

  return { number: adjustedTithi, paksha, degree: diff };
}

/**
 * Calculate Nakshatra using ELP2000
 */
function calculateNakshatra(jd: number): number {
  const moonLong = getMoonLongitudeELP(jd);
  return Math.floor(moonLong / (360 / 27)) + 1;
}

/**
 * Calculate Yoga using VSOP87/ELP2000
 */
function calculateYoga(jd: number): number {
  const sunLong = getSunLongitudeVSOP87(jd);
  const moonLong = getMoonLongitudeELP(jd);

  let sum = sunLong + moonLong;
  if (sum >= 360) sum -= 360;

  return Math.floor(sum / (360 / 27)) + 1;
}

/**
 * Calculate Karana
 */
function calculateKarana(jd: number): number {
  const sunLong = getSunLongitudeVSOP87(jd);
  const moonLong = getMoonLongitudeELP(jd);

  let diff = moonLong - sunLong;
  if (diff < 0) diff += 360;

  return Math.floor(diff / 6) % 11 + 1;
}

/**
 * Calculate Hindu month (Masa) using VSOP87
 * Accounts for Purnimanta vs Amanta systems
 */
function calculateMasa(jd: number, paksha: 'shukla' | 'krishna', monthSystem: MonthSystem = 'purnimanta'): { index: number; isAdhik: boolean } {
  const sunLong = getSunLongitudeVSOP87(jd);

  // Solar month index based on sun's position
  let masaIndex = Math.floor(sunLong / 30);

  // In Purnimanta system, Krishna Paksha belongs to the next month
  if (monthSystem === 'purnimanta' && paksha === 'krishna') {
    masaIndex = (masaIndex + 1) % 12;
  }

  // TODO: Detect Adhik Masa (intercalary month)
  // This requires tracking when Sun doesn't cross a rashi boundary during a lunar month

  return { index: masaIndex, isAdhik: false };
}

/**
 * Calculate Vikram Samvat year
 */
function calculateSamvat(date: Date): number {
  const year = date.getFullYear();
  const month = date.getMonth();
  // Vikram Samvat is approximately 57 years ahead of Gregorian
  // New year starts around mid-April (Chaitra month)
  if (month < 3) { // Before April
    return year + 56;
  }
  return year + 57;
}

/**
 * Apply adjustment to date
 */
function applyAdjustment(date: Date, adjustment: PanchangAdjustment): Date {
  if (adjustment === 0) return date;
  const adjusted = new Date(date);
  adjusted.setDate(adjusted.getDate() + adjustment);
  return adjusted;
}

/**
 * Calculate full Panchang data for a date
 *
 * @param date - The date to calculate for
 * @param monthSystem - 'purnimanta' (North India) or 'amanta' (South India)
 * @param location - User's location for sunrise calculation
 * @param adjustment - Manual adjustment (-2 to +2 days)
 */
export function calculatePanchang(
  date: Date,
  monthSystem: MonthSystem = 'purnimanta',
  location: UserLocation = DEFAULT_LOCATION,
  adjustment: PanchangAdjustment = 0
): PanchangData {
  // Apply adjustment
  const adjustedDate = applyAdjustment(date, adjustment);

  // Get sunrise time for the location (traditional Panchang starts at sunrise)
  const sunrise = getSunrise(adjustedDate, location.latitude, location.longitude, location.timezoneOffset);

  // If sunrise is available, use sunrise time; otherwise use 6:00 AM local
  let calcDate: Date;
  if (sunrise) {
    calcDate = sunrise;
  } else {
    calcDate = new Date(adjustedDate);
    calcDate.setHours(6, 0, 0, 0);
  }

  const jd = getJulianDay(calcDate);
  const tithi = calculateTithi(jd);
  const nakshatraNum = calculateNakshatra(jd);
  const yogaNum = calculateYoga(jd);
  const karanaNum = calculateKarana(jd);
  const vara = adjustedDate.getDay();
  const masa = calculateMasa(jd, tithi.paksha, monthSystem);
  const samvat = calculateSamvat(adjustedDate);

  const tithiIndex = tithi.paksha === 'shukla' ? tithi.number - 1 : tithi.number + 14;

  return {
    tithi: {
      name: tithiNames.english[tithiIndex],
      nameHindi: tithiNames.hindi[tithiIndex],
      number: tithi.number,
      paksha: tithi.paksha,
    },
    nakshatra: {
      name: nakshatraNames.english[nakshatraNum - 1],
      nameHindi: nakshatraNames.hindi[nakshatraNum - 1],
      number: nakshatraNum,
    },
    yoga: {
      name: yogaNames.english[yogaNum - 1],
      nameHindi: yogaNames.hindi[yogaNum - 1],
      number: yogaNum,
    },
    karana: {
      name: karanaNames.english[karanaNum - 1],
      nameHindi: karanaNames.hindi[karanaNum - 1],
      number: karanaNum,
    },
    vara: {
      name: varaNames.english[vara],
      nameHindi: varaNames.hindi[vara],
    },
    masa: {
      name: masaNames.english[masa.index],
      nameHindi: masaNames.hindi[masa.index],
      isAdhik: masa.isAdhik,
      month: masa.index + 1,
    },
    samvat,
  };
}

/**
 * Find the date when a specific tithi is active at sunrise
 * Uses sunrise-based calculation consistent with calculatePanchang
 *
 * @param startDate - Start searching from this date
 * @param targetTithi - Target tithi number (1-15)
 * @param targetPaksha - Target paksha ('shukla' or 'krishna')
 * @param forward - Search forward (true) or backward (false)
 * @param location - Location for sunrise calculation
 */
export function findTithiDate(
  startDate: Date,
  targetTithi: number,
  targetPaksha: 'shukla' | 'krishna',
  forward: boolean = true,
  location: UserLocation = DEFAULT_LOCATION
): Date {
  const maxDays = 35; // Maximum search range
  const direction = forward ? 1 : -1;

  let currentDate = new Date(startDate);

  for (let i = 0; i < maxDays; i++) {
    // Calculate at sunrise time (consistent with calculatePanchang)
    const sunrise = getSunrise(currentDate, location.latitude, location.longitude, location.timezoneOffset);
    const calcTime = sunrise || new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 6, 0, 0);

    const jd = getJulianDay(calcTime);
    const tithi = calculateTithi(jd);

    if (tithi.number === targetTithi && tithi.paksha === targetPaksha) {
      return currentDate;
    }

    currentDate.setDate(currentDate.getDate() + direction);
  }

  // If not found, return the start date
  return startDate;
}

/**
 * Find the start of a Panchang month (Shukla Pratipada)
 */
export function findPanchangMonthStart(
  date: Date,
  monthSystem: MonthSystem = 'purnimanta',
  location: UserLocation = DEFAULT_LOCATION
): Date {
  // In Purnimanta, month starts after Purnima (with Shukla Pratipada)
  // In Amanta, month starts after Amavasya (with Shukla Pratipada)
  return findTithiDate(date, 1, 'shukla', false, location);
}

/**
 * Get Tithi name
 */
export function getTithiName(number: number, paksha: 'shukla' | 'krishna', hindi: boolean = false): string {
  const index = paksha === 'shukla' ? number - 1 : number + 14;
  return hindi ? tithiNames.hindi[index] : tithiNames.english[index];
}

/**
 * Get Nakshatra name
 */
export function getNakshatraName(number: number, hindi: boolean = false): string {
  return hindi ? nakshatraNames.hindi[number - 1] : nakshatraNames.english[number - 1];
}

/**
 * Get Yoga name
 */
export function getYogaName(number: number, hindi: boolean = false): string {
  return hindi ? yogaNames.hindi[number - 1] : yogaNames.english[number - 1];
}

/**
 * Get Karana name
 */
export function getKaranaName(number: number, hindi: boolean = false): string {
  return hindi ? karanaNames.hindi[number - 1] : karanaNames.english[number - 1];
}

/**
 * Get Masa (month) name
 */
export function getMasaName(index: number, hindi: boolean = false): string {
  return hindi ? masaNames.hindi[index] : masaNames.english[index];
}

// Export month names for use in other components
export { masaNames as hinduMonthNames };

/**
 * Get current Panchang date info (for calendar grid navigation)
 */
export function getCurrentPanchangDate(
  monthSystem: MonthSystem = 'purnimanta',
  location: UserLocation = DEFAULT_LOCATION,
  adjustment: PanchangAdjustment = 0
): { masa: number; samvat: number; tithi: number; paksha: 'shukla' | 'krishna' } {
  const today = new Date();
  const panchang = calculatePanchang(today, monthSystem, location, adjustment);
  return {
    masa: panchang.masa.month,
    samvat: panchang.samvat,
    tithi: panchang.tithi.number,
    paksha: panchang.tithi.paksha,
  };
}

/**
 * Find the Gregorian date for a specific tithi in a given Panchang month
 * This searches for a specific tithi within a month context
 */
export function findGregorianDateForTithi(
  approximateDate: Date,
  targetTithiNumber: number,
  targetPaksha: 'shukla' | 'krishna',
  monthSystem: MonthSystem = 'purnimanta',
  location: UserLocation = DEFAULT_LOCATION,
  adjustment: PanchangAdjustment = 0
): Date {
  // Search around the approximate date
  let searchDate = new Date(approximateDate);

  // For Shukla paksha tithis 1-15, search from the approximate date
  // For Krishna paksha tithis 1-15, search about 15 days later
  if (targetPaksha === 'krishna') {
    searchDate.setDate(searchDate.getDate() + 14);
  }

  // Adjust starting point based on tithi number
  searchDate.setDate(searchDate.getDate() + targetTithiNumber - 8);

  // Search within a 10-day window
  for (let offset = -5; offset <= 5; offset++) {
    const checkDate = new Date(searchDate);
    checkDate.setDate(checkDate.getDate() + offset);

    const panchang = calculatePanchang(checkDate, monthSystem, location, adjustment);

    if (panchang.tithi.number === targetTithiNumber && panchang.tithi.paksha === targetPaksha) {
      return checkDate;
    }
  }

  return searchDate;
}

/**
 * Get an array of Gregorian dates for all 30 tithis in a Panchang month
 * Returns dates starting from Shukla Pratipada to Amavasya (or Purnima depending on system)
 */
export function getPanchangMonthDates(
  masa: number,
  samvat: number,
  monthSystem: MonthSystem = 'purnimanta',
  location: UserLocation = DEFAULT_LOCATION,
  adjustment: PanchangAdjustment = 0
): { date: Date; tithi: number; paksha: 'shukla' | 'krishna'; isCurrentMonth: boolean }[] {
  const dates: { date: Date; tithi: number; paksha: 'shukla' | 'krishna'; isCurrentMonth: boolean }[] = [];

  // Approximate Gregorian date for this Panchang month
  // Samvat is ~57 years ahead of Gregorian, and masa 1 (Chaitra) starts around March/April
  const gregorianYear = samvat - 57;
  const approximateMonth = (masa + 1) % 12; // Rough mapping
  const approximateDate = new Date(gregorianYear, approximateMonth, 15);

  // Find Shukla Pratipada (start of the month)
  const monthStart = findTithiDate(approximateDate, 1, 'shukla', false);

  // Generate 30 tithi dates (15 Shukla + 15 Krishna)
  let currentDate = new Date(monthStart);

  // Shukla Paksha (1-15)
  for (let i = 1; i <= 15; i++) {
    const panchang = calculatePanchang(currentDate, monthSystem, location, adjustment);

    // Check if we're still in the target tithi range
    if (panchang.tithi.paksha === 'shukla') {
      dates.push({
        date: new Date(currentDate),
        tithi: panchang.tithi.number,
        paksha: 'shukla',
        isCurrentMonth: true,
      });
    }

    currentDate.setDate(currentDate.getDate() + 1);
  }

  // Krishna Paksha (1-15)
  for (let i = 1; i <= 15; i++) {
    const panchang = calculatePanchang(currentDate, monthSystem, location, adjustment);

    dates.push({
      date: new Date(currentDate),
      tithi: panchang.tithi.number,
      paksha: 'krishna',
      isCurrentMonth: true,
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return dates;
}

/**
 * Get days in a Panchang month (always 30 tithis, but maps to ~29-30 Gregorian days)
 */
export function getDaysInPanchangMonth(): number {
  return 30; // Always 30 tithis in a lunar month
}

/**
 * Navigate to previous Panchang month
 */
export function getPreviousPanchangMonth(masa: number, samvat: number): { masa: number; samvat: number } {
  if (masa === 1) {
    return { masa: 12, samvat: samvat - 1 };
  }
  return { masa: masa - 1, samvat };
}

/**
 * Navigate to next Panchang month
 */
export function getNextPanchangMonth(masa: number, samvat: number): { masa: number; samvat: number } {
  if (masa === 12) {
    return { masa: 1, samvat: samvat + 1 };
  }
  return { masa: masa + 1, samvat };
}
