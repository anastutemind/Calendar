import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import type { CalendarType, HeaderDateFormat, HijriAdjustment, LanguageOption, MoonIconStyle, PanchangAdjustment, WeekdayColors } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { formatCoordinates } from '../../utils/locations';
import { PlaceChooser } from '../PlaceChooser';
import { ALL_CALENDARS } from '../../utils/settings';
import { ImageCropperModal } from '../ImageCropper';
import { MoonIcon } from '../Calendar/MoonIcon';
import { useEvents } from '../../context/EventsContext';
import { hasCalendar, hasWidgets } from '../../native';
import { skyOf } from '../../designs/words';
import { clock, sunAltitude } from '../../utils/astro';
import { addDays } from '../../utils/hijriCalendar';
import { dayNumberOf, describeDay } from '../../utils/monthView';
import { getMoonPhase } from '../../utils/moonPhase';
import { weekdayNames } from '../../utils/numberSystems';
import { softColor } from '../../utils/softColor';
import { readsAt } from '../../utils/widgetData';
import { ButtonGroup, Choice, ColorPicker, FormRow, Icon, NumberInput, Stepped, ThemeButton, Toggle } from '../ui';
import { CalendarStage } from '../../designs/CalendarStage';
import { DesignPage } from '../../designs/DesignPage';
import { DESIGN_NAME } from '../../designs/palettes';
import { FontsPage } from './FontsPage';
import { SoundsPage } from './SoundsPage';
import { AlertsPage } from './AlertsPage';
import { AlertScene } from '../../designs/AlertScenes';
import { PlaceScene } from '../../designs/PlaceScenes';
import { StoneAlerts, StonePlace } from '../../designs/BigStone';
import { HolidaysPage } from './HolidaysPage';
import { LOOKS, PAGES, type SettingsPage } from './pages';
import { GooglePage } from './GooglePage';
import { PrintPage } from './PrintPage';
import { WidgetsPage } from './WidgetsPage';
import { Hub, Lettering, Movements, PolicyLink } from '../../designs/Hub';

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
export function SettingsView({ page, onPage, onNear, phone = false }: { page: SettingsPage | null; onPage: (p: SettingsPage | null) => void; /** Brings the month in view up to the whole screen. */ onNear?: () => void; phone?: boolean }) {
  const { settings, updateSettings, resetSettings } = useSettings();
  const { events, google } = useEvents();
  const today = useMemo(() => describeDay(new Date(), [], settings), [settings]);
  if (page) {
    // The options of these pages scroll by themselves, and the month stays in sight: above them, or beside them on a screen that lies on its side.
    const looks = phone && LOOKS.includes(page), looking = looks && !!onNear;
    return (
      <div className={`settings ${looking ? 'looking' : ''}`}>
        <div className="page-head">
          <button type="button" className="round" onClick={() => onPage(null)} aria-label="Back to settings"><Icon name="back" /></button>
          <h2>{PAGES[page].title}</h2>
          {phone && <ThemeButton />}
        </div>
        {looks ? <>{looking && <button type="button" className="look-slot" onClick={onNear} aria-label="See the calendar larger"><i aria-hidden /></button>}<div className="look-body"><Page page={page} phone /></div></> : <Page page={page} phone={phone} />}
      </div>
    );
  }

  const standing = (c: CalendarType) => (c === settings.primaryCalendar ? 'Main' : settings.enabledCalendars.includes(c) ? 'Alongside' : 'Hidden');
  const language = (c: CalendarType) => (settings.englishOnly ? '' : `, ${LANGUAGE_LABEL[settings[`${c}Settings`].language]}`);
  const holidays = events.filter((e) => e.holiday && !e.google).length;
  const now: Partial<Record<SettingsPage, string>> = {
    design: DESIGN_NAME[settings.design].name,
    fonts: phone ? 'Panchang, Urdu, English' : 'Panchang, Urdu and English',
    sounds: settings.sounds.on ? (Object.values(settings.sounds).every(Boolean) ? 'All on' : 'Some on') : 'Sounds off',
    gregorian: `${standing('gregorian')}${language('gregorian')}`,
    hijri: `${standing('hijri')}${language('hijri')}${settings.hijriAdjustment ? `, ${signed(settings.hijriAdjustment)} days` : ''}`,
    panchang: `${standing('panchang')}${language('panchang')}${settings.panchangAdjustment ? `, ${signed(settings.panchangAdjustment)} days` : ''}`,
    look: phone ? 'Colours and moon' : `Colours, moon and ${settings.cellShape} days`,
    place: settings.userLocation.name,
    holidays: holidays ? `${holidays} added` : 'None added yet',
    alerts: phone ? 'Notifications, alarms' : 'Notifications and alarms',
    google: !google.sync.on ? 'Off' : !google.allowed ? 'Needs to be allowed again' : `On, ${google.sync.shown.length === 1 ? '1 calendar' : `${google.sync.shown.length} calendars`}`,
    save: phone ? 'A month or the year' : 'One month or the whole year',
    widgets: 'A design for each',
  };
  const list = (pages: SettingsPage[]) => (
    <div className="settings-list">
      {pages.map((p) => (
        <button key={p} type="button" onClick={() => onPage(p)}>
          {p === 'gregorian' || p === 'hijri' || p === 'panchang' ? <i className={`calendar-chip ${p} ${standing(p) === 'Hidden' ? 'off' : ''}`} aria-hidden>{dayNumberOf(today, p, settings[`${p}Settings`].language)}</i> : <Icon name={PAGES[p].icon} size={20} />}
          <span className="min-w-0 flex-1"><span>{PAGES[p].title}</span>{now[p] && <small>{now[p]}</small>}</span>
          <Icon name="next" size={16} />
        </button>
      ))}
    </div>
  );
  const reset = () => { if (window.confirm('Put every setting back to how it came? Your events stay.')) resetSettings(); };
  const english = <Toggle checked={settings.englishOnly} onChange={(englishOnly) => updateSettings({ englishOnly })} label="Everything in English" description="English month names and 0 to 9 in every calendar" />;
  return (
    <div className="settings">
      {phone && <div className="page-head"><h2>Settings</h2><ThemeButton /></div>}
      {phone ? <><CalendarStage onPage={onPage} /><Hub pages={[...(hasCalendar() ? ['google' as const] : []), 'design', 'fonts', 'sounds', 'place', 'look', 'holidays', 'alerts', 'save', ...(hasWidgets() ? ['widgets' as const] : [])]} now={now} onPage={onPage} onReset={reset} /></> : <section><h3>Calendars</h3>{list(['gregorian', 'hijri', 'panchang'])}{english}</section>}
      {!phone && <>
        <section><h3>Look and place</h3>{list(['design', 'fonts', 'look', 'picture', 'place'])}</section>
        <section><h3>Events and printing</h3>{list([...(hasCalendar() ? ['google' as const] : []), 'holidays', 'alerts', 'save', ...(hasWidgets() ? ['widgets' as const] : [])])}</section>
      </>}
      {!phone && <><button type="button" className="reset" onClick={reset}>Reset all settings</button><PolicyLink /></>}
    </div>
  );
}

function Page({ page, phone }: { page: SettingsPage; phone: boolean }) {
  const { design } = useSettings().settings, stones = design === 'marble';
  switch (page) {
    case 'gregorian': case 'hijri': case 'panchang': return <OneCalendar calendar={page} phone={phone} />;
    case 'design': return <DesignPage />;
    case 'fonts': return phone ? <Lettering /> : <FontsPage />;
    case 'sounds': return phone ? <Movements /> : <SoundsPage />;
    case 'look': return <LookPage phone={phone} />;
    case 'place': return !phone ? <PlacePage /> : stones ? <StonePlace /> : <PlaceScene design={design} />;
    case 'alerts': return !phone ? <AlertsPage /> : stones ? <StoneAlerts /> : <AlertScene design={design} />;
    case 'holidays': return <HolidaysPage phone={phone} />;
    case 'picture': return <PicturePage />;
    case 'google': return <GooglePage />;
    case 'save': return <PrintPage />;
    case 'widgets': return <WidgetsPage />;
  }
}

type Column = keyof WeekdayColors;
const COLUMN: Record<Column, string> = { default: 'every day', friday: 'Fridays', saturday: 'Saturdays', sunday: 'Sundays' };
const columnOf = (weekday: number): Column => (weekday === 5 ? 'friday' : weekday === 6 ? 'saturday' : weekday === 0 ? 'sunday' : 'default');

/** How the month looks. This week stands at the top as a sample: a day tapped there is the one being coloured. */
function LookPage({ phone }: { phone: boolean }) {
  const { settings, updateSettings, updateWeekdayColors, updateWeekdayHeader, updateHeaderTypography } = useSettings();
  const [column, setColumn] = useState<Column>('default');
  const { weekdayColors, theme, primaryCalendar: main, userLocation: place } = settings, own = settings[`${main}Settings`];
  const week = useMemo(() => {
    const now = new Date(), first = addDays(now, -((now.getDay() - settings.firstDayOfWeek + 7) % 7));
    return Array.from({ length: 7 }, (_, i) => describeDay(addDays(first, i), [], settings));
  }, [settings]);
  const moon = getMoonPhase(week[3].date, place);
  // Only Dark matter draws the moon as a ring.
  const everyMoon = phone && settings.design === 'matter';
  // Stones and the water have the one shape.
  const shaped = !phone || (settings.design !== 'marble' && settings.design !== 'tide');
  const drawn = (style: MoonIconStyle) => <MoonIcon phase={moon.phase} angle={moon.angle} style={style} size={26} south={place.latitude < 0} />;
  return (<>
    <div className="settings-card">
      <FormRow label="Colour of the dates" hint="Tap a day in this week, then a colour. Your holidays always stay red.">
        <div className="sample-week">
          {week.map((d) => {
            const c = columnOf(d.dayOfWeek), m = getMoonPhase(d.date, place), color = softColor(weekdayColors[c] || weekdayColors.default || own.textColor, theme) || undefined;
            const back = settings.weekdayColorMode === 'grid' && !phone && color;
            return (
              <button key={d.dayOfWeek} type="button" aria-pressed={c === column || (column === 'default' && !weekdayColors[c])} aria-label={`Colour ${COLUMN[c]}`} onClick={() => setColumn(c)}>
                <small>{weekdayNames.english.short[d.dayOfWeek]}</small>
                <MoonIcon phase={m.phase} angle={m.angle} style={settings.moonIconStyle} size={18} south={place.latitude < 0} />
                <b className={own.language} style={back ? { background: `color-mix(in srgb, ${color} 24%, transparent)` } : { color }}>{dayNumberOf(d, main, own.language)}</b>
              </button>
            );
          })}
        </div>
        <p className="now-colouring">Colouring <b>{COLUMN[column]}</b>{column !== 'default' && <button type="button" onClick={() => setColumn('default')}>Colour every day</button>}</p>
        <ColorPicker key={column} label={`Colour for ${COLUMN[column]}`} value={weekdayColors[column] ?? ''} onChange={(v) => updateWeekdayColors({ [column]: v })}
          plain={column === 'default' ? 'Follow the theme' : 'Same as every day'} shown={(c) => softColor(c, theme)} />
        {!phone && <ButtonGroup label="Colour how" options={['text', 'grid'] as const} value={settings.weekdayColorMode} onChange={(weekdayColorMode) => updateSettings({ weekdayColorMode })} labels={{ text: 'Colour the numbers', grid: 'Colour the background' }} />}
      </FormRow>
    </div>
    <div className="settings-card">
      <FormRow label="Moon">
        <Choice<MoonIconStyle> label="Moon" value={settings.moonIconStyle} onChange={(moonIconStyle) => updateSettings({ moonIconStyle })}
          options={[{ value: 'realistic', name: 'Realistic', picture: drawn('realistic') }, { value: 'bw', name: 'Outline', picture: drawn('bw') }, { value: 'emoji', name: 'Emoji', picture: drawn('emoji') }]} />
        {everyMoon && <Toggle checked={settings.moonRing} onChange={(moonRing) => updateSettings({ moonRing })} label="A moon for every date" description="Without it, only the new, half and full moons show" />}
      </FormRow>
      <FormRow label={shaped ? 'Shape of each day' : 'In each day'} hint={phone && shaped ? 'Tall days give the other calendars more room.' : undefined}>
        {shaped && <Choice label="Shape of each day" value={settings.cellShape} onChange={(cellShape) => updateSettings({ cellShape })}
          options={[{ value: 'square', name: 'Square', picture: <i className="shape" /> }, { value: 'tall', name: 'Tall', picture: <i className="shape tall" /> }]} />}
        <Toggle checked={settings.fadePast} onChange={(fadePast) => updateSettings({ fadePast })} label="Grey out past dates" description="Days that are over fade back" />
        {(!phone || settings.design === 'matter') && <Toggle checked={settings.gridLines} onChange={(gridLines) => updateSettings({ gridLines })} label="Grid lines" description="Thin lines between the days, like a table" />}
        <Toggle checked={settings.dayTimes} onChange={(dayTimes) => updateSettings({ dayTimes })} label={phone && ['marble', 'tide', 'poster'].includes(settings.design) ? 'Rise and set times of the chosen day' : phone ? 'Rise and set times in each day' : 'Moonrise and moonset in each day'}
          description={phone ? (['marble', 'tide', 'poster'].includes(settings.design) ? 'Of the sun and the moon, with the day under the month' : 'Sunrise, sunset, moonrise and moonset. The month gets taller') : undefined} />
      </FormRow>
      <FormRow label="Week starts on">
        <ButtonGroup options={['6', '0', '1'] as const} value={String(settings.firstDayOfWeek) as '0' | '1' | '6'} onChange={(v) => updateSettings({ firstDayOfWeek: Number(v) as 0 | 1 | 6 })} labels={{ 0: 'Sunday', 1: 'Monday', 6: 'Saturday' }} />
      </FormRow>
      {!phone && (<>
        <FormRow label="Weeks run"><ButtonGroup options={['horizontal', 'vertical'] as const} value={settings.layout} onChange={(layout) => updateSettings({ layout })} labels={{ horizontal: 'Across', vertical: 'Down' }} /></FormRow>
        <Toggle checked={settings.showSunTimes} onChange={(showSunTimes) => updateSettings({ showSunTimes })} label="Sunrise and sunset in each day" />
      </>)}
    </div>
    {!phone && (
      <div className="settings-card">
        <FormRow label="Weekday names">
          <ButtonGroup options={['short-cap', 'short-upper', 'full-cap', 'full-upper'] as const} value={settings.weekdayHeader.format} onChange={(format) => updateWeekdayHeader({ format })}
            labels={{ 'short-cap': 'Sun', 'short-upper': 'SUN', 'full-cap': 'Sunday', 'full-upper': 'SUNDAY' }} />
        </FormRow>
        <FormRow label="Size of the names"><NumberInput label="Size of the weekday names" value={settings.weekdayHeader.fontSize} onChange={(fontSize) => updateWeekdayHeader({ fontSize })} min={10} max={72} /></FormRow>
        <FormRow label="Weight of the names"><ButtonGroup options={WEIGHTS} value={settings.weekdayHeader.fontWeight} onChange={(fontWeight) => updateWeekdayHeader({ fontWeight })} labels={WEIGHT_LABEL} /></FormRow>
        <FormRow label="Size of the month title"><NumberInput label="Size of the month title" value={settings.headerTypography.fontSize} onChange={(fontSize) => updateHeaderTypography({ fontSize })} min={14} max={48} /></FormRow>
        <FormRow label="Weight of the month title"><ButtonGroup options={WEIGHTS} value={settings.headerTypography.fontWeight} onChange={(fontWeight) => updateHeaderTypography({ fontWeight })} labels={WEIGHT_LABEL} /></FormRow>
      </div>
    )}
  </>);
}

/** Everything about one calendar: whether it shows, how it reads and how it counts. */
function OneCalendar({ calendar, phone }: { calendar: CalendarType; phone: boolean }) {
  const { settings, updateSettings, updateCalendarSettings, setMain, setBeside } = useSettings();
  const own = settings[`${calendar}Settings`], main = settings.primaryCalendar === calendar;
  const place = main ? 'main' : settings.enabledCalendars.includes(calendar) ? 'beside' : 'hidden';
  const reads = useMemo(() => readsAt(new Date(), calendar, settings), [calendar, settings]);
  const moved = (n: number) => (n === 0 ? 'Not moved' : `${signed(n)} ${Math.abs(n) === 1 ? 'day' : 'days'}`);
  return (<>
    <div className={`reads-now ${calendar}`}><small>Now reads</small><b className={own.language}>{reads.number} {reads.month}</b><small>{ABOUT[calendar]}</small></div>
    <div className="settings-card">
      <FormRow label="On the month" hint={main ? 'The main calendar makes the grid. To hide this one, make another calendar the main one first.' : undefined}>
        <ButtonGroup label="On the month" options={['main', 'beside', 'hidden'] as const} value={place} off={main ? ['beside', 'hidden'] : []} labels={{ main: 'Main', beside: 'Alongside', hidden: 'Hidden' }}
          onChange={(to) => (to === 'main' ? setMain(calendar) : setBeside(calendar, to === 'beside'))} />
      </FormRow>
      {phone && <Toggle checked={settings.quickCalendars.includes(calendar)} label="Quick button in the month chooser" description="Tap the month’s name to find it. With all three off, the row goes away"
        onChange={(on) => updateSettings({ quickCalendars: ALL_CALENDARS.filter((x) => (x === calendar ? on : settings.quickCalendars.includes(x))) })} />}
    </div>
    <div className="settings-card">
      {settings.englishOnly
        ? <div className="form-row"><p className="form-label">Language</p><p className="form-hint">English, because “Everything in English” is on.</p><button type="button" className="plain-button !px-0" onClick={() => updateSettings({ englishOnly: false })}>Turn that off</button></div>
        : <FormRow label="Language"><ButtonGroup options={LANGUAGES[calendar]} value={own.language} onChange={(language) => updateCalendarSettings(calendar, { language })} labels={LANGUAGE_LABEL} /></FormRow>}
      {calendar === 'hijri' && (<>
        <FormRow label="A month begins" hint={settings.hijriRule === 'local' ? `When the new moon can be seen by eye from ${settings.userLocation.name}` : 'By the printed Saudi calendar'}>
          <ButtonGroup options={['local', 'umalqura'] as const} value={settings.hijriRule} onChange={(hijriRule) => updateSettings({ hijriRule })} labels={{ local: 'Local moon', umalqura: 'Umm al-Qura' }} />
        </FormRow>
        <FormRow label="Move the dates" hint="If your area announced a different day">
          <Stepped label="Move the dates" value={settings.hijriAdjustment} min={-3} max={3} text={moved(settings.hijriAdjustment)} onChange={(n) => updateSettings({ hijriAdjustment: n as HijriAdjustment })} />
        </FormRow>
      </>)}
      {calendar === 'panchang' && (<>
        <FormRow label="A month ends at" hint={settings.monthSystem === 'purnimanta' ? 'Purnimanta, used in the north' : 'Amanta, used in the south and west'}>
          <ButtonGroup options={['purnimanta', 'amanta'] as const} value={settings.monthSystem} onChange={(monthSystem) => updateSettings({ monthSystem })} labels={{ purnimanta: 'Full moon', amanta: 'New moon' }} />
        </FormRow>
        <FormRow label="Move the lunar day" hint="If your printed panchang differs">
          <Stepped label="Move the lunar day" value={settings.panchangAdjustment} min={-2} max={2} text={moved(settings.panchangAdjustment)} onChange={(n) => updateSettings({ panchangAdjustment: n as PanchangAdjustment })} />
        </FormRow>
      </>)}
      <FormRow label="Month title"><ButtonGroup label="Month title" options={FORMATS.filter((x) => x !== 'short' || calendar === 'gregorian')} value={calendar !== 'gregorian' && own.headerFormat === 'short' ? 'full' : own.headerFormat} onChange={(headerFormat) => updateCalendarSettings(calendar, { headerFormat })} labels={FORMAT_LABEL[calendar]} /></FormRow>
    </div>
    <div className="settings-card">
      <FormRow label="Colour of its dates" hint="When this is the main calendar. Colours for weekdays come first.">
        <ColorPicker label="Colour of its dates" value={own.textColor} onChange={(textColor) => updateCalendarSettings(calendar, { textColor })} plain="Follow the theme" shown={(c) => softColor(c, settings.theme)} />
      </FormRow>
      {!phone && (<>
        <FormRow label="Size of the dates" hint="When this is the main calendar"><NumberInput label="Size of the dates" value={own.fontSize} onChange={(fontSize) => updateCalendarSettings(calendar, { fontSize })} min={16} max={64} /></FormRow>
        <FormRow label="Weight"><ButtonGroup options={WEIGHTS} value={own.fontWeight} onChange={(fontWeight) => updateCalendarSettings(calendar, { fontWeight })} labels={WEIGHT_LABEL} /></FormRow>
      </>)}
    </div>
  </>);
}

/** The sun's way over the chosen place today, with the place itself under it. */
function PlacePage() {
  const { settings } = useSettings(), { name, latitude, longitude } = settings.userLocation;
  const { sun } = useMemo(() => skyOf(new Date(), settings), [settings]), high = Math.max(0, Math.sin((sunAltitude(sun.noon, settings.userLocation) * Math.PI) / 180));
  const [opened] = useState(() => Date.now()), now = sunAltitude(opened, settings.userLocation);
  const k = sun.sunrise !== null && sun.sunset !== null ? (opened - sun.sunrise) / (sun.sunset - sun.sunrise) : -1, a = Math.PI * (1 - k), tall = 30 + 100 * high;
  return (<>
    <div className="place-now">
      <svg viewBox="0 0 380 190" preserveAspectRatio="xMidYMax slice" aria-hidden><path d={`M40 150A150 ${tall} 0 0 1 340 150`} /><rect y="150" width="380" height="40" />{k >= 0 && k <= 1 && <circle cx={190 + 150 * Math.cos(a)} cy={150 - tall * Math.sin(a)} r="13" />}</svg>
      <p><Icon name="place" size={24} /><b>{name}</b><small>{now > 0 ? `The sun is ${Math.round(now)}° up` : 'The sun is down'}, {Math.round(sunAltitude(sun.noon, settings.userLocation))}° at noon</small></p>
      <span><i>{clock(sun.sunrise, settings.userLocation)}</i><i>{clock(sun.sunset, settings.userLocation)}</i></span>
    </div>
    <div className="settings-card">
      <p className="form-hint mb-3">{formatCoordinates(latitude, longitude)}. Sun, moon, Hijri and Panchang are all worked out for here.</p>
      <PlaceChooser />
      <p className="form-hint mt-3">2,500 Indian towns and the main cities of every country, all kept in the app. Indian places from GeoNames, CC BY 4.0.</p>
    </div>
  </>);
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
