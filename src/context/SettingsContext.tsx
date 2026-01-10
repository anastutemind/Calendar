import { createContext, useContext, ReactNode, useEffect } from 'react';
import {
  Settings,
  CalendarType,
  CalendarTypography,
  CalendarSettings,
  ColorSettings,
  HeaderTypography,
  WeekdayHeaderSettings,
  WeekdayColors,
  WeekdayColorMode,
  WeekdayColorTarget,
  HeaderStyle,
  PictureHeader,
  CellPosition,
  WeekdayFormat,
  ThemeMode,
  HijriAdjustment,
  MonthSystem,
  MoonIconStyle,
  HeaderDateFormat,
  PanchangAdjustment,
  UserLocation,
} from '../types';
import { DEFAULT_LOCATION } from '../utils/locations';
import { useLocalStorage } from '../hooks/useLocalStorage';

const defaultWeekdayColors: WeekdayColors = {
  default: '#000000',
  friday: '#059669',
  saturday: '#dc2626',
  sunday: '#dc2626',
};

const defaultHeaderStyle: HeaderStyle = {
  backgroundColor: '#1e40af',
  gradientEnd: '#1e3a8a',
  textColor: '#ffffff',
  showGradient: true,
};

const defaultPictureHeader: PictureHeader = {
  enabled: false,
  imageData: '',
  height: 'medium',
  fit: 'cover',
  position: 'center',
  borderRadius: 'medium',
  showCaption: false,
  caption: '',
  captionPosition: 'below',
};

const defaultPrimaryTypography: CalendarTypography = {
  fontFamily: '"Roboto", sans-serif',
  fontSize: 'large',
  fontWeight: 'bold',
  textColor: '#1f2937',
  language: 'english',
};

const defaultSecondaryTypography: CalendarTypography = {
  fontFamily: '"Roboto", sans-serif',
  fontSize: 'small',
  fontWeight: 'normal',
  textColor: '#059669',
  language: 'english',
};

// New per-calendar settings defaults
const defaultGregorianSettings: CalendarSettings = {
  position: 'top-left',
  fontFamily: '"Roboto", sans-serif',
  fontSize: 70,
  fontWeight: 'bold',
  textColor: '#1f2937',
  language: 'english',
  headerFormat: 'full',
};

const defaultHijriSettings: CalendarSettings = {
  position: 'top-right',
  fontFamily: '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", serif',
  fontSize: 70,
  fontWeight: 'normal',
  textColor: '#059669',
  language: 'urdu',
  headerFormat: 'full',
};

const defaultPanchangSettings: CalendarSettings = {
  position: 'bottom-right',
  fontFamily: '"Noto Sans Devanagari", sans-serif',
  fontSize: 70,
  fontWeight: 'normal',
  textColor: '#7c3aed',
  language: 'hindi',
  headerFormat: 'full',
};

const defaultColorSettings: ColorSettings = {
  headerBackground: '#1e293b',
  headerText: '#f8fafc',
  gridBackground: '#0f172a',
  gridBorder: '#334155',
  dayText: '#e2e8f0',
  todayBackground: '#d4a853',
  todayText: '#0f172a',
  selectedBackground: '#1e40af',
  weekdayColors: {
    default: '#94a3b8',
    friday: '#22c55e',
    saturday: '#ef4444',
    sunday: '#ef4444',
  },
};

const defaultHeaderTypography: HeaderTypography = {
  fontFamily: '"Playfair Display", serif',
  fontSize: 24,
  fontWeight: 'semibold',
};

const defaultWeekdayHeaderSettings: WeekdayHeaderSettings = {
  fontFamily: '"Roboto", sans-serif',
  fontSize: 12,
  fontWeight: 'semibold',
  format: 'short-upper',
  colorMode: 'text',
  colorTarget: 'column',
};

const defaultSettings: Settings = {
  // Theme
  theme: 'dark',

  // Display
  layout: 'horizontal',
  displayMode: 'multi',
  primaryCalendar: 'gregorian',
  enabledCalendars: ['gregorian', 'hijri'],

  // Weekday Header
  weekdayFormat: 'short-upper',
  weekdayColors: defaultWeekdayColors,
  weekdayColorMode: 'text' as WeekdayColorMode,
  weekdayColorTarget: 'header' as WeekdayColorTarget,
  firstDayOfWeek: 1,

  // Calendar Text (Primary)
  primaryPosition: 'top-left',
  primaryTypography: defaultPrimaryTypography,

  // Calendar Text (Secondary)
  secondaryTypography: defaultSecondaryTypography,

  // Header styling
  headerStyle: defaultHeaderStyle,

  // Picture header
  pictureHeader: defaultPictureHeader,

  // Hijri date adjustment (for moon sighting)
  hijriAdjustment: 0 as HijriAdjustment,

  // New per-calendar settings
  gregorianSettings: defaultGregorianSettings,
  hijriSettings: defaultHijriSettings,
  panchangSettings: defaultPanchangSettings,

  // Combined color settings
  colorSettings: defaultColorSettings,

  // Month header typography
  headerTypography: defaultHeaderTypography,

  // Weekday header settings
  weekdayHeader: defaultWeekdayHeaderSettings,

  // Panchang month system
  monthSystem: 'purnimanta' as MonthSystem,

  // Moon icon style
  moonIconStyle: 'realistic' as MoonIconStyle,

  // Panchang adjustment
  panchangAdjustment: 0 as PanchangAdjustment,

  // User location
  userLocation: DEFAULT_LOCATION,
};

// Migration function to handle old settings format (v3 -> v4)
function migrateSettings(stored: any): Settings {
  // If it's already v4 format, just merge with defaults
  if (stored.primaryTypography && stored.secondaryTypography) {
    return { ...defaultSettings, ...stored };
  }

  // Migrate from v3 format
  const migrated: Settings = { ...defaultSettings };

  // Migrate layout
  if (stored.layout) migrated.layout = stored.layout;
  if (stored.displayMode) migrated.displayMode = stored.displayMode;
  if (stored.primaryCalendar) migrated.primaryCalendar = stored.primaryCalendar;
  if (stored.firstDayOfWeek !== undefined) migrated.firstDayOfWeek = stored.firstDayOfWeek;

  // Migrate calendars to enabledCalendars
  if (stored.calendars) {
    migrated.enabledCalendars = (Object.keys(stored.calendars) as CalendarType[])
      .filter(key => stored.calendars[key]);
  }

  // Migrate textAlign to primaryPosition
  if (stored.textAlign) {
    const alignMap: Record<string, CellPosition> = {
      'left': 'top-left',
      'center': 'top-center',
      'right': 'top-right',
    };
    migrated.primaryPosition = alignMap[stored.textAlign] || 'top-left';
  }

  // Migrate calendarStyles to primaryTypography and secondaryTypography
  if (stored.calendarStyles) {
    const primary = stored.calendarStyles[stored.primaryCalendar || 'gregorian'];
    if (primary) {
      migrated.primaryTypography = {
        fontFamily: primary.fontFamily || stored.font?.family || defaultPrimaryTypography.fontFamily,
        fontSize: primary.fontSize || defaultPrimaryTypography.fontSize,
        fontWeight: primary.fontWeight || defaultPrimaryTypography.fontWeight,
        textColor: primary.textColor || defaultPrimaryTypography.textColor,
        language: 'english',
      };
    }

    // Get first secondary calendar style
    const secondaryTypes = ['hijri', 'panchang', 'gregorian'].filter(
      t => t !== (stored.primaryCalendar || 'gregorian')
    );
    const secondary = stored.calendarStyles[secondaryTypes[0] as CalendarType];
    if (secondary) {
      migrated.secondaryTypography = {
        fontFamily: secondary.fontFamily || stored.font?.family || defaultSecondaryTypography.fontFamily,
        fontSize: secondary.fontSize || defaultSecondaryTypography.fontSize,
        fontWeight: secondary.fontWeight || defaultSecondaryTypography.fontWeight,
        textColor: secondary.textColor || defaultSecondaryTypography.textColor,
        language: 'english',
      };
    }
  }

  // Migrate weekdayHighlightSettings to weekdayColors
  if (stored.weekdayHighlightSettings) {
    const color = stored.weekdayHighlightSettings.color || '#dc2626';
    const enabledDays = stored.weekdayHighlightSettings.enabledDays || [];
    migrated.weekdayColors = {
      default: '#374151',
      friday: enabledDays.includes(5) ? color : undefined,
      saturday: enabledDays.includes(6) ? color : undefined,
      sunday: enabledDays.includes(0) ? color : undefined,
    };
  }

  // Migrate header style
  if (stored.headerStyle) {
    migrated.headerStyle = {
      backgroundColor: stored.headerStyle.backgroundColor || defaultHeaderStyle.backgroundColor,
      gradientEnd: stored.headerStyle.gradientEnd || defaultHeaderStyle.gradientEnd,
      textColor: stored.headerStyle.textColor || defaultHeaderStyle.textColor,
      showGradient: stored.headerStyle.showGradient ?? defaultHeaderStyle.showGradient,
    };
  }

  // Migrate picture header
  if (stored.pictureHeader) {
    migrated.pictureHeader = { ...defaultPictureHeader, ...stored.pictureHeader };
  }

  return migrated;
}

interface SettingsContextType {
  settings: Settings;
  updateSettings: (updates: Partial<Settings>) => void;
  updatePrimaryTypography: (updates: Partial<CalendarTypography>) => void;
  updateSecondaryTypography: (updates: Partial<CalendarTypography>) => void;
  updateWeekdayColors: (updates: Partial<WeekdayColors>) => void;
  updateHeaderStyle: (updates: Partial<HeaderStyle>) => void;
  updatePictureHeader: (updates: Partial<PictureHeader>) => void;
  updateCalendarSettings: (calendar: CalendarType, updates: Partial<CalendarSettings>) => void;
  updateColorSettings: (updates: Partial<ColorSettings>) => void;
  updateHeaderTypography: (updates: Partial<HeaderTypography>) => void;
  updateWeekdayHeader: (updates: Partial<WeekdayHeaderSettings>) => void;
  updateLocation: (location: UserLocation) => void;
  toggleCalendar: (calendar: CalendarType) => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [storedSettings, setStoredSettings] = useLocalStorage<any>('calendar-settings-v4', {});

  // Apply migration to get full settings
  const settings = migrateSettings(storedSettings);

  const setSettings = (updater: (prev: Settings) => Settings) => {
    setStoredSettings((prev: any) => updater(migrateSettings(prev)));
  };

  const updateSettings = (updates: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  const updatePrimaryTypography = (updates: Partial<CalendarTypography>) => {
    setSettings((prev) => ({
      ...prev,
      primaryTypography: { ...prev.primaryTypography, ...updates },
    }));
  };

  const updateSecondaryTypography = (updates: Partial<CalendarTypography>) => {
    setSettings((prev) => ({
      ...prev,
      secondaryTypography: { ...prev.secondaryTypography, ...updates },
    }));
  };

  const updateWeekdayColors = (updates: Partial<WeekdayColors>) => {
    setSettings((prev) => ({
      ...prev,
      weekdayColors: { ...prev.weekdayColors, ...updates },
    }));
  };

  const updateHeaderStyle = (updates: Partial<HeaderStyle>) => {
    setSettings((prev) => ({
      ...prev,
      headerStyle: { ...prev.headerStyle, ...updates },
    }));
  };

  const updatePictureHeader = (updates: Partial<PictureHeader>) => {
    setSettings((prev) => ({
      ...prev,
      pictureHeader: { ...prev.pictureHeader, ...updates },
    }));
  };

  const updateCalendarSettings = (calendar: CalendarType, updates: Partial<CalendarSettings>) => {
    setSettings((prev) => {
      const key = `${calendar}Settings` as 'gregorianSettings' | 'hijriSettings' | 'panchangSettings';
      return {
        ...prev,
        [key]: { ...prev[key], ...updates },
      };
    });
  };

  const updateColorSettings = (updates: Partial<ColorSettings>) => {
    setSettings((prev) => ({
      ...prev,
      colorSettings: { ...prev.colorSettings, ...updates },
    }));
  };

  const updateHeaderTypography = (updates: Partial<HeaderTypography>) => {
    setSettings((prev) => ({
      ...prev,
      headerTypography: { ...prev.headerTypography, ...updates },
    }));
  };

  const updateWeekdayHeader = (updates: Partial<WeekdayHeaderSettings>) => {
    setSettings((prev) => ({
      ...prev,
      weekdayHeader: { ...prev.weekdayHeader, ...updates },
    }));
  };

  const updateLocation = (location: UserLocation) => {
    setSettings((prev) => ({
      ...prev,
      userLocation: location,
    }));
  };

  const toggleCalendar = (calendar: CalendarType) => {
    setSettings((prev) => {
      const isEnabled = prev.enabledCalendars.includes(calendar);

      if (isEnabled) {
        // Don't allow disabling all calendars
        if (prev.enabledCalendars.length <= 1) return prev;

        const newEnabledCalendars = prev.enabledCalendars.filter(c => c !== calendar);

        // If we disabled the primary calendar, make the first remaining one primary
        let newPrimaryCalendar = prev.primaryCalendar;
        if (prev.primaryCalendar === calendar) {
          newPrimaryCalendar = newEnabledCalendars[0];
        }

        // Switch to single mode if only one calendar left
        const newDisplayMode = newEnabledCalendars.length === 1 ? 'single' : 'multi';

        return {
          ...prev,
          enabledCalendars: newEnabledCalendars,
          primaryCalendar: newPrimaryCalendar,
          displayMode: newDisplayMode,
        };
      } else {
        // Enabling a calendar
        const newEnabledCalendars = [...prev.enabledCalendars, calendar];

        // If this is the only calendar being added to an empty list, make it primary
        // Otherwise keep the existing primary (first enabled calendar stays primary)
        const newPrimaryCalendar = prev.enabledCalendars.length === 0
          ? calendar
          : prev.enabledCalendars[0]; // First selection stays primary

        // Switch to multi mode if more than one calendar
        const newDisplayMode = newEnabledCalendars.length > 1 ? 'multi' : 'single';

        return {
          ...prev,
          enabledCalendars: newEnabledCalendars,
          primaryCalendar: newPrimaryCalendar,
          displayMode: newDisplayMode,
        };
      }
    });
  };

  const toggleTheme = () => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const setTheme = (theme: ThemeMode) => {
    setSettings((prev) => ({ ...prev, theme }));
  };

  const resetSettings = () => {
    setStoredSettings(defaultSettings);
  };

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings.theme]);

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        updatePrimaryTypography,
        updateSecondaryTypography,
        updateWeekdayColors,
        updateHeaderStyle,
        updatePictureHeader,
        updateCalendarSettings,
        updateColorSettings,
        updateHeaderTypography,
        updateWeekdayHeader,
        updateLocation,
        toggleCalendar,
        toggleTheme,
        setTheme,
        resetSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
