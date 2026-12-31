import { useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { useSettings } from '../context/SettingsContext';
import { PlaceName } from '../components/PlaceChooser';
import { Icon, ThemeButton } from '../components/ui';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { tick } from '../native';
import { clock, sunAltitude } from '../utils/astro';
import { dayNumber } from '../utils/hijriCalendar';
import { monthNameOf } from '../utils/monthView';
import bench from '../assets/marble/bench.webp';
import bigdrop from '../assets/marble/bigdrop.webp';
import { Ball } from './Ball';
import { NamesLine, Planned, Rows, stateAt, type Day, type DayProps } from './dayParts';
import { lookOf } from './MarbleGrid';
import { clamp } from './motion';
import { asStone, type MarbleLook } from './stone';
import { mainOthers, readsOn } from './words';

const HOUR = 3_600_000;
const KNOB: MarbleLook = { stone: 'today', main: { text: '', language: 'english' }, subs: [], dots: [], seed: 2 };

/** Marbles: the day as one big stone on the rail, and its hours as a rod with a small one to push along. */
export function MarbleDay({ date, today, d, onStep, onToday, onPlace, onAdd, onEdit }: DayProps & { d: Day }) {
  const { settings, day, moon, place } = d, main = settings.primaryCalendar, others = mainOthers(settings), isToday = dayNumber(date) === dayNumber(today), width = Math.min(520, window.innerWidth), k = width / 412;
  const look = useMemo<MarbleLook>(() => ({ ...lookOf(day, settings, others), dots: [], moon: undefined }), [day, settings, others]);
  const size = Math.round(214 * k), month = main === 'gregorian' ? date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : monthNameOf(day, main, settings[`${main}Settings`].language);
  return (
    <>
      <div className="head-top"><PlaceName onOpen={onPlace} />{!isToday && <button type="button" className="to-today" onClick={onToday}>Today</button>}<ThemeButton /></div>
      <div className="marble-day-head">
        <h2>{date.toLocaleDateString('en-US', { weekday: 'long' })}</h2>
        <p><b className={settings[`${main}Settings`].language}>{month}</b>{others.map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(day, c, settings)}</i>)}</p>
      </div>
      <div className="bench" style={{ height: 262 * k, '--k': k } as CSSProperties}>
        <img className="bench-drop" src={bigdrop} alt="" />
        <img className="bench-rail" src={bench} alt="" />
        <i className="bench-touch" />
        <Ball look={look} size={size} className="big-stone" shadow={false} />
        <button type="button" className="turn bench-back" onClick={() => onStep(-1)} aria-label="Previous day"><Icon name="back" size={25} /></button>
        <button type="button" className="turn bench-next" onClick={() => onStep(1)} aria-label="Next day"><Icon name="next" size={25} /></button>
      </div>
      <Hours d={d} isToday={isToday} />
      <div className="day-times">{d.times.map(([n, v]) => <span key={n}><small>{n}</small><b>{v}</b></span>)}</div>
      <Planned d={d} onAdd={onAdd} onEdit={onEdit} />
      <p className="bench-moon"><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={30} south={place.latitude < 0} /><span><b>{moon.name}</b><small>{moon.illumination}% lit</small></span></p>
      <NamesLine d={d} /><Rows d={d} />
    </>
  );
}

/** Midnight to midnight along a rod. The part with the sun up is bright; what is planned hangs on it as beads. */
function Hours({ d, isToday }: { d: Day; isToday: boolean }) {
  const { settings: { theme } } = useSettings(), { sun, place, day, rahu } = d, [now] = useState(() => { const t = new Date(); return t.getHours() + t.getMinutes() / 60; }), [picked, setPicked] = useState<number | null>(null);
  const hour = picked ?? (isToday ? now : 12), ms = sun.start + hour * HOUR, box = useRef<HTMLDivElement>(null), last = useRef(-1), said = stateAt(ms, sun, sunAltitude(ms, place)), at = (h: number) => `${((clamp(h, 0, 24) / 24) * 100).toFixed(2)}%`, hours = (t: number) => (t - sun.start) / HOUR;
  const turn = (h: number) => { const quarter = Math.round(clamp(h, 0, 23.99) * 12) / 12; if (Math.floor(quarter * 2) !== last.current) { last.current = Math.floor(quarter * 2); tick(); } setPicked(quarter); };
  const from = (e: { clientX: number }) => { const b = box.current!.getBoundingClientRect(); turn(((e.clientX - b.left) / b.width) * 24); };
  const keys = (e: KeyboardEvent) => { const by = { ArrowRight: 0.25, ArrowUp: 0.25, ArrowLeft: -0.25, ArrowDown: -0.25 }[e.key]; if (by) { e.preventDefault(); turn(hour + by); } };
  return (
    <div className="hours">
      <p><b>{clock(ms, place)}</b><span>{said.name}, {said.line.charAt(0).toLowerCase() + said.line.slice(1)}</span>{picked !== null && <button type="button" onClick={() => setPicked(null)}>{isToday ? 'Back to now' : 'Back to noon'}</button>}</p>
      <div ref={box} className="rod" role="slider" tabIndex={0} aria-label="Time of day" aria-valuemin={0} aria-valuemax={24} aria-valuenow={Math.round(hour * 10) / 10} aria-valuetext={`${clock(ms, place)}, ${said.name}`} onKeyDown={keys} onClick={(e: MouseEvent) => from(e)}>
        <i className="rod-steel" />
        {sun.sunrise !== null && sun.sunset !== null && <i className="rod-day" style={{ left: at(hours(sun.sunrise)), right: `calc(100% - ${at(hours(sun.sunset))})` }} />}
        {rahu && <i className="rod-rahu" style={{ left: at(hours(rahu[0])), right: `calc(100% - ${at(hours(rahu[1]))})` }} />}
        {day.events.filter((e) => e.time).map((e) => { const [h, m] = e.time!.split(':').map(Number); return <i key={e.id} className="rod-bead" style={{ left: at(h + m / 60), background: e.holiday ? 'var(--holiday-fill)' : asStone(e.color || '#6b7480') }} />; })}
        <span className="rod-knob" data-own-drag style={{ left: at(hour) }} onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={(e: PointerEvent) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) from(e); }}><Ball key={theme} look={KNOB} size={32} shadow={false} /></span>
        <small style={{ left: 0 }}>12 AM</small><small style={{ left: '25%' }}>6 AM</small><small style={{ left: '50%' }}>12 PM</small><small style={{ left: '75%' }}>6 PM</small><small style={{ left: '100%' }}>12 AM</small>
      </div>
    </div>
  );
}
