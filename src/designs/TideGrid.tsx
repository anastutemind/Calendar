import { inkWidth, layOthers } from './words';
import { useLettering } from './MonthHead';
import { memo, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { CalendarType, DayData, Settings } from '../types';
import { clockText } from '../utils/alerts';
import { dayNumberOf, keyDays, pakshaName, toISODateString } from '../utils/monthView';
import { getMoonPhase } from '../utils/moonPhase';
import { weekdayNames } from '../utils/numberSystems';
import { softColor } from '../utils/softColor';
import { weekdayColor, weekOrder } from '../utils/weekdays';
import { TIDE_NAMES, TIDE_TITLE } from './fit';
import { MAIN_PHASES, useHold, type MonthPage } from './MonthGrid';
import { clamp, prefersStill } from './motion';
import { dayPath, fitOf, levelOf, seaPath, type Shore } from './sea';
import { usePager } from './usePager';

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

interface PageProps { page: MonthPage; at: -1 | 0 | 1; from: number | null; settings: Settings; others: CalendarType[]; width: number; head: number; height: number; onSelect: (d: Date) => void; onHold: (d: Date) => void; onPick: (c: CalendarType) => void }

/** A month with its name, its days and its own water. */
const Page = memo(function Page({ page: { days, focus, fit, spans = [] }, at, from, settings, others, width, head, height, onSelect, onHold, onPick }: PageProps) {
  const root = useRef<HTMLDivElement>(null), sea = useRef<SVGPathElement>(null), rest = levelOf(days), weeks = days.length / 7, [own, ...beside] = spans;
  const shore = useMemo<Shore>(() => ({ width, height, top: head + TIDE_TITLE + TIDE_NAMES, row: fit.row, rows: weeks, columns: 7, side: SIDE }), [width, height, head, fit.row, weeks]);
  const here = days.findIndex((d) => d.isToday && d.isCurrentMonth), { half, radius } = fitOf(shore);
  const level = useRef(rest), going = useRef(0), once = useRef(false);

  useLayoutEffect(() => {
    /** Draws the water at a level, and turns light whatever is under it. */
    const flood = (l: number, there: boolean) => {
      level.current = l;
      sea.current?.setAttribute('d', seaPath(l, shore));
      const e = root.current;
      if (!e) return;
      // The bar above the page changes with the water too, not before it.
      if (at === 0) e.closest('.phone-app')?.toggleAttribute('data-wet-bar', shore.top * (1 + l) > head * 0.8);
      const wet = (x: Element, on: boolean) => { if (x.hasAttribute('data-wet') !== on) x.toggleAttribute('data-wet', on); };
      e.querySelectorAll('.tide-title').forEach((x) => wet(x, l > -0.45)); e.querySelectorAll('.tide-names').forEach((x) => wet(x, l > -0.12));
      e.querySelectorAll('.tide-day').forEach((x, i) => wet(x, l * 7 >= i + 0.5));
      if (e.hasAttribute('data-there') !== there) e.toggleAttribute('data-there', there);
    };
    cancelAnimationFrame(going.current);
    const start = once.current ? level.current : from ?? rest;
    once.current = true;
    if (Math.abs(start - rest) < 0.01 || prefersStill()) { flood(rest, true); return; }
    const t0 = performance.now(), long = 420 + Math.min(1000, Math.abs(rest - start) * 260);
    const step = (t: number) => { const k = clamp((t - t0) / long); flood(start + (rest - start) * smooth(k), k > 0.86); if (k < 1) going.current = requestAnimationFrame(step); };
    flood(start, false);
    going.current = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(going.current); once.current = false; flood(rest, true); };
  }, [shore, rest, from, at, head]);

  // Two other calendars have a line each and no more, so that the year above them stays clear of the buttons.
  useLettering();
  const latin = own && !/urdu|arabic|hindi/.test(own.language), room = width - 58, name = own ? inkWidth(own.months, 1, own.language, 600) : 1, most = latin ? 60 : 44;
  const laid = layOthers(beside, beside.length > 1 ? 12 : 14, room - name * Math.min(36, (room * 0.66) / name), { split: beside.length > 1 ? 99 : 16 }), size = Math.min(most, (room - Math.max(laid.width, inkWidth(own?.year ?? '', 17, own?.language ?? 'english'))) / name);
  return (
    <div ref={root} className="grid-page tide-page" inert={at !== 0} aria-hidden={at !== 0} style={{ '--side': at, '--row': `${fit.row}px`, '--n': `${Math.min(31, fit.row * 0.32).toFixed(1)}px`, '--u': fit.scale.toFixed(3), '--half': `${half}px`, '--round': `${radius}px` } as CSSProperties}>
      <svg className="tide-sea" width={width} height={height} style={{ top: -head }} aria-hidden><path ref={sea} />{here >= 0 && <path className="tide-now" d={dayPath(here, shore)} />}</svg>
      <div className="tide-title" style={{ height: TIDE_TITLE }}>
        {own && <button type="button" className={`big-title ${own.language}`} style={{ fontSize: size }} onClick={() => onPick(own.calendar)} aria-label={`${own.months} ${own.year}, choose a month`}>{own.months}</button>}
        <p style={{ fontSize: laid.px }}>{own && <button type="button" className={own.language} onClick={() => onPick(own.calendar)} aria-label="Choose a month"><b>{own.year}</b></button>}{beside.map((s, i) => <button key={s.calendar} type="button" className={`${s.calendar} ${s.language}`} onClick={() => onPick(s.calendar)}>{laid.lines[i].map((l) => <span key={l}>{l}</span>)}</button>)}</p>
      </div>
      <div className="tide-names" style={{ height: TIDE_NAMES }}>{weekOrder(settings.firstDayOfWeek).map((i) => <span key={i} className={i === 0 ? 'sunday' : ''}>{weekdayNames.english.short[i].slice(0, 3)}</span>)}</div>
      <div className="tide-days">{days.map((d) => <Day key={toISODateString(d.date)} day={d} settings={settings} others={others} chosen={d === focus} onSelect={onSelect} onHold={onHold} />)}</div>
    </div>
  );
});

/** Tide: the month in two colours. The days that have passed are under water, and it stops at today. */
export function TideGrid({ page, before, after, settings, others, width, head, height, turned, onSelect, onHold, onTurn, onReach, onPick }: {
  page: MonthPage; before: MonthPage | null; after: MonthPage | null; settings: Settings; others: CalendarType[]; width: number; /** Height of the bar above it, which the water reaches over. */ head: number; /** Height of the first screen. */ height: number;
  turned: 'from-left' | 'from-right' | ''; onSelect: (d: Date) => void; onHold: (d: Date) => void; onTurn: (by: 1 | -1) => void; onReach: () => void; onPick: (c: CalendarType) => void;
}) {
  const { track, fingers } = usePager({ page: page.key, onTurn, beside: true, onStart: onReach });
  // The water starts from where it stood in the month before when a button turns the page. A finger brings the month with its water in it.
  const [was, setWas] = useState<{ key: string; level: number; from: number | null }>({ key: page.key, level: levelOf(page.days), from: -1 });
  if (was.key !== page.key) setWas({ key: page.key, level: levelOf(page.days), from: turned ? was.level : null });
  const sheets = [before && { page: before, at: -1 as const }, { page, at: 0 as const }, after && { page: after, at: 1 as const }].filter((s) => !!s);
  return (
    <div className="month-grid tide-grid" {...fingers}>
      <div ref={track} className="grid-days" style={{ height: TIDE_TITLE + TIDE_NAMES + (page.days.length / 7) * page.fit.row }}>
        {sheets.map((s) => <Page key={`${s.page.key}${s.at === 0 && was.from !== null ? 'flow' : ''}`} page={s.page} at={s.at} from={s.at === 0 ? was.from : null} settings={settings} others={others} width={width} head={head} height={height} onSelect={onSelect} onHold={onHold} onPick={onPick} />)}
      </div>
    </div>
  );
}
