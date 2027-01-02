import { useMemo, type CSSProperties } from 'react';
import { useSettings } from '../context/SettingsContext';
import { PlaceName } from '../components/PlaceChooser';
import { Icon, ThemeButton } from '../components/ui';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { dayNumber } from '../utils/hijriCalendar';
import { monthNameOf } from '../utils/monthView';
import bench from '../assets/marble/bench.webp';
import bigdrop from '../assets/marble/bigdrop.webp';
import { Ball } from './Ball';
import { NamesLine, Planned, Rows, useHour, type Day, type DayProps } from './dayParts';
import { lookOf } from './MarbleGrid';
import { asStone, type MarbleLook } from './stone';
import { mainOthers, readsOn } from './words';
import { usePageWidth } from './room';

const KNOB: MarbleLook = { stone: 'today', main: { text: '', language: 'english' }, subs: [], dots: [], seed: 2 };

/** Marbles: the day as one big stone on the rail, and its hours as a rod with a small one to push along. */
export function MarbleDay({ date, today, d, onStep, onToday, onPlace, onAdd, onEdit }: DayProps & { d: Day }) {
  const { settings, day, moon, place } = d, main = settings.primaryCalendar, others = mainOthers(settings), isToday = dayNumber(date) === dayNumber(today), width = Math.min(520, usePageWidth()), k = width / 412;
  const look = useMemo<MarbleLook>(() => ({ ...lookOf(day, settings, others), dots: [] }), [day, settings, others]);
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
  const { settings: { theme } } = useSettings(), { sun, day, rahu } = d, { hour, picked, setPicked, time, said, hours, at, line, knob } = useHour(d, isToday);
  return (
    <div className="hours">
      <p><b>{time}</b><span>{said}</span>{picked !== null && <button type="button" onClick={() => setPicked(null)}>{isToday ? 'Back to now' : 'Back to noon'}</button>}</p>
      <div {...line} className="rod">
        <i className="rod-steel" />
        {sun.sunrise !== null && sun.sunset !== null && <i className="rod-day" style={{ left: at(hours(sun.sunrise)), right: `calc(100% - ${at(hours(sun.sunset))})` }} />}
        {rahu && <i className="rod-rahu" style={{ left: at(hours(rahu[0])), right: `calc(100% - ${at(hours(rahu[1]))})` }} />}
        {day.events.filter((e) => e.time).map((e) => { const [h, m] = e.time!.split(':').map(Number); return <i key={e.id} className="rod-bead" style={{ left: at(h + m / 60), background: e.holiday ? 'var(--holiday-fill)' : asStone(e.color || '#6b7480') }} />; })}
        <span {...knob} className="rod-knob" style={{ left: at(hour) }}><Ball key={theme} look={KNOB} size={32} shadow={false} /></span>
        <small style={{ left: 0 }}>12 AM</small><small style={{ left: '25%' }}>6 AM</small><small style={{ left: '50%' }}>12 PM</small><small style={{ left: '75%' }}>6 PM</small><small style={{ left: '100%' }}>12 AM</small>
      </div>
    </div>
  );
}
