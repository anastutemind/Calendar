import type { CSSProperties } from 'react';
import { useSettings } from '../context/SettingsContext';
import { parseISODateString } from '../utils/monthView';
import { Ball } from './Ball';
import { Field } from './Field';
import { Punched, swell } from './PlaceScenes';
import { Bed, seatOn } from './MarbleRuns';
import { usePage, useRoom } from './settingParts';
import { useBeside } from './beside';
import { stillBall } from './still';

/* My holidays on a phone: the next day off as large as it deserves, and how the year's days off lie over its months. */

export interface Ahead { next: { title: string; date: string; note?: string } | null; left: number; year: number; months: number[] }
const monthName = (m: number, how: 'narrow' | 'short' | 'long') => new Date(2027, m, 1).toLocaleDateString('en-US', { month: how });

/** One column for each month, as many marks high as it has days off. */
function Months({ months, now }: { months: number[]; now: number }) {
  return <ol className="off-months" aria-hidden>{months.map((n, m) => <li key={m} className={`${n ? 'has' : ''} ${m === now ? 'now' : ''}`} style={{ '--n': n } as CSSProperties}><i>{Array.from({ length: Math.min(n, 9) }, (_, i) => <u key={i} />)}</i><span>{monthName(m, 'narrow')}</span><b>{monthName(m, 'short')}</b><em>{n || ''}</em></li>)}</ol>;
}
/** The months in Marbles: a stone for every day off, one on the other on the track. */
function StoneMonths({ months, now }: { months: number[]; now: number }) {
  const { width } = usePage(), side = useBeside(), pad = side ? side.edge - 8 : 16, step = (width - 2 * pad) / 12, r = Math.min(side && !side.low ? 15 : 11, step / 2 - 2), most = Math.max(1, ...months), top = Math.round(Math.min(most, 6) * r * 1.94 + 10), lift = (n: number) => (n > 6 ? (6 * 1.94) / n : 1.94) * r;
  return (
    <div className="stone-months" style={{ height: top + 58 }} aria-hidden>
      <Bed width={width} top={top} />
      {months.map((n, m) => { const x = pad + step * (m + 0.5), y = seatOn(width, top, 1, x, r); return <div key={m} className={m === now ? 'now' : ''}>{Array.from({ length: n }, (_, i) => <span key={i} style={{ left: x - r, top: y - r - i * lift(n) }}><Ball look={stillBall('holiday', m * 3 + i)} size={2 * r} shadow={i === 0} /></span>)}<b style={{ left: x }}>{monthName(m, 'narrow')}</b></div>; })}
    </div>
  );
}
/** In Dark matter a month is heavier the more days off it has. */
function MatterMonths({ months, now }: { months: number[]; now: number }) {
  const { width } = usePage(), side = useBeside(), pad = side ? side.edge - 8 : 12, step = (width - 2 * pad) / 12, r = (n: number) => (n ? Math.min(step / 2 - 1.5, 8.5 + 1.5 * n) : 2.2), at = (m: number) => pad + step * (m + 0.5);
  return (
    <div className="matter-months" aria-hidden>
      <Field width={width} height={76} gap={5} strength={0.34} bodies={months.map((n, m) => ({ x: at(m), y: 38, r: n ? r(n) : 0.5 }))} />
      {months.map((n, m) => <div key={m} className={`${n ? 'has' : ''} ${m === now ? 'now' : ''}`} style={{ left: at(m) }}><i style={{ width: 2 * r(n), height: 2 * r(n), marginTop: 38 - r(n) }}>{n || ''}</i><b>{monthName(m, 'narrow')}</b></div>)}
    </div>
  );
}

export function HolidayScene({ next, left, year, months, part }: Ahead & { /** Only the next day off, or only the year, where a page that lies on its side has them apart. */ part?: 'day' | 'year' }) {
  const { settings: { design } } = useSettings(), upright = useRoom(248, 0.27), { width, height } = usePage(), side = useBeside();
  // On its side the date stands beside its name, and the months go along under both.
  const size = side ? (side.low ? 116 : 220) : upright, strip = side ? Math.round(width * 0.4) : width;
  const total = months.reduce((a, b) => a + b, 0), d = next && parseISODateString(next.date), now = d && d.getFullYear() === year ? d.getMonth() : -1;
  const when = d && `${d.toLocaleDateString('en-US', { weekday: 'long' })}, ${left === 0 ? 'today' : left === 1 ? 'tomorrow' : `in ${left} days`}`;
  const words = next ? <div className="off-words"><h3>{next.title}</h3><p>{when}</p>{next.note && <small>{next.note}</small>}</div> : <div className="off-words"><h3>No holidays ahead</h3><p>Add the list for the coming year.</p></div>;
  const number = d?.getDate() ?? '', month = d?.toLocaleDateString('en-US', { month: 'long' }) ?? '', date = <><b>{number}</b><span>{month}</span></>;
  const round = side && design === 'matter' ? (side.low ? 104 : 188) : design === 'tide' && side?.low ? 128 : Math.round(Math.min(188, height * 0.21)), band = side ? round + (side.low ? 44 : 88) : round + 88;
  return (
    <section className={`off-scene off-${design}`} style={design === 'tide' && d ? { '--h': `${Math.round(round * (side ? 0.42 : 0.62))}px` } as CSSProperties : undefined}>
      {design === 'tide' && <svg className="off-swell" width={width} height="16" aria-hidden><path d={`M0 16${swell(width, 7, 5)}L${width} 16Z`} /></svg>}
      {design === 'marble' ? d && <div className="great-stone off-stone" style={{ width: size, height: size, '--s': `${size}px` } as CSSProperties}><Ball look={stillBall('holiday', 2)} size={size} /><p>{date}</p></div>
        : design === 'matter' ? d && <div className="scene-field" style={{ height: band }}><Field width={strip} height={band} bodies={[{ x: strip / 2, y: band / 2, r: round / 2 + 3 }]} /><p className="off-date" style={{ width: round, height: round, '--s': `${round}px` } as CSSProperties}>{date}</p></div>
          : d && part !== 'year' && <div className="off-date" style={{ '--s': `${round}px` } as CSSProperties}>{design === 'wall' && <Punched n={15} />}{date}{design === 'wall' && words}</div>}
      {part !== 'year' && (design !== 'wall' || !d) ? words : null}
      {part !== 'day' && <div className="off-year">
        <p><b>{year}</b><span>{total} day{total === 1 ? '' : 's'} off</span></p>
        <span className="sr-only">{months.map((n, m) => (n ? `${monthName(m, 'long')} ${n}` : '')).filter(Boolean).join(', ') || 'No days off'}</span>
        {design === 'marble' ? <StoneMonths months={months} now={now} /> : design === 'matter' ? <MatterMonths months={months} now={now} /> : <Months months={months} now={now} />}
      </div>}
      {design === 'tide' && <svg className="off-shore" width={width} height="16" aria-hidden><path d={`M0 0${swell(width, 8, 5)}L${width} 0Z`} /></svg>}
    </section>
  );
}

/** A date at the start of a line, in the shape days have in this design. */
export function DayMark({ date }: { date: string }) {
  const { settings: { design } } = useSettings(), d = parseISODateString(date);
  return <span className={`day-mark mark-${design}`}>{design === 'marble' && <Ball look={stillBall('holiday', d.getDate())} size={46} later />}<small>{d.toLocaleDateString('en-US', { month: 'short' })}</small><b>{d.getDate()}</b></span>;
}
/** How many a list holds. */
export function CountMark({ n }: { n: number }) {
  const { settings: { design } } = useSettings();
  return <span className={`day-mark count mark-${design}`} aria-hidden>{design === 'marble' && <Ball look={stillBall('holiday', n + 4)} size={40} />}<b>{n}</b></span>;
}
