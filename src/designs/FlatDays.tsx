import { useLayoutEffect, useMemo, useRef, type CSSProperties } from 'react';
import type { Settings } from '../types';
import { PlaceName } from '../components/PlaceChooser';
import { Icon, ThemeButton } from '../components/ui';
import { dayNumber } from '../utils/hijriCalendar';
import { dayNumberOf } from '../utils/monthView';
import { dateLines, fullDate, monthOf, weekdayIn, weekdayOf } from '../utils/ownDay';
import { written, yearIn } from '../utils/written';
import { LATIN } from './DayWords';
import { useLettering } from './lettering';
import { NamesLine, Planned, Rows, useHour, type Day, type DayProps } from './dayParts';
import { BigNumber } from './Poster';
import { clamp, prefersStill } from './motion';
import { dayPath, fitOf, seaPath, type Shore } from './sea';
import { inkWidth, mainOthers, readsOn } from './words';
import { clockRoom, usePageWidth, useShare } from './room';
import { NextInSky } from '../components/Day/DayDetails';
import { Part } from './Part';

const TOP = 130;

/** The date beside the large weekday of Tide: on one line with its year, and on more of them where it is too long for that and no other date needs them. */
function besideWeekday(date: Date, s: Settings, width: number): { lines: string[]; px?: number } {
  const whole = fullDate(date, s), l = whole.language;
  if (s.primaryCalendar === 'gregorian') return { lines: [whole.text] };
  const big = { english: width > 380 ? 48 : 38, hindi: 40, urdu: 32, arabic: 32 }[weekdayIn(s)], room = width - 54 - inkWidth(weekdayOf(date, 'long', s), big, weekdayIn(s), 600, LATIN.tide), fits = (lines: string[]) => Math.min(17, room / Math.max(...lines.map((t) => inkWidth(t, 1, l, 500, LATIN.tide))));
  const day = written(date, s, { day: 'numeric', month: 'long' }), free = 3 - mainOthers(s).length, ways = [[whole.text], [day, yearIn(date, s)], [...dateLines(date, s), yearIn(date, s)], [day]].filter((w) => w.length <= free), lines = ways.find((w) => fits(w) >= 14) ?? ways[ways.length - 1];
  return { lines, px: fits(lines) };
}
/** Tide: the day as its twenty-four hours, with the water at this one. On its side the morning is one line and the rest of the day the next, from edge to edge. */
export function TideDay({ date, today, d, calm, onStep, onToday, onPlace, onAdd, onEdit }: DayProps & { d: Day }) {
  useLettering();
  const { settings, day, sun, rise } = d, main = settings.primaryCalendar, { language } = settings[`${main}Settings`], ago = dayNumber(today) - dayNumber(date), isToday = ago === 0, { now, picked, setPicked, turn, time, sun: state, hours } = useHour(d, isToday);
  const { side, low, page: width, right } = useShare(), columns = !side ? 6 : width - right < 540 ? 8 : 12, rows = 24 / columns, end = side ? right + 8 : 8;
  const row = Math.round(!side ? 74 * Math.min(1.1, width / 412) : columns === 8 ? 56 : Math.min(low ? 72 : 98, ((width - right) / 12) * 1.36)), top = side ? 0 : clockRoom() + TOP, level = ago > 0 ? rows : isToday ? Math.floor(now) / columns : -1;
  const height = top + rows * row, sea = useRef<SVGPathElement>(null), root = useRef<HTMLDivElement>(null), opened = useRef(calm);
  const shore = useMemo<Shore>(() => ({ width, height, top, row, rows, columns, side: 8, end, cove: side }), [width, height, top, row, rows, columns, end, side]), { half, radius } = fitOf(shore);
  useLayoutEffect(() => {
    // On its side the water is one with that round the day at the left: where it ends it goes round the corner of the dry page.
    const { half, radius } = fitOf(shore), foot = height - half, edge = (l: number) => (!side ? seaPath(l, shore) : l < 0 ? 'M0 0Z' : seaPath(l, shore) + (l >= rows ? `M0 ${foot - radius}H${radius}V${foot}A${radius} ${radius} 0 0 0 0 ${foot + radius}Z` : ''));
    const flood = (l: number) => { sea.current?.setAttribute('d', edge(l)); root.current?.toggleAttribute('data-wet-head', l > -0.4); root.current?.querySelectorAll('.hour').forEach((h, i) => h.toggleAttribute('data-wet', l * columns >= i + 0.5)); };
    if (opened.current || prefersStill() || level < 0) { opened.current = true; flood(level); return; }
    let frame = 0; const t0 = performance.now(), step = (t: number) => { const k = clamp((t - t0) / 900), e = 1 - (1 - k) ** 3; flood(-1 + (level + 1) * e); if (k < 1) frame = requestAnimationFrame(step); else opened.current = true; };
    flood(-1); frame = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(frame); opened.current = true; flood(level); };
  }, [shore, level, side, rows, columns, height]);
  const dated = besideWeekday(date, settings, width);
  const marks: Record<number, string> = {}, put = (t: number | null, name: string) => { if (t !== null) { const h = Math.floor(hours(t)); if (h >= 0 && h < 24) marks[h] = marks[h] ? `${marks[h]}` : name; } };
  put(sun.sunrise, 'Sunrise'); put(sun.sunset, 'Sunset'); put(rise.rise, 'Moonrise'); put(rise.set, 'Moonset');
  return (
    <>
      <div ref={root} className="tide-hours" style={{ height, '--row': `${row}px`, '--half': `${half}px`, '--round': `${radius}px` } as CSSProperties}>
        <svg className="tide-sea" width={width} height={side ? height + 24 : height} style={{ top: 0 }} aria-hidden><path ref={sea} />{isToday && <path className="tide-now" d={dayPath(Math.floor(now), shore)} />}</svg>
        <div className="head-top"><PlaceName onOpen={onPlace} />{!isToday && <button type="button" className="to-today" onClick={onToday}>Today</button>}<ThemeButton /></div>
        <div className="tide-day-head">
          <h2 className={weekdayIn(settings)}>{weekdayOf(date, 'long', settings)}</h2>
          <p>{dated.lines.map((t) => <b key={t} className={language} style={{ fontSize: dated.px }}>{t}</b>)}{mainOthers(settings).map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(day, c, settings)}</i>)}</p>
        </div>
        <div className="hour-grid" style={side ? { top, gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, paddingRight: end } : { top }}>
          {Array.from({ length: 24 }, (_, h) => {
            const own = day.events.filter((e) => e.time && Number(e.time.split(':')[0]) === h), here = isToday && Math.floor(now) === h;
            return <button key={h} type="button" className={['hour', here && 'now', picked !== null && Math.floor(picked) === h && 'picked'].filter(Boolean).join(' ')} aria-label={`${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}${own.length ? `, ${own.map((e) => e.title).join(', ')}` : ''}`} onClick={() => turn(h)}>
              <b>{h % 12 || 12}</b><small>{here ? 'Now' : marks[h] ?? (h % 12 === 0 ? (h ? 'PM' : 'AM') : '')}</small><span className="flat-marks">{own.map((e) => <i key={e.id} className={e.holiday ? 'off' : ''} />)}</span></button>;
          })}
        </div>
      </div>
      <Part of="day-now">
      <p className="hour-said"><b>{time}</b><span>{state}</span>{picked !== null && <button type="button" className="to-today" onClick={() => setPicked(null)}>{isToday ? 'Now' : 'Noon'}</button>}
        <button type="button" className="turn" onClick={() => onStep(-1)} aria-label="Previous day"><Icon name="back" size={23} /></button><button type="button" className="turn" onClick={() => onStep(1)} aria-label="Next day"><Icon name="next" size={23} /></button></p>
      <Planned d={d} onAdd={onAdd} onEdit={onEdit} />
      {side && isToday && <NextInSky place={d.place} />}
      <div className="day-times" style={side ? undefined : { marginTop: 16 }}>{(side ? d.times.slice(2) : d.times).map(([n, v]) => <span key={n}><small>{n}</small><b>{v}</b></span>)}</div>
      </Part>
      <Part of="day-reads">{(!side || d.names.length > 2) && <NamesLine d={d} />}<Rows d={d} /></Part>
    </>
  );
}

/** Poster: the number and nothing beside it, then the hours along a printed scale. */
export function PosterDayPage({ date, today, d, onStep, onToday, onPlace, onAdd, onEdit }: DayProps & { d: Day }) {
  useLettering();
  const { settings, day, sun, rahu } = d, main = settings.primaryCalendar, { language } = settings[`${main}Settings`], isToday = dayNumber(date) === dayNumber(today), { hour, picked, setPicked, time, said, hours, at, line, knob } = useHour(d, isToday);
  const width = Math.min(520, usePageWidth()), tall = Math.round(Math.min(330, Math.max(230, window.innerHeight * 0.34)));
  // Beside the weekday the month and its year are as large as they have room.
  const text = monthOf(date, settings), month = { text, px: main === 'gregorian' ? undefined : Math.min(14, (width - 54 - inkWidth(weekdayOf(date, 'long', settings), 28, weekdayIn(settings), 600, LATIN.poster)) / inkWidth(text, 1, language, 500, LATIN.poster)) };
  const up = (h: number) => sun.sunrise !== null && sun.sunset !== null && h >= hours(sun.sunrise) && h <= hours(sun.sunset);
  return (
    <>
      <div className="head-top"><PlaceName onOpen={onPlace} />{!isToday && <button type="button" className="to-today" onClick={onToday}>Today</button>}
        <span className="turns-bar"><button type="button" className="turn" onClick={() => onStep(-1)} aria-label="Previous day"><Icon name="back" size={23} /></button><button type="button" className="turn" onClick={() => onStep(1)} aria-label="Next day"><Icon name="next" size={23} /></button></span><ThemeButton /></div>
      <div className="poster-day-head"><h2 className={weekdayIn(settings)}>{weekdayOf(date, 'long', settings)}</h2><span><i className={language} style={{ fontSize: month.px }}>{month.text}</i>{mainOthers(settings).slice(0, 2).map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(day, c, settings)}</i>)}</span></div>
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
