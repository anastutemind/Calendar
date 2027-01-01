import { memo, startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CalendarEvent } from '../types';
import { useSettings } from '../context/SettingsContext';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { DayPage } from './DayPage';
import type { DayActs, Torn } from './dayParts';
import { prefersStill } from './motion';
import { useCurl } from './useCurl';
import { usePager, type Follower } from './usePager';

/** One day, drawn once and then left alone: coming in, being on show and going out only change where it stands. */
const Side = memo(function Side({ day, today, at, acts, torn }: { day: number; today: Date; /** -1 before, 0 on show, 1 after. */ at: number; acts: DayActs; torn: Torn | null }) {
  // A page that was drawn beside the one on show is already there when it is turned to, so nothing on it makes an entrance.
  const [calm] = useState(at !== 0), date = useMemo(() => dateOf(day), [day]);
  return <div data-side={at} className={`day-side ${calm ? 'calm' : ''}`} inert={at !== 0} aria-hidden={at !== 0} style={at ? { transform: `translateX(${at * 100}%)` } : undefined}><DayPage date={date} today={today} acts={acts} torn={torn} calm={calm} /></div>;
});
/** The date with this day number. */
const START = new Date(2000, 0, 1), dateOf = (n: number) => addDays(START, n - dayNumber(START));

/** Under a finger the big stone of each day rolls as far as its page moves, and is upright again when the page is in its place. */
const turnOf = (x: number, side: number, wide: number, r: number) => (x + side * wide) / r;
const roll = (then: (face: HTMLElement, turn: (x: number) => string) => void) => document.querySelectorAll<HTMLElement>('.day-track .big-stone').forEach((b) => {
  const side = Number(b.closest<HTMLElement>('.day-side')?.dataset.side ?? 0), face = b.querySelector<HTMLElement>('.stone-face'), r = b.offsetWidth / 2 || 107, wide = window.innerWidth;
  if (face) then(face, (x) => `rotate(${turnOf(x, side, wide, r).toFixed(4)}rad)`);
});
const rolling: Follower = {
  move: (x) => roll((face, turn) => { face.getAnimations?.().forEach((a) => a.cancel()); face.style.transform = turn(x); }),
  settle: (from, timing) => { roll((face, turn) => { face.style.transform = ''; if (Math.abs(from) > 1) face.animate?.([{ transform: turn(from) }, { transform: turn(0) }], timing); }); return false; },
};

/** The day on show between the one before and the one after, so that a finger pulls in the real page and never an empty one. */
export function DayPages({ start, onWater, today, onDate, onPlace, onAdd, onEdit, onTop }: { /** The day to open on. */ start: Date; /** Told whether the top of the day on show is under water. */ onWater: (is: boolean) => void; today: Date; /** Told of every turn. */ onDate: (d: Date) => void; onPlace: () => void; onAdd: (d: Date) => void; onEdit: (e: CalendarEvent) => void; /** Goes up to the top of the page. */ onTop: () => void }) {
  // The day is kept here, so that turning it moves this page and nothing else.
  const [date, setDate] = useState(start), { settings: { design, theme } } = useSettings(), here = dayNumber(date);
  const show = (d: Date) => { setDate(d); onDate(d); };
  // White icons for the clock while the day on show is under water at the top.
  useEffect(() => onWater(design === 'tide' && here <= dayNumber(today)), [design, here, today, onWater]);
  // The day whose neighbours are drawn. It follows once the page has settled, or as soon as a finger moves.
  const [warm, setWarm] = useState(0);
  useEffect(() => { const t = setTimeout(() => startTransition(() => setWarm(here)), 450); return () => clearTimeout(t); }, [here]);
  // A leaf of the wall calendar is torn off by a button; a finger slides the pages.
  const [torn, setTorn] = useState<Torn | null>(null);
  const go = (by: 1 | -1) => { setTorn(null); show(addDays(date, by)); };
  // In Poster the whole screen is the sheet, wherever the page has been scrolled to.
  const pad = useRef<HTMLDivElement>(null), curl = useCurl({ pad, theme, sheetOf: (e) => { const { top } = e.getBoundingClientRect(); return { width: e.clientWidth || window.innerWidth, top: -top, bottom: window.innerHeight - top }; } });
  const { track, fingers, turn } = usePager({ page: here, onTurn: go, beside: true, onStart: () => setWarm(here), follow: design === 'marble' ? rolling : design === 'poster' ? curl : undefined });
  const leave = (to: Date) => { setTorn(design === 'wall' && !prefersStill() && dayNumber(to) !== here ? { date, by: to > date ? 1 : -1, to: dayNumber(to) } : null); show(to); };

  // The pages are handed the same functions for good, and need not be drawn again when a day is turned.
  const now = { step: (by: 1 | -1) => (design === 'wall' ? leave(addDays(date, by)) : turn(by)), today: () => leave(new Date()), day: (d: Date) => { leave(d); onTop(); }, place: onPlace, add: () => onAdd(date), edit: onEdit, untear: () => setTorn(null) };
  const live = useRef(now);
  useEffect(() => { live.current = now; });
  const step = useCallback((by: 1 | -1) => live.current.step(by), []);
  const acts = useMemo<DayActs>(() => ({ onStep: step, onToday: () => live.current.today(), onDay: (d) => live.current.day(d), onPlace: () => live.current.place(), onAdd: () => live.current.add(), onEdit: (e) => live.current.edit(e), onTorn: () => live.current.untear() }), [step]);
  return (
    <div ref={pad} className="turning days" {...fingers}>
      <div ref={track} data-pad className="day-track">
        {([-1, 0, 1] as const).filter((by) => by === 0 || Math.abs(here + by - warm) <= 1).map((by) => <Side key={here + by} day={here + by} today={today} at={by} acts={acts} torn={torn?.to === here + by ? torn : null} />)}
      </div>
    </div>
  );
}
