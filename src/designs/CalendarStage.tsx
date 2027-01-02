import { useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { CalendarType } from '../types';
import { useSettings } from '../context/SettingsContext';
import { holdFeedback } from '../native';
import { CALENDAR_LABEL } from '../utils/labels';
import { ALL_CALENDARS } from '../utils/settings';
import { dayNumberOf, describeDay } from '../utils/monthView';
import { Ball } from './Ball';
import { Field } from './Field';
import { Figure } from './InnerParts';
import { Bed, seatOn } from './MarbleRuns';
import { asStone, type Stone } from './stone';
import { usePageWidth, useShare, type Room } from './room';
import { useBeside, type Beside } from './beside';
import { heightFor } from './bigNumber';
import { useHalves } from './halves';

/** How far off the page a calendar has to be let go to be put away. */
const OFF = 26;
const STONES: Record<CalendarType, Stone> = { gregorian: 'today', hijri: asStone('#4f7156'), panchang: asStone('#76607f') };
interface Spot { x: number; y: number; r: number }

/** Where the three stand in the designs that draw something under them: the main one first and largest. */
function spotsOf(design: string, w: number): Spot[] | undefined {
  const k = Math.min(1, w / 412);
  if (design === 'marble') return [[0.2, 50], [0.52, 38], [0.8, 29]].map(([at, r]) => ({ x: at * w, r: r * k, y: seatOn(w, 104, 1, at * w, r * k) }));
  if (design === 'tide') return [{ x: 0.205 * w, y: 62, r: 54 * k }, { x: 0.5 * w, y: 124, r: 44 * k }, { x: 0.79 * w, y: 184, r: 40 * k }];
  if (design === 'matter') return [{ x: 0.5 * w, y: 112, r: 58 * k }, { x: 0.175 * w, y: 142, r: 31 * k }, { x: 0.83 * w, y: 76, r: 26 * k }];
}

/** On a screen that lies on its side Marbles' track goes from edge to edge, with the words beside each stone, and Dark matter's lines stand beside the list. */
const wideRail = (side: Beside): { top: number; at: number[]; r: number[] } => (!side.two ? { top: 74, at: [0.09, 0.45, 0.74], r: [34, 27, 21] } : side.low ? { top: 90, at: [0.12, 0.44, 0.76], r: [42, 32, 25] } : { top: 148, at: [0.13, 0.45, 0.76], r: [70, 54, 42] });
/** Tide on its side: the three in one line, each with its name beside it in the water. The water begins at 53. */
function inLine({ page, right, low }: Room): { spots: Spot[]; v: number } {
  const cell = (page - right) / 3, v = low ? 1 : 1.5, k = Math.min(v, cell / 200), pad = (r: number) => Math.max(10, (cell - 2 * r - 86) / 2);
  return { v, spots: [[46, 40], [52, 34], [94, 31]].map(([y, r], i) => ({ x: i * cell + pad(r * k) + r * k, y: y * v, r: r * k })) };
}

/** The three calendars as things to move: the large one leads the month, and one dropped off the page is hidden. */
export function CalendarStage({ onPage }: { onPage: (c: CalendarType) => void }) {
  const { settings, setMain, setBeside } = useSettings(), { design, primaryCalendar: main, enabledCalendars } = settings;
  const today = useMemo(() => describeDay(new Date(), [], settings), [settings]), box = useRef<HTMLDivElement>(null), page = usePageWidth(), side = useBeside(), rail = side && design === 'marble' ? wideRail(side) : null, width = rail ? page : side && design === 'matter' ? (side.two ? Math.round(page * 0.47) : page) : Math.min(520, page);
  const [drag, setDrag] = useState<{ c: CalendarType; x: number; y: number } | null>(null), from = useRef<{ x: number; y: number } | null>(null), moved = useRef(false);
  const room = useShare(), line = useMemo(() => (design === 'tide' && room.side ? inLine(room) : null), [design, room]);
  const order = [main, ...ALL_CALENDARS.filter((c) => c !== main)], spots = rail ? rail.at.map((at, i) => ({ x: at * (width - side!.right), r: rail.r[i], y: seatOn(width, rail.top, 1, at * (width - side!.right), rail.r[i]) })) : line?.spots ?? spotsOf(design, width);

  // On its side Poster has the three one under the other, each with its name beside it.
  const halves = useHalves(), figure = (n: string, language: string, first: boolean) => (halves ? heightFor(n, language, halves.hero - 86, first ? (halves.tall > 320 ? 84 : 64) : 40) : side ? (first ? 84 : 44) : first ? 158 : 54);

  const hold = (c: CalendarType) => ({
    onPointerDown: (e: PointerEvent<HTMLButtonElement>) => { from.current = { x: e.clientX, y: e.clientY }; moved.current = false; e.currentTarget.setPointerCapture(e.pointerId); },
    onPointerMove: (e: PointerEvent<HTMLButtonElement>) => {
      if (!from.current) return;
      const x = e.clientX - from.current.x, y = e.clientY - from.current.y;
      if (!moved.current && Math.hypot(x, y) < 8) return;
      if (!moved.current) { moved.current = true; holdFeedback(); }
      setDrag({ c, x, y });
    },
    onPointerUp: (e: PointerEvent<HTMLButtonElement>) => {
      from.current = null; setDrag(null);
      if (!moved.current) return;
      const b = box.current!.getBoundingClientRect(), m = box.current!.querySelector('.cal-item.first')!.getBoundingClientRect();
      const away = e.clientX < b.left + OFF || e.clientX > b.right - OFF || e.clientY < b.top - OFF || e.clientY > b.bottom + OFF;
      const onMain = e.clientX > m.left - 8 && e.clientX < m.right + 8 && e.clientY > m.top - 8 && e.clientY < m.bottom + 8;
      if (c === main) return;
      if (onMain) setMain(c); else setBeside(c, !away);
    },
    onPointerCancel: () => { from.current = null; setDrag(null); },
    onClick: () => { if (moved.current) moved.current = false; else onPage(c); },
  });

  return (
    <section className={`cal-stage cal-${design}`} style={line ? { '--v': line.v } as CSSProperties : undefined} aria-label="Calendars">
      <div ref={box} className="cal-floor" style={rail ? { height: rail.top + 42 } : undefined}>
        {design === 'marble' && <Bed width={width} top={rail?.top ?? 104} />}
        {design === 'matter' && spots && <Field bodies={spots} width={width} height={236} gap={5.6} />}
        {design === 'tide' && <svg className="cal-water" viewBox="0 0 412 190" preserveAspectRatio="none" aria-hidden><path d="M0 9C70 16 130 9 206 5S350 2 412 9V190H0Z" /></svg>}
        {order.map((c, i) => {
          const on = enabledCalendars.includes(c), language = on ? settings[`${c}Settings`].language : 'english', held = drag?.c === c, n = dayNumberOf(today, c, language), s = spots?.[i], standing = c === main ? 'Main' : on ? 'Alongside' : 'Hidden';
          const style = { ...(s && { left: s.x, top: s.y, '--r': `${s.r}px`, '--y': `${s.y}px` }), ...(held && { '--dx': `${drag.x}px`, '--dy': `${drag.y}px` }), ...(design === 'tide' && s && { '--under': `${Math.max(0, Math.min(100, (((line ? 53 * line.v : 139) - (s.y - s.r)) / (2 * s.r)) * 100))}%` }) } as CSSProperties;
          return (
            <button key={c} type="button" {...hold(c)} className={`cal-item ${c} ${['first', 'second', 'third'][i]} ${on ? '' : 'off'} ${held ? 'held' : ''}`} style={style} aria-label={`${CALENDAR_LABEL[c]}, ${standing.toLowerCase()}. Open its settings`}>
              {design === 'marble' && s ? <Ball size={2 * s.r} look={{ type: Object.values(settings.fonts).join(), stone: on ? STONES[c] : 'past', main: { text: n, language }, subs: [], dots: [], seed: i * 7 + 2 }} />
                : design === 'poster' ? <Figure text={n} language={language} size={figure(n, language, !i)} />
                : <b className={`cal-day ${language}`}>{design === 'wall' && <i className="cal-top" aria-hidden />}{n}</b>}
              <span className="cal-words"><b>{CALENDAR_LABEL[c]}</b><small>{standing}</small></span>
            </button>
          );
        })}
      </div>
      <p>Drag one onto the large one to make it the main calendar, or off the edge to hide it. Tap it for its language and dates.</p>
    </section>
  );
}
