/**
 * Panchang: the five limbs of a Hindu calendar day, read at local sunrise.
 *
 * Months follow the sun's sidereal (Lahiri) sign at the new moon that opens them, which
 * is also what reveals an Adhik (extra) month: two new moons with the sun in one sign.
 */
import type { MonthSystem, PanchangAdjustment, PanchangData, UserLocation } from '../types';
import { DEFAULT_LOCATION } from './locations';
import { ayanamsa, dayKey, elongation, lunation, memo, moonLongitude, moonRiseSet, dateAt, newMoon, nextElongation, placeKey, riseSet, sunLongitude } from './astro';
import { addDays, dayNumber } from './hijriCalendar';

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
export function panchangKeyDay(p: PanchangData, date: Date, place: UserLocation, system: MonthSystem = 'purnimanta', adjustment: PanchangAdjustment = 0): string | null {
  const dusk = amavasyaAtSunset(date, place);
  if (dusk !== null && amavasyaAtSunset(addDays(date, -1), place) === null) {
    const m = lunarMonth(lunation(dusk));
    if (m.index === 6 && !m.isAdhik) return 'Diwali';
  }
  const held = [p.repeated ? null : p.tithi, p.skipped];
  if (held.some((t) => t?.paksha === 'shukla' && t.number === 1)) {
    const next = calculatePanchang(addDays(date, 1), system, place);
    if (next.masa.month === 1 && !next.masa.isAdhik && next.tithi.paksha === 'shukla') return 'Gudi Padwa, Ugadi';
  }
  if (keepsEkadashi(p, () => calculatePanchang(addDays(date, 1), system, place, adjustment))) return 'Ekadashi';
  // A full or dark moon that holds two sunrises is kept on the first.
  const moon = p.skipped?.number === 15 ? p.skipped : p.tithi.number === 15 && !p.repeated ? p.tithi : null;
  return moon && (moon.paksha === 'shukla' ? 'Purnima' : 'Amavasya');
}

/**
 * Whether the Ekadashi fast of most households is kept on a day. Of two sunrises it takes the second. When the day after
 * it misses every sunrise, the fast moves a day sooner, so that it can still be broken on the twelfth lunar day.
 */
function keepsEkadashi(p: PanchangData, next: () => PanchangData): boolean {
  if (p.skipped?.number === 11) return true;
  if (p.tithi.number === 11) return p.skipped?.number !== 12 && !(next().tithi.number === 11);
  if (p.tithi.number !== 10) return false;
  const after = next();
  return after.tithi.number === 11 && after.skipped?.number === 12;
}

/** The moment of the day that decides a festival. */
type Moment = 'dawn' | 'sunrise' | 'morning' | 'forenoon' | 'midday' | 'afternoon' | 'dusk' | 'midnight';

/** Festivals by month (counted from Chaitra, new moon to new moon), lunar day 0 to 29, and deciding moment. */
const FESTIVALS: [name: string, month: number, tithi: number, when: Moment][] = [
  ['Ram Navami', 0, 8, 'midday'], ['Mahavir Jayanti', 0, 12, 'sunrise'], ['Hanuman Jayanti', 0, 14, 'sunrise'],
  ['Akshaya Tritiya', 1, 2, 'forenoon'], ['Buddha Purnima', 1, 14, 'sunrise'],
  ['Vat Purnima', 2, 14, 'afternoon'], ['Rath Yatra', 3, 1, 'sunrise'], ['Guru Purnima', 3, 14, 'sunrise'], ['Nag Panchami', 4, 4, 'sunrise'], ['Raksha Bandhan', 4, 14, 'sunrise'], ['Janmashtami', 4, 22, 'midnight'],
  ['Hartalika', 5, 2, 'sunrise'], ['Ganesh Chaturthi', 5, 3, 'midday'], ['Anant Chaturdashi', 5, 13, 'sunrise'], ['Navratri begins', 6, 0, 'sunrise'], ['Durga Ashtami', 6, 7, 'sunrise'], ['Dussehra', 6, 9, 'afternoon'],
  ['Kojagiri Purnima', 6, 14, 'midnight'],
  ['Karwa Chauth', 6, 18, 'dusk'], ['Dhanteras', 6, 27, 'dusk'], ['Narak Chaturdashi', 6, 28, 'dawn'], ['Govardhan Puja', 7, 0, 'sunrise'],
  ['Bhai Dooj', 7, 1, 'midday'], ['Chhath Puja', 7, 5, 'sunrise'], ['Tulsi Vivah', 7, 11, 'sunrise'], ['Guru Nanak Jayanti', 7, 14, 'sunrise'],
  ['Vasant Panchami', 10, 4, 'morning'], ['Maha Shivaratri', 10, 28, 'midnight'],
];

function momentOf(date: Date, when: Moment, place: UserLocation): number {
  const { start, sunrise, sunset } = riseSet(date, place);
  const up = sunrise ?? start + 6 * 3_600_000, down = sunset ?? start + 18 * 3_600_000;
  const along = { dawn: -0.1, sunrise: 0, morning: 0.25, forenoon: 0.33, midday: 0.5, afternoon: 0.66, dusk: 1, midnight: 0 }[when];
  return when === 'midnight' ? down + (86_400_000 - (down - up)) / 2 : up + (down - up) * along;
}

/**
 * The first day whose deciding moment falls inside the span. If it misses them all: where sunrise decides, the day the
 * lunar day passes in, which began with the sunrise before; otherwise the day whose moment comes nearest.
 */
function dayOf(from: number, to: number, when: Moment, place: UserLocation): Date {
  const first = dateAt(from, place); let near = first, least = Infinity;
  for (let i = -1; i < 3; i++) {
    const d = addDays(first, i), at = momentOf(d, when, place), off = at < from ? from - at : at >= to ? at - to + 1 : 0;
    if (!off) return d;
    if (when === 'sunrise' ? at < from : off < least) { near = d; least = off; }
  }
  return near;
}

const festivalMonths = memo<Map<number, string[]>>(200);

/** Every festival in the lunar month opened by new moon `k`, by day number. */
function festivalsOf(k: number, place: UserLocation): Map<number, string[]> {
  return festivalMonths(`${k}|${placeKey(place)}`, () => {
    const out = new Map<number, string[]>(), month = lunarMonth(k), opens = newMoon(k);
    const add = (d: Date, name: string) => out.set(dayNumber(d), [...(out.get(dayNumber(d)) ?? []), name]);
    if (month.isAdhik) return out;
    const span = (tithi: number): [number, number] => {
      const from = tithi === 0 ? opens : nextElongation(opens + (tithi - 1.5) * 0.984 * 86_400_000, tithi * 12);
      return [from, nextElongation(from + 43_200_000, (tithi + 1) * 12 % 360)];
    };
    for (const [name, m, tithi, when] of FESTIVALS) if (m === month.index) add(dayOf(...span(tithi), when, place), name);
    if (month.index === 11) {
      // The bonfire is lit on the full moon evening, but waits a day when the unlucky first half (Bhadra) lasts
      // past midnight and the full moon still holds for seven eighths of the next day.
      const [from, to] = span(14), eve = dayOf(from, to, 'dusk', place), next = riseSet(addDays(eve, 1), place);
      const waits = nextElongation(from + 3_600_000, 174) > momentOf(eve, 'midnight', place) && next.sunrise !== null && next.sunset !== null
        && to > next.sunrise + (next.sunset - next.sunrise) * 7 / 8;
      const fire = addDays(eve, waits ? 1 : 0);
      add(fire, 'Holika Dahan'); add(addDays(fire, 1), 'Holi');
    }
    return out;
  });
}

const upOf = (date: Date, place: UserLocation) => { const { start, sunrise } = riseSet(date, place); return sunrise ?? start + 6 * 3_600_000; };
const siderealMoon = (ms: number) => wrap(moonLongitude(ms) - ayanamsa(ms));
const nakshatraAt = (ms: number) => Math.floor(siderealMoon(ms) / NAK);

/** Thiruvonam: the moon in Shravana while the sun is in Simha; the later one when there are two. */
function onam(date: Date, place: UserLocation): boolean {
  if (date.getMonth() < 7 || date.getMonth() > 8) return false;
  const up = upOf(date, place), star = nakshatraAt(up);
  if (star !== 21 && !(star === 20 && nakshatraAt(upOf(addDays(date, 1), place)) === 22)) return false;
  if (star === 21 && nakshatraAt(upOf(addDays(date, -1), place)) === 21) return false;
  return solarSign(up) === 4 && solarSign(up + 27.32 * 86_400_000) !== 4;
}

/** When an angle that grows by about `perDay` degrees next reaches a target. */
function reaches(angle: (ms: number) => number, perDay: number, from: number, target: number): number {
  let t = from + wrap(target - angle(from)) / perDay * 86_400_000;
  for (let i = 0; i < 14; i++) t += (wrap(target - angle(t) + 180) - 180) / perDay * 86_400_000;
  return t;
}

const rashiNames = {
  english: ['Mesha (Aries)', 'Vrishabha (Taurus)', 'Mithuna (Gemini)', 'Karka (Cancer)', 'Simha (Leo)', 'Kanya (Virgo)', 'Tula (Libra)', 'Vrishchika (Scorpio)', 'Dhanu (Sagittarius)', 'Makara (Capricorn)', 'Kumbha (Aquarius)', 'Meena (Pisces)'],
  hindi: ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
};

/** Until when what the panchang reads at sunrise lasts, and the sign the moon is in. */
export function limbEnds(date: Date, place: UserLocation) {
  const up = upOf(date, place), moon = siderealMoon(up), sign = Math.floor(moon / 30);
  const joined = (ms: number) => wrap(siderealMoon(ms) + sunLongitude(ms) - ayanamsa(ms));
  return {
    nakshatra: reaches(siderealMoon, 13.176, up, (Math.floor(moon / NAK) + 1) * NAK),
    yoga: reaches(joined, 14.162, up, (Math.floor(joined(up) / NAK) + 1) * NAK),
    karana: reaches(elongation, 12.191, up, (Math.floor(elongation(up) / 6) + 1) * 6),
    rashi: { name: rashiNames.english[sign], nameHindi: rashiNames.hindi[sign], next: { name: rashiNames.english[(sign + 1) % 12], nameHindi: rashiNames.hindi[(sign + 1) % 12] }, to: reaches(siderealMoon, 13.176, up, (sign + 1) * 30) },
  };
}

const fasts = memo<number | null>(2000);
/** Sankashti Chaturthi: the moonrise that ends the fast, on the day it is kept, or null. */
export function sankashti(date: Date, place: UserLocation): number | null {
  return fasts(`${dayKey(date)}|${placeKey(place)}`, () => {
    const early = Math.floor(elongation(upOf(date, place)) / 12);
    if (early < 16 || early > 19) return null;
    const risen = (d: Date) => { const rise = moonRiseSet(riseSet(d, place).start, place).rise; return { rise, tithi: rise === null ? -1 : Math.floor(elongation(rise) / 12) }; };
    const now = risen(date), before = risen(addDays(date, -1));
    // Kept when the fourth lunar day is there at moonrise; the first of two such days, or the day after if it is on neither.
    return now.tithi === 18 ? (before.tithi === 18 ? null : now.rise) : now.tithi === 19 && before.tithi === 17 ? now.rise : null;
  });
}

/** Gurupushya: from when to when the moon is in Pushya on a Thursday, sunrise to sunrise. */
export function gurupushya(date: Date, place: UserLocation): [number, number] | null {
  if (date.getDay() !== 4) return null;
  const up = upOf(date, place), end = upOf(addDays(date, 1), place), star = nakshatraAt(up);
  if (star !== 7 && !(star === 6 && nakshatraAt(end) >= 7)) return null;
  const from = star === 7 ? up : reaches(siderealMoon, 13.176, up, 7 * NAK), to = Math.min(end, reaches(siderealMoon, 13.176, from + 3_600_000, 8 * NAK));
  return to - from < 60_000 || from >= end ? null : [from, to];
}

/** Names of the Ekadashis, bright then dark, by month from new moon to new moon. */
const EKADASHI = [
  ['Kamada', 'Varuthini'], ['Mohini', 'Apara'], ['Nirjala', 'Yogini'], ['Devshayani', 'Kamika'], ['Shravana Putrada', 'Aja'], ['Parsva', 'Indira'],
  ['Papankusha', 'Rama'], ['Devutthana', 'Utpanna'], ['Mokshada', 'Saphala'], ['Pausha Putrada', 'Shattila'], ['Jaya', 'Vijaya'], ['Amalaki', 'Papmochani'],
];
export function ekadashiName(date: Date, place: UserLocation): string {
  const up = upOf(date, place), m = lunarMonth(lunation(up)), dark = elongation(up) >= 180 ? 1 : 0;
  return `${m.isAdhik ? ['Padmini', 'Parama'][dark] : EKADASHI[m.index][dark]} Ekadashi`;
}

/** Festivals on a day, for the traditions most widely followed. Local custom can differ by a day. */
export function festivalsOn(date: Date, place: UserLocation): string[] {
  const start = riseSet(date, place).start, k = lunation(start + 43_200_000), out: string[] = [];
  for (const at of [k - 1, k, k + 1]) out.push(...(festivalsOf(at, place).get(dayNumber(date)) ?? []));
  // The sun enters Makara; after sunset it is kept the next day.
  if (date.getMonth() === 0 && date.getDate() > 10 && date.getDate() < 20) {
    const dusk = (d: Date) => momentOf(d, 'dusk', place);
    const enters = (d: Date) => solarSign(dusk(d)) === 9 && solarSign(dusk(addDays(d, -1))) === 8;
    if (enters(date)) out.push('Makar Sankranti', 'Pongal');
    if (enters(addDays(date, 1))) out.push('Lohri');
  }
  if (onam(date, place)) out.push('Onam');
  return out;
}

/** The eighth of daylight traditionally avoided, by weekday from Sunday. */
export function rahuKaal(weekday: number, sunrise: number, sunset: number): [number, number] {
  const part = [8, 2, 7, 5, 6, 4, 3][weekday], eighth = (sunset - sunrise) / 8;
  return [sunrise + (part - 1) * eighth, sunrise + part * eighth];
}
