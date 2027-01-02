import { inkWidth, layOthers } from './words';
import { TURNS, useLettering } from './MonthHead';
import { memo, useCallback, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type RefObject } from 'react';
import type { CalendarType, DayData, Settings } from '../types';
import { clockText } from '../utils/alerts';
import { dayNumberOf, keyDays, pakshaName, toISODateString } from '../utils/monthView';
import { getMoonPhase } from '../utils/moonPhase';
import { weekdayNames } from '../utils/numberSystems';
import { softColor } from '../utils/softColor';
import { weekdayColor, weekOrder } from '../utils/weekdays';
import { MAIN_PHASES, useHold, type MonthPage } from './MonthGrid';
import { leadTo } from './led';
import { clamp, prefersStill } from './motion';
import { dayPath, fitOf, levelOf, seaPath, type Shore } from './sea';
import { feel, play, washing } from './sound';
import { usePager, type Grab } from './usePager';
import { useShare } from './room';

const SIDE = 8;
const smooth = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);

/** What stands under a date: a bar for each event, and a dot for a day the calendars themselves mark, or where the moon turns. */
export function Marks({ day, settings, calendars }: { day: DayData; settings: Settings; calendars: CalendarType[] }) {
  const { phase } = getMoonPhase(day.date, settings.userLocation), notes = keyDays(day, calendars, settings), moon = MAIN_PHASES.has(phase) && phase;
  const events = [...day.events].sort((a, b) => Number(!!b.holiday) - Number(!!a.holiday)).slice(0, 3);
  if (!events.length && !notes.length && !moon) return null;
  return <span className="flat-marks" aria-hidden>{events.map((e) => <i key={e.id} className={e.holiday ? 'off' : ''} />)}{notes.slice(0, 1).map((n) => <em key={n.name} className={n.calendar} />)}{moon && <em className={`moon ${moon}`} />}</span>;
}
export const saidOf = (day: DayData, settings: Settings, calendars: CalendarType[]) => [day.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }), ...day.events.map((e) => (e.time ? `${e.title}, ${clockText(e.time)}` : e.title)), ...keyDays(day, calendars, settings).map((n) => n.name)].join(', ');

const Day = memo(function Day({ day, settings, others, chosen, onSelect, onHold }: { day: DayData; settings: Settings; others: CalendarType[]; chosen: boolean; onSelect: (d: Date) => void; onHold: (d: Date) => void }) {
  const press = useHold(() => onSelect(day.date), () => onHold(day.date)), main = settings.primaryCalendar, { language } = settings[`${main}Settings`], calendars = [main, ...others], here = day.isCurrentMonth;
  const color = weekdayColor(day.dayOfWeek, settings.weekdayColors);
  return (
    <button {...press} type="button" aria-current={day.isToday ? 'date' : undefined} aria-label={saidOf(day, settings, calendars)} style={color ? { '--wet-own': softColor(color, 'dark'), '--own': softColor(color, settings.theme) } as CSSProperties : undefined}
      className={['tide-day', chosen && 'chosen', day.isToday && here && 'today', !here && 'outside', day.events.some((e) => e.holiday) && 'off', color && 'colored'].filter(Boolean).join(' ')}>
      {main === 'panchang' && here && <small>{pakshaName(day.panchang.tithi.paksha, language)}</small>}
      <b className={language}>{dayNumberOf(day, main, language)}</b>
      {here && <span className="flat-others">{others.map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{dayNumberOf(day, c, settings[`${c}Settings`].language)}</i>)}</span>}
      {here && <Marks day={day} settings={settings} calendars={calendars} />}
    </button>
  );
});

/** Draws the water of a month at its level, lets it flow there from another, and lets a finger lead it. */
export function useWater({ root, sea, shore, rest, from, at, head = 0, onHand, days, cells, box: field, here }: {
  root: RefObject<HTMLElement | null>; sea: RefObject<SVGPathElement | null>; shore: Shore; rest: number; from: number | null; at: -1 | 0 | 1; head?: number; onHand?: (g: Grab) => void; days: DayData[];
  /** What finds the days, and what they lie in. */ cells: string; box: string; /** Whether today is in this month. */ here: boolean;
}) {
  const { row, rows: weeks, side } = shore;
  const level = useRef(rest), going = useRef(0), once = useRef(false);

  useLayoutEffect(() => {
    /** Draws the water at a level, and turns light whatever is under it. */
    const flood = (l: number, there: boolean) => {
      level.current = l;
      sea.current?.setAttribute('d', seaPath(l, shore));
      const e = root.current;
      if (!e) return;
      // The bar above the page changes with the water too, not before it.
      if (at === 0 && !shore.cove) e.closest('.phone-app')?.toggleAttribute('data-wet-bar', shore.top * (1 + l) > head * 0.8);
      const wet = (x: Element, on: boolean) => { if (x.hasAttribute('data-wet') !== on) x.toggleAttribute('data-wet', on); };
      e.querySelectorAll('.tide-title').forEach((x) => wet(x, l > -0.45)); e.querySelectorAll('.tide-names').forEach((x) => wet(x, l > -0.12));
      e.querySelectorAll(cells).forEach((x, i) => wet(x, l * 7 >= i + 0.5));
      if (e.hasAttribute('data-there') !== there) e.toggleAttribute('data-there', there);
    };
    // A finger that rests on the days and then moves takes the water with it, and it flows back when it is let go.
    let busy = false;
    const e0 = root.current;
    const lead = () => {
      let aim = rest, speed = 0, held = true, last = performance.now(), on = -1, frame = 0;
      const { wide } = fitOf(shore), box = () => root.current?.querySelector(field)?.getBoundingClientRect();
      const to = (x: number, y: number) => {
        const b = box();
        if (!b) return;
        const px = x - b.left, r = clamp(Math.floor((y - b.top) / row), 0, weeks - 1), c = clamp(Math.floor((px - side) / wide), 0, 6), i = r * 7 + c;
        aim = r + clamp((px - side) / (7 * wide));
        if (i !== on) { if (on >= 0) feel(); on = i; leadTo(days[i]); }
      };
      const step = (t: number) => {
        const dt = Math.min(0.25, Math.max(0, t - last) / 1000), was = level.current, parts = Math.ceil(dt / 0.017); last = t;
        let l = was;
        // In short steps, so that a phone with few pictures a second sees the same water, not a slower one.
        for (let i = 0; i < parts; i++) {
          const d = dt / parts;
          if (held) l += (aim - l) * Math.min(1, d * 18);
          else { speed += (-70 * (l - rest) - 11 * speed) * d; l += speed * d; }
        }
        washing(clamp(Math.abs(l - was) / Math.max(dt, 0.008) / 5));
        if (!held && Math.abs(l - rest) < 0.012 && Math.abs(speed) < 0.08) { flood(rest, true); busy = false; root.current?.removeAttribute('data-led'); if (here) play('drop', 'water-drop', 0.7); return; }
        flood(clamp(l, -1, weeks + 1), true);
        frame = going.current = requestAnimationFrame(step);
      };
      return {
        start: (x: number, y: number) => { busy = true; root.current?.setAttribute('data-led', ''); to(x, y); cancelAnimationFrame(going.current); frame = going.current = requestAnimationFrame(step); },
        to, free: () => { held = false; leadTo(null); root.current?.setAttribute('data-led', 'back'); }, stop: () => { leadTo(null); cancelAnimationFrame(frame); },
      };
    };
    let led: ReturnType<typeof lead> | null = null;
    if (at === 0) onHand?.({
      take: (x, y) => { const b = root.current?.querySelector(field)?.getBoundingClientRect(); if (busy || prefersStill() || !b || y < b.top || y > b.bottom) return false; led = lead(); led.start(x, y); feel(); return true; },
      pull: (_, x, y) => led?.to(x, y), free: () => led?.free(),
    });
    cancelAnimationFrame(going.current);
    const start = once.current ? level.current : from ?? rest;
    once.current = true;
    if (Math.abs(start - rest) < 0.01 || prefersStill()) { flood(rest, true); return () => { led?.stop(); e0?.removeAttribute('data-led'); }; }
    const t0 = performance.now(), long = 420 + Math.min(1000, Math.abs(rest - start) * 260);
    const step = (t: number) => { const k = clamp((t - t0) / long); flood(start + (rest - start) * smooth(k), k > 0.86); if (k < 1) { washing(Math.sin(Math.PI * k) * 0.7); going.current = requestAnimationFrame(step); } else { busy = false; if (here) play('drop', 'water-drop', 0.7); } };
    busy = true;
    flood(start, false);
    going.current = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(going.current); once.current = false; e0?.removeAttribute('data-led'); flood(rest, true); };
  }, [root, sea, shore, rest, from, at, head, onHand, days, row, weeks, here, side, cells, field]);
}

interface PageProps { onHand?: (g: Grab) => void; page: MonthPage; at: -1 | 0 | 1; from: number | null; settings: Settings; others: CalendarType[]; width: number; head: number; height: number; onSelect: (d: Date) => void; onHold: (d: Date) => void; onPick: (c: CalendarType) => void }

/** A month with its name, its days and its own water. */
const Page = memo(function Page({ page: { days, focus, fit, spans = [] }, at, from, settings, others, width, head, height, onSelect, onHold, onPick, onHand }: PageProps) {
  const root = useRef<HTMLDivElement>(null), sea = useRef<SVGPathElement>(null), rest = levelOf(days), weeks = days.length / 7, [own, ...beside] = spans;
  const shore = useMemo<Shore>(() => ({ width, height, top: head + fit.title + fit.names, row: fit.row, rows: weeks, columns: 7, side: SIDE }), [width, height, head, fit, weeks]);
  const here = days.findIndex((d) => d.isToday && d.isCurrentMonth), { half, radius } = fitOf(shore);
  useWater({ root, sea, shore, rest, from, at, head, onHand, days, cells: '.tide-day', box: '.tide-days', here: here >= 0 });

  // Two other calendars have a line each and no more, so that the year above them stays clear of the buttons.
  useLettering();
  const { low } = useShare();
  const latin = own && !/urdu|arabic|hindi/.test(own.language), room = width - 58 - (low ? TURNS : 0), name = own ? inkWidth(own.months, 1, own.language, 600) : 1, most = latin ? 60 : 44;
  const laid = layOthers(beside, beside.length > 1 ? 12 : 14, room - name * Math.min(36, (room * 0.66) / name), { split: beside.length > 1 ? 99 : 16 }), size = Math.min(low ? 36 : most, (room - Math.max(laid.width, inkWidth(own?.year ?? '', 17, own?.language ?? 'english'))) / name);
  return (
    <div ref={root} className="grid-page tide-page" inert={at !== 0} aria-hidden={at !== 0} style={{ '--side': at, '--row': `${fit.row}px`, '--n': `${Math.min(31, fit.row * 0.32).toFixed(1)}px`, '--u': fit.scale.toFixed(3), '--half': `${half}px`, '--round': `${radius}px` } as CSSProperties}>
      <svg className="tide-sea" width={width} height={height} style={{ top: -head }} aria-hidden><path ref={sea} />{here >= 0 && <path className="tide-now" d={dayPath(here, shore)} />}</svg>
      <div className="tide-title" style={{ height: fit.title }}>
        {own && <button type="button" className={`big-title ${own.language}`} style={{ fontSize: size }} onClick={() => onPick(own.calendar)} aria-label={`${own.months} ${own.year}, choose a month`}>{own.months}</button>}
        <p style={{ fontSize: laid.px }}>{own && <button type="button" className={own.language} onClick={() => onPick(own.calendar)} aria-label="Choose a month"><b>{own.year}</b></button>}{beside.map((s, i) => <button key={s.calendar} type="button" className={`${s.calendar} ${s.language}`} onClick={() => onPick(s.calendar)}>{laid.lines[i].map((l) => <span key={l}>{l}</span>)}</button>)}</p>
      </div>
      <div className="tide-names" style={{ height: fit.names }}>{weekOrder(settings.firstDayOfWeek).map((i) => <span key={i} className={i === 0 ? 'sunday' : ''}>{weekdayNames.english.short[i].slice(0, 3)}</span>)}</div>
      <div className="tide-days">{days.map((d) => <Day key={toISODateString(d.date)} day={d} settings={settings} others={others} chosen={d === focus} onSelect={onSelect} onHold={onHold} />)}</div>
    </div>
  );
});

/** Tide: the month in two colours. The days that have passed are under water, and it stops at today. */
export function TideGrid({ page, before, after, settings, others, width, head, height, turned, onSelect, onHold, onTurn, onReach, onPick }: {
  page: MonthPage; before: MonthPage | null; after: MonthPage | null; settings: Settings; others: CalendarType[]; width: number; /** Height of the bar above it, which the water reaches over. */ head: number; /** Height of the first screen. */ height: number;
  turned: 'from-left' | 'from-right' | ''; onSelect: (d: Date) => void; onHold: (d: Date) => void; onTurn: (by: 1 | -1) => void; onReach: () => void; onPick: (c: CalendarType) => void;
}) {
  const hand = useRef<Grab | null>(null), onHand = useCallback((g: Grab) => { hand.current = g; }, []), grab = useMemo<Grab>(() => ({ take: (x, y) => hand.current?.take(x, y) ?? false, pull: (dx, x, y) => hand.current?.pull(dx, x, y), free: (t) => hand.current?.free(t) }), []);
  const { track, fingers } = usePager({ page: page.key, onTurn, beside: true, onStart: onReach, grab });
  // A ring runs out over the water, or over the dry days, from where it was touched.
  const ripple = (e: MouseEvent<HTMLElement>) => {
    const day = (e.target as Element).closest('.tide-day'), sea = day?.closest('.tide-page')?.querySelector('.tide-sea');
    if (!day || !sea || !e.clientX) return;
    feel();
    if (prefersStill()) return;
    const b = sea.getBoundingClientRect(), c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', String(e.clientX - b.left)); c.setAttribute('cy', String(e.clientY - b.top)); c.setAttribute('r', '4'); c.setAttribute('class', day.hasAttribute('data-wet') ? 'ripple wet' : 'ripple');
    sea.append(c);
    const run = c.animate?.([{ r: '6px', opacity: 0.55, strokeWidth: '5px' }, { r: '86px', opacity: 0, strokeWidth: '1px' }], { duration: 720, easing: 'cubic-bezier(0.15, 0.7, 0.4, 1)' });
    if (run) run.onfinish = run.oncancel = () => c.remove(); else c.remove();
  };
  // The water starts from where it stood in the month before when a button turns the page. A finger brings the month with its water in it.
  const [was, setWas] = useState<{ key: string; level: number; from: number | null }>({ key: page.key, level: levelOf(page.days), from: -1 });
  if (was.key !== page.key) setWas({ key: page.key, level: levelOf(page.days), from: turned ? was.level : null });
  const sheets = [before && { page: before, at: -1 as const }, { page, at: 0 as const }, after && { page: after, at: 1 as const }].filter((s) => !!s);
  return (
    <div className="month-grid tide-grid" {...fingers} onClick={ripple}>
      <div ref={track} className="grid-days" style={{ height: page.fit.title + page.fit.names + (page.days.length / 7) * page.fit.row }}>
        {sheets.map((s) => <Page key={`${s.page.key}${s.at === 0 && was.from !== null ? 'flow' : ''}`} page={s.page} at={s.at} from={s.at === 0 ? was.from : null} settings={settings} others={others} width={width} head={head} height={height} onSelect={onSelect} onHold={onHold} onPick={onPick} onHand={s.at === 0 ? onHand : undefined} />)}
      </div>
    </div>
  );
}
