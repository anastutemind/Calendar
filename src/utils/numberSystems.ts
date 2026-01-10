import { NumberSystem, FontOption, FontSize } from '../types';

// Font options for each language
export const fontOptions: FontOption[] = [
  // English fonts
  { id: 'roboto', name: 'Roboto', family: '"Roboto", sans-serif', language: 'english' },
  { id: 'open-sans', name: 'Open Sans', family: '"Open Sans", sans-serif', language: 'english' },
  { id: 'lato', name: 'Lato', family: '"Lato", sans-serif', language: 'english' },
  { id: 'poppins', name: 'Poppins', family: '"Poppins", sans-serif', language: 'english' },

  // Arabic fonts
  { id: 'amiri', name: 'Amiri', family: '"Amiri", serif', language: 'arabic' },
  { id: 'cairo', name: 'Cairo', family: '"Cairo", sans-serif', language: 'arabic' },
  { id: 'scheherazade', name: 'Scheherazade', family: '"Scheherazade New", serif', language: 'arabic' },
  { id: 'noto-arabic', name: 'Noto Naskh Arabic', family: '"Noto Naskh Arabic", serif', language: 'arabic' },

  // Urdu fonts
  { id: 'jameel-noori', name: 'Jameel Noori', family: '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", serif', language: 'urdu' },
  { id: 'noto-nastaliq', name: 'Noto Nastaliq', family: '"Noto Nastaliq Urdu", serif', language: 'urdu' },
  { id: 'mehr-nastaliq', name: 'Mehr Nastaliq', family: '"Mehr Nastaliq", "Noto Nastaliq Urdu", serif', language: 'urdu' },
  { id: 'urdu-typesetting', name: 'Urdu Typesetting', family: '"Urdu Typesetting", "Noto Nastaliq Urdu", serif', language: 'urdu' },

  // Hindi fonts
  { id: 'noto-devanagari', name: 'Noto Sans Devanagari', family: '"Noto Sans Devanagari", sans-serif', language: 'hindi' },
  { id: 'poppins-hindi', name: 'Poppins', family: '"Poppins", sans-serif', language: 'hindi' },
  { id: 'tiro-devanagari', name: 'Tiro Devanagari', family: '"Tiro Devanagari Hindi", serif', language: 'hindi' },
  { id: 'mukta', name: 'Mukta', family: '"Mukta", sans-serif', language: 'hindi' },
];

// Font size mappings - increased for better grid utilization
export const fontSizeMap: Record<FontSize, { base: string; day: string; secondary: string; header: string; weekday: string }> = {
  small: { base: '14px', day: '1.5rem', secondary: '0.7rem', header: '1.25rem', weekday: '0.75rem' },
  medium: { base: '16px', day: '2rem', secondary: '0.85rem', header: '1.5rem', weekday: '0.875rem' },
  large: { base: '18px', day: '2.5rem', secondary: '1rem', header: '1.75rem', weekday: '1rem' },
  xlarge: { base: '20px', day: '3rem', secondary: '1.15rem', header: '2rem', weekday: '1.125rem' },
  xxlarge: { base: '22px', day: '3.5rem', secondary: '1.3rem', header: '2.25rem', weekday: '1.25rem' },
};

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

/**
 * Get fonts for a specific language
 */
export function getFontsForLanguage(language: 'english' | 'arabic' | 'urdu' | 'hindi'): FontOption[] {
  return fontOptions.filter(font => font.language === language);
}

/**
 * Get default font for a language
 */
export function getDefaultFontForLanguage(language: 'english' | 'arabic' | 'urdu' | 'hindi'): string {
  const fonts = getFontsForLanguage(language);
  return fonts[0]?.family || 'system-ui, sans-serif';
}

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
