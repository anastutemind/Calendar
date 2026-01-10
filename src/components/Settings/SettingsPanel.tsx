import { useRef, useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import {
  CalendarType,
  WeekdayFormat,
  FontSize,
  FontWeight,
  LanguageOption,
} from '../../types';
import { getFontsForLanguage } from '../../utils/numberSystems';
import { ImageCropperModal } from '../ImageCropper';
import {
  SettingsSection,
  ButtonGroup,
  FormRow,
  ColorInput,
  PositionSelector,
  Toggle,
  Select,
  CheckboxGroup,
} from '../ui';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

// Icons for sections
const DisplayIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const TypographyIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);

const PaletteIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
  </svg>
);

const ImageIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const {
    settings,
    updateSettings,
    updatePrimaryTypography,
    updateSecondaryTypography,
    updateWeekdayColors,
    updateHeaderStyle,
    updatePictureHeader,
    toggleCalendar,
    toggleTheme,
    resetSettings,
  } = useSettings();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showImageCropper, setShowImageCropper] = useState(false);
  const [tempImageData, setTempImageData] = useState('');

  if (!isOpen) return null;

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

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const weekdayFormatOptions = ['short-upper', 'short-cap', 'full-upper', 'full-cap'] as const;
  const weekdayFormatLabels: Record<WeekdayFormat, string> = {
    'short-upper': 'SUN',
    'short-cap': 'Sun',
    'full-upper': 'SUNDAY',
    'full-cap': 'Sunday',
  };

  const fontSizeOptions = ['small', 'medium', 'large', 'xlarge', 'xxlarge'] as const;
  const fontSizeLabels: Record<FontSize, string> = {
    small: 'S',
    medium: 'M',
    large: 'L',
    xlarge: 'XL',
    xxlarge: 'XXL',
  };

  const fontWeightOptions = ['light', 'normal', 'semibold', 'bold'] as const;
  const fontWeightLabels: Record<FontWeight, string> = {
    light: 'Light',
    normal: 'Normal',
    semibold: 'Semi',
    bold: 'Bold',
  };

  const languageOptions = ['english', 'arabic', 'urdu', 'hindi'] as const;
  const languageLabels: Record<LanguageOption, string> = {
    english: 'English',
    arabic: 'Arabic',
    urdu: 'Urdu',
    hindi: 'Hindi',
  };

  const calendarOptions = ['gregorian', 'hijri', 'panchang'] as const;
  const calendarLabels: Record<CalendarType, string> = {
    gregorian: 'Gregorian',
    hijri: 'Hijri',
    panchang: 'Panchang',
  };

  const firstDayOptions = ['0', '1', '6'] as const;
  const firstDayLabels: Record<string, string> = {
    '0': 'Sunday',
    '1': 'Monday',
    '6': 'Saturday',
  };

  return (
    <>
      {/* Overlay */}
      <div className="settings-overlay" onClick={handleOverlayClick} />

      {/* Panel */}
      <div className="settings-panel">
        {/* Header */}
        <div className="settings-header">
          <div className="settings-header-title">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--gold-light)] to-[var(--gold-primary)] flex items-center justify-center">
              <svg className="w-5 h-5 text-[var(--bg-deep)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h2>Settings</h2>
          </div>
          <button onClick={onClose} className="settings-close-btn" aria-label="Close settings">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="settings-body">
          {/* Theme Toggle */}
          <div className="theme-toggle-container">
            <div className="theme-toggle-label">
              {settings.theme === 'dark' ? (
                <svg className="w-5 h-5 text-[var(--gold-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
              <span>{settings.theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
            </div>
            <button
              onClick={toggleTheme}
              className={`theme-toggle ${settings.theme === 'light' ? 'light' : ''}`}
              aria-label="Toggle theme"
            >
              <div className="theme-toggle-thumb">
                {settings.theme === 'dark' ? (
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                ) : (
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </button>
          </div>

          {/* Display Settings */}
          <SettingsSection title="Display" icon={<DisplayIcon />} defaultOpen={true}>
            <FormRow label="Layout Direction">
              <ButtonGroup
                options={['horizontal', 'vertical'] as const}
                value={settings.layout}
                onChange={(val) => updateSettings({ layout: val })}
                labels={{ horizontal: 'Horizontal', vertical: 'Vertical' }}
              />
            </FormRow>

            <FormRow label="Display Mode">
              <ButtonGroup
                options={['multi', 'single'] as const}
                value={settings.displayMode}
                onChange={(val) => updateSettings({ displayMode: val })}
                labels={{ multi: 'Multi Calendar', single: 'Single Calendar' }}
              />
            </FormRow>

            <FormRow label="Primary Calendar">
              <ButtonGroup
                options={calendarOptions}
                value={settings.primaryCalendar}
                onChange={(val) => updateSettings({ primaryCalendar: val })}
                labels={calendarLabels}
              />
            </FormRow>

            {settings.displayMode === 'multi' && (
              <FormRow label="Enabled Calendars" hint="Select which calendars to show">
                <CheckboxGroup
                  options={calendarOptions}
                  value={settings.enabledCalendars}
                  onChange={(val) => {
                    val.forEach(cal => {
                      if (!settings.enabledCalendars.includes(cal)) {
                        toggleCalendar(cal);
                      }
                    });
                    settings.enabledCalendars.forEach(cal => {
                      if (!val.includes(cal)) {
                        toggleCalendar(cal);
                      }
                    });
                  }}
                  labels={calendarLabels}
                />
              </FormRow>
            )}
          </SettingsSection>

          {/* Weekday Settings */}
          <SettingsSection title="Weekday Header" icon={<CalendarIcon />} defaultOpen={false}>
            <FormRow label="Format">
              <ButtonGroup
                options={weekdayFormatOptions}
                value={settings.weekdayFormat}
                onChange={(val) => updateSettings({ weekdayFormat: val })}
                labels={weekdayFormatLabels}
                size="small"
              />
            </FormRow>

            <FormRow label="First Day of Week">
              <Select
                value={String(settings.firstDayOfWeek)}
                onChange={(val) => updateSettings({ firstDayOfWeek: Number(val) as 0 | 1 | 6 })}
                options={firstDayOptions}
                labels={firstDayLabels}
              />
            </FormRow>

            <FormRow label="Weekday Colors">
              <div className="space-y-2">
                <ColorInput
                  label="All Days (Default)"
                  value={settings.weekdayColors.default}
                  onChange={(val) => updateWeekdayColors({ default: val || '#374151' })}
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
          </SettingsSection>

          {/* Primary Typography */}
          <SettingsSection title="Primary Calendar Text" icon={<TypographyIcon />} defaultOpen={false}>
            <FormRow label="Position in Cell" hint="Where the date appears in each cell">
              <PositionSelector
                value={settings.primaryPosition}
                onChange={(pos) => updateSettings({ primaryPosition: pos })}
              />
            </FormRow>

            <FormRow label="Language">
              <ButtonGroup
                options={languageOptions}
                value={settings.primaryTypography.language}
                onChange={(val) => updatePrimaryTypography({ language: val })}
                labels={languageLabels}
                size="small"
              />
            </FormRow>

            <FormRow label="Font Family">
              <Select
                value={settings.primaryTypography.fontFamily}
                onChange={(val) => updatePrimaryTypography({ fontFamily: val })}
                options={getFontsForLanguage(settings.primaryTypography.language).map(f => f.family) as readonly string[]}
                labels={Object.fromEntries(
                  getFontsForLanguage(settings.primaryTypography.language).map(f => [f.family, f.name])
                )}
              />
            </FormRow>

            <FormRow label="Font Size">
              <ButtonGroup
                options={fontSizeOptions}
                value={settings.primaryTypography.fontSize}
                onChange={(val) => updatePrimaryTypography({ fontSize: val })}
                labels={fontSizeLabels}
                size="small"
              />
            </FormRow>

            <FormRow label="Font Weight">
              <ButtonGroup
                options={fontWeightOptions}
                value={settings.primaryTypography.fontWeight}
                onChange={(val) => updatePrimaryTypography({ fontWeight: val })}
                labels={fontWeightLabels}
                size="small"
              />
            </FormRow>

            <FormRow label="Text Color">
              <ColorInput
                label="Primary text color"
                value={settings.primaryTypography.textColor}
                onChange={(val) => updatePrimaryTypography({ textColor: val || '#000000' })}
              />
            </FormRow>
          </SettingsSection>

          {/* Secondary Typography */}
          <SettingsSection title="Secondary Calendar Text" icon={<TypographyIcon />} defaultOpen={false}>
            <FormRow label="Language">
              <ButtonGroup
                options={languageOptions}
                value={settings.secondaryTypography.language}
                onChange={(val) => updateSecondaryTypography({ language: val })}
                labels={languageLabels}
                size="small"
              />
            </FormRow>

            <FormRow label="Font Family">
              <Select
                value={settings.secondaryTypography.fontFamily}
                onChange={(val) => updateSecondaryTypography({ fontFamily: val })}
                options={getFontsForLanguage(settings.secondaryTypography.language).map(f => f.family) as readonly string[]}
                labels={Object.fromEntries(
                  getFontsForLanguage(settings.secondaryTypography.language).map(f => [f.family, f.name])
                )}
              />
            </FormRow>

            <FormRow label="Font Size">
              <ButtonGroup
                options={fontSizeOptions}
                value={settings.secondaryTypography.fontSize}
                onChange={(val) => updateSecondaryTypography({ fontSize: val })}
                labels={fontSizeLabels}
                size="small"
              />
            </FormRow>

            <FormRow label="Font Weight">
              <ButtonGroup
                options={fontWeightOptions}
                value={settings.secondaryTypography.fontWeight}
                onChange={(val) => updateSecondaryTypography({ fontWeight: val })}
                labels={fontWeightLabels}
                size="small"
              />
            </FormRow>

            <FormRow label="Text Color">
              <ColorInput
                label="Secondary text color"
                value={settings.secondaryTypography.textColor}
                onChange={(val) => updateSecondaryTypography({ textColor: val || '#666666' })}
              />
            </FormRow>
          </SettingsSection>

          {/* Header Style */}
          <SettingsSection title="Header Style" icon={<PaletteIcon />} defaultOpen={false}>
            <FormRow label="Background Color">
              <ColorInput
                label="Header background"
                value={settings.headerStyle.backgroundColor}
                onChange={(val) => updateHeaderStyle({ backgroundColor: val || '#1a2642' })}
              />
            </FormRow>

            <Toggle
              checked={settings.headerStyle.showGradient}
              onChange={(checked) => updateHeaderStyle({ showGradient: checked })}
              label="Use Gradient"
              description="Apply a gradient effect to the header"
            />

            {settings.headerStyle.showGradient && (
              <FormRow label="Gradient End Color">
                <ColorInput
                  label="Gradient end color"
                  value={settings.headerStyle.gradientEnd}
                  onChange={(val) => updateHeaderStyle({ gradientEnd: val || '#131b2e' })}
                />
              </FormRow>
            )}

            <FormRow label="Text Color">
              <ColorInput
                label="Header text color"
                value={settings.headerStyle.textColor}
                onChange={(val) => updateHeaderStyle({ textColor: val || '#f1f5f9' })}
              />
            </FormRow>
          </SettingsSection>

          {/* Picture Header */}
          <SettingsSection title="Picture Header" icon={<ImageIcon />} defaultOpen={false}>
            <Toggle
              checked={settings.pictureHeader.enabled}
              onChange={(checked) => updatePictureHeader({ enabled: checked })}
              label="Enable Picture Header"
              description="Show an image at the top of the calendar"
            />

            {settings.pictureHeader.enabled && (
              <>
                <FormRow label="Image">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 text-sm bg-[var(--gold-primary)] text-[var(--bg-deep)] rounded-lg hover:bg-[var(--gold-light)] transition-colors font-medium"
                    >
                      {settings.pictureHeader.imageData ? 'Change Image' : 'Upload Image'}
                    </button>
                    {settings.pictureHeader.imageData && (
                      <>
                        <button
                          onClick={() => {
                            setTempImageData(settings.pictureHeader.imageData);
                            setShowImageCropper(true);
                          }}
                          className="px-4 py-2 text-sm border border-[var(--gold-primary)] text-[var(--gold-primary)] rounded-lg hover:bg-[var(--gold-primary)]/10 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => updatePictureHeader({ imageData: '', enabled: false })}
                          className="px-4 py-2 text-sm text-red-400 hover:text-red-300 transition-colors"
                        >
                          Remove
                        </button>
                      </>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                  {settings.pictureHeader.imageData && (
                    <div className="mt-3 rounded-lg overflow-hidden border border-[var(--border-subtle)]">
                      <img
                        src={settings.pictureHeader.imageData}
                        alt="Preview"
                        className="w-full h-24 object-cover"
                      />
                    </div>
                  )}
                </FormRow>

                <FormRow label="Height">
                  <ButtonGroup
                    options={['small', 'medium', 'large', 'xlarge'] as const}
                    value={settings.pictureHeader.height}
                    onChange={(val) => updatePictureHeader({ height: val })}
                    labels={{ small: 'Small', medium: 'Medium', large: 'Large', xlarge: 'X-Large' }}
                  />
                </FormRow>

                <FormRow label="Fit Mode">
                  <ButtonGroup
                    options={['cover', 'contain', 'fill'] as const}
                    value={settings.pictureHeader.fit}
                    onChange={(val) => updatePictureHeader({ fit: val })}
                    labels={{ cover: 'Cover', contain: 'Contain', fill: 'Fill' }}
                  />
                </FormRow>
              </>
            )}
          </SettingsSection>
        </div>

        {/* Footer */}
        <div className="settings-footer">
          <button
            onClick={() => {
              if (window.confirm('Reset all settings to defaults? This cannot be undone.')) {
                resetSettings();
              }
            }}
            className="reset-button"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset to Defaults
          </button>
        </div>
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
