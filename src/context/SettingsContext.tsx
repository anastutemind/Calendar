import { ready, setSounds } from '../designs/sound';
import { setLettering } from '../designs/fonts';
import { createContext, useCallback, useContext, useLayoutEffect, useEffect, useMemo, type ReactNode } from 'react';
import type {
  CalendarSettings, CalendarType, HeaderTypography, PictureHeader, Settings, UserLocation, WeekdayColors, WeekdayHeaderSettings,
} from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PAGE } from '../designs/palettes';
import { besideWith, defaultSettings, inEffect, leadWith, readSettings, startingSettings } from '../utils/settings';

interface SettingsContextType {
  settings: Settings;
  updateSettings: (updates: Partial<Settings>) => void;
  updateWeekdayColors: (updates: Partial<WeekdayColors>) => void;
  updatePictureHeader: (updates: Partial<PictureHeader>) => void;
  updateCalendarSettings: (calendar: CalendarType, updates: Partial<CalendarSettings>) => void;
  updateHeaderTypography: (updates: Partial<HeaderTypography>) => void;
  updateWeekdayHeader: (updates: Partial<WeekdayHeaderSettings>) => void;
  updateLocation: (location: UserLocation) => void;
  setMain: (calendar: CalendarType) => void;
  setBeside: (calendar: CalendarType, on: boolean) => void;
  toggleTheme: () => void;
  resetSettings: () => void;
}

const KEY = 'calendar-settings-v4';
// Present only inside the Android app.
const shell = () => (window as unknown as { AndroidBridge?: { setTheme?: (light: boolean) => void; setPage?: (color: string) => void; wasUpdated?: () => boolean } }).AndroidBridge;

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useLocalStorage<unknown>(KEY, startingSettings(shell()?.wasUpdated?.() ?? false));
  // Written down at once, so a later update does not have to guess again.
  useEffect(() => { if (window.localStorage.getItem(KEY) === null) setStored((s: unknown) => s); }, [setStored]);
  const settings = useMemo(() => inEffect(readSettings(stored)), [stored]);
  const change = useCallback((to: (s: Settings) => Partial<Settings>) => {
    setStored((prev: unknown) => { const s = readSettings(prev); return { ...s, ...to(s) }; });
  }, [setStored]);

  const actions = useMemo(() => ({
    updateSettings: (updates: Partial<Settings>) => change(() => updates),
    updateWeekdayColors: (u: Partial<WeekdayColors>) => change((s) => ({ weekdayColors: { ...s.weekdayColors, ...u } })),
    updatePictureHeader: (u: Partial<PictureHeader>) => change((s) => ({ pictureHeader: { ...s.pictureHeader, ...u } })),
    updateCalendarSettings: (calendar: CalendarType, u: Partial<CalendarSettings>) => change((s) => {
      const key = `${calendar}Settings` as const;
      return { [key]: { ...s[key], ...u } };
    }),
    updateHeaderTypography: (u: Partial<HeaderTypography>) => change((s) => ({ headerTypography: { ...s.headerTypography, ...u } })),
    updateWeekdayHeader: (u: Partial<WeekdayHeaderSettings>) => change((s) => ({ weekdayHeader: { ...s.weekdayHeader, ...u } })),
    updateLocation: (userLocation: UserLocation) => change(() => ({ userLocation })),
    setMain: (calendar: CalendarType) => change((s) => leadWith(s, calendar)),
    setBeside: (calendar: CalendarType, on: boolean) => change((s) => besideWith(s, calendar, on)),
    toggleTheme: () => change((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
    resetSettings: () => setStored(defaultSettings),
  }), [change, setStored]);

  // Known before anything is drawn: canvases and outlines cannot read it from the page.
  useMemo(() => setLettering(settings.fonts), [settings.fonts]);
  useMemo(() => setSounds(settings.sounds), [settings.sounds]);

  // Before the paint, so that a design never shows for a moment in another one's colours.
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
    document.documentElement.setAttribute('data-design', settings.design);
    shell()?.setTheme?.(settings.theme === 'light');
    shell()?.setPage?.(PAGE[settings.design][settings.theme]);
  }, [settings.theme, settings.design]);

  useEffect(() => ready(settings.design), [settings.design]);

  const value = useMemo(() => ({ settings, ...actions }), [settings, actions]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within a SettingsProvider');
  return context;
}
