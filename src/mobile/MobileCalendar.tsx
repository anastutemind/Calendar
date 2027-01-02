import { startTransition, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useTransition, type CSSProperties, type ReactNode } from 'react';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import type { CalendarEvent, CalendarType, DayData } from '../types';
import { spanTitle } from '../utils/monthView';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { holdFeedback, setFoot, setStatusIcons } from '../native';
import { MonthPicker } from '../components/Calendar/MonthPicker';
import { useMonth } from '../components/Calendar/useMonth';
import { EventModal } from '../components/Events/EventModal';
import { EventsView } from '../components/Events/EventsView';
import { SettingsView } from '../components/Settings/SettingsView';
import { LOOKS, type SettingsPage } from '../components/Settings/pages';
import { PlaceQuestion } from '../components/PlaceChooser';
import { useAskedDay, useAskedPage } from '../components/useAlerts';
import { DayPages } from '../designs/DayPages';
import { Dock, type Tab } from '../designs/Dock';
import { DOCK, fitDesign, monthIn, noteDrop } from '../designs/fit';
import { isBroad } from '../designs/edge';
import { twoUp } from '../designs/halves';
import { clockRoom, roomNow, setChoosing, statusBar, useShare } from '../designs/room';
import { fitWide, type WideFit } from '../designs/wide';
import { WideBar } from '../designs/WideBar';
import { WideDay } from '../designs/WideDay';
import { WideGrid, type WidePage } from '../designs/WideGrid';
import { MonthGrid, type MonthPage } from '../designs/MonthGrid';
import { usePager } from '../designs/usePager';
import { MonthHead } from '../designs/MonthHead';
import { MarbleGrid } from '../designs/MarbleGrid';
import { PosterDay, PosterNext } from '../designs/Poster';
import { PosterGrid } from '../designs/PosterGrid';
import { tideOf } from '../designs/sea';
import { TideGrid } from '../designs/TideGrid';
import { MarbleNote, OpenDay, Strip } from '../designs/OpenDay';
import { mainOthers, namesOf, tileOf } from '../designs/words';
import { WeekList } from '../designs/WeekList';
import { DayCard } from './DayCard';
import { DayGlance } from './DayGlance';

/** The room the page has. It is measured, since a phone's bars, a split screen or a turn change it. */
function useRoom() {
  const ref = useRef<HTMLDivElement>(null), [room, setRoom] = useState(() => ({ width: roomNow().month, height: window.innerHeight }));
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const measure = () => { const width = roomNow().month, height = box.clientHeight || window.innerHeight; setRoom((old) => (old.width === width && old.height === height ? old : { width, height })); };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  return [ref, room] as const;
}

/**
 * Four pages and the way between them. The month stays in place underneath the others, so it is where you left it
 * when you come back. On a screen that lies on its side it stands beside them, and the chosen day is open next to it.
 * It is one layout for all of that, so nothing that was being written is lost when the phone is turned.
 * How each page is drawn belongs to the chosen design.
 */
export function MobileCalendar() {
  const { settings, updateSettings } = useSettings(), { events } = useEvents(), { design } = settings;
  const { days, basis, first, last, go, jump, hasToday, today, beside, prepare } = useMonth();
  const [tab, setTab] = useState<Tab>('month');
  const [page, setPage] = useState<SettingsPage | null>(null);
  const [date, setDate] = useState(today);
  const [picking, setPicking] = useState<CalendarType | null>(null);
  const [held, setHeld] = useState<Date | null>(null);
  const [event, setEvent] = useState<CalendarEvent | 'new' | null>(null);
  const [stage, room] = useRoom(), share = useShare(), { side, low } = share;
  // On its side the chosen day is always in view at the left. Printing takes the whole screen.
  const whole = side && tab === 'settings' && page === 'save';
  // While the look is being changed the real month stands above the options, whole, and can be brought nearer.
  const [near, setNear] = useState(false), choosing = tab === 'settings' && page !== null && LOOKS.includes(page), looking = choosing && !side;
  useLayoutEffect(() => { setChoosing(choosing); return () => setChoosing(false); }, [choosing]);
  // The bar answers a tap at once; the page behind it is drawn right after.
  const [, open] = useTransition();

  const main = settings.primaryCalendar, others = useMemo(() => settings.enabledCalendars.filter((c) => c !== main), [settings.enabledCalendars, main]);
  const week = settings.monthView === 'week', tall = settings.cellShape === 'tall' && design !== 'marble' && design !== 'tide';

  // The chosen day, or today, or the first when the page has turned.
  const focusIn = useCallback((list: DayData[]) => { const own = list.filter((d) => d.isCurrentMonth); return own.find((d) => dayNumber(d.date) === dayNumber(date)) ?? own.find((d) => d.isToday) ?? own[0]; }, [date]);
  const focus = focusIn(days);
  const row = Math.floor(days.indexOf(focus) / 7), weekDays = days.slice(row * 7, row * 7 + 7);
  const fitFor = useCallback((weeks: number) => fitDesign(design, { ...room, weeks, tall, bar: clockRoom(), others: others.length > 0 }), [design, room, tall, others.length]);
  const fit = useMemo(() => fitFor(week ? 5 : days.length / 7), [fitFor, week, days.length]);

  /** The one month a day is in, with its year. */
  const only = (c: CalendarType, date: Date) => { const s = settings[`${c}Settings`], t = spanTitle({ first: date, last: date }, c, s.language, s.headerFormat, basis); return `${t.months} ${t.year}`; };
  const span = (c: CalendarType, over = week ? { first: weekDays[0].date, last: weekDays[6].date } : { first, last }) => {
    const s = settings[`${c}Settings`];
    return { calendar: c, language: s.language, ...spanTitle(over, c, s.language, s.headerFormat, basis), one: only(c, focus.date) };
  };
  const own = week && main === 'gregorian' ? { ...span(main), months: weekTitle(weekDays[0].date, weekDays[6].date) } : span(main);

  // A button turns the page in the design's own way. A finger has already brought the month in, so nothing more moves.
  const [turned, setTurned] = useState<'from-left' | 'from-right' | ''>('');

  /** Shows a day, turning the month to it only when it is not already in view. */
  const show = useCallback((d: Date) => {
    setDate(d);
    if (dayNumber(d) < dayNumber(first) || dayNumber(d) > dayNumber(last)) { setTurned(d < first ? 'from-left' : 'from-right'); jump(d); }
  }, [first, last, jump]);
  // While the Day page is open the month under it stays as it was: drawing its moon and its trails anew for every day that is
  // turned, where nobody sees them, takes the time that the turning needs. It catches up on the way back.
  const behind = useRef<Date | null>(null);
  const noteDay = useCallback((d: Date) => { behind.current = d; }, []);
  const catchUp = useCallback(() => { const d = behind.current; behind.current = null; if (d) show(d); }, [show]);
  // Opening a day from anywhere else, such as a reminder, begins the Day page afresh.
  const [asked, setAsked] = useState(0);
  const openDay = useCallback((d: Date) => { behind.current = null; show(d); setAsked((n) => n + 1); setTab('day'); }, [show]);
  // Beside the month, the open day and the chosen one are the same. A day that is swiped to is chosen once it has settled.
  const open0 = useRef<number | null>(null), settling = useRef(0), day = dayNumber(focus.date), follows = side && tab === 'day';
  if (!follows) open0.current = null; else if (open0.current === null) open0.current = day;
  const besideDay = useCallback((d: Date) => { open0.current = dayNumber(d); clearTimeout(settling.current); settling.current = window.setTimeout(() => startTransition(() => show(d)), 320); }, [show]);
  useEffect(() => { if (follows && open0.current !== null && open0.current !== day) { clearTimeout(settling.current); open0.current = day; setAsked((n) => n + 1); } }, [follows, day]);
  useEffect(() => () => clearTimeout(settling.current), []);
  useEffect(() => { if (side) catchUp(); }, [side, catchUp]);
  useAskedDay(openDay);
  useAskedPage((what) => {
    if (what === 'event') { if (behind.current) setDate(behind.current); setEvent('new'); }
    else if (what === 'today') openDay(new Date());
    else if (what === 'holidays') { catchUp(); setPage('holidays'); setTab('settings'); }
  });
  const openPlace = () => { catchUp(); setPage('place'); setTab('settings'); };
  const goToday = () => show(new Date());
  const turn = (by: 1 | -1) => { setTurned(by > 0 ? 'from-right' : 'from-left'); if (week && !side) show(addDays(focus.date, 7 * by)); else go(by); };
  const pull = useCallback((by: 1 | -1) => { setTurned(''); go(by); }, [go]);
  const add = useCallback((d: Date) => { setDate(d); setEvent('new'); }, []);
  const edit = useCallback((d: Date, e: CalendarEvent) => { setDate(d); setEvent(e); }, []);
  // Tall days open at once, as their details are not on this page. Square ones are chosen first; a second tap opens them.
  const chosen = useRef(0);
  useEffect(() => { chosen.current = dayNumber(focus.date); }, [focus]);
  const tap = useCallback((d: Date) => { const open = tall && !side || dayNumber(d) === chosen.current; show(d); if (open) setTab('day'); }, [show, tall, side]);
  const hold = useCallback((d: Date) => { holdFeedback(); setHeld(d); }, []);
  const letGo = useCallback(() => setHeld(null), []);

  // The Android shell calls this on Back, so the topmost layer closes before the app does.
  useEffect(() => {
    const host = window as unknown as { __closeTopLayer?: () => boolean };
    host.__closeTopLayer = () => {
      // A form inside the page, such as a tracker, marks its own close button.
      const openForm = document.querySelector<HTMLButtonElement>('[data-back]');
      const asked = document.querySelector<HTMLButtonElement>('[data-ask-close]');
      if (asked) asked.click();
      else if (near) setNear(false);
      else if (event) setEvent(null);
      else if (held) setHeld(null);
      else if (picking) setPicking(null);
      else if (openForm) openForm.click();
      else if (tab === 'settings' && page) setPage(null);
      else if (tab !== 'month') { catchUp(); setTab('month'); }
      else return false;
      return true;
    };
    return () => { delete host.__closeTopLayer; };
  }, [near, event, held, picking, page, tab, catchUp]);

  // Once the top of a page has scrolled away, a plain strip keeps the rest from running through the phone's own clock.
  const [covered, setCovered] = useState(false);
  // Where a page goes on down into the night, the bar at the foot lies over that and has its colours.
  const [deep, setDeep] = useState<false | 'foot' | 'whole'>(false);
  const measure = useCallback((at: Element | null | undefined) => {
    if (!at) return;
    setCovered(at.scrollTop > 4);
    const night = [...at.querySelectorAll('[data-deep]')].find((e) => !e.closest('[inert]'));
    const top = night?.getBoundingClientRect().top ?? Infinity, seen = at.getBoundingClientRect();
    setDeep(top < seen.top + 24 ? 'whole' : top < seen.bottom - 84 && 'foot');
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => measure(stage.current?.querySelector(tab === 'month' ? '.month-page' : '.phone-page')));
    return () => cancelAnimationFrame(frame);
  }, [measure, stage, tab, page]);
  // Dark icons on a light page. The wall calendar's red and navy tops want white ones, whatever the theme.
  const tide = design === 'tide' && (tab === 'month' || looking || side) && (!week || side) ? tideOf(days) : undefined;
  const printedTop = tab === 'month' && (tide === 'full' || (tide === 'part' && !covered)) || design === 'wall' && (tab === 'events' || (!covered && tab !== 'settings'));
  // On Tide's Day page the day on show says whether its top is under water, without drawing this page again.
  const water = useRef(false), clock = useRef(() => {});
  const writing = event !== null;
  useLayoutEffect(() => { clock.current = () => setStatusIcons(side ? settings.theme === 'light' && (choosing || whole || design !== 'tide' && design !== 'wall') : writing ? settings.theme === 'light' && (design !== 'tide' || share.place > share.page) : settings.theme === 'light' && deep !== 'whole' && (design === 'tide' && tab === 'day' ? covered || !water.current : !printedTop)); });
  useEffect(() => clock.current(), [settings.theme, printedTop, deep, design, tab, covered, writing, side, choosing, whole]);
  // The strip behind the phone's own bar follows what stands above it, and a form on top has the page's own colour.
  useEffect(() => {
    const paint = () => {
      const app = stage.current?.parentElement, above = side ? app?.querySelector('.wide-field') : writing ? app?.querySelector('.event-form') : design === 'wall' && !looking ? app?.querySelector('.dock') : app;
      if (above) setFoot(getComputedStyle(above).backgroundColor);
    }, frame = requestAnimationFrame(paint);
    window.addEventListener('app-foot', paint);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('app-foot', paint); };
  }, [stage, design, settings.theme, deep, tab, writing, looking, side]);
  useLayoutEffect(() => {
    const box = stage.current, month = box?.querySelector<HTMLElement>('.month-page'), slot = box?.querySelector<HTMLElement>('.look-slot');
    if (!box || !month || !looking || !slot) return;
    month.scrollTop = 0; month.style.transition = '';
    let was = '';
    const place = () => {
      const at = box.getBoundingClientRect(), seat = slot.getBoundingClientRect(), bar = clockRoom();
      // Down to the last line about the chosen day, however many weeks the month has and whatever is added to them.
      let end = month.querySelector<HTMLElement>('.strip, .marble-note') ?? month.querySelector('main')!, foot = end.offsetHeight + (design === 'wall' ? 0 : 12);
      for (; end !== month && end; end = end.offsetParent as HTMLElement) foot += end.offsetTop;
      const whole = { width: month.offsetWidth, height: month.offsetHeight, top: bar * 0.75, foot: Math.max(0, month.offsetHeight - foot) };
      const f = monthIn(near ? { left: 12, top: bar + 12, width: at.width - 24, height: window.innerHeight - bar - 40 } : { left: seat.left - at.left, top: seat.top - at.top, width: seat.width, height: seat.height }, whole);
      // It glides when it is brought near, and not when it has grown by a choice: on its way it would stand over the options.
      const now = `${whole.height} ${seat.width} ${seat.height}`; if (was && was !== now) month.style.transition = 'none'; was = now;
      for (const [k, v] of Object.entries({ '--look': `translate(${f.x}px, ${f.y}px) scale(${f.scale})`, '--look-clip': `inset(${whole.top}px 0 ${whole.foot}px round ${f.round}px)` })) month.style.setProperty(k, v);
      if (!near) { slot.style.setProperty('--w', `${f.width}px`); slot.style.setProperty('--h', `${f.height}px`); }
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(slot);
    watch.observe(month);
    return () => watch.disconnect();
  }, [stage, looking, near, room, design, page]);
  const underWater = useCallback((is: boolean) => { water.current = is; clock.current(); }, []);

  // The months either side are drawn just as they will be once they are here.
  const pageOf = useCallback((list: DayData[], first: Date): MonthPage => {
    const day = focusIn(list), size = fitFor(list.length / 7), last = list.filter((d) => d.isCurrentMonth).at(-1)!.date;
    const spans = design === 'tide' || design === 'poster' ? [main, ...others].map((c) => ({ calendar: c, language: settings[`${c}Settings`].language, ...spanTitle({ first, last }, c, settings[`${c}Settings`].language, settings[`${c}Settings`].headerFormat, basis), one: only(c, day.date) })) : undefined;
    return { key: `${first.getTime()}`, days: list, focus: day, fit: size, spans, foot: design === 'poster' ? <PosterNext day={day} today={today} events={events} onOpen={openDay} /> : undefined, joined: design === 'tiles' ? { tone: tileOf(day, namesOf(day, [main, ...mainOthers(settings)], settings)[0]), width: room.width - 24 } : undefined, opened: design === 'poster' && !tall ? <PosterDay day={day} width={room.width} height={size.card} column={list.indexOf(day) % 7} onOpen={openDay} onAdd={add} onEdit={edit} /> : design === 'tiles' && !tall ? <OpenDay day={day} height={size.card} onOpen={openDay} onAdd={add} onEdit={edit} /> : undefined };
  }, [focusIn, fitFor, design, tall, room.width, openDay, add, edit, main, others, settings, basis, today, events]);
  const sheet = useMemo(() => pageOf(days, first), [pageOf, days, first]), before = useMemo(() => beside.before && pageOf(beside.before.days, beside.before.first), [pageOf, beside.before]), after = useMemo(() => beside.after && pageOf(beside.after.days, beside.after.first), [pageOf, beside.after]);

  // ---------- the screen on its side ----------
  const clock0 = side ? statusBar() : 0, narrow = others.length + (main === 'panchang' ? 1 : 0);
  const wideFor = useCallback((weeks: number): WideFit => fitWide({ design, height: room.height, low, field: share.field, left: share.left, right: share.right, clock: clock0, foot: share.foot, weeks, narrow }), [design, room.height, low, share, clock0, narrow]);
  const wideOf = useCallback((list: DayData[], first: Date): WidePage => ({ key: `${first.getTime()}`, days: list, focus: focusIn(list), fit: wideFor(list.length / 7) }), [focusIn, wideFor]);
  const wide = useMemo(() => side ? wideOf(days, first) : null, [side, wideOf, days, first]), wideBefore = useMemo(() => side && beside.before ? wideOf(beside.before.days, beside.before.first) : null, [side, wideOf, beside.before]), wideAfter = useMemo(() => side && beside.after ? wideOf(beside.after.days, beside.after.first) : null, [side, wideOf, beside.after]);
  // While the look is being changed the scene stands under the heading, as wide as the choices leave room for, and one thing about the page stands under it.
  const heading = low ? 52 : 68, seen = choosing && wide ? sceneIn({ width: window.innerWidth, height: room.height }, { left: share.left + 14, top: clock0 + heading + (design === 'wall' ? 12 : 4), right: share.page + share.right + 12, foot: share.foot + 104 },
    { left: Math.max(0, wide.fit.edge - (low ? 22 : 34)), top: clock0 * 0.75, right: share.right * 0.8, foot: share.foot * 0.25 }) : null;
  const scene = wide && (<>
    {seen && <i className="seen-edge" style={{ left: seen.left, top: seen.top, width: seen.width, height: seen.height }} aria-hidden />}
    <div className={`vista ${tab !== 'month' && !choosing || writing ? 'away' : ''} ${seen ? 'seen' : ''}`} inert={!!seen || whole} style={seen ? { transform: `translate(${seen.x}px, ${seen.y}px) scale(${seen.scale})`, clipPath: seen.clip } : undefined}>
      <WideDay day={focus} own={{ ...span(main, { first, last }) }} others={others.map((c) => span(c, { first, last }))} width={share.aside - wide.fit.edge - (low ? 14 : 22)} edge={wide.fit.edge} aside={share.aside} foot={share.foot} k={wide.fit.k} low={low} onPick={setPicking} onOpen={openDay} onEdit={setEvent} />
      <div className="wide-field" inert={tab !== 'month' || writing}>
        <WideGrid page={wide} before={wideBefore} after={wideAfter} settings={settings} others={others} width={share.field} height={room.height - clock0 - wide.fit.bar - wide.fit.names} turned={turned} onSelect={tap} onHold={hold} onTurn={pull} onReach={prepare} />
        <DayGlance date={focus.date} days={days} calendars={settings.enabledCalendars} today={today} onPick={show} onEdit={setEvent} />
      </div>
      <WideBar tab={choosing ? 'month' : tab} here={hasToday && focus.isToday} still={writing} size={low ? 1 : Math.min(1.36, wide.fit.k)} onTab={(t) => open(() => { setPage(null); if (t !== 'day') catchUp(); setTab(t); stage.current?.querySelector('.phone-page')?.scrollTo({ top: 0 }); })} onStep={(by) => { if (tab === 'day') show(addDays(focus.date, by)); else turn(by); }} onToday={goToday} onAdd={() => add(focus.date)} />
    </div>
  </>);
  return (
    <div className={`phone-app ${side ? 'sideways' : ''} ${low ? 'low' : ''} ${twoUp(share) ? 'two-up' : ''} ${isBroad(share) ? 'w500' : ''} ${side && share.page >= 548 ? 'w548' : ''} ${side && share.page >= 590 ? 'w590' : ''} ${!side && share.place > share.page ? 'broad' : ''} ${whole ? 'whole' : ''}`} data-tide={tide} data-deep-bar={!side && !!deep || undefined} data-deep-top={!side && deep === 'whole' || undefined}
      style={{ '--month': `${share.month}px`, '--place': `${share.place}px`, '--page': `${share.page}px`, ...(wide && { '--aside': `${share.aside}px`, '--bar': `${wide.fit.bar}px`, '--large': low ? 1 : Math.min(1.36, wide.fit.k), '--inset': low ? '18px' : '26px' }), ...(seen && { '--heading': `${heading}px`, '--seen-left': `${seen.left}px`, '--seen-width': `${seen.width}px`, '--seen-foot': `${seen.top + seen.height}px` }) } as CSSProperties}>
      <div ref={stage} className="phone-stage" onScrollCapture={(e) => { const t = e.target as Element; if (t.matches('.month-page, .phone-page')) measure(t); }}>
        <div className={`under-clock ${covered ? 'on' : ''}`} aria-hidden="true" />
        {scene || <div className={`month-page ${week ? 'week' : ''} ${tall ? 'tall' : ''} ${looking ? (near ? 'looked-at near' : 'looked-at') : ''}`} inert={tab !== 'month'}>
          <MonthHead focus={focus} own={own} month={span(main)} others={others.map((c) => span(c))} height={fit.head} week={week} here={hasToday && focus.isToday}
            onPick={setPicking} onStep={turn} onToday={goToday} onWeek={() => { setDate(focus.date); updateSettings({ monthView: week ? 'month' : 'week' }); }} onPlace={openPlace} onOpen={() => openDay(focus.date)} />
          <main>
            {week
              ? <Turning page={dayNumber(weekDays[0].date)} onTurn={turn}><WeekList days={weekDays} settings={settings} focus={focus} height={room.height - (design === 'wall' ? 80 : DOCK) - (design === 'matter' ? clockRoom() + (others.length ? 116 : 96) : fit.head + (design === 'tide' ? 86 : design === 'poster' ? 58 : 0))} onOpen={openDay} onHold={hold} onEdit={(e) => setEvent(e)} /></Turning>
              : design === 'marble' ? <MarbleGrid page={sheet} before={before} after={after} settings={settings} others={others} width={room.width} turned={turned} onSelect={tap} onHold={hold} onTurn={pull} onReach={prepare} />
              : design === 'tide' ? <TideGrid page={sheet} before={before} after={after} settings={settings} others={others} width={room.width} head={fit.head} height={room.height} turned={turned} onSelect={tap} onHold={hold} onTurn={pull} onReach={prepare} onPick={setPicking} />
              : design === 'poster' ? <PosterGrid page={sheet} before={before} after={after} settings={settings} others={others} turned={turned} onSelect={tap} onHold={hold} onTurn={pull} onReach={prepare} onPick={setPicking} />
              : <MonthGrid page={sheet} before={before} after={after} settings={settings} others={others} turned={turned} onSelect={tap} onHold={hold} onTurn={pull} onReach={prepare} />}
          </main>
          {design === 'wall' && <div className="strip-room" style={{ paddingTop: week || looking ? 0 : noteDrop(design, { height: room.height, weeks: days.length / 7 }, fit) }}><Strip day={focus} today={today} events={events} onOpen={openDay} onAdd={add} /></div>}
          {(design === 'marble' || design === 'tide') && !week && <div style={{ paddingTop: looking ? 0 : noteDrop(design, { height: room.height, weeks: days.length / 7 }, fit) }}><MarbleNote day={focus} today={today} events={events} onOpen={openDay} onEdit={edit} /></div>}
          <DayGlance date={focus.date} days={days} calendars={settings.enabledCalendars} today={today} onPick={show} onEdit={setEvent} />
        </div>}

        {tab !== 'month' && (
          <div key={tab === 'settings' ? `settings-${page}` : tab} inert={side && writing} className={`phone-page page-${tab} ${choosing ? 'look-page' : ''}`}>
            {tab === 'day' && (
              <DayPages onWater={underWater} key={asked} start={side ? focus.date : date} today={today} onDate={side ? besideDay : noteDay} onPlace={openPlace} onAdd={add} onEdit={setEvent} onTop={() => stage.current?.querySelector('.phone-page')?.scrollTo({ top: 0 })} />
            )}
            {tab === 'events' && <EventsView phone today={today} onDay={openDay} onAdd={() => setEvent('new')} onEdit={setEvent} onHolidays={() => { setPage('holidays'); setTab('settings'); }} />}
            {tab === 'settings' && <SettingsView phone page={page} onPage={setPage} onNear={side ? undefined : () => setNear(true)} />}
          </div>
        )}
        {looking && near && <button type="button" className="look-scrim" onClick={() => setNear(false)} aria-label="Back to the options" />}
      </div>

      {!side && <Dock away={looking} design={design} tab={tab} onAdd={() => add(tab === 'month' ? focus.date : (behind.current ?? date))} onTab={(t) => open(() => { setPage(null); if (t === 'day' && tab === 'month') setDate(focus.date); if (t !== 'day') catchUp(); setTab(t); stage.current?.querySelector('.phone-page')?.scrollTo({ top: 0 }); })} />}

      {held && <DayCard date={held} onClose={letGo} onOpen={() => { setHeld(null); openDay(held); }}
        onAdd={() => { setHeld(null); add(held); }} onEdit={(e) => { setHeld(null); setDate(held); setEvent(e); }} />}
      <PlaceQuestion />
      {picking && <MonthPicker phone settings={settings} basis={basis} span={{ first, last }} start={picking} onPick={(d, c) => (c === main ? jump : show)(d)} onClose={() => setPicking(null)} />}
      <EventModal phone isOpen={event !== null} onClose={() => setEvent(null)} selectedDate={date} editEvent={event === 'new' ? null : event} />
    </div>
  );
}

/** A page that a sideways swipe turns, for a week. */
function Turning({ page, onTurn, children }: { page: number; onTurn: (by: 1 | -1) => void; children: ReactNode }) {
  const { track, fingers } = usePager({ page, onTurn, beside: false });
  return <div className="turning" {...fingers}><div ref={track}>{children}</div></div>;
}

/** "22 – 28 March", or "29 Mar – 4 Apr" when the week crosses into another month. */
function weekTitle(from: Date, to: Date): string {
  const month = (d: Date, how: 'long' | 'short') => d.toLocaleDateString('en-US', { month: how });
  return from.getMonth() === to.getMonth() ? `${from.getDate()} – ${to.getDate()} ${month(to, 'long')}` : `${from.getDate()} ${month(from, 'short')} – ${to.getDate()} ${month(to, 'short')}`;
}

interface Sides { left: number; top: number; right: number; foot: number }
/** Where the whole scene goes, and how small, to be seen beside the choices. What it keeps free for the phone's own bar, camera and line is cut off it, so that the rest is larger. */
function sceneIn(page: { width: number; height: number }, room: Sides, free: Sides) {
  const wide = page.width - free.left - free.right, tall = page.height - free.top - free.foot, scale = Math.min(1, (page.width - room.left - room.right) / wide, (page.height - room.top - room.foot) / tall);
  return { scale, x: room.left - free.left * scale, y: room.top - free.top * scale, left: room.left, top: room.top, width: wide * scale, height: tall * scale, clip: `inset(${free.top}px ${free.right}px ${free.foot}px ${free.left}px round ${SEEN_CORNER / scale}px)` };
}
const SEEN_CORNER = 16;
