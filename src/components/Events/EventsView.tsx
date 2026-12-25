import { useMemo } from 'react';
import type { CalendarEvent } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useEvents } from '../../context/EventsContext';
import { addDays, dayNumber } from '../../utils/hijriCalendar';
import { describeDay, keyDays, parseISODateString, toISODateString } from '../../utils/monthView';

const AHEAD = 90;
const REPEATS = { none: 'Once', weekly: 'Every week', monthly: 'Every month', yearly: 'Every year' };

/** What is coming, from your own events and the calendars on show, then every event you have saved. */
export function EventsView({ today, onDay, onAdd, onEdit }: { today: Date; onDay: (d: Date) => void; onAdd: () => void; onEdit: (e: CalendarEvent) => void }) {
  const { settings } = useSettings();
  const { events } = useEvents();
  const coming = useMemo(() => Array.from({ length: AHEAD }, (_, i) => describeDay(addDays(today, i), events, settings)).flatMap((d) => [
    ...d.events.map((e) => ({ key: `${toISODateString(d.date)}${e.id}`, date: d.date, name: `${e.emoji ? `${e.emoji} ` : ''}${e.title}`, kind: 'event', color: e.color || 'var(--gold-primary)' })),
    ...keyDays(d, settings.enabledCalendars, settings).map((n) => ({ key: `${toISODateString(d.date)}${n.name}`, date: d.date, name: n.name, kind: n.calendar as string, color: `var(--${n.calendar})` })),
  ]), [today, events, settings]);
  const away = (d: Date) => { const n = dayNumber(d) - dayNumber(today); return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`; };

  return (
    <div className="events">
      <div className="page-head"><h2>Events</h2><button type="button" className="main-button" onClick={onAdd}>Add event</button></div>
      <section>
        <h3>Next three months</h3>
        {coming.length === 0 ? <p className="quiet">Nothing coming up</p> : (
          <div className="settings-list">
            {coming.map((c) => (
              <button key={c.key} type="button" onClick={() => onDay(c.date)}>
                <span className="date-block"><b>{c.date.getDate()}</b>{c.date.toLocaleDateString('en-US', { month: 'short' })}</span>
                <span className="min-w-0 flex-1"><span>{c.name}</span><small>{c.date.toLocaleDateString('en-US', { weekday: 'long' })}, {away(c.date).toLowerCase()}</small></span>
                <i className="mark" style={{ background: c.color }} />
              </button>
            ))}
          </div>
        )}
      </section>
      <section>
        <h3>All your events</h3>
        {events.length === 0 ? <p className="quiet">You have not added any yet</p> : (
          <div className="settings-list">
            {[...events].sort((a, b) => a.date.localeCompare(b.date)).map((e) => (
              <button key={e.id} type="button" onClick={() => onEdit(e)}>
                <i className="mark" style={{ background: e.color || 'var(--gold-primary)' }} />
                <span className="min-w-0 flex-1"><span>{e.emoji} {e.title}</span><small>{REPEATS[e.recurring]}, from {parseISODateString(e.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</small></span>
                <small>Edit</small>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
