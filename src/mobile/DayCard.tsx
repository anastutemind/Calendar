import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import type { CalendarEvent } from '../types';
import { useEvents } from '../context/EventsContext';
import { useSettings } from '../context/SettingsContext';
import { Halo } from '../designs/Halo';
import { namesOf, readsOn, tileOf } from '../designs/words';
import { clock, moonRiseSet, sunDay } from '../utils/astro';
import { phaseAt } from '../utils/moonPhase';
import { dayNumberOf, describeDay, keyDays } from '../utils/monthView';
import { clockText } from '../utils/alerts';
import { spokenDay, weekdayHalf } from '../utils/ownDay';
import { Said } from '../designs/DayWords';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { Icon } from '../components/ui';

/** What a day holds, shown by keeping a finger on it: its moon, its rising and setting, and everything planned. */
export function DayCard({ date, onClose, onOpen, onAdd, onEdit }: {
  date: Date; onClose: () => void; onOpen: () => void; onAdd: () => void; onEdit: (e: CalendarEvent) => void;
}) {
  const { settings } = useSettings();
  const { events } = useEvents();
  const place = settings.userLocation, main = settings.primaryCalendar;
  const calendars = [main, ...settings.enabledCalendars.filter((c) => c !== main)];
  const day = useMemo(() => describeDay(date, events, settings), [date, events, settings]);
  const { sun, moon, moonTimes } = useMemo(() => {
    const sun = sunDay(date, place);
    return { sun, moonTimes: moonRiseSet(sun.start, place), moon: phaseAt(sun.sunset ?? sun.start + 18 * 3_600_000) };
  }, [date, place]);
  const notes = keyDays(day, calendars, settings), first = namesOf(day, calendars, settings)[0]?.name;
  const name = spokenDay(date, settings);

  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    card.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); before?.focus?.({ preventScroll: true }); };
  }, [onClose]);

  return (
    <div className="modal-overlay day-card-overlay" onClick={onClose}>
      <div ref={card} className="day-card" role="dialog" aria-modal="true" aria-label={name} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <header className={`day-card-sky ${tileOf(day, namesOf(day, calendars, settings)[0])}`}>
          {settings.design === 'matter' && <Halo x={0.76} y={92} r={46} height={190} floor={184} stir={name} />}
          <button type="button" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
          <span className="day-card-moon"><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle === 'emoji' ? 'emoji' : 'realistic'} size={settings.design === 'tiles' ? 84 : 92} south={place.latitude < 0} /></span>
          <h3><Said of={weekdayHalf(date, 'long', settings)} /></h3>
          <b className={`day-card-number ${settings[`${main}Settings`].language}`}>{dayNumberOf(day, main, settings[`${main}Settings`].language)}</b>
          {first && <strong>{first}</strong>}
          <p className="day-card-dates">
            {calendars.slice(1).map((c) => {
              const { language } = settings[`${c}Settings`];
              return <span key={c} className={`${c} ${language}`}>{readsOn(day, c, settings)}</span>;
            })}
          </p>
          <small>{moon.name}<br />{moon.illumination}% lit</small>
        </header>
        <div className="day-card-body">
          <div className="day-times">{([['Sunrise', sun.sunrise], ['Sunset', sun.sunset], ['Moonrise', moonTimes.rise], ['Moonset', moonTimes.set]] as const).map(([n, t]) => <span key={n}><small>{n}</small><b>{t === null ? 'None' : clock(t, place)}</b></span>)}</div>
          {(day.events.length > 0 || notes.length > 0) ? (
            <ul className="day-card-list">
              {day.events.map((e) => (
                <li key={e.id}><button type="button" onClick={() => onEdit(e)} style={{ '--own': e.holiday ? 'var(--holiday)' : e.color || 'var(--gold-primary)' } as CSSProperties}>
                  <i /><b>{e.emoji && `${e.emoji} `}{e.title}</b>{e.time && <span>{clockText(e.time)}</span>}{e.alerts && <Icon name="bell" size={16} />}{e.holiday && <small>Holiday</small>}<Icon name="next" size={16} />
                </button></li>
              ))}
              {notes.map((n) => <li key={n.name} style={{ '--own': `var(--${n.calendar})` } as CSSProperties}><i /><b>{n.name}</b></li>)}
            </ul>
          ) : <p className="day-card-none">Nothing planned yet</p>}
          <div className="day-card-do">
            <button type="button" className="main-button" onClick={onAdd}><Icon name="add" size={18} />Add event</button>
            <button type="button" className="day-card-full" onClick={onOpen}>Full day</button>
          </div>
        </div>
      </div>
    </div>
  );
}
