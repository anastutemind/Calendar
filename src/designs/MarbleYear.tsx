import { useMemo, type ReactNode } from 'react';
import type { Settings } from '../types';
import { dayNumber } from '../utils/hijriCalendar';
import { getMoonPhase } from '../utils/moonPhase';
import { toISODateString } from '../utils/monthView';
import { once } from '../utils/once';
import type { Occasion } from '../utils/upcoming';
import { Ball } from './Ball';
import { MoonStone, Way, type Halt } from './MarbleRuns';
import { asStone, type Stone } from './stone';
import { usePageWidth } from './room';

/** What one line of the list says of an occasion. */
export interface Told { name: string; detail: string; number: string; language: string; under: string; away: string }

const stoneOf = (o: Occasion, n: number): Stone => (n === 0 ? 'today' : o.event?.holiday ? 'holiday' : n < 0 ? 'past' : o.family === 'yours' && !o.regular ? asStone(o.color || '#6b7480') : 'ahead');

/** The year as one winding track: a stone for every day worth knowing, the lesser ones small and the next one big. */
export function MarbleYear({ months, next, today, settings, tell, onDay }: { months: { key: string; title: ReactNode; list: Occasion[] }[]; next?: Occasion; today: Date; settings: Settings; tell: (o: Occasion) => Told; onDay: (d: Date) => void }) {
  const width = Math.min(520, usePageWidth()), room = width - 122 + (412 - Math.min(width, 412)) * 0.2 - 22, place = settings.userLocation, type = Object.values(settings.fonts).join();
  // The list grows month by month: a stone that is there already is not made again.
  const haltOf = useMemo(() => once((o: Occasion): Halt => {
    const n = dayNumber(o.date) - dayNumber(today), { name, detail, number, language, under, away } = tell(o), big = o === next, off = !!o.event?.holiday, emoji = o.event?.emoji && <><i className="emoji">{o.event.emoji}</i> </>;
    const r = big ? 42 : o.regular ? 14.5 : n === 0 ? 27 : 25, lesser = o.regular && !big, long = name.length * (big ? 12.6 : lesser ? 7.5 : 8.9) > room - (big ? 0 : lesser ? 62 : 84);
    const stone = { r, node: <Ball later size={2 * r} shadow={false} look={{ type, stone: stoneOf(o, n), main: { text: number, language }, subs: lesser ? [] : [{ text: under, language: 'english' }], dots: [], seed: o.date.getDate() + o.date.getMonth() * 3 }} /> };
    const moon = <MoonStone later angle={getMoonPhase(o.date, place).angle} size={19} />, kind = `${big ? 'next' : lesser ? 'lesser' : ''} ${off ? 'off' : ''} ${n < 0 ? 'past' : ''}`;
    return {
      key: `${toISODateString(o.date)}${o.family}${o.event?.id ?? o.name}`, stone, className: kind, say: `${name}, ${o.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}, ${away}`, onClick: () => onDay(o.date),
      height: big ? 118 + (long ? 24 : 0) : lesser ? (long ? 48 : 37) : 66 + (long ? 16 : 0),
      children: big
        ? <span className="told"><b>{emoji}{name}</b><small>{[detail, off && 'Day off'].filter(Boolean).join(' · ') || o.date.toLocaleDateString('en-US', { weekday: 'long' })}</small><em>{away}{moon}</em></span>
        : <><span className="told"><b>{emoji}{name}</b>{detail && !lesser && <small className="truncate">{detail}</small>}</span><span className="far">{lesser ? under : <>{away}{moon}</>}</span></>,
    };
    // What is told of a day hangs on these and on nothing else.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [next, today, settings, onDay, room, type]);
  const halts = months.flatMap(({ key, title, list }): Halt[] => [{ key, height: 46, children: title }, ...list.map(haltOf)]);
  return <Way halts={halts} />;
}
