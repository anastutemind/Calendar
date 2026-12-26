import { memo, useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { useSettings } from '../context/SettingsContext';
import type { CalendarEvent, CalendarType, DayData, LanguageOption, Settings } from '../types';
import { dayNumberOf, keyDays, pakshaName, spanTitle, startsMonth, toISODateString } from '../utils/monthView';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { weekdayNames } from '../utils/numberSystems';
import { getMoonPhase } from '../utils/moonPhase';
import { softColor } from '../utils/softColor';
import { weekdayColor, weekOrder } from '../utils/weekdays';
import { MonthPicker } from '../components/Calendar/MonthPicker';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { useMonth } from '../components/Calendar/useMonth';
import { DayDetails } from '../components/Day/DayDetails';
import { EventModal } from '../components/Events/EventModal';
import { EventsView } from '../components/Events/EventsView';
import { CalendarsPage, SettingsView } from '../components/Settings/SettingsView';
import type { SettingsPage } from '../components/Settings/pages';
import { Icon } from '../components/ui';
import { DayGlance } from './DayGlance';

type Tab = 'month' | 'day' | 'events' | 'settings';
const TABS: Record<Tab, string> = { month: 'Month', day: 'Day', events: 'Events', settings: 'Settings' };

/**
 * Phone layout: four tabs along the bottom. The month stays in place underneath the others,
 * so it is where you left it when you come back, and can be saved from Settings.
 */
export function MobileCalendar() {
  const { settings } = useSettings();
  const month = useMonth();
  const { days, basis, first, last, go, jump, hasToday, today } = month;
  const [tab, setTab] = useState<Tab>('month');
  const [page, setPage] = useState<SettingsPage | null>(null);
  const [date, setDate] = useState(today);
  const [picking, setPicking] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const [event, setEvent] = useState<CalendarEvent | 'new' | null>(null);

  const main = settings.primaryCalendar, own = settings[`${main}Settings`];
  const others = settings.enabledCalendars.filter((c) => c !== main);
  const title = spanTitle({ first, last }, main, own.language, own.headerFormat, basis);

  // Square cells leave room below, so a tap fills that; tall ones open the day itself.
  const square = settings.cellShape === 'square';
  const inMonth = days.filter((d) => d.isCurrentMonth);
  const focus = days.find((d) => dayNumber(d.date) === dayNumber(date)) ?? inMonth.find((d) => d.isToday) ?? inMonth[0];

  /** Shows a day, turning the month to it only when it is not already in view. */
  const show = useCallback((d: Date) => {
    setDate(d);
    if (dayNumber(d) < dayNumber(first) || dayNumber(d) > dayNumber(last)) jump(d);
  }, [first, last, jump]);
  const tap = useCallback((d: Date) => { setDate(d); if (!square) setTab('day'); }, [square]);
  const openDay = (d: Date) => { show(d); setTab('day'); };
  const goToday = () => show(new Date());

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

  const isToday = dayNumber(date) === dayNumber(today);
  return (
    <div className="phone-app">
      <div className="phone-stage">
        <div className="h-full flex flex-col" inert={tab !== 'month'}>
          <header className="phone-head">
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => setPicking(true)} className={`month-title phone ${own.language}`} aria-label={`${title.months} ${title.year}, choose a month`}>
                {title.months} <span className="month-year">{title.year}</span>
              </button>
              <button type="button" onClick={goToday} className={`today-button ${hasToday ? 'here' : ''}`}>Today</button>
              <button type="button" onClick={() => go(-1)} aria-label="Previous month" className="round"><Icon name="back" /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next month" className="round"><Icon name="next" /></button>
            </div>
            <div className="phone-chips">
              <p>
                {others.map((c) => {
                  const s = settings[`${c}Settings`], t = spanTitle({ first, last }, c, s.language, s.headerFormat, basis);
                  return <span key={c} className={`${c} ${s.language}`}>{t.months} {t.year}</span>;
                })}
              </p>
              <button type="button" className="round" onClick={() => setChoosing(true)} aria-label="Choose calendars"><Icon name="calendars" size={21} /></button>
            </div>
          </header>

          <main className={`${square ? 'flex-none pb-1' : 'flex-1 pb-2'} flex flex-col px-2 pt-1 min-h-0`} id="calendar-export-root" data-export-name={toISODateString(first).slice(0, 7)} {...swipe(go)}>
            <h2 className={`export-title ${own.language}`}>{title.months} {title.year}</h2>
            <div className="grid grid-cols-7 gap-1 pb-1">
              {weekOrder(settings.firstDayOfWeek).map((i) => (
                <div key={i} className="weekday-cell phone">{weekdayNames.english.short[i]}</div>
              ))}
            </div>
            <div key={first.getTime()} className={`phone-grid ${settings.cellShape} ${month.direction > 0 ? 'from-right' : 'from-left'}`}>
              {days.map((day) => <PhoneDay key={toISODateString(day.date)} day={day} settings={settings} others={others} onSelect={tap} chosen={square && day === focus} />)}
            </div>
          </main>

          {square && <DayGlance date={focus.date} days={days} calendars={settings.enabledCalendars} today={today} onOpen={() => openDay(focus.date)} onPick={setDate}
            onAdd={() => { setDate(focus.date); setEvent('new'); }} onEdit={setEvent} />}
        </div>

        {tab !== 'month' && (
          <div key={tab === 'settings' ? `settings-${page}` : tab} className="phone-page">
            {tab === 'day' && (
              <div {...swipe((by) => show(addDays(date, by)))} className="min-h-full">
                <div className="page-head">
                  <h2>{date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: date.getFullYear() === today.getFullYear() ? undefined : 'numeric' })}</h2>
                  <button type="button" onClick={goToday} className={`today-button ${isToday ? 'here' : ''}`}>Today</button>
                  <button type="button" onClick={() => show(addDays(date, -1))} aria-label="Previous day" className="round"><Icon name="back" /></button>
                  <button type="button" onClick={() => show(addDays(date, 1))} aria-label="Next day" className="round"><Icon name="next" /></button>
                </div>
                <DayDetails date={date} onAddEvent={() => setEvent('new')} onEditEvent={setEvent} />
              </div>
            )}
            {tab === 'events' && <EventsView today={today} onDay={openDay} onAdd={() => setEvent('new')} onEdit={setEvent} onHolidays={() => { setPage('holidays'); setTab('settings'); }} />}
            {tab === 'settings' && <SettingsView phone page={page} onPage={setPage} />}
          </div>
        )}
      </div>

      <nav className="tab-bar" aria-label="Main">
        {(Object.keys(TABS) as Tab[]).map((t) => (
          <button key={t} type="button" aria-current={tab === t ? 'page' : undefined} onClick={() => { setPage(null); setTab(t); }}>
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
      {MAIN_PHASES.has(moon.phase) && (
        <span className="phone-moon"><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={11} south={place.latitude < 0} /></span>
      )}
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
