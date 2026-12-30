import type { CSSProperties } from 'react';
import type { CalendarEvent, DayData } from '../types';
import { useSettings } from '../context/SettingsContext';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { Icon } from '../components/ui';
import { clock } from '../utils/astro';
import { clockText, inDays, nextEvent } from '../utils/alerts';
import { dayNumber } from '../utils/hijriCalendar';
import { toISODateString } from '../utils/monthView';
import { Shape } from './marks';
import { mainOthers, namesOf, readsOn, skyOf, tileOf } from './words';

interface Props { day: DayData; /** Height it has. A low one leaves out the other dates, which stand on the day itself. */ height?: number; onOpen: (d: Date) => void; onAdd: (d: Date) => void; onEdit: (d: Date, e: CalendarEvent) => void }

/** Colour tiles: the chosen day, opened in place under its own week. */
export function OpenDay({ day, height = 226, onOpen, onAdd, onEdit }: Props) {
  const { settings } = useSettings(), { moon, rise } = skyOf(day.date, settings), place = settings.userLocation, main = settings.primaryCalendar;
  const name = namesOf(day, [main, ...mainOthers(settings)], settings)[0], own = day.events.filter((e) => !e.holiday)[0], title = name?.name ?? moon.name;
  const when = day.date.toLocaleDateString('en-US', { weekday: 'long' });
  return (
    <section key={toISODateString(day.date)} className={`open-day ${tileOf(day, name)}`} style={{ '--long': Math.max(8, title.length) } as CSSProperties}>
      <button type="button" className="open-top" onClick={() => onOpen(day.date)} aria-label={`${title}, open the day`}>
        <span><strong>{title}</strong><small>{when}{name?.holiday ? ', day off' : day.isToday ? ', today' : ''}</small></span>
        <span className="open-moon"><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={62} south={place.latitude < 0} />
          <small>{rise.rise !== null ? `Up ${clock(rise.rise, place)}` : `${moon.illumination}% lit`}</small></span>
      </button>
      {height > 192 && <div className="open-dates">{mainOthers(settings).map((c) => <span key={c}><Shape of={c} size={15} /><i className={settings[`${c}Settings`].language}>{readsOn(day, c, settings)}</i></span>)}</div>}
      {own ? <button type="button" className="open-event" onClick={() => onEdit(day.date, own)}><b>{own.time ? clockText(own.time) : 'All day'}</b><span>{own.emoji} {own.title}</span><Icon name="next" size={18} /></button>
        : <button type="button" className="open-event" onClick={() => onAdd(day.date)}><b><Icon name="add" size={18} /></b><span>Add an event</span></button>}
    </section>
  );
}

/** Wall calendar: the line printed under the month. The chosen day, and the next thing of yours. */
export function Strip({ day, today, events, onOpen, onAdd }: { day: DayData; today: Date; events: CalendarEvent[] } & Omit<Props, 'onEdit' | 'height'>) {
  const { settings } = useSettings(), name = namesOf(day, [settings.primaryCalendar, ...mainOthers(settings)], settings)[0], { moon } = skyOf(day.date, settings);
  const next = nextEvent(events.filter((e) => dayNumber(new Date(`${e.date}T12:00`)) !== dayNumber(day.date) || e.recurring !== 'none'), today, settings);
  const when = day.isToday ? 'Today' : day.date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
  return (
    <div className="strip">
      <button type="button" onClick={() => onOpen(day.date)}>
        <strong style={{ color: name?.color }}>{when}: {name?.name ?? moon.name}</strong>
        <small>{next ? `${next.event.holiday ? 'Next day off' : 'Next'}: ${next.event.title}, ${inDays(next.days).toLowerCase()}` : 'Nothing of yours is planned yet'}</small>
      </button>
      <button type="button" className="strip-add" onClick={() => onAdd(day.date)} aria-label={`Add an event on ${day.date.toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}`}><Icon name="add" size={26} /></button>
    </div>
  );
}
