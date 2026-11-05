import { useState, useRef } from 'react';
import { DayData, CalendarEvent, CalendarType, HijriAdjustment, CellPosition, MoonIconStyle, HeaderDateFormat, PanchangAdjustment } from '../../types';
import { DayEventsContent } from './DayEventsContent';
import { useSettings } from '../../context/SettingsContext';
import { getFontsForLanguage } from '../../utils/numberSystems';
import { ImageCropperModal } from '../ImageCropper';
import { PRESET_LOCATIONS, searchLocations } from '../../utils/locations';
import {
  SettingsSection,
  ButtonGroup,
  FormRow,
  ColorInput,
  PositionSelector,
  Toggle,
  Select,
  AccordionProvider,
} from '../ui';

interface IntegratedSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  selectedDay: DayData | null;
  onAddEvent: () => void;
  onEditEvent: (event: CalendarEvent) => void;
  /** Rendered inside the phone drawer instead of the fixed desktop column. */
  mobile?: boolean;
}

type TabType = 'calendar' | 'settings';

// Custom number input component - validates on blur to allow typing
function NumberInput({
  value,
  onChange,
  min = 8,
  max = 120,
  suffix = 'px',
}: {
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  suffix?: string;
}) {
  const [localValue, setLocalValue] = useState(String(value));

  // Sync local value when prop changes
  const handleFocus = () => {
    setLocalValue(String(value));
  };

  const handleBlur = () => {
    const val = parseInt(localValue) || min;
    const clamped = Math.max(min, Math.min(max, val));
    onChange(clamped);
    setLocalValue(String(clamped));
  };

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            (e.target as HTMLInputElement).blur();
          }
        }}
        min={min}
        max={max}
        className="w-20 px-2 py-1.5 rounded-lg bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm"
      />
      <span className="text-xs text-[var(--text-muted)]">{suffix}</span>
    </div>
  );
}

export function IntegratedSidebar({
  isOpen,
  onToggle,
  selectedDay,
  onAddEvent,
  onEditEvent,
  mobile = false,
}: IntegratedSidebarProps) {
  const [activeTab, setActiveTab] = useState<TabType>('settings');
  const {
    settings,
    updateSettings,
    updateCalendarSettings,
    updateColorSettings,
    updateHeaderTypography,
    updateWeekdayHeader,
    updateWeekdayColors,
    updatePictureHeader,
    updateLocation,
    resetSettings,
  } = useSettings();

  const [locationSearch, setLocationSearch] = useState('');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const locationResults = locationSearch.length >= 2 ? searchLocations(locationSearch) : [];

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showImageCropper, setShowImageCropper] = useState(false);
  const [tempImageData, setTempImageData] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempImageData(reader.result as string);
        setShowImageCropper(true);
      };
      reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  const handleCroppedImage = (croppedImage: string) => {
    updatePictureHeader({ imageData: croppedImage, enabled: true });
    setShowImageCropper(false);
    setTempImageData('');
  };

  // Calendar settings component for each calendar type
  const CalendarSettingsPanel = ({
    calendarType,
    title,
    showAdjustment = false,
    showPanchangAdjustment = false
  }: {
    calendarType: CalendarType;
    title: string;
    showAdjustment?: boolean;
    showPanchangAdjustment?: boolean;
  }) => {
    const calendarSettings = settings[`${calendarType}Settings` as 'gregorianSettings' | 'hijriSettings' | 'panchangSettings'];
    const fonts = getFontsForLanguage(calendarSettings.language);

    return (
      <SettingsSection title={title}>
        <FormRow label="Position">
          <PositionSelector
            value={calendarSettings.position}
            onChange={(pos) => updateCalendarSettings(calendarType, { position: pos })}
          />
        </FormRow>

        <FormRow label="Language">
          <ButtonGroup
            options={['english', 'arabic', 'urdu', 'hindi'] as const}
            value={calendarSettings.language}
            onChange={(val) => updateCalendarSettings(calendarType, { language: val })}
            labels={{ english: 'EN', arabic: 'AR', urdu: 'UR', hindi: 'HI' }}
            size="small"
          />
        </FormRow>

        <FormRow label="Font">
          <Select
            value={calendarSettings.fontFamily}
            onChange={(val) => updateCalendarSettings(calendarType, { fontFamily: val })}
            options={fonts.map(f => f.family) as readonly string[]}
            labels={Object.fromEntries(fonts.map(f => [f.family, f.name]))}
          />
        </FormRow>

        <FormRow label="Size">
          <NumberInput
            value={calendarSettings.fontSize}
            onChange={(val) => updateCalendarSettings(calendarType, { fontSize: val })}
          />
        </FormRow>

        <FormRow label="Weight">
          <ButtonGroup
            options={['light', 'normal', 'semibold', 'bold'] as const}
            value={calendarSettings.fontWeight}
            onChange={(val) => updateCalendarSettings(calendarType, { fontWeight: val })}
            size="small"
          />
        </FormRow>

        <FormRow label="Color">
          <ColorInput
            label="Text Color"
            value={calendarSettings.textColor}
            onChange={(val) => updateCalendarSettings(calendarType, { textColor: val || '#000000' })}
          />
        </FormRow>

        <FormRow label="Header Format" hint="Month/Year display format">
          <Select
            value={calendarSettings.headerFormat}
            onChange={(val) => updateCalendarSettings(calendarType, { headerFormat: val as HeaderDateFormat })}
            options={['full', 'short', 'short-year', 'month-only', 'numeric'] as readonly string[]}
            labels={{
              'full': calendarType === 'gregorian' ? 'January 2026' : calendarType === 'hijri' ? 'محرم 1447' : 'पौष 2082',
              'short': calendarType === 'gregorian' ? 'JAN 2026' : calendarType === 'hijri' ? 'محرم 1447' : 'पौष 2082',
              'short-year': calendarType === 'gregorian' ? 'JAN 26' : calendarType === 'hijri' ? 'محرم 47' : 'पौष 82',
              'month-only': calendarType === 'gregorian' ? 'January' : calendarType === 'hijri' ? 'محرم' : 'पौष',
              'numeric': calendarType === 'gregorian' ? '01/2026' : calendarType === 'hijri' ? '01/1447' : '01/2082',
            }}
          />
        </FormRow>

        {showAdjustment && (
          <FormRow label="Date Adjustment" hint="For moon sighting variations">
            <div className="flex items-center gap-1.5 flex-wrap">
              {([-3, -2, -1, 0, 1, 2, 3] as HijriAdjustment[]).map((adj) => (
                <button
                  key={adj}
                  onClick={() => updateSettings({ hijriAdjustment: adj })}
                  className={`
                    w-9 h-9 rounded-lg font-medium text-sm transition-all duration-200
                    ${settings.hijriAdjustment === adj
                      ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)] shadow-md'
                      : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] border border-[var(--border-subtle)]'
                    }
                  `}
                >
                  {adj > 0 ? `+${adj}` : adj}
                </button>
              ))}
            </div>
          </FormRow>
        )}

        {showPanchangAdjustment && (
          <FormRow label="Tithi Adjustment" hint="Fine-tune tithi calculation">
            <div className="flex items-center gap-2">
              {([-2, -1, 0, 1, 2] as PanchangAdjustment[]).map((adj) => (
                <button
                  key={adj}
                  onClick={() => updateSettings({ panchangAdjustment: adj })}
                  className={`
                    w-10 h-10 rounded-lg font-medium transition-all duration-200
                    ${settings.panchangAdjustment === adj
                      ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)] shadow-md'
                      : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] border border-[var(--border-subtle)]'
                    }
                  `}
                >
                  {adj > 0 ? `+${adj}` : adj}
                </button>
              ))}
            </div>
          </FormRow>
        )}
      </SettingsSection>
    );
  };

  return (
    <>
      <div
        className={
          mobile
            ? 'flex flex-col w-full h-full'
            : `hidden lg:flex flex-col border-r border-[var(--border-subtle)]
          transition-all duration-300 ease-in-out h-screen sticky top-0
          ${isOpen ? 'w-[300px] min-w-[300px]' : 'w-14 min-w-14'}`
        }
        style={{
          overflow: 'hidden',
          backgroundColor: 'var(--sidebar-bg)',
          fontFamily: 'var(--font-display)',
        }}
      >
        {/* Header with Toggle */}
        <div
          className="flex items-center justify-between p-3 border-b border-white/10"
          style={{ backgroundColor: 'var(--sidebar-bg)' }}
        >
          {isOpen && (
            <div className="flex gap-1">
              <button
                onClick={() => setActiveTab('calendar')}
                className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-all ${
                  activeTab === 'calendar'
                    ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)]'
                    : 'text-[var(--sidebar-text)] hover:bg-[var(--sidebar-bg-hover)]'
                }`}
              >
                Events
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-all ${
                  activeTab === 'settings'
                    ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)]'
                    : 'text-[var(--sidebar-text)] hover:bg-[var(--sidebar-bg-hover)]'
                }`}
              >
                Settings
              </button>
            </div>
          )}
          <button
            onClick={onToggle}
            className={`w-9 h-9 flex items-center justify-center rounded-lg text-[var(--sidebar-text)] hover:bg-[var(--sidebar-bg-hover)] transition-colors ${isOpen ? '' : 'mx-auto'}`}
            aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            <svg
              className={`w-5 h-5 transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="flex-1 overflow-y-auto sidebar-panel">
            {activeTab === 'calendar' ? (
              <div className="p-4">
                <DayEventsContent
                  day={selectedDay}
                  onAddEvent={onAddEvent}
                  onEditEvent={onEditEvent}
                />
              </div>
            ) : (
              <div className="p-3 space-y-3">
                <AccordionProvider>
                  {/* Display Settings */}
                  <SettingsSection title="Display">
                    <FormRow label="Layout">
                      <ButtonGroup
                        options={['horizontal', 'vertical'] as const}
                        value={settings.layout}
                        onChange={(val) => updateSettings({ layout: val })}
                        labels={{ horizontal: 'Horizontal', vertical: 'Vertical' }}
                        size="small"
                      />
                    </FormRow>

                    <FormRow label="Display Mode">
                      <ButtonGroup
                        options={['multi', 'single'] as const}
                        value={settings.displayMode}
                        onChange={(val) => updateSettings({ displayMode: val })}
                        labels={{ multi: 'Multi', single: 'Single' }}
                        size="small"
                      />
                    </FormRow>

                    <FormRow label="Primary Calendar">
                      <ButtonGroup
                        options={['gregorian', 'hijri', 'panchang'] as const}
                        value={settings.primaryCalendar}
                        onChange={(val) => updateSettings({ primaryCalendar: val })}
                        labels={{ gregorian: 'Gregorian', hijri: 'Hijri', panchang: 'Panchang' }}
                        size="small"
                      />
                    </FormRow>

                    <FormRow label="First Day">
                      <Select
                        value={String(settings.firstDayOfWeek)}
                        onChange={(val) => updateSettings({ firstDayOfWeek: Number(val) as 0 | 1 | 6 })}
                        options={['0', '1', '6'] as const}
                        labels={{ '0': 'Sunday', '1': 'Monday', '6': 'Saturday' }}
                      />
                    </FormRow>

                    <FormRow label="Month System" hint="Panchang calendar system">
                      <ButtonGroup
                        options={['purnimanta', 'amanta'] as const}
                        value={settings.monthSystem}
                        onChange={(val) => updateSettings({ monthSystem: val })}
                        labels={{ purnimanta: 'Purnimanta', amanta: 'Amanta' }}
                        size="small"
                      />
                    </FormRow>

                    <FormRow label="Moon Icon" hint="Moon phase display style">
                      <ButtonGroup
                        options={['emoji', 'realistic', 'bw'] as const}
                        value={settings.moonIconStyle}
                        onChange={(val) => updateSettings({ moonIconStyle: val as MoonIconStyle })}
                        labels={{ emoji: '🌕 Emoji', realistic: '🌙 Real', bw: '◐ B/W' }}
                        size="small"
                      />
                    </FormRow>
                  </SettingsSection>

                  {/* Gregorian Settings */}
                  <CalendarSettingsPanel calendarType="gregorian" title="Gregorian" />

                  {/* Hijri Settings */}
                  <CalendarSettingsPanel calendarType="hijri" title="Hijri" showAdjustment={true} />

                  {/* Panchang Settings */}
                  <CalendarSettingsPanel calendarType="panchang" title="Panchang" showPanchangAdjustment={true} />

                  {/* Location Settings */}
                  <SettingsSection title="Location">
                    <FormRow label="City" hint="For Panchang sunrise calculations">
                      <div className="relative">
                        <input
                          type="text"
                          value={locationSearch}
                          onChange={(e) => {
                            setLocationSearch(e.target.value);
                            setShowLocationDropdown(true);
                          }}
                          onFocus={() => setShowLocationDropdown(true)}
                          placeholder={settings.userLocation.name}
                          className="w-full px-3 py-2 rounded-lg bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]"
                        />
                        {showLocationDropdown && locationResults.length > 0 && (
                          <div className="absolute top-full left-0 right-0 mt-1 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-lg shadow-xl z-50 max-h-48 overflow-y-auto">
                            {locationResults.map((loc) => (
                              <button
                                key={loc.id}
                                onClick={() => {
                                  updateLocation({
                                    name: loc.name,
                                    latitude: loc.latitude,
                                    longitude: loc.longitude,
                                    timezone: loc.timezone,
                                    timezoneOffset: loc.timezoneOffset,
                                  });
                                  setLocationSearch('');
                                  setShowLocationDropdown(false);
                                }}
                                className="w-full px-3 py-2 text-left text-sm hover:bg-[var(--bg-glass)] transition-colors flex justify-between items-center"
                              >
                                <span className="text-[var(--text-primary)]">{loc.name}</span>
                                <span className="text-[var(--text-muted)] text-xs">{loc.country}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </FormRow>
                    <div className="text-xs text-[var(--text-muted)] px-1">
                      Current: <span className="text-[var(--text-secondary)]">{settings.userLocation.name}</span>
                      <br />
                      <span className="opacity-70">
                        {settings.userLocation.latitude.toFixed(2)}°N, {settings.userLocation.longitude.toFixed(2)}°E
                      </span>
                    </div>
                  </SettingsSection>

                  {/* Colors Section */}
                  <SettingsSection title="Colors">
                    <FormRow label="Header">
                      <div className="space-y-2">
                        <ColorInput
                          label="Background"
                          value={settings.colorSettings.headerBackground}
                          onChange={(val) => updateColorSettings({ headerBackground: val || '#1e293b' })}
                        />
                        <ColorInput
                          label="Text"
                          value={settings.colorSettings.headerText}
                          onChange={(val) => updateColorSettings({ headerText: val || '#f8fafc' })}
                        />
                      </div>
                    </FormRow>

                    <FormRow label="Grid">
                      <div className="space-y-2">
                        <ColorInput
                          label="Background"
                          value={settings.colorSettings.gridBackground}
                          onChange={(val) => updateColorSettings({ gridBackground: val || '#0f172a' })}
                        />
                        <ColorInput
                          label="Border"
                          value={settings.colorSettings.gridBorder}
                          onChange={(val) => updateColorSettings({ gridBorder: val || '#334155' })}
                        />
                      </div>
                    </FormRow>

                    <FormRow label="Day Cell">
                      <div className="space-y-2">
                        <ColorInput
                          label="Text"
                          value={settings.colorSettings.dayText}
                          onChange={(val) => updateColorSettings({ dayText: val || '#e2e8f0' })}
                        />
                        <ColorInput
                          label="Today BG"
                          value={settings.colorSettings.todayBackground}
                          onChange={(val) => updateColorSettings({ todayBackground: val || '#d4a853' })}
                        />
                        <ColorInput
                          label="Selected BG"
                          value={settings.colorSettings.selectedBackground}
                          onChange={(val) => updateColorSettings({ selectedBackground: val || '#1e40af' })}
                        />
                      </div>
                    </FormRow>

                    <FormRow label="Weekdays">
                      <div className="space-y-2">
                        <ColorInput
                          label="Default"
                          value={settings.weekdayColors.default}
                          onChange={(val) => updateWeekdayColors({ default: val || '#94a3b8' })}
                        />
                        <ColorInput
                          label="Friday"
                          value={settings.weekdayColors.friday}
                          onChange={(val) => updateWeekdayColors({ friday: val })}
                        />
                        <ColorInput
                          label="Saturday"
                          value={settings.weekdayColors.saturday}
                          onChange={(val) => updateWeekdayColors({ saturday: val })}
                        />
                        <ColorInput
                          label="Sunday"
                          value={settings.weekdayColors.sunday}
                          onChange={(val) => updateWeekdayColors({ sunday: val })}
                        />
                      </div>
                    </FormRow>

                    <FormRow label="Color Target">
                      <ButtonGroup
                        options={['header', 'column'] as const}
                        value={settings.weekdayColorTarget}
                        onChange={(val) => updateSettings({ weekdayColorTarget: val })}
                        labels={{ header: 'Header Only', column: 'Entire Column' }}
                        size="small"
                      />
                    </FormRow>

                    <FormRow label="Color Mode">
                      <ButtonGroup
                        options={['text', 'grid'] as const}
                        value={settings.weekdayColorMode}
                        onChange={(val) => updateSettings({ weekdayColorMode: val })}
                        labels={{ text: 'Text', grid: 'Background' }}
                        size="small"
                      />
                    </FormRow>
                  </SettingsSection>

                  {/* Month Header Settings */}
                  <SettingsSection title="Month Header">
                    <FormRow label="Font">
                      <Select
                        value={settings.headerTypography.fontFamily}
                        onChange={(val) => updateHeaderTypography({ fontFamily: val })}
                        options={[
                          '"Playfair Display", serif',
                          '"Roboto", sans-serif',
                          '"Open Sans", sans-serif',
                          '"Lato", sans-serif',
                          '"Montserrat", sans-serif',
                        ] as readonly string[]}
                        labels={{
                          '"Playfair Display", serif': 'Playfair Display',
                          '"Roboto", sans-serif': 'Roboto',
                          '"Open Sans", sans-serif': 'Open Sans',
                          '"Lato", sans-serif': 'Lato',
                          '"Montserrat", sans-serif': 'Montserrat',
                        }}
                      />
                    </FormRow>

                    <FormRow label="Size">
                      <NumberInput
                        value={settings.headerTypography.fontSize}
                        onChange={(val) => updateHeaderTypography({ fontSize: val })}
                        min={14}
                        max={48}
                      />
                    </FormRow>

                    <FormRow label="Weight">
                      <ButtonGroup
                        options={['light', 'normal', 'semibold', 'bold'] as const}
                        value={settings.headerTypography.fontWeight}
                        onChange={(val) => updateHeaderTypography({ fontWeight: val })}
                        size="small"
                      />
                    </FormRow>
                  </SettingsSection>

                  {/* Weekday Header Settings */}
                  <SettingsSection title="Weekday Header">
                    <FormRow label="Format">
                      <ButtonGroup
                        options={['short-upper', 'short-cap', 'full-upper', 'full-cap'] as const}
                        value={settings.weekdayHeader.format}
                        onChange={(val) => updateWeekdayHeader({ format: val })}
                        labels={{ 'short-upper': 'SUN', 'short-cap': 'Sun', 'full-upper': 'SUNDAY', 'full-cap': 'Sunday' }}
                        size="small"
                      />
                    </FormRow>

                    <FormRow label="Font">
                      <Select
                        value={settings.weekdayHeader.fontFamily}
                        onChange={(val) => updateWeekdayHeader({ fontFamily: val })}
                        options={[
                          '"Roboto", sans-serif',
                          '"Open Sans", sans-serif',
                          '"Lato", sans-serif',
                          '"Montserrat", sans-serif',
                        ] as readonly string[]}
                        labels={{
                          '"Roboto", sans-serif': 'Roboto',
                          '"Open Sans", sans-serif': 'Open Sans',
                          '"Lato", sans-serif': 'Lato',
                          '"Montserrat", sans-serif': 'Montserrat',
                        }}
                      />
                    </FormRow>

                    <FormRow label="Size">
                      <NumberInput
                        value={settings.weekdayHeader.fontSize}
                        onChange={(val) => updateWeekdayHeader({ fontSize: val })}
                        min={10}
                        max={72}
                      />
                    </FormRow>

                    <FormRow label="Weight">
                      <ButtonGroup
                        options={['light', 'normal', 'semibold', 'bold'] as const}
                        value={settings.weekdayHeader.fontWeight}
                        onChange={(val) => updateWeekdayHeader({ fontWeight: val })}
                        size="small"
                      />
                    </FormRow>
                  </SettingsSection>

                  {/* Header Image */}
                  <SettingsSection title="Header Image">
                    <Toggle
                      checked={settings.pictureHeader.enabled}
                      onChange={(checked) => updatePictureHeader({ enabled: checked })}
                      label="Enable Header Image"
                    />

                    {settings.pictureHeader.enabled && (
                      <>
                        <FormRow label="Image">
                          <div className="flex gap-2">
                            <button
                              onClick={() => fileInputRef.current?.click()}
                              className="px-3 py-1.5 text-xs bg-[var(--gold-primary)] text-[var(--bg-deep)] rounded-lg"
                            >
                              {settings.pictureHeader.imageData ? 'Change' : 'Upload'}
                            </button>
                            {settings.pictureHeader.imageData && (
                              <button
                                onClick={() => updatePictureHeader({ imageData: '', enabled: false })}
                                className="px-3 py-1.5 text-xs text-red-400"
                              >
                                Remove
                              </button>
                            )}
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                            />
                          </div>
                        </FormRow>

                        <FormRow label="Height">
                          <ButtonGroup
                            options={['small', 'medium', 'large', 'xlarge'] as const}
                            value={settings.pictureHeader.height}
                            onChange={(val) => updatePictureHeader({ height: val })}
                            labels={{ small: 'S', medium: 'M', large: 'L', xlarge: 'XL' }}
                            size="small"
                          />
                        </FormRow>
                      </>
                    )}
                  </SettingsSection>
                </AccordionProvider>

                {/* Reset */}
                <button
                  onClick={() => {
                    if (window.confirm('Reset all settings?')) {
                      resetSettings();
                    }
                  }}
                  className="w-full py-2 text-xs text-red-400 border border-red-400/30 rounded-lg hover:bg-red-400/10 transition-colors mt-3"
                >
                  Reset to Defaults
                </button>
              </div>
            )}
          </div>
        )}

        {/* Collapsed State Icons */}
        {!isOpen && (
          <div className="flex flex-col items-center py-4 gap-4">
            <button
              onClick={() => { onToggle(); setActiveTab('calendar'); }}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-[var(--sidebar-text)] hover:bg-[var(--sidebar-bg-hover)] transition-colors"
              title="Events"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            <button
              onClick={() => { onToggle(); setActiveTab('settings'); }}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-[var(--sidebar-text)] hover:bg-[var(--sidebar-bg-hover)] transition-colors"
              title="Settings"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Image Cropper Modal */}
      <ImageCropperModal
        isOpen={showImageCropper}
        imageSource={tempImageData}
        onComplete={handleCroppedImage}
        onCancel={() => {
          setShowImageCropper(false);
          setTempImageData('');
        }}
        aspectRatio={16 / 9}
      />
    </>
  );
}
