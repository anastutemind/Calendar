/**
 * Panchang: the five limbs of a Hindu calendar day, read at local sunrise.
 *
 * Months follow the sun's sidereal (Lahiri) sign at the new moon that opens them, which
 * is also what reveals an Adhik (extra) month: two new moons with the sun in one sign.
 */
import type { MonthSystem, PanchangAdjustment, PanchangData, UserLocation } from '../types';
import { DEFAULT_LOCATION } from './locations';
import { ayanamsa, dayKey, elongation, lunation, memo, moonLongitude, newMoon, nextElongation, placeKey, riseSet, sunLongitude } from './astro';
import { addDays } from './hijriCalendar';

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

const NAK = 360 / 27;
const wrap = (d: number) => ((d % 360) + 360) % 360;

/** Seven karanas repeat eight times; four fixed ones close the dark half and open the bright one. */
export function karanaIndex(elong: number): number {
  const half = Math.floor(elong / 6); // 0..59
  if (half === 0) return 10; // Kimstughna
  return half >= 57 ? half - 50 : (half - 1) % 7;
}

/** Sun's sidereal sign, 0 = Mesha. */
const solarSign = (ms: number) => Math.floor(wrap(sunLongitude(ms) - ayanamsa(ms)) / 30);

const lunarMonths = new Map<number, { index: number; isAdhik: boolean; samvat: number }>();

/** The new-moon-to-new-moon month opened by new moon `k`. */
function lunarMonth(k: number) {
  let m = lunarMonths.get(k);
  if (!m) {
    const opens = newMoon(k), sign = solarSign(opens);
    const index = (sign + 1) % 12;
    const when = new Date(opens);
    // Pausha, Magha and Phalguna that open after 1 January still belong to last spring's year.
    const spring = when.getUTCFullYear() - (index >= 8 && when.getUTCMonth() < 6 ? 1 : 0);
    m = { index, isAdhik: solarSign(newMoon(k + 1)) === sign, samvat: spring + 57 };
    lunarMonths.set(k, m);
  }
  return m;
}

/** Lunar day (0..29) in force at sunrise. */
function sunriseTithi(date: Date, place: UserLocation): number {
  const { start, sunrise } = riseSet(date, place);
  return Math.floor(elongation(sunrise ?? start + 6 * 3_600_000) / 12);
}

const days = memo<PanchangData>(3000);

export function calculatePanchang(
  date: Date,
  monthSystem: MonthSystem = 'purnimanta',
  place: UserLocation = DEFAULT_LOCATION,
  adjustment: PanchangAdjustment = 0,
): PanchangData {
  return days(`${dayKey(date)}/${monthSystem}/${adjustment}/${placeKey(place)}`, () => {
    const basis = addDays(date, adjustment);
    const { start, sunrise } = riseSet(basis, place);
    const at = sunrise ?? start + 6 * 3_600_000;
    const elong = elongation(at), shift = ayanamsa(at);
    const tithi = Math.floor(elong / 12); // 0..29
    const moon = wrap(moonLongitude(at) - shift);
    const nakshatra = Math.floor(moon / NAK);
    const yoga = Math.floor(wrap(moon + sunLongitude(at) - shift) / NAK);
    const karana = karanaIndex(elong);
    const krishna = tithi >= 15;
    const base = lunarMonth(lunation(at));
    // Where months end at the full moon, the dark half already carries the next month's name.
    const month = monthSystem === 'purnimanta' && krishna && !base.isAdhik ? (base.index + 1) % 12 : base.index;
    const vara = date.getDay();
    const missed = (sunriseTithi(addDays(basis, 1), place) - tithi + 30) % 30 === 2 ? (tithi + 1) % 30 : -1;
    return {
      tithi: {
        name: tithiNames.english[tithi], nameHindi: tithiNames.hindi[tithi],
        number: (tithi % 15) + 1, paksha: krishna ? 'krishna' : 'shukla',
      },
      nakshatra: { name: nakshatraNames.english[nakshatra], nameHindi: nakshatraNames.hindi[nakshatra], number: nakshatra + 1 },
      yoga: { name: yogaNames.english[yoga], nameHindi: yogaNames.hindi[yoga], number: yoga + 1 },
      karana: { name: karanaNames.english[karana], nameHindi: karanaNames.hindi[karana], number: karana + 1 },
      vara: { name: varaNames.english[vara], nameHindi: varaNames.hindi[vara] },
      masa: { name: masaNames.english[month], nameHindi: masaNames.hindi[month], isAdhik: base.isAdhik, month: month + 1 },
      samvat: base.samvat,
      skipped: missed < 0 ? null : {
        name: tithiNames.english[missed], nameHindi: tithiNames.hindi[missed],
        number: (missed % 15) + 1, paksha: missed >= 15 ? 'krishna' : 'shukla',
      },
      repeated: sunriseTithi(addDays(basis, -1), place) === tithi,
    };
  });
}

export interface TithiSpan { index: number; name: string; nameHindi: string; paksha: 'shukla' | 'krishna'; number: number; from: number; to: number }

/** Every tithi that touches a window of time, with the moments it starts and ends. */
export function tithisBetween(from: number, to: number): TithiSpan[] {
  const out: TithiSpan[] = [];
  let index = Math.floor(elongation(from) / 12);
  let start = nextElongation(from - 1.3 * 86_400_000, index * 12);
  while (start < to) {
    const end = nextElongation(start + 43_200_000, ((index + 1) % 30) * 12);
    out.push({
      index, from: start, to: end, number: (index % 15) + 1, paksha: index >= 15 ? 'krishna' : 'shukla',
      name: tithiNames.english[index], nameHindi: tithiNames.hindi[index],
    });
    index = (index + 1) % 30;
    start = end;
  }
  return out;
}

const amavasyaAtSunset = (date: Date, place: UserLocation) => {
  const { sunset } = riseSet(date, place);
  return sunset !== null && Math.floor(elongation(sunset) / 12) === 29 ? sunset : null;
};

/**
 * Observances that follow directly from the lunar day. Festivals whose date depends on
 * regional custom are left out rather than guessed.
 */
export function panchangKeyDay(p: PanchangData, date: Date, place: UserLocation, system: MonthSystem = 'purnimanta'): string | null {
  const dusk = amavasyaAtSunset(date, place);
  if (dusk !== null && amavasyaAtSunset(addDays(date, -1), place) === null) {
    const m = lunarMonth(lunation(dusk));
    if (m.index === 6 && !m.isAdhik) return 'Diwali';
  }
  const held = [p.repeated ? null : p.tithi, p.skipped];
  if (held.some((t) => t?.paksha === 'shukla' && t.number === 1)) {
    const next = calculatePanchang(addDays(date, 1), system, place);
    if (next.masa.month === 1 && !next.masa.isAdhik && next.tithi.paksha === 'shukla') return 'Hindu new year';
  }
  for (const t of [p.tithi, p.skipped]) {
    if (t?.number === 11) return 'Ekadashi';
    if (t?.number === 15) return t.paksha === 'shukla' ? 'Purnima' : 'Amavasya';
  }
  return null;
}

/** The eighth of daylight traditionally avoided, by weekday from Sunday. */
export function rahuKaal(weekday: number, sunrise: number, sunset: number): [number, number] {
  const part = [8, 2, 7, 5, 6, 4, 3][weekday], eighth = (sunset - sunrise) / 8;
  return [sunrise + (part - 1) * eighth, sunrise + part * eighth];
}
