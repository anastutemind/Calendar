import { fonts } from '../designs/fonts';
import type { NumberSystem, LanguageOption, CalendarType } from '../types';

// Font weight mappings
export const fontWeightMap: Record<string, number> = {
  light: 300,
  normal: 400,
  semibold: 600,
  bold: 700,
};

// Picture header height mappings
export const pictureHeightMap: Record<string, string> = {
  small: '80px',
  medium: '120px',
  large: '160px',
  xlarge: '200px',
};

// Border radius mappings
export const borderRadiusMap: Record<string, string> = {
  none: '0',
  small: '0.375rem',
  medium: '0.5rem',
  large: '0.75rem',
};

// Number mappings for different numeral systems
const numberMappings: Record<NumberSystem, string[]> = {
  western: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
  arabic: ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'],
  urdu: ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'],
  hindi: ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'],
};

/**
 * Convert a number to the specified numeral system
 */
export function convertNumber(num: number, system: NumberSystem): string {
  const mapping = numberMappings[system];
  return String(num)
    .split('')
    .map((digit) => {
      if (digit === '-') return '-';
      if (digit === '.') return '.';
      const index = parseInt(digit, 10);
      return isNaN(index) ? digit : mapping[index];
    })
    .join('');
}

/**
 * Convert a string with numbers to the specified numeral system
 */
export function convertNumberString(str: string, system: NumberSystem): string {
  const mapping = numberMappings[system];
  return str
    .split('')
    .map((char) => {
      const index = parseInt(char, 10);
      return isNaN(index) ? char : mapping[index];
    })
    .join('');
}

/**
 * Format a date's day number with optional ordinal suffix (for Western)
 */
export function formatDayNumber(day: number, system: NumberSystem): string {
  return convertNumber(day, system);
}

/**
 * Format year number
 */
export function formatYear(year: number, system: NumberSystem): string {
  return convertNumber(year, system);
}

// Weekday names in different languages
export const weekdayNames = {
  english: {
    full: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    short: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    letter: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  },
  arabic: {
    full: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    short: ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'],
    letter: ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'],
  },
  urdu: {
    full: ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'],
    short: ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'],
    letter: ['ا', 'پ', 'م', 'ب', 'ج', 'ج', 'ہ'],
  },
  hindi: {
    full: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
    short: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    letter: ['र', 'सो', 'मं', 'बु', 'गु', 'शु', 'श'],
  },
};

// Month names in different languages
export const monthNames = {
  english: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ],
  urdu: [
    'جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون',
    'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'
  ],
  hindi: [
    'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'
  ],
};

// Islamic month names
export const hijriMonthNames = {
  english: [
    'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
    'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Shaban',
    'Ramadan', 'Shawwal', 'Dhul Qadah', 'Dhul Hijjah'
  ],
  arabic: [
    'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني',
    'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان',
    'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
  ],
  urdu: [
    'محرم', 'صفر', 'ربیع الاول', 'ربیع الثانی',
    'جمادی الاول', 'جمادی الثانی', 'رجب', 'شعبان',
    'رمضان', 'شوال', 'ذوالقعدہ', 'ذوالحجہ'
  ],
};

// Hindu month names
export const hinduMonthNames = {
  english: [
    'Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha',
    'Shravana', 'Bhadrapada', 'Ashwin', 'Kartik',
    'Margashirsha', 'Pausha', 'Magha', 'Phalguna'
  ],
  hindi: [
    'चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़',
    'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक',
    'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'
  ],
};

/**
 * Get the language code for the number system
 */
export function getLanguageForNumberSystem(system: NumberSystem): 'english' | 'arabic' | 'urdu' | 'hindi' {
  switch (system) {
    case 'arabic':
      return 'arabic';
    case 'urdu':
      return 'urdu';
    case 'hindi':
      return 'hindi';
    default:
      return 'english';
  }
}

/**
 * Check if number system uses RTL
 */
export function isRTLSystem(system: NumberSystem): boolean {
  return system === 'arabic' || system === 'urdu';
}

/** Nastaliq packs letters that do not join their neighbour tightly against it. A sliver of space after them keeps small words readable. The upright hands space themselves, and a sliver there would break the word. */
export const airy = (text: string) => {
  const { urdu } = fonts(); if (urdu !== 'Nastaliq' && urdu !== 'Gulzar') return text;
  return text.replace(/([رزڑژ])(?=[\u0621-\u06d3])/g, urdu === 'Gulzar' ? '$1\u200a' : '$1\u2009').replace(/([اآدذڈو])(?=[\u0621-\u06d3])/g, '$1\u200a');
};

/** Month name of a calendar in the chosen language, falling back to English where there is none. */
export function monthName(calendar: CalendarType, month: number, language: LanguageOption): string {
  const table: Record<string, string[] | undefined> =
    calendar === 'hijri' ? hijriMonthNames : calendar === 'panchang' ? hinduMonthNames : monthNames;
  const name = (table[language] ?? table.english!)[month - 1];
  return language === 'urdu' ? airy(name) : name;
}

export const numeralsOf = (language: LanguageOption): NumberSystem => (language === 'english' ? 'western' : language);
