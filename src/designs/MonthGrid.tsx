import { joinedPath } from './joined';
import { memo, useEffect, useMemo, useRef, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import type { CalendarType, DayData, Settings } from '../types';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { SkyTimes } from '../components/Calendar/SkyTimes';
import { clockText } from '../utils/alerts';
import { dayNumberOf, keyDays, monthNameOf, pakshaName, startsMonth, toISODateString } from '../utils/monthView';
import { getMoonPhase } from '../utils/moonPhase';
import { weekdayNames } from '../utils/numberSystems';
import { softColor } from '../utils/softColor';
import { weekdayColor, weekOrder } from '../utils/weekdays';
import { TIMES, type Fit } from './fit';
import { Shape } from './marks';
import { Marks, saidOf } from './TideGrid';
import { field, isFelt } from './field';
import { feel, play, tiles } from './sound';
import { usePager, type Grab } from './usePager';
import { fitsDay, fitsPlate, namesOf, printable, tinyMonth } from './words';
import { useMonthWidth } from './room';

export const MAIN_PHASES = new Set(['new', 'first-quarter', 'full', 'last-quarter']);

/** A tap does one thing; keeping the finger still for a moment does another. A right click or the menu key counts as holding. */
export function useHold(onTap: () => void, onHold: () => void) {
  const from = useRef<{ x: number; y: number; timer: number } | null>(null), done = useRef(false);
  const stop = () => { if (from.current) clearTimeout(from.current.timer); from.current = null; };
  const fire = () => { stop(); if (!done.current) { done.current = true; onHold(); } };
  // A busy phone tells of a movement late. Waiting for the next picture lets it, so that a swipe is never taken for holding.
  const held = () => { const f = from.current; requestAnimationFrame(() => setTimeout(() => { if (f && from.current === f) fire(); })); };
  useEffect(() => stop, []);
  return {
    onPointerDown: (e: PointerEvent) => { stop(); done.current = false; if (e.button === 0) from.current = { x: e.clientX, y: e.clientY, timer: window.setTimeout(held, 420) }; },
    onPointerMove: (e: PointerEvent) => { if (from.current && Math.hypot(e.clientX - from.current.x, e.clientY - from.current.y) > 10) stop(); },
    onPointerUp: stop, onPointerCancel: stop, onPointerLeave: stop,
    onContextMenu: (e: MouseEvent) => { e.preventDefault(); fire(); },
    // The click that follows letting go of a held day is not a tap.
    onClick: () => { stop(); if (done.current) done.current = false; else onTap(); },
  };
}

interface CellProps { day: DayData; settings: Settings; others: CalendarType[]; chosen: boolean; tint: boolean; at: number; scale: number; onSelect: (d: Date) => void; onHold: (d: Date) => void }

/** The name of a month on its first day. A long one is set smaller, to stay inside the day. */
const Begins = ({ name, of }: { name: string; of: string }) => <span className={`cell-label begins ${of}`} style={name.length > 9 ? { fontSize: 'max(8.5px, calc(9.5px * var(--u)))' } : undefined}>{name}</span>;

/** Dark matter: the moon of a day, and how far from its middle the beads circle that stand for what the day holds. */
const MOON = 28, BEAD = 2.3, ORBIT = 14 + 2.7 + BEAD, REACH = 26;

/** One day. What it holds is the same in every design; how it is drawn is not. */
const Cell = memo(function Cell({ day, settings, others, chosen, tint, at, scale, onSelect, onHold }: CellProps) {
  const { design, primaryCalendar: main, userLocation: place, moonIconStyle: style } = settings, own = settings[`${main}Settings`];
  const moon = getMoonPhase(day.date, place), south = place.latitude < 0, across = Math.min(useMonthWidth(), 560);
  // Dark matter gives every date its own moon, or only the four that turn the month.
  const everyMoon = design === 'matter' && settings.moonRing;
  const press = useHold(() => onSelect(day.date), () => onHold(day.date));
  const calendars = [main, ...others], notes = keyDays(day, calendars, settings), names = namesOf(day, calendars, settings);
  const holiday = day.events.some((e) => e.holiday), color = softColor(weekdayColor(day.dayOfWeek, settings.weekdayColors) || own.textColor, settings.theme) || undefined;
  const opens = others.filter((c) => day.isCurrentMonth && startsMonth(day, c, settings)), icon = day.events.find((e) => e.emoji || e.imageUrl);
  const label = design === 'wall' && day.isCurrentMonth ? names.map((n) => ({ ...n, text: printable(n) })).find((n) => n.text) : undefined;
  const marks = [...day.events.slice(0, 3).map((e) => ({ key: e.id, color: e.holiday ? 'var(--holiday)' : softColor(e.color ?? '', settings.theme) || 'var(--gold-primary)', own: e.color, of: 'yours' as const })), ...notes.map((n) => ({ key: n.name, color: `var(--${n.calendar})`, own: undefined, of: n.calendar }))].slice(0, 3);
  const mainPhase = MAIN_PHASES.has(moon.phase), small = main === 'panchang' ? 0.8 : 1;
  if (design === 'poster') return (
    <button {...press} type="button" aria-current={day.isToday ? 'date' : undefined} aria-label={saidOf(day, settings, calendars)} className={['cell', chosen && 'chosen', day.isToday && 'today', !day.isCurrentMonth && 'outside', day.isPast && 'past', holiday && 'holiday', day.dayOfWeek === 0 && 'sunday'].filter(Boolean).join(' ')}>
      <b className={`cell-main ${own.language}`} style={{ color: holiday ? undefined : color }}>{dayNumberOf(day, main, own.language)}</b>
      {day.isCurrentMonth && <span className="flat-others">{others.map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{dayNumberOf(day, c, settings[`${c}Settings`].language)}</i>)}</span>}
      {day.isCurrentMonth && <Marks day={day} settings={settings} calendars={calendars} />}
    </button>
  );
  // The icon of an event stands in the small line under the number, never beside or over the number itself. When the dates of
  // two more calendars or the name of a month fill that line, a tile wears it on its corner and the wall calendar puts it before the name.
  const badge = icon && design !== 'matter' && <span className="cell-icon" aria-hidden>{icon.emoji ?? <img src={icon.imageUrl} alt="" />}</span>;
  const line = main === 'panchang' ? 'half' : design === 'wall' ? (others.length > 1 ? 'name' : 'others') : opens.length > 0 || others.length > 1 ? 'corner' : 'others';
  const named = line === 'name' && label ? day.events.find((e) => e.title === label.name)?.emoji : undefined;
  return (
    <button {...press} type="button" aria-current={day.isToday ? 'date' : undefined}
      aria-label={[day.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }), ...day.events.map((e) => (e.time ? `${e.title}, ${clockText(e.time)}` : e.title)), ...notes.map((n) => n.name)].join(', ')}
      className={['cell', chosen && 'chosen', day.isToday && 'today', !day.isCurrentMonth && 'outside', settings.fadePast && day.isPast && 'past', holiday && 'holiday', day.dayOfWeek === 0 && 'sunday', tint && 'tint', opens.length > 0 && `opens ${opens[0]}`].filter(Boolean).join(' ')}
      style={{ '--at': at } as CSSProperties}>
      {design === 'matter' && <span className="cell-moon" data-lit={(moon.angle % 360 < 180) === south ? 180 : 0}>{(everyMoon || mainPhase) && <MoonIcon phase={moon.phase} angle={moon.angle} style={style} size={Math.round(MOON * small * scale)} south={south} />}</span>}
      <b className={`cell-main ${own.language}`} style={{ color: holiday ? undefined : color }}>{dayNumberOf(day, main, own.language)}</b>
      {main === 'panchang' && <small className="cell-half">{pakshaName(day.panchang.tithi.paksha, own.language)}{line === 'half' && design !== 'tiles' && badge}</small>}
      {opens.length > 0 && design !== 'wall'
        ? <span className="cell-opens">{opens.map((c) => { const { language } = settings[`${c}Settings`], name = tinyMonth(monthNameOf(day, c, language)); const set = fitsPlate(name, language, (/urdu|arabic/.test(language) ? 9.2 : 10.5) * scale, across / 7 - (chosen && design === 'matter' ? 22 : 14), (design === 'matter' ? 15.5 : 20) * scale - (design === 'matter' ? 0 : 2)); return <i key={c} className={`${c} ${language}`} style={{ fontSize: set.px }}><span style={{ translate: `0 ${set.down}px` }}>{name}</span></i>; })}</span>
        : <span className="cell-others">{others.map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{dayNumberOf(day, c, settings[`${c}Settings`].language)}</i>)}{line === 'others' && design !== 'tiles' && badge}</span>}
      {label ? <span className="cell-label" style={{ color: label.color, fontSize: fitsDay(label.text ?? '', Math.max(9.5, 11.4 * scale), across) }}>{named && `${named} `}{label.text}</span>
        : design === 'wall' && opens.length > 0 && <Begins name={monthNameOf(day, opens[0], settings[`${opens[0]}Settings`].language)} of={`${opens[0]} ${settings[`${opens[0]}Settings`].language}`} />}
      {design === 'wall' && mainPhase && <span className="cell-moon"><MoonIcon phase={moon.phase} angle={moon.angle} style={style} size={Math.round(19 * scale)} south={south} /></span>}
      {settings.dayTimes && <SkyTimes date={day.date} place={place} />}
      {design === 'tiles' ? (badge || mainPhase || marks.length > 0) && <span className="cell-foot" style={opens.length > 0 && scale < 0.95 && !settings.dayTimes ? { top: '89.5%' } : undefined} aria-hidden>
        {mainPhase && <MoonIcon phase={moon.phase} angle={moon.angle} style={style} size={10} south={south} />}{badge}{marks.filter((m) => !(icon && m.key === icon.id)).slice(0, badge ? 2 : 3).map((m) => <em key={m.key} style={{ color: m.color }}><Shape of={m.of === 'yours' ? 'star' : m.of} size={8 * Math.min(1, Math.max(0.75, scale))} /></em>)}
      </span>
        : marks.length > 0 && <svg className="cell-marks" width={2 * REACH * small * scale} height={2 * REACH * small * scale} viewBox={`${-REACH} ${-REACH} ${2 * REACH} ${2 * REACH}`} style={{ margin: -REACH * small * scale }} aria-hidden>{marks.filter((m) => m.color !== 'var(--holiday)').map((m, i, all) => {
          const turn = Math.PI * (-0.25 + (i - (all.length - 1) / 2) * 0.13);
          return <circle key={m.key} className={m.of} style={{ fill: !chosen ? m.color : m.of === 'yours' ? softColor(m.own ?? '', settings.theme === 'dark' ? 'light' : 'dark') || 'var(--on-accent)' : m.of === 'gregorian' ? 'var(--on-accent)' : `var(--${m.of}-chosen)` }} cx={Math.cos(turn) * ORBIT} cy={Math.sin(turn) * ORBIT} r={BEAD} />;
        })}</svg>}
    </button>
  );
});

export interface MonthPage { /** Colour tiles: what the chosen day and its card are coloured by, and how wide the days are. */ joined?: { tone: string; width: number }; key: string; days: DayData[]; focus: DayData; fit: Fit; opened?: ReactNode; /** Poster: the line at the foot of the sheet, turned over with it. */ foot?: ReactNode; /** The month's names, where they are part of the page that is turned: the main calendar's first. */ spans?: { calendar: CalendarType; language: string; months: string; year: string }[] }
interface PageProps { page: MonthPage; settings: Settings; others: CalendarType[]; at: number; how: string; onSelect: (d: Date) => void; onHold: (d: Date) => void }

const heightOf = ({ days, fit, opened }: MonthPage, times: boolean) => (days.length / 7) * (fit.row + (times ? TIMES : 0)) + (opened ? fit.card : 0);

/** The month's weeks. The chosen day can open below its own week, which moves the weeks after it down. */
export const Weeks = memo(function Weeks({ page: { days, focus, fit, opened, joined }, settings, others, at, how, onSelect, onHold }: PageProps) {
  const weeks = Array.from({ length: days.length / 7 }, (_, i) => days.slice(i * 7, i * 7 + 7)), place = days.indexOf(focus), row = Math.floor(place / 7), column = place % 7;
  const tall = fit.row + (settings.dayTimes && settings.design !== 'poster' ? TIMES : 0), card = opened ? fit.card : 0, top = (i: number) => i * tall + (i > row ? card : 0);
  // The month that most of the page belongs to in the first of the other calendars, shown by a tint.
  const other = others[0], monthOn = (d: DayData) => (other === 'hijri' ? d.hijri.month : other === 'panchang' ? d.panchang.masa.month : d.gregorian.month), middle = other && monthOn(days[Math.floor(days.length / 2)]);
  return (
    <div className="grid-page" inert={at !== 0} aria-hidden={at !== 0} style={{ '--u': fit.scale.toFixed(3), '--row': `${tall}px`, '--card': `${card}px`, '--side': at } as CSSProperties}>
      <i className={`grid-puck ${focus.events.some((e) => e.holiday) ? 'holiday' : ''}`} aria-hidden style={{ transform: `translate(${column * 100}%, ${top(row)}px)` }} />
      {joined && opened && <svg className={`grid-joined ${joined.tone}`} aria-hidden width="100%" height={tall + card} style={{ top: top(row) }}><path d={joinedPath({ width: joined.width, column, row: tall, card, gap: 4, corner: Math.min(14, fit.row * 0.23) })} /></svg>}
      <div className={`grid-weeks ${how}`}>
        {weeks.map((w, i) => (
          <div key={toISODateString(w[0].date)} className="grid-week" style={{ transform: `translateY(${top(i)}px)` }}>
            {w.map((d, n) => <Cell key={toISODateString(d.date)} day={d} settings={settings} others={others} chosen={d === focus} tint={!!other && monthOn(d) === middle} at={i + n} scale={fit.scale} onSelect={onSelect} onHold={onHold} />)}
          </div>
        ))}
      </div>
      {opened && <div key={row} className="grid-opened" style={{ top: (row + 1) * tall, height: card, '--column': column } as CSSProperties}>{opened}</div>}
    </div>
  );
});

/** The month on show with the ones before and after it on either side, so that a finger can pull them in. */
export function MonthGrid({ page, before, after, settings, others, turned, onSelect, onHold, onTurn, onReach }: {
  page: MonthPage; before: MonthPage | null; after: MonthPage | null; settings: Settings; others: CalendarType[];
  /** How the month came to be on show: turned by a button, or slid in by a finger. */ turned: 'from-left' | 'from-right' | ''; onSelect: (d: Date) => void; onHold: (d: Date) => void; onTurn: (by: 1 | -1) => void; onReach: () => void;
}) {
  // The days feel the finger: a tap for a moment, and a finger that rests and then moves for as long as it stays down.
  const root = useRef<HTMLDivElement>(null), held = useRef<{ f: ReturnType<typeof field>; day: string } | null>(null), { design } = settings;
  const heard = useMemo(() => () => { if (design === 'tiles') tiles(); else if (design === 'matter') play('glow', 'light-touch', 0.6); else if (design === 'wall') play('press', 'press', 0.45); }, [design]);
  // A month that comes in is printed, or laid out tile by tile. Dark matter's light has a sound of its own.
  const was = useRef(page.key);
  useEffect(() => { if (was.current === page.key) return; was.current = page.key; if (design === 'wall') play('press', 'press', 0.9); else if (design === 'tiles') tiles(); }, [page.key, design]);
  const grab = useMemo<Grab>(() => ({
    take: (x, y) => { if (!root.current || !isFelt(design)) return false; const f = field(root.current, design); held.current = { f, day: '' }; f.at(x, y, true); feel(); return true; },
    pull: (_, x, y) => {
      const h = held.current;
      if (!h) return;
      h.f.at(x, y);
      const day = document.elementFromPoint?.(x, y)?.closest('.cell')?.getAttribute('aria-label') ?? '';
      if (day !== h.day) { if (h.day) feel(); h.day = day; }
    },
    free: () => { held.current?.f.rest(); held.current = null; },
  }), [design]);
  const { track, fingers } = usePager({ page: page.key, onTurn, beside: true, onStart: onReach, grab });
  const touch = (e: MouseEvent) => {
    if (!root.current || !isFelt(design) || !(e.target as Element).closest('.cell') || !e.clientX) return;
    const f = field(root.current, design, false); f.at(e.clientX, e.clientY, true); setTimeout(f.rest, 120); feel(); heard();
  };
  const sheets = [before && { page: before, at: -1 }, { page, at: 0 }, after && { page: after, at: 1 }].filter((s) => !!s);
  return (
    <div ref={root} className="month-grid" {...fingers} onClick={touch}>
      <div className="grid-names">{weekOrder(settings.firstDayOfWeek).map((i) => <span key={i} className={i === 0 ? 'sunday' : ''}>{settings.design === 'wall' ? weekdayNames.english.short[i] : weekdayNames.english.short[i].slice(0, settings.design === 'tiles' ? 1 : 3)}</span>)}</div>
      <div ref={track} className={`grid-days ${settings.gridLines ? 'lined' : ''} ${settings.dayTimes ? 'timed' : ''} ${others.length > 1 ? 'pair' : ''} ${settings.cellShape}`} style={{ height: heightOf(page, settings.dayTimes) }}>
        {sheets.map((s) => <Weeks key={s.page.key} page={s.page} at={s.at} how={s.at === 0 ? turned : ''} settings={settings} others={others} onSelect={onSelect} onHold={onHold} />)}
      </div>
    </div>
  );
}
