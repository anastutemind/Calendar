import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import type { CalendarEvent } from '../types';
import { useEvents } from '../context/EventsContext';
import { useSettings } from '../context/SettingsContext';
import { moonRiseSet, sunDay } from '../utils/astro';
import { phaseAt } from '../utils/moonPhase';
import { dayNumberOf, describeDay, keyDays, monthNameOf } from '../utils/monthView';
import { clockText } from '../utils/alerts';
import { RiseSet } from '../components/Day/RiseSet';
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
  const notes = keyDays(day, calendars, settings);
  const name = date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' });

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
        <header className="day-card-sky">
          <button type="button" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
          <span className="day-card-moon"><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle === 'emoji' ? 'emoji' : 'realistic'} size={76} south={place.latitude < 0} /></span>
          <h3>{date.toLocaleDateString('en-US', { weekday: 'long' })}</h3>
          <p className="day-card-dates">
            {calendars.map((c) => {
              const { language } = settings[`${c}Settings`];
              return <span key={c} className={language}>{dayNumberOf(day, c, language)} {monthNameOf(day, c, language)}</span>;
            })}
          </p>
          <small>{moon.name}, {moon.illumination}% lit</small>
        </header>
        <div className="day-card-body">
          <RiseSet sun={sun} moon={moon} moonTimes={moonTimes} settings={settings} />
          {(day.events.length > 0 || notes.length > 0) && (
            <ul className="day-card-list">
              {day.events.map((e) => (
                <li key={e.id}><button type="button" onClick={() => onEdit(e)} style={{ '--own': e.holiday ? 'var(--holiday)' : e.color || 'var(--gold-primary)' } as CSSProperties}>
                  <i /><b>{e.emoji && `${e.emoji} `}{e.title}</b>{e.time && <span>{clockText(e.time)}</span>}{e.alerts && <Icon name="bell" size={16} />}{e.holiday && <small>Holiday</small>}<Icon name="next" size={16} />
                </button></li>
              ))}
              {notes.map((n) => <li key={n.name} style={{ '--own': `var(--${n.calendar})` } as CSSProperties}><i /><b>{n.name}</b></li>)}
            </ul>
          )}
          <div className="day-card-do">
            <button type="button" className="main-button" onClick={onAdd}><Icon name="add" size={18} />Add event</button>
            <button type="button" className="day-card-full" onClick={onOpen}>Full day</button>
          </div>
        </div>
      </div>
    </div>
  );
}
