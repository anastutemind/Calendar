export type NumberSystem = 'western' | 'arabic' | 'urdu' | 'hindi';

export type ThemeMode = 'dark' | 'light';

export type CalendarType = 'gregorian' | 'hijri' | 'panchang';

export type LayoutDirection = 'vertical' | 'horizontal';

export type FirstDayOfWeek = 0 | 1 | 6; // Sunday, Monday, Saturday

export type FontWeight = 'light' | 'normal' | 'semibold' | 'bold';

// Weekday display format options
export type WeekdayFormat = 'short-upper' | 'short-cap' | 'full-upper' | 'full-cap';
// SUN | Sun | SUNDAY | Sunday

// Where to apply weekday colors
export type WeekdayColorMode = 'text' | 'grid';
// text = color the text, grid = color the cell background

// Weekday colors (text-only, specific day overrides general)
export interface WeekdayColors {
  default: string;      // All weekdays
  friday?: string;      // Friday override
  saturday?: string;    // Saturday override
  sunday?: string;      // Sunday override
}

export type LanguageOption = 'english' | 'arabic' | 'urdu' | 'hindi';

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

// How a Hijri month's first day is decided
export type HijriRule = 'local' | 'umalqura';

// Panchang month system
// Amanta: Month ends on Amavasya (New Moon) - South India
// Purnimanta: Month ends on Purnima (Full Moon) - North India
export type MonthSystem = 'amanta' | 'purnimanta';

// Per-calendar lettering
export interface CalendarSettings {
  fontSize: number; // Size when this is the main calendar, in pixels
  fontWeight: FontWeight;
  textColor: string; // Empty follows the theme
  language: LanguageOption;
  headerFormat: HeaderDateFormat; // Format for month header display
}

// Month header typography
export interface HeaderTypography {
  fontSize: number;
  fontWeight: FontWeight;
}

// Weekday header settings
export interface WeekdayHeaderSettings {
  fontSize: number;
  fontWeight: FontWeight;
  format: WeekdayFormat;
}

/** The looks of the app. Each has a light and a dark side. */
export type Design = 'matter' | 'wall' | 'tiles' | 'marble' | 'tide' | 'poster';

/** The lettering of each script, wherever the app writes in it. */
export interface FontChoices {
  english: 'own' | 'Figtree' | 'Barlow' | 'Literata' | 'Fraunces';
  hindi: 'Mukta' | 'Baloo' | 'Laila' | 'Martel' | 'Tiro';
  urdu: 'Nastaliq' | 'Gulzar' | 'Naskh' | 'Kitab' | 'Jadeed';
}

/** What is heard and felt. One switch for all sounds, and one for each movement. */
export interface SoundChoices {
  on: boolean; touch: boolean;
  roll: boolean; knock: boolean; water: boolean; drop: boolean; page: boolean; pin: boolean; light: boolean; glow: boolean; tear: boolean; press: boolean; tile: boolean;
}

export interface Settings {
  design: Design;
  fonts: FontChoices;
  sounds: SoundChoices;
  theme: ThemeMode;
  layout: LayoutDirection;
  /** Phone and desktop day cells: stretched to fill the screen, or square. */
  cellShape: 'tall' | 'square';
  /** The phone's month tab: the whole month, or folded to the chosen week. */
  monthView: 'month' | 'week';
  primaryCalendar: CalendarType;
  /** The main calendar and whichever others are shown alongside it. */
  enabledCalendars: CalendarType[];
  /** The calendars with a quick button in the month chooser. None at all hides the row. */
  quickCalendars: CalendarType[];
  firstDayOfWeek: FirstDayOfWeek;
  /** Sunrise and sunset inside every day of the large month view. */
  showSunTimes: boolean;

  weekdayColors: WeekdayColors;
  weekdayColorMode: WeekdayColorMode;
  weekdayHeader: WeekdayHeaderSettings;
  headerTypography: HeaderTypography;
  pictureHeader: PictureHeader;

  gregorianSettings: CalendarSettings;
  hijriSettings: CalendarSettings;
  panchangSettings: CalendarSettings;

  hijriAdjustment: HijriAdjustment;
  hijriRule: HijriRule;
  monthSystem: MonthSystem;
  panchangAdjustment: PanchangAdjustment;
  moonIconStyle: MoonIconStyle;
  /** Dark matter puts the moon of its evening over every date; without this, only the new, half and full moons. */
  moonRing: boolean;
  userLocation: UserLocation;
  /** Whether a place was ever chosen, or the question about it put aside. */
  placeAsked: '' | 'chosen' | 'later';

  /** Every calendar in English words and 0-9, whatever language each one is set to. */
  englishOnly: boolean;
  /** Days that are over fade back in the month, so today and what is ahead stand out. */
  fadePast: boolean;
  /** Thin lines between the days, like a table. */
  gridLines: boolean;
  /** When the sun and moon rise and set, inside every day. The large month view has its own switch for the sun. */
  dayTimes: boolean;
  /** What the space under a square grid shows. */
  glance: 'day' | 'trackers';
}

/** A favourite date: counting up from it, like an age, or down to it. */
export interface Tracker {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  kind: 'up' | 'down';
  /** Counting down starts again after each anniversary. */
  yearly: boolean;
  emoji?: string;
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
  /** A day off: its number is red on the grid. */
  holiday?: boolean;
  /** The list a holiday was pasted into, such as “Goa holidays”. */
  list?: string;
  /** HH:MM. Without it the event lasts all day. */
  time?: string;
  /** Minutes before the event at which to be told about it. */
  alerts?: number[];
  /** Rings until it is stopped, instead of a single notification. */
  ring?: boolean;
  /** Only counts from the day after this one. */
  after?: string;
  /** Kept in a Google calendar on this phone, and not by this app. */
  google?: GoogleLink;
}

/** One occurrence of an event in a Google calendar. */
export interface GoogleLink {
  event: number; begin: number; end: number; allDay: boolean;
  /** Which calendar, in a form that outlives the phone's own numbering. */
  calendar: string; /** Its name, for the lines about an event. */ name: string;
  /** What keeps it from being changed here. */
  fixed?: 'calendar' | 'guests';
  /** How it comes back: a way this app knows, or one only Google Calendar can change. */
  again?: 'weekly' | 'monthly' | 'yearly' | 'other';
  /** Comes round every day or every week, so lists show it small. */
  often?: boolean;
  /** Google Calendar gives an alert of its own. */
  alerted?: boolean;
  /** Made here, under this name. */
  mine?: string;
  where?: string;
  /** Which of its days this is, when it lasts longer than one. */
  part?: [number, number];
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
  /** The lunar day that began and ended without ever meeting a sunrise, if this day holds one. */
  skipped: { number: number; paksha: 'shukla' | 'krishna'; name: string; nameHindi: string } | null;
  /** True when yesterday's sunrise fell in the same lunar day. */
  repeated: boolean;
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
  hijri: HijriDate;
  panchang: PanchangData;
  events: CalendarEvent[];
  isToday: boolean;
  isPast: boolean;
  isCurrentMonth: boolean;
  dayOfWeek: number;
}

