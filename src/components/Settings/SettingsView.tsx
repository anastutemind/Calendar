import { useRef, useState, type ChangeEvent } from 'react';
import type { CalendarType, HeaderDateFormat, HijriAdjustment, LanguageOption, PanchangAdjustment } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { CALENDAR_LABEL } from '../../utils/labels';
import { DEFAULT_LOCATION, formatCoordinates, searchLocations, typedCoordinates } from '../../utils/locations';
import { ALL_CALENDARS } from '../../utils/settings';
import { ImageCropperModal } from '../ImageCropper';
import { ButtonGroup, ColorInput, FormRow, Icon, NumberInput, Select, ThemeButton, Toggle } from '../ui';
import { AlertsPage } from './AlertsPage';
import { HolidaysPage } from './HolidaysPage';
import { PAGES, type SettingsPage } from './pages';
import { SavePanel } from './SavePanel';

const WEIGHTS = ['light', 'normal', 'semibold', 'bold'] as const;
const WEIGHT_LABEL = { light: 'Light', normal: 'Regular', semibold: 'Semi-bold', bold: 'Bold' };
const LANGUAGE_LABEL: Record<LanguageOption, string> = { english: 'English', arabic: 'العربية', urdu: 'اردو', hindi: 'हिन्दी' };
const LANGUAGES: Record<CalendarType, readonly LanguageOption[]> = {
  gregorian: ['english', 'urdu', 'hindi'], hijri: ['english', 'arabic', 'urdu'], panchang: ['english', 'hindi'],
};
const ABOUT: Record<CalendarType, string> = {
  gregorian: 'Changes at midnight', hijri: 'Changes at sunset, months by the moon', panchang: 'Changes with the lunar day',
};
const FORMATS = ['full', 'short', 'short-year', 'month-only', 'numeric'] as const;
const FORMAT_LABEL: Record<CalendarType, Record<HeaderDateFormat, string>> = {
  gregorian: { full: 'January 2026', short: 'Jan 2026', 'short-year': 'Jan 26', 'month-only': 'January', numeric: '01 2026' },
  hijri: { full: 'Muharram 1448', short: 'Muharram 1448', 'short-year': 'Muharram 48', 'month-only': 'Muharram', numeric: '01 1448' },
  panchang: { full: 'Pausha 2083', short: 'Pausha 2083', 'short-year': 'Pausha 83', 'month-only': 'Pausha', numeric: '10 2083' },
};
const signed = (n: number) => (n > 0 ? `+${n}` : String(n));

/** Settings as a short list of pages, one subject each. The parent holds which page is open, so Back works. */
export function SettingsView({ page, onPage, phone = false }: { page: SettingsPage | null; onPage: (p: SettingsPage | null) => void; phone?: boolean }) {
  const { settings, updateSettings, resetSettings } = useSettings();
  if (page) {
    return (
      <div className="settings">
        <div className="page-head">
          <button type="button" className="round" onClick={() => onPage(null)} aria-label="Back to settings"><Icon name="back" /></button>
          <h2>{PAGES[page].title}</h2>
          {phone && <ThemeButton />}
        </div>
        <Page page={page} phone={phone} />
      </div>
    );
  }

  const others = settings.enabledCalendars.filter((c) => c !== settings.primaryCalendar).map((c) => CALENDAR_LABEL[c]);
  const now: Partial<Record<SettingsPage, string>> = {
    calendars: `${CALENDAR_LABEL[settings.primaryCalendar]}${others.length ? ` with ${others.join(' and ')}` : ' only'}`,
    gregorian: LANGUAGE_LABEL[settings.gregorianSettings.language],
    hijri: `${LANGUAGE_LABEL[settings.hijriSettings.language]}, ${settings.hijriRule === 'local' ? 'local moon' : 'Umm al-Qura'}${settings.hijriAdjustment ? `, ${signed(settings.hijriAdjustment)} days` : ''}`,
    panchang: `${LANGUAGE_LABEL[settings.panchangSettings.language]}, ${settings.monthSystem === 'amanta' ? 'Amanta' : 'Purnimanta'}`,
    look: `${settings.cellShape === 'square' ? 'Square' : 'Tall'} days`,
    week: `Starts on ${{ 0: 'Sunday', 1: 'Monday', 6: 'Saturday' }[settings.firstDayOfWeek]}`,
    place: settings.userLocation.name,
  };
  const groups: { name: string; pages: SettingsPage[] }[] = [
    { name: 'Calendars', pages: ['calendars', 'gregorian', 'hijri', 'panchang'] },
    { name: 'Look', pages: phone ? ['look', 'week'] : ['look', 'week', 'title', 'picture'] },
    { name: 'Place and days', pages: ['place', 'holidays', 'alerts'] },
    { name: 'Share', pages: ['save'] },
  ];
  return (
    <div className="settings">
      {phone && <div className="page-head"><h2>Settings</h2><ThemeButton /></div>}
      <ButtonGroup options={['light', 'dark'] as const} value={settings.theme} onChange={(theme) => updateSettings({ theme })} labels={{ light: 'Light', dark: 'Dark' }} />
      {groups.map((g) => (
        <section key={g.name}>
          <h3>{g.name}</h3>
          <div className="settings-list">
            {g.pages.map((p) => (
              <button key={p} type="button" onClick={() => onPage(p)}>
                <Icon name={PAGES[p].icon} size={20} />
                <span className="min-w-0 flex-1"><span>{PAGES[p].title}</span>{now[p] && <small>{now[p]}</small>}</span>
                <Icon name="next" size={16} />
              </button>
            ))}
          </div>
        </section>
      ))}
      <button type="button" className="reset" onClick={() => { if (window.confirm('Put every setting back to how it came? Your events stay.')) resetSettings(); }}>Reset all settings</button>
    </div>
  );
}

function Page({ page, phone }: { page: SettingsPage; phone: boolean }) {
  const { settings, updateSettings, updateWeekdayColors, updateWeekdayHeader, updateHeaderTypography } = useSettings();
  switch (page) {
    case 'calendars': return <CalendarsPage phone={phone} />;
    case 'gregorian': case 'hijri': case 'panchang': return <OneCalendar calendar={page} phone={phone} />;
    case 'place': return <PlacePage />;
    case 'alerts': return <AlertsPage />;
    case 'holidays': return <HolidaysPage />;
    case 'picture': return <PicturePage />;
    case 'save': return <SavePanel />;
    case 'look': return (
      <div className="settings-card">
        <FormRow label="Theme"><ButtonGroup options={['light', 'dark'] as const} value={settings.theme} onChange={(theme) => updateSettings({ theme })} labels={{ light: 'Light', dark: 'Dark' }} /></FormRow>
        <FormRow label="Shape of each day" hint={phone ? 'Square leaves room below for the day you tap. Tall fills the screen with the month.' : undefined}>
          <ButtonGroup options={['tall', 'square'] as const} value={settings.cellShape} onChange={(cellShape) => updateSettings({ cellShape })} labels={{ tall: 'Tall', square: 'Square' }} />
        </FormRow>
        {!phone && (
          <FormRow label="Weeks run">
            <ButtonGroup options={['horizontal', 'vertical'] as const} value={settings.layout} onChange={(layout) => updateSettings({ layout })} labels={{ horizontal: 'Across', vertical: 'Down' }} />
          </FormRow>
        )}
        <FormRow label="Moon">
          <ButtonGroup options={['realistic', 'bw', 'emoji'] as const} value={settings.moonIconStyle} onChange={(moonIconStyle) => updateSettings({ moonIconStyle })} labels={{ realistic: 'Realistic', bw: 'Outline', emoji: 'Emoji' }} />
        </FormRow>
        {!phone && <Toggle checked={settings.showSunTimes} onChange={(showSunTimes) => updateSettings({ showSunTimes })} label="Sunrise and sunset in each day" />}
      </div>
    );
    case 'week': return (
      <div className="settings-card">
        <FormRow label="Week starts on">
          <ButtonGroup options={['0', '1', '6'] as const} value={String(settings.firstDayOfWeek) as '0' | '1' | '6'} onChange={(v) => updateSettings({ firstDayOfWeek: Number(v) as 0 | 1 | 6 })} labels={{ 0: 'Sunday', 1: 'Monday', 6: 'Saturday' }} />
        </FormRow>
        <FormRow label="Colours" hint="For the date numbers in that column. Holidays of your own stay red. Strong colours are softened to suit the theme.">
          <ColorInput label="Every day" value={settings.weekdayColors.default} onChange={(v) => updateWeekdayColors({ default: v })} />
          <ColorInput label="Friday" value={settings.weekdayColors.friday} onChange={(v) => updateWeekdayColors({ friday: v })} />
          <ColorInput label="Saturday" value={settings.weekdayColors.saturday} onChange={(v) => updateWeekdayColors({ saturday: v })} />
          <ColorInput label="Sunday" value={settings.weekdayColors.sunday} onChange={(v) => updateWeekdayColors({ sunday: v })} />
        </FormRow>
        {!phone && (<>
          <FormRow label="Colour how">
            <ButtonGroup options={['text', 'grid'] as const} value={settings.weekdayColorMode} onChange={(weekdayColorMode) => updateSettings({ weekdayColorMode })} labels={{ text: 'The numbers', grid: 'The background' }} />
          </FormRow>
          <FormRow label="Weekday names">
            <ButtonGroup options={['short-cap', 'short-upper', 'full-cap', 'full-upper'] as const} value={settings.weekdayHeader.format} onChange={(format) => updateWeekdayHeader({ format })}
              labels={{ 'short-cap': 'Sun', 'short-upper': 'SUN', 'full-cap': 'Sunday', 'full-upper': 'SUNDAY' }} />
          </FormRow>
          <FormRow label="Size of the names"><NumberInput label="Size of the weekday names" value={settings.weekdayHeader.fontSize} onChange={(fontSize) => updateWeekdayHeader({ fontSize })} min={10} max={72} /></FormRow>
          <FormRow label="Weight of the names"><ButtonGroup options={WEIGHTS} value={settings.weekdayHeader.fontWeight} onChange={(fontWeight) => updateWeekdayHeader({ fontWeight })} labels={WEIGHT_LABEL} /></FormRow>
        </>)}
      </div>
    );
    case 'title': return (
      <div className="settings-card">
        <FormRow label="Size"><NumberInput label="Size of the month title" value={settings.headerTypography.fontSize} onChange={(fontSize) => updateHeaderTypography({ fontSize })} min={14} max={48} /></FormRow>
        <FormRow label="Weight"><ButtonGroup options={WEIGHTS} value={settings.headerTypography.fontWeight} onChange={(fontWeight) => updateHeaderTypography({ fontWeight })} labels={WEIGHT_LABEL} /></FormRow>
      </div>
    );
  }
}

function CalendarsPage({ phone }: { phone: boolean }) {
  const { settings, updateSettings, setMain, setBeside } = useSettings();
  const main = settings.primaryCalendar;
  return (<>
    <div className="settings-card">
      <FormRow label="Main calendar" hint="Its months make the grid, and its dates are the large ones">
        <div className="calendar-choices" role="radiogroup" aria-label="Main calendar">
          {ALL_CALENDARS.map((c) => (
            <button key={c} type="button" role="radio" aria-checked={c === main} className={c} onClick={() => setMain(c)}>
              <span>{CALENDAR_LABEL[c]}</span><small>{ABOUT[c]}</small>
            </button>
          ))}
        </div>
      </FormRow>
    </div>
    <div className="settings-card">
      <p className="form-label">Shown alongside</p>
      <p className="form-hint">Turn on one, both or neither</p>
      {ALL_CALENDARS.filter((c) => c !== main).map((c) => (
        <Toggle key={c} checked={settings.enabledCalendars.includes(c)} onChange={(on) => setBeside(c, on)} label={<span className={`dot ${c}`}>{CALENDAR_LABEL[c]}</span>} description={ABOUT[c]} />
      ))}
    </div>
    {phone && (
      <div className="settings-card">
        <p className="form-label">Buttons on the month page</p>
        <p className="form-hint">Turn off the ones you never switch to. With all three off, the row goes and the month gets its space.</p>
        {ALL_CALENDARS.map((c) => (
          <Toggle key={c} checked={settings.quickCalendars.includes(c)} label={<span className={`dot ${c}`}>{CALENDAR_LABEL[c]}</span>}
            onChange={(on) => updateSettings({ quickCalendars: ALL_CALENDARS.filter((x) => (x === c ? on : settings.quickCalendars.includes(x))) })} />
        ))}
      </div>
    )}
    <div className="settings-card">
      <Toggle checked={settings.englishOnly} onChange={(englishOnly) => updateSettings({ englishOnly })} label="Everything in English" description="Month names and numbers in English letters and 0 to 9, for every calendar" />
    </div>
  </>);
}

function OneCalendar({ calendar, phone }: { calendar: CalendarType; phone: boolean }) {
  const { settings, updateSettings, updateCalendarSettings } = useSettings();
  const own = settings[`${calendar}Settings`];
  return (
    <div className="settings-card">
      {settings.englishOnly ? <FormRow label="Language" hint="“Everything in English” is on. Turn it off under Calendars to show to pick another."><span /></FormRow> : <FormRow label="Language"><ButtonGroup options={LANGUAGES[calendar]} value={own.language} onChange={(language) => updateCalendarSettings(calendar, { language })} labels={LANGUAGE_LABEL} /></FormRow>}
      {calendar === 'hijri' && (<>
        <FormRow label="A month begins" hint={settings.hijriRule === 'local' ? `When the new moon can be seen by eye from ${settings.userLocation.name}` : 'By the printed Saudi calendar'}>
          <ButtonGroup options={['local', 'umalqura'] as const} value={settings.hijriRule} onChange={(hijriRule) => updateSettings({ hijriRule })} labels={{ local: 'Local moon', umalqura: 'Umm al-Qura' }} />
        </FormRow>
        <FormRow label="Move the dates" hint="In days, if your area announced a different one">
          <ButtonGroup options={['-3', '-2', '-1', '0', '1', '2', '3'] as const} value={String(settings.hijriAdjustment) as '0'} onChange={(v) => updateSettings({ hijriAdjustment: Number(v) as HijriAdjustment })}
            labels={{ '-3': '-3', '-2': '-2', '-1': '-1', 0: '0', 1: '+1', 2: '+2', 3: '+3' }} />
        </FormRow>
      </>)}
      {calendar === 'panchang' && (<>
        <FormRow label="A month ends at" hint={settings.monthSystem === 'purnimanta' ? 'Purnimanta, used in the north' : 'Amanta, used in the south and west'}>
          <ButtonGroup options={['purnimanta', 'amanta'] as const} value={settings.monthSystem} onChange={(monthSystem) => updateSettings({ monthSystem })} labels={{ purnimanta: 'Full moon', amanta: 'New moon' }} />
        </FormRow>
        <FormRow label="Move the lunar day" hint="If your printed panchang differs">
          <ButtonGroup options={['-2', '-1', '0', '1', '2'] as const} value={String(settings.panchangAdjustment) as '0'} onChange={(v) => updateSettings({ panchangAdjustment: Number(v) as PanchangAdjustment })}
            labels={{ '-2': '-2', '-1': '-1', 0: '0', 1: '+1', 2: '+2' }} />
        </FormRow>
      </>)}
      <FormRow label="Month title"><Select label="Month title" value={own.headerFormat} onChange={(headerFormat) => updateCalendarSettings(calendar, { headerFormat })} options={FORMATS} labels={FORMAT_LABEL[calendar]} /></FormRow>
      {!phone && (<>
        <FormRow label="Size of the dates" hint="When this is the main calendar"><NumberInput label="Size of the dates" value={own.fontSize} onChange={(fontSize) => updateCalendarSettings(calendar, { fontSize })} min={16} max={64} /></FormRow>
        <FormRow label="Weight"><ButtonGroup options={WEIGHTS} value={own.fontWeight} onChange={(fontWeight) => updateCalendarSettings(calendar, { fontWeight })} labels={WEIGHT_LABEL} /></FormRow>
      </>)}
      <FormRow label="Colour"><ColorInput label="Dates" value={own.textColor} onChange={(textColor) => updateCalendarSettings(calendar, { textColor })} /></FormRow>
    </div>
  );
}

function PlacePage() {
  const { settings, updateLocation } = useSettings();
  const [typed, setTyped] = useState('');
  const found = typed.trim().length >= 2 ? [typedCoordinates(typed) ?? [], searchLocations(typed)].flat() : [];
  const { name, latitude, longitude } = settings.userLocation;
  return (
    <div className="settings-card">
      <p className="form-label">{name}</p>
      <p className="form-hint">{formatCoordinates(latitude, longitude)}. Sun, moon, Hijri and Panchang are all worked out for here.</p>
      <input className="field mt-3" type="search" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Find your city or town" aria-label="Find your city or town" />
      {typed.trim().length >= 2 && found.length === 0 && <p className="form-hint mt-3">No place by that name. Try the nearest town, or type its latitude and longitude, such as 15.49, 73.83.</p>}
      {found.length > 0 && (
        <div className="settings-list mt-3">
          {found.map((l) => (
            <button key={l.id} type="button" onClick={() => {
              updateLocation({ name: l.name, latitude: l.latitude, longitude: l.longitude, timezone: l.timezone, timezoneOffset: l.timezoneOffset });
              setTyped('');
            }}><span className="flex-1">{l.name}</span><small>{l.country}</small></button>
          ))}
        </div>
      )}
      {name !== DEFAULT_LOCATION.name && !typed && <button type="button" className="plain-button !px-0" onClick={() => updateLocation(DEFAULT_LOCATION)}>Back to New Delhi</button>}
      <p className="form-hint mt-3">2,500 Indian towns and the main cities of every country, all kept in the app. Indian places from GeoNames, CC BY 4.0.</p>
    </div>
  );
}

function PicturePage() {
  const { settings: { pictureHeader }, updatePictureHeader } = useSettings();
  const file = useRef<HTMLInputElement>(null);
  const [chosen, setChosen] = useState('');
  const read = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    e.target.value = '';
    if (!picked) return;
    const reader = new FileReader();
    reader.onloadend = () => setChosen(reader.result as string);
    reader.readAsDataURL(picked);
  };
  return (
    <div className="settings-card">
      <Toggle checked={pictureHeader.enabled} onChange={(enabled) => updatePictureHeader({ enabled })} label="Show a picture" />
      {pictureHeader.enabled && (<>
        <FormRow label="Picture">
          <div className="flex gap-2">
            <button type="button" className="main-button" onClick={() => file.current?.click()}>{pictureHeader.imageData ? 'Change' : 'Choose'}</button>
            {pictureHeader.imageData && <button type="button" className="plain-button" onClick={() => updatePictureHeader({ imageData: '', enabled: false })}>Remove</button>}
          </div>
          <input ref={file} type="file" accept="image/*" onChange={read} className="hidden" />
        </FormRow>
        <FormRow label="Height"><ButtonGroup options={['small', 'medium', 'large', 'xlarge'] as const} value={pictureHeader.height} onChange={(height) => updatePictureHeader({ height })} labels={{ small: 'Small', medium: 'Medium', large: 'Large', xlarge: 'Extra large' }} /></FormRow>
      </>)}
      <ImageCropperModal isOpen={chosen !== ''} imageSource={chosen} aspectRatio={16 / 9} onCancel={() => setChosen('')}
        onComplete={(imageData) => { updatePictureHeader({ imageData, enabled: true }); setChosen(''); }} />
    </div>
  );
}
