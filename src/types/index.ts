export type NumberSystem = 'western' | 'arabic' | 'urdu' | 'hindi';

export type ThemeMode = 'dark' | 'light';

export type CalendarType = 'gregorian' | 'hijri' | 'panchang';

export type LayoutDirection = 'vertical' | 'horizontal';

export type FirstDayOfWeek = 0 | 1 | 6; // Sunday, Monday, Saturday

export type DisplayMode = 'multi' | 'single';

export type FontSize = 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge';

export type FontWeight = 'light' | 'normal' | 'semibold' | 'bold';

// Weekday display format options
export type WeekdayFormat = 'short-upper' | 'short-cap' | 'full-upper' | 'full-cap';
// SUN | Sun | SUNDAY | Sunday

// Where to apply weekday colors
export type WeekdayColorMode = 'text' | 'grid';
// text = color the text, grid = color the cell background

// What to color with weekday colors
export type WeekdayColorTarget = 'header' | 'column';
// header = only weekday header row, column = all days in that weekday column

// 9-position grid for calendar text in day cell
export type CellPosition =
  | 'top-left' | 'top-center' | 'top-right'
  | 'center-left' | 'center' | 'center-right'
  | 'bottom-left' | 'bottom-center' | 'bottom-right';

// Weekday colors (text-only, specific day overrides general)
export interface WeekdayColors {
  default: string;      // All weekdays
  friday?: string;      // Friday override
  saturday?: string;    // Saturday override
  sunday?: string;      // Sunday override
}

// Typography settings for calendar text
export type LanguageOption = 'english' | 'arabic' | 'urdu' | 'hindi';

export interface CalendarTypography {
  fontFamily: string;
  fontSize: FontSize;
  fontWeight: FontWeight;
  textColor: string;
  language: LanguageOption;
}

export interface FontOption {
  id: string;
  name: string;
  family: string;
  language: LanguageOption;
}

// Styling for month/year header
export interface HeaderStyle {
  backgroundColor: string;
  gradientEnd: string;
  textColor: string;
  showGradient: boolean;
}

// Picture header configuration
export interface PictureHeader {
  enabled: boolean;
  imageData: string;
  height: 'small' | 'medium' | 'large' | 'xlarge';
  fit: 'cover' | 'contain' | 'fill';
  position: 'center' | 'top' | 'bottom';
  borderRadius: 'none' | 'small' | 'medium' | 'large';
  showCaption: boolean;
  caption: string;
  captionPosition: 'above' | 'below' | 'overlay';
}

// Hijri date adjustment range
export type HijriAdjustment = -3 | -2 | -1 | 0 | 1 | 2 | 3;

// Panchang month system
// Amanta: Month ends on Amavasya (New Moon) - South India
// Purnimanta: Month ends on Purnima (Full Moon) - North India
export type MonthSystem = 'amanta' | 'purnimanta';

// Per-calendar typography and position settings
export interface CalendarSettings {
  position: CellPosition;
  fontFamily: string;
  fontSize: number; // Custom pixel size
  fontWeight: FontWeight;
  textColor: string;
  language: LanguageOption;
  headerFormat: HeaderDateFormat; // Format for month header display
}

// Combined color settings
export interface ColorSettings {
  // Header colors
  headerBackground: string;
  headerText: string;
  // Grid colors
  gridBackground: string;
  gridBorder: string;
  // Day cell colors
  dayText: string;
  todayBackground: string;
  todayText: string;
  selectedBackground: string;
  // Weekday specific
  weekdayColors: WeekdayColors;
}

// Month header typography
export interface HeaderTypography {
  fontFamily: string;
  fontSize: number;
  fontWeight: FontWeight;
}

// Weekday header settings
export interface WeekdayHeaderSettings {
  fontFamily: string;
  fontSize: number;
  fontWeight: FontWeight;
  format: WeekdayFormat;
  colorMode: WeekdayColorMode;
  colorTarget: WeekdayColorTarget;
}

// Clean Settings structure
export interface Settings {
  // Theme
  theme: ThemeMode;

  // Display
  layout: LayoutDirection;
  displayMode: DisplayMode;
  primaryCalendar: CalendarType;
  enabledCalendars: CalendarType[]; // For multi-mode

  // Weekday Header (legacy - kept for compatibility)
  weekdayFormat: WeekdayFormat;
  weekdayColors: WeekdayColors;
  weekdayColorMode: WeekdayColorMode;
  weekdayColorTarget: WeekdayColorTarget;
  firstDayOfWeek: FirstDayOfWeek;

  // Calendar Text (Primary) - legacy
  primaryPosition: CellPosition;
  primaryTypography: CalendarTypography;

  // Calendar Text (Secondary) - legacy
  secondaryTypography: CalendarTypography;

  // Header styling - legacy
  headerStyle: HeaderStyle;

  // Picture header
  pictureHeader: PictureHeader;

  // Hijri date adjustment (for moon sighting)
  hijriAdjustment: HijriAdjustment;

  // === NEW: Per-calendar settings ===
  gregorianSettings: CalendarSettings;
  hijriSettings: CalendarSettings;
  panchangSettings: CalendarSettings;

  // === NEW: Combined color settings ===
  colorSettings: ColorSettings;

  // === NEW: Month header typography ===
  headerTypography: HeaderTypography;

  // === NEW: Weekday header settings ===
  weekdayHeader: WeekdayHeaderSettings;

  // === NEW: Panchang month system ===
  monthSystem: MonthSystem;

  // Moon icon style
  moonIconStyle: MoonIconStyle;

  // === NEW: Panchang adjustment ===
  panchangAdjustment: PanchangAdjustment;

  // === NEW: User location for astronomical calculations ===
  userLocation: UserLocation;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO date string (YYYY-MM-DD)
  emoji?: string;
  imageUrl?: string;
  color?: string;
  recurring: 'none' | 'yearly' | 'monthly' | 'weekly';
  calendarType: CalendarType;
  description?: string;
}

export interface HijriDate {
  year: number;
  month: number;
  day: number;
  monthName: string;
  monthNameArabic: string;
}

export interface PanchangData {
  tithi: {
    name: string;
    nameHindi: string;
    number: number;
    paksha: 'shukla' | 'krishna';
  };
  nakshatra: {
    name: string;
    nameHindi: string;
    number: number;
  };
  yoga: {
    name: string;
    nameHindi: string;
    number: number;
  };
  karana: {
    name: string;
    nameHindi: string;
    number: number;
  };
  vara: {
    name: string;
    nameHindi: string;
  };
  masa: {
    name: string;
    nameHindi: string;
    isAdhik: boolean;
    month: number; // 1-12 month index
  };
  samvat: number;
}

// Moon icon style for display
export type MoonIconStyle = 'emoji' | 'realistic' | 'bw';

// Header date format options for month display
// 'full' - January 2026 | محرم 1447 | पौष 2082
// 'short' - JAN 2026 | محرم 1447 | पौष 2082
// 'short-year' - JAN 26 | محرم ۴۷ | पौष ८२
// 'month-only' - January | محرم | पौष
// 'numeric' - 01/2026 | 01/1447 | 01/2082
export type HeaderDateFormat = 'full' | 'short' | 'short-year' | 'month-only' | 'numeric';

// Panchang date adjustment (similar to Hijri)
export type PanchangAdjustment = -2 | -1 | 0 | 1 | 2;

// User location for astronomical calculations
export interface UserLocation {
  name: string;           // City/place name
  latitude: number;       // Decimal degrees (-90 to 90)
  longitude: number;      // Decimal degrees (-180 to 180)
  timezone: string;       // IANA timezone (e.g., 'Asia/Kolkata')
  timezoneOffset: number; // UTC offset in hours (e.g., 5.5 for IST)
}

// Preset locations for common cities
export interface PresetLocation extends UserLocation {
  id: string;
  country: string;
}

export interface DayData {
  date: Date;
  gregorian: {
    day: number;
    month: number;
    year: number;
  };
  hijri?: HijriDate;
  panchang?: PanchangData;
  events: CalendarEvent[];
  isToday: boolean;
  isCurrentMonth: boolean;
  dayOfWeek: number;
}

