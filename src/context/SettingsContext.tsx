import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react';
import type {
  CalendarSettings, CalendarType, HeaderTypography, PictureHeader, Settings, UserLocation, WeekdayColors, WeekdayHeaderSettings,
} from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { defaultSettings, readSettings } from '../utils/settings';

interface SettingsContextType {
  settings: Settings;
  updateSettings: (updates: Partial<Settings>) => void;
  updateWeekdayColors: (updates: Partial<WeekdayColors>) => void;
  updatePictureHeader: (updates: Partial<PictureHeader>) => void;
  updateCalendarSettings: (calendar: CalendarType, updates: Partial<CalendarSettings>) => void;
  updateHeaderTypography: (updates: Partial<HeaderTypography>) => void;
  updateWeekdayHeader: (updates: Partial<WeekdayHeaderSettings>) => void;
  updateLocation: (location: UserLocation) => void;
  toggleCalendar: (calendar: CalendarType) => void;
  toggleTheme: () => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useLocalStorage<unknown>('calendar-settings-v4', {});
  const settings = useMemo(() => readSettings(stored), [stored]);
  const change = useCallback((to: (s: Settings) => Partial<Settings>) => {
    setStored((prev: unknown) => { const s = readSettings(prev); return { ...s, ...to(s) }; });
  }, [setStored]);

  const actions = useMemo(() => ({
    updateSettings: (updates: Partial<Settings>) => change((s) => {
      // Whatever leads must also be switched on.
      const lead = updates.primaryCalendar;
      return lead && !s.enabledCalendars.includes(lead) ? { ...updates, enabledCalendars: [...s.enabledCalendars, lead] } : updates;
    }),
    updateWeekdayColors: (u: Partial<WeekdayColors>) => change((s) => ({ weekdayColors: { ...s.weekdayColors, ...u } })),
    updatePictureHeader: (u: Partial<PictureHeader>) => change((s) => ({ pictureHeader: { ...s.pictureHeader, ...u } })),
    updateCalendarSettings: (calendar: CalendarType, u: Partial<CalendarSettings>) => change((s) => {
      const key = `${calendar}Settings` as const;
      return { [key]: { ...s[key], ...u } };
    }),
    updateHeaderTypography: (u: Partial<HeaderTypography>) => change((s) => ({ headerTypography: { ...s.headerTypography, ...u } })),
    updateWeekdayHeader: (u: Partial<WeekdayHeaderSettings>) => change((s) => ({ weekdayHeader: { ...s.weekdayHeader, ...u } })),
    updateLocation: (userLocation: UserLocation) => change(() => ({ userLocation })),
    toggleCalendar: (calendar: CalendarType) => change((s) => {
      if (!s.enabledCalendars.includes(calendar)) {
        return { enabledCalendars: [...s.enabledCalendars, calendar], displayMode: 'multi' };
      }
      const left = s.enabledCalendars.filter((c) => c !== calendar);
      if (left.length === 0) return {};
      return {
        enabledCalendars: left,
        primaryCalendar: s.primaryCalendar === calendar ? left[0] : s.primaryCalendar,
        displayMode: left.length === 1 ? 'single' : s.displayMode,
      };
    }),
    toggleTheme: () => change((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
    resetSettings: () => setStored(defaultSettings),
  }), [change, setStored]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
    // Present only inside the Android app.
    const shell = window as unknown as { AndroidBridge?: { setTheme?: (light: boolean) => void } };
    shell.AndroidBridge?.setTheme?.(settings.theme === 'light');
  }, [settings.theme]);

  const value = useMemo(() => ({ settings, ...actions }), [settings, actions]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within a SettingsProvider');
  return context;
}
