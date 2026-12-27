import { memo, useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from 'react';
import { useSettings } from '../context/SettingsContext';
import type { CalendarEvent, CalendarType, DayData, LanguageOption, Settings } from '../types';
import { dayNumberOf, keyDays, monthNameOf, pakshaName, spanTitle, startsMonth, toISODateString } from '../utils/monthView';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { setStatusIcons } from '../native';
import { weekdayNames } from '../utils/numberSystems';
import { getMoonPhase } from '../utils/moonPhase';
import { softColor } from '../utils/softColor';
import { weekdayColor, weekOrder } from '../utils/weekdays';
import { MonthPicker } from '../components/Calendar/MonthPicker';
import { CalendarSwitch } from '../components/Calendar/CalendarSwitch';
import { MonthLines } from '../components/Calendar/MonthLines';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { useMonth } from '../components/Calendar/useMonth';
import { DayDetails } from '../components/Day/DayDetails';
import { EventModal } from '../components/Events/EventModal';
import { EventsView } from '../components/Events/EventsView';
import { CalendarsPage, SettingsView } from '../components/Settings/SettingsView';
import type { SettingsPage } from '../components/Settings/pages';
import { Icon, ThemeButton } from '../components/ui';
import { Sky } from '../components/Sky';
import { DayGlance } from './DayGlance';

type Tab = 'month' | 'day' | 'events' | 'settings';
const TABS: Record<Tab, string> = { month: 'Month', day: 'Day', events: 'Events', settings: 'Settings' };

/**
 * Phone layout: four tabs along the bottom. The month stays in place underneath the others,
 * so it is where you left it when you come back, and can be saved from Settings.
 */
export function MobileCalendar() {
  const { settings, updateSettings } = useSettings();
  const month = useMonth();
  const { days, basis, first, last, go, jump, hasToday, today } = month;
  const [tab, setTab] = useState<Tab>('month');
  const [page, setPage] = useState<SettingsPage | null>(null);
  const [date, setDate] = useState(today);
  const [picking, setPicking] = useState(false);
  const [choosing, setChoosing] = useState(false);
  // Today also brings the sky back to this moment.
  const [skyKey, setSkyKey] = useState(0);
  const [event, setEvent] = useState<CalendarEvent | 'new' | null>(null);

  const main = settings.primaryCalendar, own = settings[`${main}Settings`];
  const others = settings.enabledCalendars.filter((c) => c !== main);
  const title = spanTitle({ first, last }, main, own.language, own.headerFormat, basis);

  // The puck rests on the chosen day, or on today, or on the first when the page has turned.
  const inMonth = days.filter((d) => d.isCurrentMonth);
  const focus = inMonth.find((d) => dayNumber(d.date) === dayNumber(date)) ?? inMonth.find((d) => d.isToday) ?? inMonth[0];
  const place = days.indexOf(focus), row = Math.floor(place / 7), column = place % 7;
  const weeks = Array.from({ length: days.length / 7 }, (_, i) => days.slice(i * 7, i * 7 + 7));
  const week = settings.monthView === 'week';
  // A week in which a month begins gets a line above it, with room for the name of that month.
  const openings = weeks.map((w) => others.flatMap((c) => w.flatMap((d, i) => (startsMonth(d, c, settings) ? [{ calendar: c, column: i, name: monthNameOf(d, c, settings[`${c}Settings`].language) }] : []))));
  const captions = openings.map((o) => (o.length > 1 && Math.abs(o[0].column - o[1].column) < 3 ? 2 : Math.min(1, o.length)));
  const above = captions.slice(0, row + 1).reduce((a, b) => a + b, 0);
  // Tall days fill the screen with the month; otherwise the chosen day's details follow below.
  const roomy = !week && settings.cellShape === 'tall';

  /** Shows a day, turning the month to it only when it is not already in view. */
  const show = useCallback((d: Date) => {
    setDate(d);
    if (dayNumber(d) < dayNumber(first) || dayNumber(d) > dayNumber(last)) jump(d);
  }, [first, last, jump]);
  const openDay = (d: Date) => { show(d); setTab('day'); };
  const goToday = () => { show(new Date()); setSkyKey((k) => k + 1); };
  const turn = (by: 1 | -1) => (week ? show(addDays(focus.date, 7 * by)) : go(by));
  // Tall days open at once, as their details are not on this page. Square ones are chosen first; a second tap opens them.
  const chosen = useRef(0);
  useEffect(() => { chosen.current = dayNumber(focus.date); }, [focus]);
  const tap = useCallback((d: Date) => { if (roomy || dayNumber(d) === chosen.current) { show(d); setTab('day'); } else show(d); }, [show, roomy]);
  const planned = [
    ...focus.events.map((e) => ({ name: `${e.emoji ? `${e.emoji} ` : ''}${e.title}`, color: e.holiday ? 'var(--holiday)' : e.color || 'var(--gold-primary)' })),
    ...keyDays(focus, [main, ...others], settings).map((n) => ({ name: n.name, color: `var(--${n.calendar})` })),
  ];

  // A sideways swipe turns the page; anything steeper is left to scrolling.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swipe = (turn: (by: 1 | -1) => void) => ({
    onTouchStart: (e: TouchEvent) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; },
    onTouchEnd: (e: TouchEvent) => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y;
      touch.current = null;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.8) turn(dx < 0 ? 1 : -1);
    },
  });

  // The Android shell calls this on Back, so the topmost layer closes before the app does.
  useEffect(() => {
    const host = window as unknown as { __closeTopLayer?: () => boolean };
    host.__closeTopLayer = () => {
      // A form inside the page, such as a tracker, marks its own close button.
      const openForm = document.querySelector<HTMLButtonElement>('[data-back]');
      if (event) setEvent(null);
      else if (picking) setPicking(false);
      else if (choosing) setChoosing(false);
      else if (openForm) openForm.click();
      else if (tab === 'settings' && page) setPage(null);
      else if (tab !== 'month') setTab('month');
      else return false;
      return true;
    };
    return () => { delete host.__closeTopLayer; };
  }, [event, picking, choosing, page, tab]);

  // The clock and icons at the top sit on the sky, or on the page.
  // Once the sky has scrolled away, a plain strip keeps the page from running through them.
  const [covered, setCovered] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const measure = useCallback((page: Element | null | undefined) => {
    if (!page) return;
    const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--status-bar')) || 0;
    const sky = page.querySelector('.sky-air');
    setCovered(page.scrollTop > (sky ? sky.clientHeight - bar : 4));
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => measure(stage.current?.querySelector(tab === 'month' ? '.month-page' : '.phone-page')));
    return () => cancelAnimationFrame(frame);
  }, [measure, tab, page]);
  useEffect(() => setStatusIcons(settings.theme === 'light' && (covered || (tab !== 'month' && tab !== 'day'))), [tab, settings.theme, covered]);

  const isToday = dayNumber(date) === dayNumber(today);
  return (
    <div className="phone-app">
      <div ref={stage} className="phone-stage" onScrollCapture={(e) => { const t = e.target as Element; if (t.matches('.month-page, .phone-page')) measure(t); }}>
        <div className={`under-clock ${covered ? 'on' : ''}`} aria-hidden="true" />
        <div className={`month-page ${roomy ? 'roomy' : ''}`} inert={tab !== 'month'}>
          <header>
            <Sky key={skyKey} date={focus.date} settings={settings} short={roomy}>
              <div className="sky-bar">
                <div className={`view-switch ${week ? '' : 'second'}`} role="radiogroup" aria-label="Show">
                  {(['week', 'month'] as const).map((v) => (
                    <button key={v} type="button" role="radio" aria-checked={settings.monthView === v} onClick={() => { setDate(focus.date); updateSettings({ monthView: v }); }}>{v === 'week' ? 'Week' : 'Month'}</button>
                  ))}
                </div>
                <button type="button" onClick={goToday} className={`today-button ${hasToday ? 'here' : ''}`}>Today</button>
                <ThemeButton />
                <button type="button" className="round" onClick={() => setChoosing(true)} aria-label="Choose calendars"><Icon name="calendars" size={20} /></button>
              </div>
            </Sky>
            <CalendarSwitch />
            <div className="month-line">
              <button type="button" onClick={() => turn(-1)} aria-label={week ? 'Previous week' : 'Previous month'}><Icon name="back" size={20} /></button>
              <button type="button" onClick={() => setPicking(true)} className={own.language} aria-label={`${title.months} ${title.year}, choose a month`}>{title.months} {title.year}</button>
              <button type="button" onClick={() => turn(1)} aria-label={week ? 'Next week' : 'Next month'}><Icon name="next" size={20} /></button>
            </div>
            {others.length > 0 && (
              <p className="month-spans">
                {others.map((c) => {
                  const s = settings[`${c}Settings`], t = spanTitle({ first, last }, c, s.language, s.headerFormat, basis);
                  return <span key={c} className={`${c} ${s.language}`}>{t.months} {t.year}</span>;
                })}
              </p>
            )}
          </header>

          <main className="track" id="calendar-export-root" data-export-name={toISODateString(first).slice(0, 7)} style={{ '--rows': weeks.length, '--least': `${46 + 21 * others.length}px` } as CSSProperties} {...swipe(turn)}>
            <h2 className={`export-title ${own.language}`}>{title.months} {title.year}</h2>
            <div className="track-names">
              {weekOrder(settings.firstDayOfWeek).map((i) => <span key={i}>{weekdayNames.english.short[i]}</span>)}
            </div>
            <div className={`track-days ${week ? 'week' : settings.cellShape}`}>
              <i className="puck" aria-hidden style={{ transform: `translate(${column * 100}%, calc(${week ? 0 : row * 100}% + ${(week ? captions[row] : above) * 17}px))` }} />
              <div key={first.getTime()} className={`track-weeks ${month.direction > 0 ? 'from-right' : 'from-left'}`}>
                <MonthLines days={days} others={others} basis={basis} firsts={weeksIn} />
                {weeks.map((w, i) => (
                  <div key={toISODateString(w[0].date)} style={{ '--caps': captions[i] } as CSSProperties} className={`track-week ${week && i !== row ? 'folded' : ''}`} inert={week && i !== row}>
                    {openings[i].map((o, n) => (
                      <span key={o.calendar + o.column} className={`opening ${o.calendar} ${settings[`${o.calendar}Settings`].language} ${o.column > 3 ? 'left' : ''}`}
                        style={{ '--at': o.column, top: captions[i] === 2 ? n * 17 : 0 } as CSSProperties}>{o.name}</span>
                    ))}
                    {w.map((day) => <PhoneDay key={toISODateString(day.date)} day={day} settings={settings} others={others} onSelect={tap} chosen={day === focus} />)}
                  </div>
                ))}
              </div>
            </div>
          </main>

          <div className="planned">
            <button type="button" className="planned-text" onClick={() => openDay(focus.date)}>
              {planned.length > 0 && <i style={{ background: planned[0].color }} />}
              <span>{planned[0]?.name ?? 'Nothing planned'}</span>
              {planned.length > 1 && <small>+{planned.length - 1} more</small>}
            </button>
            <button type="button" className="planned-add" aria-label={`Add an event on ${focus.date.toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}`} onClick={() => { setDate(focus.date); setEvent('new'); }}><Icon name="add" size={18} />Add event</button>
          </div>

          {!roomy && <DayGlance date={focus.date} days={days} calendars={settings.enabledCalendars} today={today} onOpen={() => openDay(focus.date)} onPick={show} onAdd={() => { setDate(focus.date); setEvent('new'); }} onEdit={setEvent} />}
        </div>

        {tab !== 'month' && (
          <div key={tab === 'settings' ? `settings-${page}` : tab} className="phone-page">
            {tab === 'day' && (
              <div {...swipe((by) => show(addDays(date, by)))} className="day-page min-h-full">
                <Sky key={skyKey} date={date} settings={settings}>
                  <div className="sky-bar">
                    <button type="button" onClick={goToday} className={`today-button ${isToday ? 'here' : ''}`}>Today</button>
                    <button type="button" onClick={() => show(addDays(date, -1))} aria-label="Previous day" className="round"><Icon name="back" /></button>
                    <button type="button" onClick={() => show(addDays(date, 1))} aria-label="Next day" className="round"><Icon name="next" /></button>
                    <ThemeButton />
                  </div>
                </Sky>
                <DayDetails date={date} onAddEvent={() => setEvent('new')} onEditEvent={setEvent} />
              </div>
            )}
            {tab === 'events' && <EventsView phone today={today} onDay={openDay} onAdd={() => setEvent('new')} onEdit={setEvent} onHolidays={() => { setPage('holidays'); setTab('settings'); }} />}
            {tab === 'settings' && <SettingsView phone page={page} onPage={setPage} />}
          </div>
        )}
      </div>

      <nav className="tab-bar" aria-label="Main">
        {(Object.keys(TABS) as Tab[]).map((t) => (
          <button key={t} type="button" aria-current={tab === t ? 'page' : undefined} onClick={() => { setPage(null); if (t === 'day' && tab === 'month') setDate(focus.date); setTab(t); }}>
            <span><Icon name={t} /></span>{TABS[t]}
          </button>
        ))}
      </nav>

      {choosing && (
        <div className="modal-overlay sheet-overlay" onClick={() => setChoosing(false)}>
          <div className="sheet" role="dialog" aria-label="Choose calendars" onClick={(e) => e.stopPropagation()}>
            <div className="picker-head"><h3>Calendars</h3><button type="button" className="round" onClick={() => setChoosing(false)} aria-label="Close"><Icon name="close" size={20} /></button></div>
            <CalendarsPage />
          </div>
        </div>
      )}
      {picking && <MonthPicker settings={settings} basis={basis} span={{ first, last }} onPick={jump} onClose={() => setPicking(false)} />}
      <EventModal isOpen={event !== null} onClose={() => setEvent(null)} selectedDate={date} editEvent={event === 'new' ? null : event} />
    </div>
  );
}

/** The weeks, for the lines behind the days. */
const weeksIn = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>('.track-week')];

const MAIN_PHASES = new Set(['new', 'first-quarter', 'full', 'last-quarter']);

/** The short forms printed panchangs use. */
const pakshaMark = (paksha: 'shukla' | 'krishna', language: LanguageOption) =>
  language === 'hindi' ? (paksha === 'shukla' ? 'शु' : 'कृ') : paksha === 'shukla' ? 'S' : 'K';

const PhoneDay = memo(function PhoneDay({ day, settings, others, onSelect, chosen }: {
  chosen: boolean; day: DayData; settings: Settings; others: CalendarType[]; onSelect: (d: Date) => void;
}) {
  const main = settings.primaryCalendar, own = settings[`${main}Settings`], place = settings.userLocation;
  const moon = getMoonPhase(day.date, place);
  const notes = keyDays(day, [main, ...others], settings), holidays = day.events.filter((e) => e.holiday);
  const color = holidays.length ? 'var(--holiday)' : softColor(weekdayColor(day.dayOfWeek, settings.weekdayColors) || own.textColor, settings.theme) || undefined;
  return (
    <button onClick={() => onSelect(day.date)} aria-current={day.isToday ? 'date' : undefined}
      aria-label={[day.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }), ...holidays.map((e) => e.title), ...notes.map((n) => n.name)].join(', ')}
      className={`phone-day ${chosen ? 'chosen' : ''} ${day.isToday ? 'today' : ''} ${day.isCurrentMonth ? '' : 'other-month'}`}>
      <span className={`phone-moon ${MAIN_PHASES.has(moon.phase) ? 'main' : ''}`}><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={18} south={place.latitude < 0} /></span>
      <span className={`phone-main ${own.language}`} style={{ color }}>{dayNumberOf(day, main, own.language)}</span>
      {main === 'panchang' && <span className="phone-half">{pakshaName(day.panchang.tithi.paksha, own.language)}</span>}
      <span className="phone-others">{others.map((c) => {
        const s = settings[`${c}Settings`], opens = startsMonth(day, c, settings);
        return (
          <span key={c} className={`phone-other ${c} ${s.language} ${opens ? 'opens' : ''}`}>
            {dayNumberOf(day, c, s.language)}{c === 'panchang' && <small> {pakshaMark(day.panchang.tithi.paksha, s.language)}</small>}
          </span>
        );
      })}</span>
      <span className="phone-dots">
        {notes.map((n) => <i key={n.name} className={n.calendar} />)}
        {day.events.slice(0, 3).map((e) => <i key={e.id} style={{ background: e.color || 'var(--gold-primary)' }} />)}
      </span>
    </button>
  );
});
