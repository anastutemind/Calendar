import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type RefObject } from 'react';
import type { CalendarType, DayData, Design, Settings } from '../types';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { dayNumberOf, pakshaName, toISODateString } from '../utils/monthView';
import { getMoonPhase } from '../utils/moonPhase';
import { weekdayNames } from '../utils/numberSystems';
import { softColor } from '../utils/softColor';
import { weekdayColor, weekOrder } from '../utils/weekdays';
import { field, isFelt } from './field';
import { lookOf, Stones, type Sheet, type Stage } from './MarbleGrid';
import { MAIN_PHASES, useHold } from './MonthGrid';
import { useLettering } from './MonthHead';
import { dayPath, fitOf, levelOf, type Shore } from './sea';
import { prefersStill } from './motion';
import { feel, play, tiles } from './sound';
import { saidOf, useWater } from './TideGrid';
import { useCurl } from './useCurl';
import { usePager, type Follower, type Grab } from './usePager';
import { layNames, middleOf, shortName, spreads, type WideFit, type Written } from './wide';
import { inkWidth, namesOf } from './words';

/** One month of the wide layout: its days and the measures it is drawn with. */
export interface WidePage { key: string; days: DayData[]; focus: DayData; fit: WideFit }

const LATIN: Record<Design, string> = { marble: 'Geist', tide: 'Familjen Grotesk', poster: 'Instrument Sans', matter: 'Sora', wall: 'Anek', tiles: 'Bricolage Grotesque' };

interface CellProps { day: DayData; settings: Settings; others: CalendarType[]; chosen: boolean; name: Written | null; color?: string; /** Dark matter: how large the moon beside the date is. */ moon: number; onSelect: (d: Date) => void; onHold: (d: Date) => void }

/** A day with its date, the same day in the other calendars beside it, and under them what it is called. */
const Cell = memo(function Cell({ day, settings, others, chosen, name, color, moon, onSelect, onHold }: CellProps) {
  const press = useHold(() => onSelect(day.date), () => onHold(day.date)), { primaryCalendar: main, userLocation: place, theme } = settings, { language } = settings[`${main}Settings`], here = day.isCurrentMonth;
  const off = day.events.some((e) => e.holiday), own = softColor(weekdayColor(day.dayOfWeek, settings.weekdayColors), theme), sky = moon ? getMoonPhase(day.date, place) : null, south = place.latitude < 0;
  return (
    <button {...press} type="button" aria-current={day.isToday && here ? 'date' : undefined} aria-label={saidOf(day, settings, [main, ...others])}
      className={['wide-cell', chosen && 'chosen', day.isToday && here && 'today', !here && 'outside', here && off && 'off', settings.fadePast && day.isPast && 'past', own && 'colored', day.dayOfWeek === 0 && 'sunday'].filter(Boolean).join(' ')}
      style={own ? { '--own': own, '--wet-own': softColor(weekdayColor(day.dayOfWeek, settings.weekdayColors), 'dark') } as CSSProperties : undefined}>
      <span className="wide-date">
        {sky && here && <span className="wide-moon" data-lit={(sky.angle % 360 < 180) === south ? 180 : 0}><MoonIcon phase={sky.phase} angle={sky.angle} style={settings.moonIconStyle} size={moon} south={south} /></span>}
        <b className={language}>{dayNumberOf(day, main, language)}</b>
        {here && (others.length > 0 || main === 'panchang') && <span className="wide-subs">
          {main === 'panchang' && <i className={`panchang half ${language}`}>{pakshaName(day.panchang.tithi.paksha, language)}</i>}
          {others.map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{dayNumberOf(day, c, settings[`${c}Settings`].language)}</i>)}
        </span>}
      </span>
      {name && <span className="wide-name" style={{ fontSize: name.px, marginLeft: name.off, color }}>{name.lines.map((l) => <span key={l}>{l}</span>)}</span>}
    </button>
  );
});

interface SheetProps { page: WidePage; at: -1 | 0 | 1; from: number | null; settings: Settings; others: CalendarType[]; width: number; /** Height of the days and of all that is under them on the first screen. */ height: number; moons: boolean; onSelect: (d: Date) => void; onHold: (d: Date) => void; onHand?: (g: Grab) => void }
/** How far the water of Tide reaches up behind the weekdays. */
const UNDER = 24;

const Month = memo(function Month({ page: { days, focus, fit }, at, from, settings, others, width, height, moons, onSelect, onHold, onHand }: SheetProps) {
  const letters = useLettering();
  const { design, primaryCalendar: main, moonRing } = settings, type = Object.values(settings.fonts).join();
  const named = useMemo(() => days.map((d) => { if (!d.isCurrentMonth) return null; const all = namesOf(d, [main, ...others], settings), first = all[0]; return first ? { text: shortName(first.name), tail: all.length > 1 ? ` +${all.length - 1}` : '', color: first.of === 'yours' && !first.holiday && settings.theme === 'dark' ? first.color.replace('62%', '48%') : first.color } : null; }), [days, main, others, settings]);
  const written = useMemo(() => { const wide = (t: string) => inkWidth(t, 40, 'english', 600, LATIN[design]) / 40, filled = (d?: DayData) => !!d && design !== 'marble' && (d === focus || d.isToday); void type; void letters; return Array.from({ length: fit.weeks }, (_, w) => layNames(named.slice(w * 7, w * 7 + 7), fit, spreads(design), wide, 10, (i) => filled(days[w * 7 + i]))).flat(); }, [named, fit, design, type, days, focus, letters]);
  return (
    <div className="wide-page" data-side={at} inert={at !== 0} aria-hidden={at !== 0} style={{ '--at': at, '--row': `${fit.row}px`, '--mid': `${fit.mid}px`, '--under': `${fit.under}px`, '--num': `${fit.num}px`, '--sub': `${fit.sub}px`, '--line': `${fit.line}px`, '--r': `${fit.r}px` } as CSSProperties}>
      {design === 'tide' && <Water days={days} fit={fit} width={width} height={height} at={at} from={from} onHand={onHand} />}
      <div className="wide-days" style={{ padding: `0 ${fit.end}px 0 ${fit.side}px` }}>
        {days.map((d, i) => <Cell key={toISODateString(d.date)} day={d} settings={settings} others={others} chosen={d === focus} name={written[i]} color={named[i]?.color} moon={moons && (moonRing || MAIN_PHASES.has(getMoonPhase(d.date, settings.userLocation).phase)) ? Math.round(fit.num * 0.64) : 0} onSelect={onSelect} onHold={onHold} />)}
      </div>
    </div>
  );
});

/** Tide: the water that has come as far as today. It is one with the water the chosen day stands in. */
function Water({ days, fit, width, height, at, from, onHand }: { days: DayData[]; fit: WideFit; width: number; height: number; at: -1 | 0 | 1; from: number | null; onHand?: (g: Grab) => void }) {
  const sea = useRef<SVGPathElement>(null), root = useMemo<RefObject<HTMLElement | null>>(() => ({ get current() { return sea.current?.closest<HTMLElement>('.wide-page') ?? null; }, set current(_) { /* It is always the page the water is in. */ } }), []), here = days.findIndex((d) => d.isToday && d.isCurrentMonth), rest = Math.max(0, levelOf(days));
  const shore = useMemo<Shore>(() => ({ width, height: height + UNDER, top: UNDER, row: fit.row, rows: fit.weeks, columns: 7, side: fit.side, end: fit.end, cove: true }), [width, height, fit]), { half, radius } = fitOf(shore);
  useWater({ root, sea, shore, rest, from: from === null ? null : Math.max(0, from), at, onHand, days, cells: '.wide-cell', box: '.wide-days', here: here >= 0 });
  return <svg className="tide-sea wide-sea" width={width} height={height + UNDER} style={{ top: -UNDER, '--half': `${half}px`, '--round': `${radius}px` } as CSSProperties} aria-hidden><path ref={sea} />{here >= 0 && <path className="tide-now" d={dayPath(here, shore)} />}</svg>;
}

const sheetOf = ({ key, days, focus, fit }: WidePage, settings: Settings): Sheet => ({
  key, weeks: fit.weeks, row: fit.row, scale: fit.r, chosen: toISODateString(focus.date), flat: { rail: fit.rail, from: fit.side + fit.pitch / 2 - Math.min(fit.pitch * 0.5, fit.r * 2.2), to: fit.side + 6.5 * fit.pitch + Math.min(fit.pitch * 0.5 + fit.end - 10, fit.r * 3) },
  balls: days.map((d, i) => {
    const look = { ...lookOf(d, settings, [], !d.isCurrentMonth), subs: [], dots: [], over: undefined };
    return { x: middleOf(i % 7, fit), week: Math.floor(i / 7), r: !d.isCurrentMonth ? 0.74 : d.isToday ? 1.14 : 1, look, key: JSON.stringify(look), day: toISODateString(d.date), fade: d.isCurrentMonth ? 1 : 0.85 };
  }),
});

/** The month with a name under every day that has one. Each design has its own days; how they are turned, touched and heard is as it is upright. */
export function WideGrid({ page, before, after, settings, others, width, height, turned, onSelect, onHold, onTurn, onReach }: {
  page: WidePage; before: WidePage | null; after: WidePage | null; settings: Settings; others: CalendarType[]; width: number; height: number; turned: 'from-left' | 'from-right' | '';
  onSelect: (d: Date) => void; onHold: (d: Date) => void; onTurn: (by: 1 | -1) => void; onReach: () => void;
}) {
  const { design, theme } = settings, { fit } = page, root = useRef<HTMLDivElement>(null), area = useRef<HTMLDivElement>(null), stage = useRef<Stage>(null), marble = design === 'marble';
  // Marbles: the stones are on one canvas and the words over it, and both go with the finger.
  const sheet = useMemo(() => marble ? sheetOf(page, settings) : null, [marble, page, settings]), prior = useMemo(() => marble && before ? sheetOf(before, settings) : null, [marble, before, settings]), later = useMemo(() => marble && after ? sheetOf(after, settings) : null, [marble, after, settings]);
  const stones = useMemo<Follower>(() => ({ at: () => stage.current?.follower.at?.() ?? 0, move: (x) => stage.current?.follower.move(x), settle: (x, t) => stage.current?.follower.settle(x, t) ?? false }), []);
  const curl = useCurl({ pad: area, theme, sheetOf: (e) => ({ width: e.clientWidth || width, top: 0, bottom: e.clientHeight || height }) });

  const hand = useRef<Grab | null>(null), onHand = useCallback((g: Grab) => { hand.current = g; }, []), felt = useRef<{ f: ReturnType<typeof field>; day: string } | null>(null);
  const grab = useMemo<Grab>(() => ({
    take: (x, y) => {
      if (design === 'marble') { const b = area.current?.getBoundingClientRect(); return !!b && !!stage.current?.take(x - b.left, y - b.top); }
      if (design === 'tide') return hand.current?.take(x, y) ?? false;
      if (!root.current || !isFelt(design)) return false;
      const f = field(root.current, design); felt.current = { f, day: '' }; f.at(x, y, true); feel(); return true;
    },
    pull: (dx, x, y) => {
      if (design === 'marble') { stage.current?.pull(dx); return; }
      if (design === 'tide') { hand.current?.pull(dx, x, y); return; }
      const h = felt.current; if (!h) return;
      h.f.at(x, y); const day = document.elementFromPoint?.(x, y)?.closest('.wide-cell')?.getAttribute('aria-label') ?? ''; if (day !== h.day) { if (h.day) feel(); h.day = day; }
    },
    free: (t) => { if (design === 'marble') stage.current?.free(); else if (design === 'tide') hand.current?.free(t); else { felt.current?.f.rest(); felt.current = null; } },
  }), [design]);
  const { track, fingers } = usePager({ page: page.key, onTurn, beside: true, onStart: onReach, grab: design === 'poster' ? undefined : grab, follow: marble ? stones : design === 'poster' ? curl : undefined });

  // A button rolls the stones in, turns the sheet over, or lets the days come from that side.
  const was = useRef(page.key), [from, setFrom] = useState<{ key: string; level: number; from: number | null }>({ key: page.key, level: levelOf(page.days), from: null });
  if (from.key !== page.key) setFrom({ key: page.key, level: levelOf(page.days), from: turned ? from.level : null });
  useLayoutEffect(() => {
    if (was.current === page.key) return;
    was.current = page.key;
    if (design === 'wall') play('press', 'press', 0.9); else if (design === 'tiles') tiles();
    if (!turned) return;
    if (design === 'marble') stage.current?.roll(turned === 'from-left' ? -width : width);
    else if (design === 'poster') curl.settle((turned === 'from-right' ? 1 : -1) * width, { duration: 0, easing: '' });
    else if (design !== 'tide' && !prefersStill()) track.current?.animate?.([{ transform: `translateX(${turned === 'from-right' ? 14 : -14}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(0.22, 0.9, 0.3, 1)' });
  }, [page.key, turned, design, width, curl, track]);
  const chosen = toISODateString(page.focus.date), last = useRef(chosen), down = useRef(-1);
  useEffect(() => { if (last.current !== chosen) { last.current = chosen; if (design === 'marble' && was.current === page.key) stage.current?.hop(down.current); } }, [chosen, page.key, design]);

  const touch = (e: MouseEvent) => {
    if (!root.current || !(e.target as Element).closest('.wide-cell') || !e.clientX) return;
    feel();
    if (design === 'poster') play('pin', 'pin', 0.8); else if (design === 'tiles') tiles(); else if (design === 'matter') play('glow', 'light-touch', 0.6); else if (design === 'wall') play('press', 'press', 0.45);
    if (isFelt(design)) { const f = field(root.current, design, false); f.at(e.clientX, e.clientY, true); setTimeout(f.rest, 120); }
  };
  const sheets = [before && { page: before, at: -1 as const }, { page, at: 0 as const }, after && { page: after, at: 1 as const }].filter((s) => !!s), high = fit.weeks * fit.row, moons = design === 'matter' && fit.pitch >= 82;
  return (
    <div ref={root} className={`wide-month ${settings.gridLines ? 'lined' : ''}`} {...fingers} onClick={touch} onPointerDownCapture={(e) => { down.current = e.clientX - (area.current?.getBoundingClientRect().left ?? 0); }}>
      <div className="wide-names" style={{ height: fit.names, lineHeight: `${fit.names}px`, fontSize: Math.round(11.5 * fit.k * 10) / 10, padding: `0 ${fit.end}px 0 ${fit.side}px` }}>{weekOrder(settings.firstDayOfWeek).map((i) => { const own = softColor(weekdayColor(i, settings.weekdayColors), design === 'tide' || design === 'wall' ? 'dark' : theme); return <span key={i} className={i === 0 ? 'sunday' : ''} style={own ? { color: own } : undefined}>{weekdayNames.english.short[i].slice(0, 3)}</span>; })}</div>
      <div ref={area} className="wide-area" style={{ height }}>
        {sheet && <Stones ref={stage} sheet={sheet} before={prior} after={later} width={width} theme={theme} />}
        <div ref={track} data-pad className="wide-pages" style={{ height: design === 'poster' ? height : high }}>
          {sheets.map((s) => <Month key={`${s.page.key}${design === 'tide' && s.at === 0 && from.from !== null ? 'flow' : ''}`} page={s.page} at={s.at} from={s.at === 0 ? from.from : null} settings={settings} others={others} width={width} height={height} moons={moons} onSelect={onSelect} onHold={onHold} onHand={s.at === 0 ? onHand : undefined} />)}
        </div>
      </div>
    </div>
  );
}
