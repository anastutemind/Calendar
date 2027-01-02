import { useLayoutEffect, useMemo, useRef, type CSSProperties } from 'react';
import { PlaceName } from '../components/PlaceChooser';
import { Icon, ThemeButton } from '../components/ui';
import { dayNumber } from '../utils/hijriCalendar';
import { dayNumberOf, monthNameOf } from '../utils/monthView';
import { NamesLine, Planned, Rows, useHour, type Day, type DayProps } from './dayParts';
import { BigNumber } from './Poster';
import { clamp, prefersStill } from './motion';
import { dayPath, fitOf, seaPath, type Shore } from './sea';
import { mainOthers, readsOn } from './words';

const monthOf = (d: Day, date: Date) => { const main = d.settings.primaryCalendar; return main === 'gregorian' ? date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : monthNameOf(d.day, main, d.settings[`${main}Settings`].language); };
const COLUMNS = 6, TOP = 130;

/** Tide: the day as its twenty-four hours, with the water at this one. */
export function TideDay({ date, today, d, calm, onStep, onToday, onPlace, onAdd, onEdit }: DayProps & { d: Day }) {
  const { settings, day, sun, rise } = d, main = settings.primaryCalendar, { language } = settings[`${main}Settings`], ago = dayNumber(today) - dayNumber(date), isToday = ago === 0, { now, picked, setPicked, turn, time, sun: state, hours } = useHour(d, isToday);
  const width = Math.min(520, window.innerWidth), bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--status-bar')) || 0, row = Math.round(74 * Math.min(1.1, width / 412)), top = bar + TOP, level = ago > 0 ? 4 : isToday ? Math.floor(now) / COLUMNS : -1;
  const height = top + 4 * row, sea = useRef<SVGPathElement>(null), root = useRef<HTMLDivElement>(null), opened = useRef(calm);
  const shore = useMemo<Shore>(() => ({ width, height, top, row, rows: 4, columns: COLUMNS, side: 8 }), [width, height, top, row]), { half, radius } = fitOf(shore);
  useLayoutEffect(() => {
    const flood = (l: number) => { sea.current?.setAttribute('d', seaPath(l, shore)); root.current?.toggleAttribute('data-wet-head', l > -0.4); root.current?.querySelectorAll('.hour').forEach((h, i) => h.toggleAttribute('data-wet', l * COLUMNS >= i + 0.5)); };
    if (opened.current || prefersStill() || level < 0) { opened.current = true; flood(level); return; }
    let frame = 0; const t0 = performance.now(), step = (t: number) => { const k = clamp((t - t0) / 900), e = 1 - (1 - k) ** 3; flood(-1 + (level + 1) * e); if (k < 1) frame = requestAnimationFrame(step); else opened.current = true; };
    flood(-1); frame = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(frame); opened.current = true; flood(level); };
  }, [shore, level]);
  const marks: Record<number, string> = {}, put = (t: number | null, name: string) => { if (t !== null) { const h = Math.floor(hours(t)); if (h >= 0 && h < 24) marks[h] = marks[h] ? `${marks[h]}` : name; } };
  put(sun.sunrise, 'Sunrise'); put(sun.sunset, 'Sunset'); put(rise.rise, 'Moonrise'); put(rise.set, 'Moonset');
  return (
    <>
      <div ref={root} className="tide-hours" style={{ height, '--row': `${row}px`, '--half': `${half}px`, '--round': `${radius}px` } as CSSProperties}>
        <svg className="tide-sea" width={width} height={height} style={{ top: 0 }} aria-hidden><path ref={sea} />{isToday && <path className="tide-now" d={dayPath(Math.floor(now), shore)} />}</svg>
        <div className="head-top"><PlaceName onOpen={onPlace} />{!isToday && <button type="button" className="to-today" onClick={onToday}>Today</button>}<ThemeButton /></div>
        <div className="tide-day-head">
          <h2>{date.toLocaleDateString('en-US', { weekday: 'long' })}</h2>
          <p><b className={language}>{dayNumberOf(day, main, language)} {monthOf(d, date)}</b>{mainOthers(settings).map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(day, c, settings)}</i>)}</p>
        </div>
        <div className="hour-grid" style={{ top }}>
          {Array.from({ length: 24 }, (_, h) => {
            const own = day.events.filter((e) => e.time && Number(e.time.split(':')[0]) === h), here = isToday && Math.floor(now) === h;
            return <button key={h} type="button" className={['hour', here && 'now', picked !== null && Math.floor(picked) === h && 'picked'].filter(Boolean).join(' ')} aria-label={`${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}${own.length ? `, ${own.map((e) => e.title).join(', ')}` : ''}`} onClick={() => turn(h)}>
              <b>{h % 12 || 12}</b><small>{here ? 'Now' : marks[h] ?? (h % 12 === 0 ? (h ? 'PM' : 'AM') : '')}</small><span className="flat-marks">{own.map((e) => <i key={e.id} className={e.holiday ? 'off' : ''} />)}</span></button>;
          })}
        </div>
      </div>
      <p className="hour-said"><b>{time}</b><span>{state}</span>{picked !== null && <button type="button" className="to-today" onClick={() => setPicked(null)}>{isToday ? 'Now' : 'Noon'}</button>}
        <button type="button" className="turn" onClick={() => onStep(-1)} aria-label="Previous day"><Icon name="back" size={23} /></button><button type="button" className="turn" onClick={() => onStep(1)} aria-label="Next day"><Icon name="next" size={23} /></button></p>
      <Planned d={d} onAdd={onAdd} onEdit={onEdit} />
      <div className="day-times" style={{ marginTop: 16 }}>{d.times.map(([n, v]) => <span key={n}><small>{n}</small><b>{v}</b></span>)}</div>
      <NamesLine d={d} /><Rows d={d} />
    </>
  );
}

/** Poster: the number and nothing beside it, then the hours along a printed scale. */
export function PosterDayPage({ date, today, d, onStep, onToday, onPlace, onAdd, onEdit }: DayProps & { d: Day }) {
  const { settings, day, sun, rahu } = d, main = settings.primaryCalendar, { language } = settings[`${main}Settings`], isToday = dayNumber(date) === dayNumber(today), { hour, picked, setPicked, time, said, hours, at, line, knob } = useHour(d, isToday);
  const width = Math.min(520, window.innerWidth), tall = Math.round(Math.min(330, Math.max(230, window.innerHeight * 0.34)));
  const up = (h: number) => sun.sunrise !== null && sun.sunset !== null && h >= hours(sun.sunrise) && h <= hours(sun.sunset);
  return (
    <>
      <div className="head-top"><PlaceName onOpen={onPlace} />{!isToday && <button type="button" className="to-today" onClick={onToday}>Today</button>}
        <span className="turns-bar"><button type="button" className="turn" onClick={() => onStep(-1)} aria-label="Previous day"><Icon name="back" size={23} /></button><button type="button" className="turn" onClick={() => onStep(1)} aria-label="Next day"><Icon name="next" size={23} /></button></span><ThemeButton /></div>
      <div className="poster-day-head"><h2>{date.toLocaleDateString('en-US', { weekday: 'long' })}</h2><span><i className={language}>{monthOf(d, date)}</i>{mainOthers(settings).slice(0, 2).map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(day, c, settings)}</i>)}</span></div>
      <div className="poster-big" style={{ height: tall }}>
        <BigNumber text={dayNumberOf(day, main, language)} language={language} width={width} height={tall - 26} />
      </div>
      <div {...line} className="scale">
        <svg viewBox="0 0 960 34" preserveAspectRatio="none" aria-hidden>
          {Array.from({ length: 97 }, (_, i) => <rect key={i} x={i * 10 - 0.9} y={i % 4 ? 16 : 6} width={up(i / 4) ? 2.6 : 1.8} height={i % 4 ? 18 : 28} fill="currentColor" opacity={up(i / 4) ? 1 : 0.32} />)}
          {rahu && <rect x={hours(rahu[0]) * 40} y="0" width={(hours(rahu[1]) - hours(rahu[0])) * 40} height="3" fill="var(--panchang)" />}
          {day.events.filter((e) => e.time).map((e) => { const [h, m] = e.time!.split(':').map(Number); return <rect key={e.id} x={(h + m / 60) * 40 - 4} y="0" width="8" height="34" fill={e.holiday ? 'var(--holiday)' : e.color || 'var(--text-primary)'} />; })}
        </svg>
        <span {...knob} className="hand" style={{ left: at(hour) }} />
        <small style={{ left: 0 }}>12 AM</small><small style={{ left: '25%' }}>6 AM</small><small style={{ left: '50%' }}>12 PM</small><small style={{ left: '75%' }}>6 PM</small><small style={{ left: '100%' }}>12 AM</small>
      </div>
      <p className="hour-said"><b>{time}</b><span>{said}</span>{picked !== null && <button type="button" className="to-today" onClick={() => setPicked(null)}>{isToday ? 'Now' : 'Noon'}</button>}</p>
      <Planned d={d} onAdd={onAdd} onEdit={onEdit} />
      <div className="day-times" style={{ marginTop: 16 }}>{d.times.map(([n, v]) => <span key={n}><small>{n}</small><b>{v}</b></span>)}</div>
      <NamesLine d={d} /><Rows d={d} />
    </>
  );
}
