import type { CalendarSettings, CalendarType, Design, FontChoices, Settings } from '../types';
import { FONTS } from '../designs/fonts';
import { DEFAULT_LOCATION } from './locations';

const lettering = (u: Partial<CalendarSettings>): CalendarSettings =>
  ({ fontSize: 34, fontWeight: 'semibold', textColor: '', language: 'english', headerFormat: 'full', ...u });

export const DESIGNS: Design[] = ['marble', 'matter', 'wall', 'tiles', 'tide', 'poster'];

/** What a new install opens in, whatever the phone's own theme is. */
export const defaultSettings: Settings = {
  design: 'marble',
  fonts: { english: 'own', hindi: 'Mukta', urdu: 'Nastaliq' },
  sounds: { on: true, touch: true, roll: true, knock: true, water: true, drop: true, page: true, pin: true, light: true, glow: true, tear: true, press: true, tile: true },
  theme: 'light',
  layout: 'horizontal',
  cellShape: 'square',
  monthView: 'month',
  primaryCalendar: 'gregorian',
  enabledCalendars: ['gregorian', 'hijri'],
  quickCalendars: ['gregorian', 'hijri', 'panchang'],
  firstDayOfWeek: 1,
  showSunTimes: true,
  weekdayColors: { default: '', friday: '', saturday: '', sunday: '' },
  weekdayColorMode: 'text',
  weekdayHeader: { fontSize: 12, fontWeight: 'semibold', format: 'short-cap' },
  headerTypography: { fontSize: 32, fontWeight: 'normal' },
  pictureHeader: {
    enabled: false, imageData: '', height: 'medium', fit: 'cover', position: 'center', borderRadius: 'medium',
    showCaption: false, caption: '', captionPosition: 'below',
  },
  gregorianSettings: lettering({}),
  hijriSettings: lettering({ language: 'urdu' }),
  panchangSettings: lettering({ language: 'hindi' }),
  hijriAdjustment: 0,
  hijriRule: 'local',
  monthSystem: 'purnimanta',
  panchangAdjustment: 0,
  moonIconStyle: 'realistic',
  moonRing: true,
  userLocation: DEFAULT_LOCATION,
  placeAsked: '',
  englishOnly: false,
  fadePast: false,
  gridLines: false,
  dayTimes: false,
  glance: 'day',
};

/** The settings as the screens use them: one switch puts every calendar in English. */
export function inEffect(s: Settings): Settings {
  if (!s.englishOnly) return s;
  const english = (c: CalendarSettings): CalendarSettings => ({ ...c, language: 'english' });
  return { ...s, gregorianSettings: english(s.gregorianSettings), hijriSettings: english(s.hijriSettings), panchangSettings: english(s.panchangSettings) };
}

export const ALL_CALENDARS: CalendarType[] = ['gregorian', 'hijri', 'panchang'];

/**
 * A new main calendar. If it was already alongside, the two trade places; otherwise it
 * takes over from the old one. Either way the number of calendars on show stays the same.
 */
export function leadWith(s: Settings, lead: CalendarType): Partial<Settings> {
  const on = s.enabledCalendars.includes(lead) ? s.enabledCalendars : s.enabledCalendars.map((c) => (c === s.primaryCalendar ? lead : c));
  return { primaryCalendar: lead, enabledCalendars: ALL_CALENDARS.filter((c) => on.includes(c)) };
}

/** Shows or hides one calendar beside the main one, which itself always stays. */
export function besideWith(s: Settings, calendar: CalendarType, on: boolean): Partial<Settings> {
  return { enabledCalendars: ALL_CALENDARS.filter((c) => c === s.primaryCalendar || (c === calendar ? on : s.enabledCalendars.includes(c))) };
}

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

// Colours and sizes earlier versions wrote by default. Several were black on a dark page.
const OLD_COLOURS = new Set(['#000000', '#1f2937', '#059669', '#7c3aed', '#dc2626', '#374151']);

/**
 * Turns whatever was saved, by this version or an earlier one, into complete settings.
 * Choices are kept; untouched old defaults give way to the theme. Typefaces are no longer a
 * choice for each calendar, but one for each script; any saved the old way is left behind.
 */
export function readSettings(saved: unknown): Settings {
  if (!isRecord(saved)) return defaultSettings;
  const earlier = !('hijriRule' in saved);
  // Settings saved before there was a choice of shape or design came from the tall grid, in the dark. They stay so.
  const before = Object.keys(saved).length > 0 ? { cellShape: 'tall', theme: 'dark', design: 'matter' } : {};
  const out: Record<string, unknown> = { ...defaultSettings, ...before };
  for (const [key, fallback] of Object.entries(defaultSettings)) {
    const value = saved[key];
    if (value === undefined || value === null) continue;
    if (isRecord(fallback)) {
      if (!isRecord(value)) continue;
      const known = Object.fromEntries(Object.entries(value).filter(([k, v]) => k in fallback && v !== undefined));
      if (earlier && key !== 'pictureHeader' && key !== 'userLocation') {
        for (const [k, v] of Object.entries(known)) {
          const stale = (typeof v === 'string' && OLD_COLOURS.has(v))
            || (k === 'fontSize' && (v === 70 || v === 24)) || (key === 'weekdayHeader' && k === 'format');
          if (stale) delete known[k];
        }
      }
      out[key] = { ...fallback, ...known };
    } else if (typeof value === typeof fallback && Array.isArray(value) === Array.isArray(fallback)) out[key] = value;
  }
  // Version 3 kept its switches in an object.
  if (isRecord(saved.calendars)) out.enabledCalendars = Object.keys(saved.calendars).filter((k) => (saved.calendars as Record<string, unknown>)[k]);

  const settings = out as unknown as Settings;
  const all = ALL_CALENDARS;
  const enabled = all.filter((c) => settings.enabledCalendars.includes(c));
  if (!all.includes(settings.primaryCalendar)) settings.primaryCalendar = 'gregorian';
  settings.fonts = Object.fromEntries(Object.entries(FONTS).map(([k, all]) => [k, (all as { value: string }[]).some((f) => f.value === settings.fonts[k as keyof FontChoices]) ? settings.fonts[k as keyof FontChoices] : defaultSettings.fonts[k as keyof FontChoices]])) as unknown as FontChoices;
  if (!DESIGNS.includes(settings.design)) settings.design = 'matter';
  if (settings.theme !== 'light' && settings.theme !== 'dark') settings.theme = 'dark';
  // Version 2 hid the others with a separate switch.
  if (saved.displayMode === 'single') settings.enabledCalendars = [settings.primaryCalendar];
  else settings.enabledCalendars = enabled.includes(settings.primaryCalendar) ? enabled : [settings.primaryCalendar, ...enabled];
  return settings;
}

/**
 * What to begin with when nothing has been saved. Someone who never opened Settings has
 * nothing saved either, so after an update they keep the look they had: Dark matter, with tall days.
 */
export const startingSettings = (updated: boolean): Settings => (updated ? { ...defaultSettings, design: 'matter', theme: 'dark', cellShape: 'tall' } : defaultSettings);
