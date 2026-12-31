import { useRef, useState, type CSSProperties, type TouchEvent } from 'react';
import type { CalendarEvent, Settings } from '../types';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { clockText } from '../utils/alerts';
import { dayNumber } from '../utils/hijriCalendar';
import { holidaysLeft } from '../utils/holidays';
import { getMoonPhase } from '../utils/moonPhase';
import { toISODateString } from '../utils/monthView';
import type { Occasion } from '../utils/upcoming';
import bench from '../assets/marble/bench.webp';
import { Ball } from './Ball';
import { Halo } from './Halo';
import { BigNumber } from './Poster';
import { asStone } from './stone';

const plural = (n: number, one: string, many = `${one}s`) => `${n === 1 ? one : many}`;

/** What stands at the top of Events: the next big day, told in the design's own way. */
export function EventsHead({ settings, coming, events, today, onDay }: { settings: Settings; coming: Occasion[]; events: CalendarEvent[]; today: Date; onDay: (d: Date) => void }) {
  const { design } = settings, [skip, setSkip] = useState(0), touch = useRef<number | null>(null);
  // The ring counts days, so it counts to the next one ahead; today's own are at the top of the list.
  const ahead = design === 'matter' || design === 'tide' || design === 'poster' ? coming.findIndex((o) => dayNumber(o.date) > dayNumber(today)) : -1, next = coming[ahead > -1 ? ahead : Math.min(skip, coming.length - 1)];
  if (!next && design !== 'wall') return null;
  const n = next ? dayNumber(next.date) - dayNumber(today) : 0, when = next?.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }), at = next?.event?.time && ` at ${clockText(next.event.time)}`;
  if (design === 'wall') {
    const { left, sundays } = holidaysLeft(events, toISODateString(today));
    return (
      <button type="button" className="wall-count" onClick={() => next && onDay(next.date)}>
        <b>{left || (next ? n : 0)}</b>
        <span><strong>{left ? `${plural(left, 'day')} off left` : next ? `${plural(n, 'day')} to ${next.name}` : 'Nothing ahead'}</strong>
          {left > 0 && <small>in {today.getFullYear()}, from your lists.{sundays > 0 && ` ${sundays} ${plural(sundays, 'falls', 'fall')} on a Sunday.`}</small>}
          {next && <small>{left ? `Next: ${next.name}, ${n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`}` : when}</small>}</span>
      </button>
    );
  }
  const moon = getMoonPhase(next.date, settings.userLocation), holiday = next.event?.holiday;
  if (design === 'matter') return (
    <button type="button" className="matter-next" onClick={() => onDay(next.date)}>
      <Halo x={0.24} y={112} r={50} height={232} floor={212} stir={toISODateString(next.date)}><span className="dark-ball" style={{ top: 62 }} /></Halo>
      <span className="dark-ball count" style={{ top: 62 }}><b>{n}</b><small>{plural(n, 'day')}</small></span>
      <span className="matter-next-text"><strong>{next.event?.emoji && <><i className="emoji">{next.event.emoji}</i> </>}{next.name}</strong><small>{n === 0 ? 'Today' : when}{at}</small>{holiday && <em>Holiday</em>}</span>
    </button>
  );
  if (design === 'marble') return (
    <button type="button" className="marble-next" onClick={() => onDay(next.date)}>
      <img src={bench} alt="" />
      <Ball size={104} look={{ stone: holiday ? 'holiday' : n === 0 ? 'today' : next.family === 'yours' ? asStone(next.event?.color || '#6b7480') : 'ahead', main: { text: `${n}`, language: 'english' }, subs: [{ text: plural(n, 'day'), language: 'english' }], dots: [], seed: 4 }} />
      <span><strong>{next.event?.emoji && `${next.event.emoji} `}{next.name}</strong><small>{n === 0 ? 'Today' : when}{at}</small>{holiday && <em>Day off</em>}</span>
    </button>
  );
  if (design === 'tide' || design === 'poster') return (
    <button type="button" className={`count-head ${design} ${holiday ? 'off' : ''}`} onClick={() => onDay(next.date)}>
      {design === 'tide' ? <b>{n}</b> : <BigNumber text={`${n}`} language="english" width={44 + 58 * `${n}`.length} height={104} />}
      <span><small>{n === 0 ? 'Today' : `${plural(n, 'day')} to`}</small><strong className={holiday ? 'off' : ''}>{next.event?.emoji && `${next.event.emoji} `}{next.name}</strong><small>{when}{at}{holiday && ', day off'}</small></span>
    </button>
  );
  const swipe = { onTouchStart: (e: TouchEvent) => { touch.current = e.touches[0].clientX; }, onTouchEnd: (e: TouchEvent) => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; touch.current = null; if (Math.abs(dx) > 60) setSkip((s) => Math.max(0, Math.min(coming.length - 1, s + (dx < 0 ? 1 : -1)))); } };
  const color = holiday ? 'holiday' : next.family === 'yours' ? 'yours' : next.family === 'sky' ? 'sky' : next.family;
  return (
    <div className="next-stack" {...swipe}>
      <button key={skip} type="button" className={`next-card ${color}`} style={{ '--long': Math.max(8, next.name.length + (next.event?.emoji ? 4 : 0)) } as CSSProperties} onClick={() => onDay(next.date)}>
        <span><small>{n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`}{holiday && ', day off'}</small><strong>{next.event?.emoji} {next.name}</strong><small>{when}{at}</small></span>
        <MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={84} south={settings.userLocation.latitude < 0} />
      </button>
      {coming.length > 1 && <p>{coming.slice(0, 8).map((o, i) => <button key={`${o.name}${i}`} type="button" aria-label={o.name} aria-pressed={i === skip} onClick={() => setSkip(i)} />)}</p>}
    </div>
  );
}
