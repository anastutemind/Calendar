import { memo, startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CalendarEvent } from '../types';
import { useSettings } from '../context/SettingsContext';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { DayPage, type DayActs, type Torn } from './DayPage';
import { prefersStill } from './motion';
import { usePager } from './usePager';

/** One day, drawn once and then left alone: coming in, being on show and going out only change where it stands. */
const Side = memo(function Side({ day, today, at, acts, torn }: { day: number; today: Date; /** -1 before, 0 on show, 1 after. */ at: number; acts: DayActs; torn: Torn | null }) {
  // A page that was drawn beside the one on show is already there when it is turned to, so nothing on it makes an entrance.
  const [calm] = useState(at !== 0), date = useMemo(() => dateOf(day), [day]);
  return <div className={`day-side ${calm ? 'calm' : ''}`} inert={at !== 0} aria-hidden={at !== 0} style={at ? { transform: `translateX(${at * 100}%)` } : undefined}><DayPage date={date} today={today} acts={acts} torn={torn} calm={calm} /></div>;
});
/** The date with this day number. */
const START = new Date(2000, 0, 1), dateOf = (n: number) => addDays(START, n - dayNumber(START));

/** The day on show between the one before and the one after, so that a finger pulls in the real page and never an empty one. */
export function DayPages({ start, today, onDate, onPlace, onAdd, onEdit, onTop }: { /** The day to open on. */ start: Date; today: Date; /** Told of every turn, once the page has moved. */ onDate: (d: Date) => void; onPlace: () => void; onAdd: (d: Date) => void; onEdit: (e: CalendarEvent) => void; /** Goes up to the top of the page. */ onTop: () => void }) {
  // The day is kept here, so that turning it moves this page only. The month underneath follows when there is time for it.
  const [date, setDate] = useState(start), { settings: { design } } = useSettings(), here = dayNumber(date);
  const show = (d: Date) => { setDate(d); startTransition(() => onDate(d)); };
  // The day whose neighbours are drawn. It follows once the page has settled, or as soon as a finger moves.
  const [warm, setWarm] = useState(0);
  useEffect(() => { const t = setTimeout(() => startTransition(() => setWarm(here)), 450); return () => clearTimeout(t); }, [here]);
  // A leaf of the wall calendar is torn off by a button; a finger slides the pages.
  const [torn, setTorn] = useState<Torn | null>(null);
  const go = (by: 1 | -1) => { setTorn(null); show(addDays(date, by)); };
  const { track, fingers, turn } = usePager({ page: here, onTurn: go, beside: true, onStart: () => setWarm(here) });
  const leave = (to: Date) => { setTorn(design === 'wall' && !prefersStill() && dayNumber(to) !== here ? { date, by: to > date ? 1 : -1, to: dayNumber(to) } : null); show(to); };

  // The pages are handed the same functions for good, and need not be drawn again when a day is turned.
  const now = { step: (by: 1 | -1) => (design === 'wall' ? leave(addDays(date, by)) : turn(by)), today: () => leave(new Date()), day: (d: Date) => { leave(d); onTop(); }, place: onPlace, add: () => onAdd(date), edit: onEdit, untear: () => setTorn(null) };
  const live = useRef(now);
  useEffect(() => { live.current = now; });
  const step = useCallback((by: 1 | -1) => live.current.step(by), []);
  const acts = useMemo<DayActs>(() => ({ onStep: step, onToday: () => live.current.today(), onDay: (d) => live.current.day(d), onPlace: () => live.current.place(), onAdd: () => live.current.add(), onEdit: (e) => live.current.edit(e), onTorn: () => live.current.untear() }), [step]);
  return (
    <div className="turning days" {...fingers}>
      <div ref={track} className="day-track">
        {([-1, 0, 1] as const).filter((by) => by === 0 || Math.abs(here + by - warm) <= 1).map((by) => <Side key={here + by} day={here + by} today={today} at={by} acts={acts} torn={torn?.to === here + by ? torn : null} />)}
      </div>
    </div>
  );
}
