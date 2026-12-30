import type { CSSProperties } from 'react';
import type { CalendarEvent, DayData, Settings } from '../types';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { clock } from '../utils/astro';
import { clockText } from '../utils/alerts';
import { dayNumberOf, toISODateString } from '../utils/monthView';
import { softColor } from '../utils/softColor';
import { weekdayColor } from '../utils/weekdays';
import { PhaseRing } from './marks';
import { mainOthers, namesOf, readsOn, skyOf } from './words';

const HOUR = 3_600_000;

/** One week, a day to a line, each with its light and its moon as one bar from midnight to midnight. */
export function WeekList({ days, settings, focus, height, onOpen, onHold, onEdit }: { days: DayData[]; settings: Settings; focus: DayData; height: number; onOpen: (d: Date) => void; onHold: (d: Date) => void; onEdit: (e: CalendarEvent) => void }) {
  return (
    <div className="week-list" style={{ '--row': `${Math.min(124, Math.max(settings.design === 'matter' ? 94 : 90, Math.floor(height / 7)))}px` } as CSSProperties}>
      {days.map((d, i) => <Line key={toISODateString(d.date)} day={d} settings={settings} at={i} chosen={d === focus} onOpen={() => onOpen(d.date)} onHold={() => onHold(d.date)} onEdit={onEdit} />)}
    </div>
  );
}

function Line({ day, settings, at, chosen, onOpen, onHold, onEdit }: { day: DayData; settings: Settings; at: number; chosen: boolean; onOpen: () => void; onHold: () => void; onEdit: (e: CalendarEvent) => void }) {
  const { sun, rise, moon } = skyOf(day.date, settings), place = settings.userLocation, main = settings.primaryCalendar, { language } = settings[`${main}Settings`];
  const names = namesOf(day, [main, ...mainOthers(settings)], settings), holiday = day.events.some((e) => e.holiday), timed = day.events.find((e) => e.time), south = place.latitude < 0;
  const x = (ms: number) => `${(((ms - sun.start) / (24 * HOUR)) * 100).toFixed(2)}%`, span = (a: number | null, b: number | null) => (a === null || b === null ? null : { left: x(a), right: `calc(100% - ${x(b)})` });
  const end = sun.start + 24 * HOUR, up = rise.rise === null && rise.set === null ? [] : rise.rise !== null && rise.set !== null && rise.rise < rise.set ? [span(rise.rise, rise.set)] : [span(sun.start, rise.set), span(rise.rise, end)];
  return (
    <article className={['week-line', day.isToday && 'today', timed && 'with-event', chosen && 'chosen', holiday && 'holiday', day.dayOfWeek === 0 && 'sunday', settings.fadePast && day.isPast && 'past'].filter(Boolean).join(' ')} style={{ '--at': at } as CSSProperties} onContextMenu={(e) => { e.preventDefault(); onHold(); }}>
      <button type="button" className="week-open" onClick={onOpen} aria-label={`${day.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}, open the day`}>
        <span className="week-date"><b className={language} style={{ color: holiday ? undefined : softColor(weekdayColor(day.dayOfWeek, settings.weekdayColors), settings.theme) || undefined }}>{dayNumberOf(day, main, language)}</b><small>{day.date.toLocaleDateString('en-US', { weekday: 'short' })}</small></span>
        <span className="week-text">
          <strong>{names[0]?.name ?? moon.name}</strong>
          <span className="week-others">{mainOthers(settings).map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(day, c, settings)}</i>)}</span>
          <span className="week-bar" aria-hidden>{sun.sunrise !== null && sun.sunset !== null && <i className="sun" style={span(sun.sunrise, sun.sunset)!} />}{up.map((s, i) => s && <i key={i} className="moon" style={s} />)}</span>
          <small className="week-times"><span><i>Sun </i>{clock(sun.sunrise, place)} to {clock(sun.sunset, place)}</span><span>{rise.rise !== null ? `Moon up ${clock(rise.rise, place)}` : `Moon sets ${clock(rise.set, place)}`}</span></small>
        </span>
        <span className="week-moon">{settings.design === 'matter' && settings.moonRing ? <PhaseRing angle={moon.angle} size={32} south={south} width={3} /> : <MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={28} south={south} />}</span>
      </button>
      {timed && <button type="button" className="week-event" onClick={() => onEdit(timed)}>{clockText(timed.time!)} {timed.title}</button>}
    </article>
  );
}
