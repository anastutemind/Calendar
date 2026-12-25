import type { CalendarSettings, CalendarType, Settings } from '../types';
import { DEFAULT_LOCATION } from './locations';

const lettering = (u: Partial<CalendarSettings>): CalendarSettings =>
  ({ fontFamily: '', fontSize: 34, fontWeight: 'semibold', textColor: '', language: 'english', headerFormat: 'full', ...u });

export const defaultSettings: Settings = {
  theme: 'dark',
  layout: 'horizontal',
  cellShape: 'tall',
  displayMode: 'multi',
  primaryCalendar: 'gregorian',
  enabledCalendars: ['gregorian', 'hijri'],
  firstDayOfWeek: 1,
  showSunTimes: true,
  weekdayColors: { default: '', friday: '', saturday: '', sunday: '' },
  weekdayColorMode: 'text',
  weekdayColorTarget: 'header',
  weekdayHeader: { fontFamily: '', fontSize: 12, fontWeight: 'semibold', format: 'short-cap', colorMode: 'text', colorTarget: 'column' },
  headerTypography: { fontFamily: '', fontSize: 32, fontWeight: 'normal' },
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
  userLocation: DEFAULT_LOCATION,
};

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

// Colours, fonts and sizes earlier versions wrote by default. Several were black on a dark page.
const OLD_COLOURS = new Set(['#000000', '#1f2937', '#059669', '#7c3aed', '#dc2626', '#374151']);
const OLD_FONTS = new Set(['"Roboto", sans-serif', '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", serif', '"Noto Sans Devanagari", sans-serif', '"Playfair Display", serif']);

/**
 * Turns whatever was saved, by this version or an earlier one, into complete settings.
 * Choices are kept; untouched old defaults give way to the theme.
 */
export function readSettings(saved: unknown): Settings {
  if (!isRecord(saved)) return defaultSettings;
  const earlier = !('hijriRule' in saved);
  const out: Record<string, unknown> = { ...defaultSettings };
  for (const [key, fallback] of Object.entries(defaultSettings)) {
    const value = saved[key];
    if (value === undefined || value === null) continue;
    if (isRecord(fallback)) {
      if (!isRecord(value)) continue;
      const known = Object.fromEntries(Object.entries(value).filter(([k, v]) => k in fallback && v !== undefined));
      if (earlier && key !== 'pictureHeader' && key !== 'userLocation') {
        for (const [k, v] of Object.entries(known)) {
          const stale = (typeof v === 'string' && (OLD_COLOURS.has(v) || OLD_FONTS.has(v)))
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
  const all: CalendarType[] = ['gregorian', 'hijri', 'panchang'];
  const enabled = all.filter((c) => settings.enabledCalendars.includes(c));
  if (!all.includes(settings.primaryCalendar)) settings.primaryCalendar = 'gregorian';
  settings.enabledCalendars = enabled.includes(settings.primaryCalendar) ? enabled : [settings.primaryCalendar, ...enabled];
  return settings;
}
