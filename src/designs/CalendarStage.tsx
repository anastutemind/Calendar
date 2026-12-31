import { useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { CalendarType } from '../types';
import { useSettings } from '../context/SettingsContext';
import { holdFeedback } from '../native';
import { CALENDAR_LABEL } from '../utils/labels';
import { ALL_CALENDARS } from '../utils/settings';
import { dayNumberOf, describeDay, monthNameOf } from '../utils/monthView';
import { Halo } from './Halo';
import { Shape } from './marks';

/** How near the middle a calendar has to be let go to become the main one, and how far off to be put away. */
const NEAR = 78, OFF = 26;

/** The three calendars as things to move: the one in the middle leads the month, and one dropped off the page is hidden. */
export function CalendarStage({ onPage }: { onPage: (c: CalendarType) => void }) {
  const { settings, setMain, setBeside } = useSettings(), { design, primaryCalendar: main, enabledCalendars } = settings;
  const today = useMemo(() => describeDay(new Date(), [], settings), [settings]), box = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<{ c: CalendarType; x: number; y: number } | null>(null), from = useRef<{ x: number; y: number } | null>(null), moved = useRef(false);
  const sides = ALL_CALENDARS.filter((c) => c !== main), slot = (c: CalendarType) => (c === main ? 'middle' : c === sides[0] ? 'left' : 'right');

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
      const b = box.current!.getBoundingClientRect(), middle = box.current!.querySelector('[data-middle]')!.getBoundingClientRect();
      const away = e.clientX < b.left + OFF || e.clientX > b.right - OFF || e.clientY < b.top - OFF || e.clientY > b.bottom + OFF;
      if (away && c !== main) setBeside(c, false);
      else if (c !== main && Math.hypot(e.clientX - middle.left - middle.width / 2, e.clientY - middle.top - middle.height / 2) < NEAR) setMain(c);
      else if (c !== main) setBeside(c, true);
    },
    onPointerCancel: () => { from.current = null; setDrag(null); },
    onClick: () => { if (moved.current) moved.current = false; else onPage(c); },
  });

  return (
    <section className={`calendar-stage stage-${design}`} aria-label="Calendars">
      <div ref={box} className="stage-floor">
        {design === 'matter' && <Halo x={0.5} y={132} r={60} height={270} stir={main} strength={0.9} />}
        <i className="stage-middle" data-middle aria-hidden />
        {ALL_CALENDARS.map((c) => {
          const on = enabledCalendars.includes(c), language = on ? settings[`${c}Settings`].language : 'english', held = drag?.c === c;
          return (
            <button key={c} type="button" {...hold(c)} className={`stage-item ${c} ${slot(c)} ${on ? '' : 'off'} ${held ? 'held' : ''}`} style={held ? { '--dx': `${drag.x}px`, '--dy': `${drag.y}px` } as CSSProperties : undefined}
              aria-label={`${CALENDAR_LABEL[c]}, ${c === main ? 'main' : on ? 'alongside' : 'hidden'}. Open its settings`}>
              <small>{c === main ? 'Main' : on ? 'Alongside' : 'Hidden'}</small>
              <b className={language}>{dayNumberOf(today, c, language)}</b>
              <span>{design === 'tiles' && <Shape of={c} size={18} />}{CALENDAR_LABEL[c]}</span>
              <em className={language}>{monthNameOf(today, c, language)}</em>
            </button>
          );
        })}
      </div>
      <p>Drag a calendar to the middle to make it the main one, or off the edge to hide it. Tap it for its language and dates.</p>
    </section>
  );
}
