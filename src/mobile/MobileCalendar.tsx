import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import type { CalendarEvent, CalendarType } from '../types';
import { spanTitle } from '../utils/monthView';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { holdFeedback, setStatusIcons } from '../native';
import { MonthPicker } from '../components/Calendar/MonthPicker';
import { useMonth } from '../components/Calendar/useMonth';
import { EventModal } from '../components/Events/EventModal';
import { EventsView } from '../components/Events/EventsView';
import { SettingsView } from '../components/Settings/SettingsView';
import type { SettingsPage } from '../components/Settings/pages';
import { PlaceQuestion } from '../components/PlaceChooser';
import { useAskedDay, useAskedPage } from '../components/useAlerts';
import { DayPage } from '../designs/DayPage';
import { Dock, type Tab } from '../designs/Dock';
import { DOCK, fitDesign } from '../designs/fit';
import { MonthGrid } from '../designs/MonthGrid';
import { MonthHead } from '../designs/MonthHead';
import { OpenDay, Strip } from '../designs/OpenDay';
import { WeekList } from '../designs/WeekList';
import { DayCard } from './DayCard';
import { DayGlance } from './DayGlance';

/** The room the page has. It is measured, since a phone's bars, a split screen or a turn change it. */
function useRoom() {
  const ref = useRef<HTMLDivElement>(null), [room, setRoom] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }));
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const measure = () => { const width = box.clientWidth || window.innerWidth, height = box.clientHeight || window.innerHeight; setRoom((old) => (old.width === width && old.height === height ? old : { width, height })); };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  return [ref, room] as const;
}
const statusBar = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--status-bar')) || 0;

/**
 * Phone layout: four pages and the way between them. The month stays in place underneath the others,
 * so it is where you left it when you come back. How each page is drawn belongs to the chosen design.
 */
export function MobileCalendar() {
  const { settings, updateSettings } = useSettings(), { events } = useEvents(), { design } = settings;
  const { days, basis, first, last, direction, go, jump, hasToday, today } = useMonth();
  const [tab, setTab] = useState<Tab>('month');
  const [page, setPage] = useState<SettingsPage | null>(null);
  const [date, setDate] = useState(today);
  const [picking, setPicking] = useState<CalendarType | null>(null);
  const [held, setHeld] = useState<Date | null>(null);
  const [event, setEvent] = useState<CalendarEvent | 'new' | null>(null);
  const [stage, room] = useRoom();

  const main = settings.primaryCalendar, others = useMemo(() => settings.enabledCalendars.filter((c) => c !== main), [settings.enabledCalendars, main]);
  const week = settings.monthView === 'week', tall = settings.cellShape === 'tall';

  // The chosen day, or today, or the first when the page has turned.
  const inMonth = days.filter((d) => d.isCurrentMonth);
  const focus = inMonth.find((d) => dayNumber(d.date) === dayNumber(date)) ?? inMonth.find((d) => d.isToday) ?? inMonth[0];
  const row = Math.floor(days.indexOf(focus) / 7), weekDays = days.slice(row * 7, row * 7 + 7);
  const fit = useMemo(() => fitDesign(design, { ...room, weeks: week ? 5 : days.length / 7, tall, bar: statusBar(), others: others.length > 0 }), [design, room, week, days.length, tall, others.length]);

  const span = (c: CalendarType, over = week ? { first: weekDays[0].date, last: weekDays[6].date } : { first, last }) => {
    const s = settings[`${c}Settings`];
    return { calendar: c, language: s.language, ...spanTitle(over, c, s.language, s.headerFormat, basis) };
  };
  const own = week && main === 'gregorian' ? { ...span(main), months: weekTitle(weekDays[0].date, weekDays[6].date) } : span(main);

  /** Shows a day, turning the month to it only when it is not already in view. */
  const show = useCallback((d: Date) => {
    setDate(d);
    if (dayNumber(d) < dayNumber(first) || dayNumber(d) > dayNumber(last)) jump(d);
  }, [first, last, jump]);
  const openDay = (d: Date) => { show(d); setTab('day'); };
  useAskedDay(openDay);
  useAskedPage((asked) => {
    if (asked === 'event') setEvent('new');
    else if (asked === 'today') { setDate(new Date()); setTab('day'); }
    else if (asked === 'holidays') { setPage('holidays'); setTab('settings'); }
  });
  const openPlace = () => { setPage('place'); setTab('settings'); };
  const goToday = () => show(new Date());
  const turn = (by: 1 | -1) => (week ? show(addDays(focus.date, 7 * by)) : go(by));
  const add = (d: Date) => { setDate(d); setEvent('new'); };
  // Tall days open at once, as their details are not on this page. Square ones are chosen first; a second tap opens them.
  const chosen = useRef(0);
  useEffect(() => { chosen.current = dayNumber(focus.date); }, [focus]);
  const tap = useCallback((d: Date) => { if (tall || dayNumber(d) === chosen.current) { show(d); setTab('day'); } else show(d); }, [show, tall]);
  const hold = useCallback((d: Date) => { holdFeedback(); setHeld(d); }, []);
  const letGo = useCallback(() => setHeld(null), []);

  // A sideways swipe turns the page; anything steeper is left to scrolling.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swipe = (to: (by: 1 | -1) => void) => ({
    onTouchStart: (e: TouchEvent) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; },
    onTouchEnd: (e: TouchEvent) => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y;
      touch.current = null;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.8) to(dx < 0 ? 1 : -1);
    },
  });

  // The Android shell calls this on Back, so the topmost layer closes before the app does.
  useEffect(() => {
    const host = window as unknown as { __closeTopLayer?: () => boolean };
    host.__closeTopLayer = () => {
      // A form inside the page, such as a tracker, marks its own close button.
      const openForm = document.querySelector<HTMLButtonElement>('[data-back]');
      if (event) setEvent(null);
      else if (held) setHeld(null);
      else if (picking) setPicking(null);
      else if (openForm) openForm.click();
      else if (tab === 'settings' && page) setPage(null);
      else if (tab !== 'month') setTab('month');
      else return false;
      return true;
    };
    return () => { delete host.__closeTopLayer; };
  }, [event, held, picking, page, tab]);

  // Once the top of a page has scrolled away, a plain strip keeps the rest from running through the phone's own clock.
  const [covered, setCovered] = useState(false);
  const measure = useCallback((at: Element | null | undefined) => { if (at) setCovered(at.scrollTop > 4); }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => measure(stage.current?.querySelector(tab === 'month' ? '.month-page' : '.phone-page')));
    return () => cancelAnimationFrame(frame);
  }, [measure, stage, tab, page]);
  // Dark icons on a light page. The wall calendar's red and navy tops want white ones, whatever the theme.
  const printedTop = design === 'wall' && !covered && (tab === 'day' || (tab === 'events'));
  useEffect(() => setStatusIcons(settings.theme === 'light' && !printedTop), [settings.theme, printedTop]);

  const everything = week ? null : design === 'tiles' && !tall ? <OpenDay day={focus} height={fit.card} onOpen={() => openDay(focus.date)} onAdd={() => add(focus.date)} onEdit={(e) => { setDate(focus.date); setEvent(e); }} /> : undefined;
  return (
    <div className="phone-app">
      <div ref={stage} className="phone-stage" onScrollCapture={(e) => { const t = e.target as Element; if (t.matches('.month-page, .phone-page')) measure(t); }}>
        <div className={`under-clock ${covered ? 'on' : ''}`} aria-hidden="true" />
        <div className={`month-page ${week ? 'week' : ''} ${tall ? 'tall' : ''}`} inert={tab !== 'month'}>
          <MonthHead focus={focus} own={own} month={span(main)} others={others.map((c) => span(c))} height={fit.head} week={week} here={hasToday && focus.isToday}
            onPick={setPicking} onStep={turn} onToday={goToday} onWeek={() => { setDate(focus.date); updateSettings({ monthView: week ? 'month' : 'week' }); }} onPlace={openPlace} onOpen={() => openDay(focus.date)} />
          <main {...swipe(turn)}>
            {week
              ? <WeekList days={weekDays} settings={settings} focus={focus} height={room.height - (design === 'wall' ? 80 : DOCK) - (design === 'matter' ? statusBar() + 90 : fit.head)} onOpen={openDay} onHold={hold} onEdit={(e) => setEvent(e)} />
              : <MonthGrid days={days} focus={focus} settings={settings} others={others} fit={fit} direction={direction} monthKey={`${first.getTime()}`} onSelect={tap} onHold={hold} opened={everything} />}
          </main>
          {design === 'wall' && <Strip day={focus} today={today} events={events} onOpen={() => openDay(focus.date)} onAdd={() => add(focus.date)} />}
          <DayGlance date={focus.date} days={days} calendars={settings.enabledCalendars} today={today} onPick={show} onEdit={setEvent} />
        </div>

        {tab !== 'month' && (
          <div key={tab === 'settings' ? `settings-${page}` : tab} className={`phone-page page-${tab}`}>
            {tab === 'day' && (
              <div {...swipe((by) => show(addDays(date, by)))}>
                <DayPage date={date} today={today} onStep={(by) => show(addDays(date, by))} onToday={goToday} onPlace={openPlace} onAdd={() => setEvent('new')} onEdit={setEvent}
                  onDay={(d) => { show(d); stage.current?.querySelector('.phone-page')?.scrollTo({ top: 0 }); }} />
              </div>
            )}
            {tab === 'events' && <EventsView phone today={today} onDay={openDay} onAdd={() => setEvent('new')} onEdit={setEvent} onHolidays={() => { setPage('holidays'); setTab('settings'); }} />}
            {tab === 'settings' && <SettingsView phone page={page} onPage={setPage} />}
          </div>
        )}
      </div>

      <Dock design={design} tab={tab} onAdd={() => add(tab === 'month' ? focus.date : date)} onTab={(t) => { setPage(null); if (t === 'day' && tab === 'month') setDate(focus.date); setTab(t); }} />

      {held && <DayCard date={held} onClose={letGo} onOpen={() => { setHeld(null); openDay(held); }}
        onAdd={() => { setHeld(null); add(held); }} onEdit={(e) => { setHeld(null); setDate(held); setEvent(e); }} />}
      <PlaceQuestion />
      {picking && <MonthPicker phone settings={settings} basis={basis} span={{ first, last }} start={picking} onPick={(d, c) => (c === main ? jump : show)(d)} onClose={() => setPicking(null)} />}
      <EventModal isOpen={event !== null} onClose={() => setEvent(null)} selectedDate={date} editEvent={event === 'new' ? null : event} />
    </div>
  );
}

/** "22 – 28 March", or "29 Mar – 4 Apr" when the week crosses into another month. */
function weekTitle(from: Date, to: Date): string {
  const month = (d: Date, how: 'long' | 'short') => d.toLocaleDateString('en-US', { month: how });
  return from.getMonth() === to.getMonth() ? `${from.getDate()} – ${to.getDate()} ${month(to, 'long')}` : `${from.getDate()} ${month(from, 'short')} – ${to.getDate()} ${month(to, 'short')}`;
}
