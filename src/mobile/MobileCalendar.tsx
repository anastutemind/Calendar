import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type TouchEvent } from 'react';
import { useSettings } from '../context/SettingsContext';
import type { CalendarEvent, CalendarType, DayData, LanguageOption, Settings } from '../types';
import { dayNumberOf, keyDays, monthNameOf, pakshaName, spanTitle, startsMonth, toISODateString } from '../utils/monthView';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { setStatusIcons, holdFeedback } from '../native';
import { weekdayNames } from '../utils/numberSystems';
import { gutters } from '../utils/monthLines';
import { howFar, placeInYear } from '../utils/dayFacts';
import { fitMonth, LEAST_WEEK } from '../utils/fitMonth';
import { getMoonPhase } from '../utils/moonPhase';
import { softColor } from '../utils/softColor';
import { weekdayColor, weekOrder } from '../utils/weekdays';
import { CALENDAR_LABEL } from '../utils/labels';
import { MonthPicker } from '../components/Calendar/MonthPicker';
import { CalendarSwitch } from '../components/Calendar/CalendarSwitch';
import { MonthLines } from '../components/Calendar/MonthLines';
import { SkyTimes } from '../components/Calendar/SkyTimes';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { useMonth } from '../components/Calendar/useMonth';
import { DayDetails } from '../components/Day/DayDetails';
import { EventModal } from '../components/Events/EventModal';
import { EventsView } from '../components/Events/EventsView';
import { SettingsView } from '../components/Settings/SettingsView';
import type { SettingsPage } from '../components/Settings/pages';
import { Icon, ThemeButton } from '../components/ui';
import { Sky } from '../components/Sky';
import { PlaceQuestion } from '../components/PlaceChooser';
import { nextEvent, clockText, inDays } from '../utils/alerts';
import { useAskedDay, useAskedPage } from '../components/useAlerts';
import { useEvents } from '../context/EventsContext';
import { DayCard } from './DayCard';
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
  const [picking, setPicking] = useState<CalendarType | null>(null);
  const [held, setHeld] = useState<Date | null>(null);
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
  // Above and below its days such a week has gutters, so the lines touch nothing.
  const lanes = openings.map((o) => gutters(o.map((x) => x.column)));
  const head = captions.map((n, i) => n * 17 + lanes[i].above), extra = head.map((h, i) => h + lanes[i].below);
  const above = extra.slice(0, row).reduce((a, b) => a + b, 0) + head[row];
  // Tall days fill the screen with the month; otherwise the chosen day's details follow below.
  const roomy = !week && settings.cellShape === 'tall';

  // The whole month is in view when the app opens: what the rest of the page leaves is shared out.
  const sheet = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ week: 66, arc: 60 });
  const [tight, setTight] = useState(false);
  const names = extra.reduce((a, b) => a + b, 0);
  useLayoutEffect(() => {
    const page = sheet.current;
    if (!page) return;
    const share = () => {
      const tall = (s: string) => page.querySelector<HTMLElement>(s)?.offsetHeight ?? 0;
      const used = tall('header') - tall('.sky-arc') + tall('.track-names') + (tight && !roomy ? 0 : tall('.planned') + 8) + names + 10;
      setTight(page.clientHeight < 413 + 55 * weeks.length);
      const next = fitMonth(page.clientHeight - used, weeks.length, roomy);
      setFit((old) => (old.week === next.week && old.arc === next.arc ? old : next));
    };
    share();
    const watch = new ResizeObserver(share);
    [page, ...page.querySelectorAll('header, .planned')].forEach((e) => watch.observe(e));
    return () => watch.disconnect();
  }, [roomy, tight, names, weeks.length]);
  // Dates of other calendars go under each other when there is room for that, and side by side when not.
  const shape = roomy && fit.week >= 58 + 21 * others.length + (main === 'panchang' ? 16 : 0) ? 'tall' : 'square';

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
  const goToday = () => { show(new Date()); setSkyKey((k) => k + 1); };
  const turn = (by: 1 | -1) => (week ? show(addDays(focus.date, 7 * by)) : go(by));
  // Tall days open at once, as their details are not on this page. Square ones are chosen first; a second tap opens them.
  const chosen = useRef(0);
  useEffect(() => { chosen.current = dayNumber(focus.date); }, [focus]);
  const tap = useCallback((d: Date) => { if (roomy || dayNumber(d) === chosen.current) { show(d); setTab('day'); } else show(d); }, [show, roomy]);
  const hold = useCallback((d: Date) => { holdFeedback(); setHeld(d); }, []);
  const letGo = useCallback(() => setHeld(null), []);
  const { events } = useEvents();
  const next = useMemo(() => nextEvent(events, today, settings), [events, today, settings]);
  const planned = [
    ...focus.events.map((e) => ({ when: e.time ? clockText(e.time) : e.holiday ? 'Holiday' : 'All day', name: `${e.emoji ? `${e.emoji} ` : ''}${e.title}`, color: e.holiday ? 'var(--holiday)' : e.color || 'var(--gold-primary)' })),
    ...keyDays(focus, [main, ...others], settings).map((n) => ({ when: '', name: n.name, color: `var(--${n.calendar})` })),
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

  const isToday = dayNumber(date) === dayNumber(today), year = placeInYear(date);
  return (
    <div className="phone-app">
      <div ref={stage} className="phone-stage" onScrollCapture={(e) => { const t = e.target as Element; if (t.matches('.month-page, .phone-page')) measure(t); }}>
        <div className={`under-clock ${covered ? 'on' : ''}`} aria-hidden="true" />
        <div ref={sheet} className={`month-page ${roomy ? 'roomy' : ''} ${tight && !week ? 'tight' : ''}`} inert={tab !== 'month'}>
          <header>
            <Sky key={skyKey} date={focus.date} settings={settings} arc={week ? 96 : fit.arc} onPlace={openPlace} corner={<ThemeButton />} />
            <CalendarSwitch />
            <div className="page-tools">
              <div className={`view-switch ${week ? '' : 'second'}`} role="radiogroup" aria-label="Show">
                {(['week', 'month'] as const).map((v) => (
                  <button key={v} type="button" role="radio" aria-checked={settings.monthView === v} onClick={() => { setDate(focus.date); updateSettings({ monthView: v }); }}>{v === 'week' ? 'Week' : 'Month'}</button>
                ))}
              </div>
              <Stepper of={week ? 'week' : 'month'} here={hasToday && focus.isToday} onStep={turn} onToday={goToday} />
            </div>
            <button type="button" onClick={() => setPicking(main)} className={`month-title ${own.language}`} aria-label={`${title.months} ${title.year}, choose a month`}>{title.months} {title.year}<Icon name="open" size={18} /></button>
            {others.length > 0 && (
              <p className="month-spans">
                {others.map((c) => {
                  const s = settings[`${c}Settings`], t = spanTitle({ first, last }, c, s.language, s.headerFormat, basis);
                  return <button key={c} type="button" onClick={() => setPicking(c)} aria-label={`${CALENDAR_LABEL[c]}: ${t.months} ${t.year}, choose a month`} className={`${c} ${s.language}`}>{t.months} {t.year}</button>;
                })}
              </p>
            )}
          </header>

          <main className="track" style={{ '--fit': `${fit.week + (settings.dayTimes ? TIMES : 0)}px` } as CSSProperties} {...swipe(turn)}>
            <div className="track-names">
              {weekOrder(settings.firstDayOfWeek).map((i) => <span key={i}>{weekdayNames.english.short[i]}</span>)}
            </div>
            <div className={`track-days ${settings.dayTimes ? 'timed' : ''} ${week ? 'week' : shape} ${week || fit.week >= LEAST_WEEK + 21 ? '' : fit.week < LEAST_WEEK + 8 ? 'snug least' : 'snug'}`}>
              <i className="puck" aria-hidden style={{ transform: `translate(${column * 100}%, calc(${week ? 0 : row * 100}% + ${week ? head[row] : above}px))` }} />
              <div key={first.getTime()} className={`track-weeks ${month.direction > 0 ? 'from-right' : 'from-left'}`}>
                <MonthLines days={days} others={others} basis={basis} firsts={weeksIn} roomy grid={settings.gridLines} />
                {weeks.map((w, i) => (
                  <div key={toISODateString(w[0].date)} style={{ '--head': `${head[i]}px`, '--foot': `${lanes[i].below}px` } as CSSProperties} className={`track-week ${week && i !== row ? 'folded' : ''}`} inert={week && i !== row}>
                    {openings[i].map((o, n) => (
                      <span key={o.calendar + o.column} className={`opening ${o.calendar} ${settings[`${o.calendar}Settings`].language} ${o.column > 3 ? 'left' : ''}`}
                        style={{ '--at': o.column, top: captions[i] === 2 ? n * 17 : 0 } as CSSProperties}>{o.name}</span>
                    ))}
                    {w.map((day) => <PhoneDay key={toISODateString(day.date)} day={day} settings={settings} others={others} onSelect={tap} onHold={hold} chosen={day === focus} />)}
                  </div>
                ))}
              </div>
            </div>
          </main>

          <div className="planned">
            {planned.length > 0 || !next ? (
              <button type="button" className={`planned-text ${planned.length ? '' : 'none'}`} style={{ '--own': planned[0]?.color } as CSSProperties} onClick={() => openDay(focus.date)}>
                <b>{planned[0]?.name ?? 'Nothing planned'}</b>
                <small>{[focus.isToday ? 'Today' : focus.date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }), planned[0]?.when, planned.length > 1 && `${planned.length - 1} more`].filter(Boolean).join(', ')}</small>
              </button>
            ) : (
              <button type="button" className="planned-text" style={{ '--own': next.event.holiday ? 'var(--holiday)' : next.event.color || 'var(--gold-primary)' } as CSSProperties} onClick={() => show(next.date)}>
                <b>{next.event.emoji} {next.event.title}</b>
                <small>{`${inDays(next.days)}${next.event.time ? ` at ${clockText(next.event.time)}` : ''}, ${next.date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}`}</small>
              </button>
            )}
            <button type="button" className="planned-add" aria-label={`Add an event on ${focus.date.toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}`} onClick={() => { setDate(focus.date); setEvent('new'); }}><Icon name="add" size={18} />Add event</button>
          </div>

          <DayGlance date={focus.date} days={days} calendars={settings.enabledCalendars} today={today} onOpen={() => openDay(focus.date)} onPick={show} onEdit={setEvent} />
        </div>

        {tab !== 'month' && (
          <div key={tab === 'settings' ? `settings-${page}` : tab} className="phone-page">
            {tab === 'day' && (
              <div {...swipe((by) => show(addDays(date, by)))} className="day-page min-h-full">
                <Sky key={skyKey} date={date} settings={settings} legend={false} onPlace={openPlace} corner={<ThemeButton />} />
                <div className="page-tools">
                  <Stepper of="day" here={isToday} onStep={(by) => show(addDays(date, by))} onToday={goToday} />
                  <p className="day-place"><b>{howFar(date, today)}</b><small>Day {year.day} of {year.of}, week {year.week}</small></p>
                </div>
                <DayDetails date={date} onAddEvent={() => setEvent('new')} onEditEvent={setEvent} onDay={(d) => { show(d); stage.current?.querySelector('.phone-page')?.scrollTo({ top: 0 }); }} />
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

      {held && <DayCard date={held} onClose={letGo} onOpen={() => { setHeld(null); openDay(held); }}
        onAdd={() => { setHeld(null); setDate(held); setEvent('new'); }} onEdit={(e) => { setHeld(null); setDate(held); setEvent(e); }} />}
      <PlaceQuestion />
      {picking && <MonthPicker settings={settings} basis={basis} span={{ first, last }} start={picking} onPick={(d, c) => (c === main ? jump : show)(d)} onClose={() => setPicking(null)} />}
      <EventModal isOpen={event !== null} onClose={() => setEvent(null)} selectedDate={date} editEvent={event === 'new' ? null : event} />
    </div>
  );
}

/** Back and forward, with Today between them, beside whatever they turn. */
function Stepper({ of, here, onStep, onToday }: { of: 'day' | 'week' | 'month'; here: boolean; onStep: (by: 1 | -1) => void; onToday: () => void }) {
  return (
    <div className="stepper">
      <button type="button" onClick={() => onStep(-1)} aria-label={`Previous ${of}`}><Icon name="back" size={18} /></button>
      <button type="button" onClick={onToday} className={here ? 'here' : ''}>Today</button>
      <button type="button" onClick={() => onStep(1)} aria-label={`Next ${of}`}><Icon name="next" size={18} /></button>
    </div>
  );
}

/** The weeks, for the lines behind the days. */
const weeksIn = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>('.track-week')];

/** The height four times take in a day. The month is then taller than the screen, and scrolls. */
const TIMES = 52;

const MAIN_PHASES = new Set(['new', 'first-quarter', 'full', 'last-quarter']);

/** The short forms printed panchangs use. */
const pakshaMark = (paksha: 'shukla' | 'krishna', language: LanguageOption) =>
  language === 'hindi' ? (paksha === 'shukla' ? 'शु' : 'कृ') : paksha === 'shukla' ? 'S' : 'K';

/** A tap does one thing; keeping the finger still for a moment does another. A right click or the menu key counts as holding. */
function useHold(onTap: () => void, onHold: () => void) {
  const from = useRef<{ x: number; y: number; timer: number } | null>(null), done = useRef(false);
  const stop = () => { if (from.current) clearTimeout(from.current.timer); from.current = null; };
  const fire = () => { stop(); if (!done.current) { done.current = true; onHold(); } };
  useEffect(() => stop, []);
  return {
    onPointerDown: (e: PointerEvent) => { stop(); done.current = false; if (e.button === 0) from.current = { x: e.clientX, y: e.clientY, timer: window.setTimeout(fire, 420) }; },
    onPointerMove: (e: PointerEvent) => { if (from.current && Math.hypot(e.clientX - from.current.x, e.clientY - from.current.y) > 10) stop(); },
    onPointerUp: stop, onPointerCancel: stop, onPointerLeave: stop,
    onContextMenu: (e: MouseEvent) => { e.preventDefault(); fire(); },
    // The click that follows letting go of a held day is not a tap.
    onClick: () => { stop(); if (done.current) done.current = false; else onTap(); },
  };
}

const PhoneDay = memo(function PhoneDay({ day, settings, others, onSelect, onHold, chosen }: {
  chosen: boolean; day: DayData; settings: Settings; others: CalendarType[]; onSelect: (d: Date) => void; onHold: (d: Date) => void;
}) {
  const main = settings.primaryCalendar, own = settings[`${main}Settings`], place = settings.userLocation;
  const moon = getMoonPhase(day.date, place);
  const press = useHold(() => onSelect(day.date), () => onHold(day.date));
  const notes = keyDays(day, [main, ...others], settings), holidays = day.events.filter((e) => e.holiday);
  const color = holidays.length ? 'var(--holiday)' : softColor(weekdayColor(day.dayOfWeek, settings.weekdayColors) || own.textColor, settings.theme) || undefined;
  const marked = day.events.slice(0, 3), icon = day.events.find((e) => e.emoji || e.imageUrl);
  return (
    <button {...press} aria-current={day.isToday ? 'date' : undefined}
      aria-label={[day.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }), ...day.events.map((e) => (e.time ? `${e.title}, ${clockText(e.time)}` : e.title)), ...notes.map((n) => n.name)].join(', ')}
      className={`phone-day ${chosen ? 'chosen' : ''} ${day.isToday ? 'today' : ''} ${day.isCurrentMonth ? '' : 'other-month'} ${settings.fadePast && day.isPast ? 'past' : ''} ${marked.length ? 'marked' : ''}`}
      style={marked.length ? { '--own': marked[0].holiday ? 'var(--holiday)' : marked[0].color || 'var(--gold-primary)' } as CSSProperties : undefined}>
      {marked.length > 0 && <span className="phone-bars" aria-hidden>{marked.map((e) => <i key={e.id} style={{ background: e.holiday ? 'var(--holiday)' : e.color || 'var(--gold-primary)' }} />)}</span>}
      {icon && <span className="phone-icon" aria-hidden>{icon.emoji ?? <img src={icon.imageUrl} alt="" />}</span>}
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
      {settings.dayTimes && <SkyTimes date={day.date} place={place} />}
      <span className="phone-dots">
        {notes.map((n) => <i key={n.name} className={n.calendar} />)}
      </span>
    </button>
  );
});
