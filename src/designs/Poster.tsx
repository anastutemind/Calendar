import type { CalendarEvent, DayData } from '../types';
import { SkyTimes } from '../components/Calendar/SkyTimes';
import { useSettings } from '../context/SettingsContext';
import { clockText, inDays, nextEvent } from '../utils/alerts';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { dayNumberOf, toISODateString } from '../utils/monthView';
import { layNumber } from './bigNumber';
import { shortDay, weekdayIn, weekdayOf } from '../utils/ownDay';
import { Said } from './DayWords';
import { mainOthers, namesOf, readsOn, skyOf } from './words';

/** A number as big as its room. */
export function BigNumber({ text, language, width, height, from, reach = 30, color }: { text: string; language: string; width: number; height: number; /** Where the line comes down, across. Without it there is no line. */ from?: number; /** How far above the number's room the line begins. */ reach?: number; color?: string }) {
  const { parts, at, k, left, line, touch } = layNumber(text, language, width, height, from, reach);
  return (
    <svg className="big-number" width={width} height={height} style={color ? { fill: color } : undefined} aria-hidden>
      {from !== undefined && <g className="thread"><path d={`M${from.toFixed(1)} ${-reach}V${touch.toFixed(1)}`} strokeWidth={reach / 15} /><circle cx={from} cy={-reach} r={reach / 5.5} /></g>}
      <g className="number"><g transform={`translate(${left.toFixed(1)} ${line.toFixed(1)}) scale(${k.toFixed(4)})`}>{parts.map((f, i) => <path key={i} d={f.d} transform={`translate(${at[i].toFixed(2)} 0)`} />)}</g></g>
    </svg>
  );
}

/** Poster: the chosen day, set huge under its own week, with the rest of the month below it. */
export function PosterDay({ day, width, height, column, onOpen, onAdd, onEdit }: { day: DayData; width: number; height: number; column: number; onOpen: (d: Date) => void; onAdd: (d: Date) => void; onEdit: (d: Date, e: CalendarEvent) => void }) {
  const { settings } = useSettings(), main = settings.primaryCalendar, { language } = settings[`${main}Settings`], others = mainOthers(settings), names = namesOf(day, [main, ...others], settings), first = [...day.events].sort((a, b) => Number(!!b.holiday) - Number(!!a.holiday))[0], more = names.length - 1;
  const { moon } = skyOf(day.date, settings), side = 14, foot = settings.dayTimes ? 78 : 52, x = side + ((width - 2 * side) / 7) * (column + 0.5);
  return (
    <section className={`poster-day ${day.isToday ? 'is-today' : ''}`}>
      <button key={toISODateString(day.date)} type="button" className="poster-number" style={{ height: height - foot }} onClick={() => onOpen(day.date)} aria-label="Open the day"><BigNumber text={dayNumberOf(day, main, language)} language={language} width={width} height={height - foot} from={x} /></button>
      <div className="poster-line">
        <b className={weekdayIn(settings)}>{weekdayOf(day.date, 'long', settings)}</b>
        {first ? <button type="button" className={first.holiday ? 'off' : ''} onClick={() => onEdit(day.date, first)}>{first.title}{first.time ? `, ${clockText(first.time)}` : first.holiday ? ', day off' : ''}{more > 0 && ` +${more}`}</button>
          : names[0] ? <button type="button" onClick={() => onOpen(day.date)} style={{ color: names[0].color }}>{names[0].name}</button> : <button type="button" className="quiet" onClick={() => onAdd(day.date)}>{moon.name}</button>}
        <span>{others.slice(0, 1).map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(day, c, settings)}</i>)}</span>
      </div>
      {settings.dayTimes && <SkyTimes date={day.date} place={settings.userLocation} />}
    </section>
  );
}

/** Poster: one line at the foot, with what comes next. */
export function PosterNext({ day, today, events, onOpen }: { day: DayData; today: Date; events: CalendarEvent[]; onOpen: (d: Date) => void }) {
  const { settings } = useSettings(), next = nextEvent(events, addDays(day.date > today ? day.date : today, 1), settings);
  if (!next) return <div className="poster-next" />;
  return <button type="button" className="poster-next" onClick={() => onOpen(next.date)}><small>Next</small><b className={next.event.holiday ? 'off' : ''}>{next.event.title}{next.event.holiday && ', day off'}</b><span>{day.isToday ? inDays(dayNumber(next.date) - dayNumber(today)).toLowerCase() : <Said of={shortDay(next.date, settings)} />}</span></button>;
}
