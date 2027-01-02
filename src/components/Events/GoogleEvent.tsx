import type { ReactNode } from 'react';
import type { CalendarEvent } from '../../types';
import { useEvents } from '../../context/EventsContext';
import { HERE } from '../../context/useGoogle';
import { EventFace } from '../../designs/EventParts';
import type { Seat } from '../../designs/SyncParts';
import { Written } from '../../designs/Written';
import { openCalendar } from '../../native';
import { clockText } from '../../utils/alerts';
import { accountOf, clockOf, dayOf, partOf } from '../../utils/google';
import { parseISODateString, toISODateString } from '../../utils/monthView';
import { Icon } from '../ui';

/** Where an event can be saved: the Google calendars on show that take events, and this phone. */
export function usePlaces(): (Seat & { first?: boolean })[] {
  const { google: { live, shelves, sync } } = useEvents();
  if (!live) return [];
  const open = shelves.filter((s) => s.write && sync.shown.includes(s.key)), all = open.map((s) => s.account);
  return [...open.map((s) => ({ id: s.key, name: s.name, sub: accountOf(s.account, all), color: s.color, first: s.key === sync.to })), { id: HERE, name: 'This app', sub: 'Not synced' }];
}

const long = (d: Date) => <Written date={d} parts={{ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }} beside />;
/** The day, and under it the hours. */
function whenOf(e: CalendarEvent): [ReactNode, ReactNode] {
  const g = e.google!, first = dayOf(g.begin, g.allDay), last = dayOf(Math.max(g.begin, g.end - 1), g.allDay), one = toISODateString(first) === toISODateString(last);
  if (g.allDay) return one ? [long(first), 'All day'] : [long(first), <>To {long(last)}</>];
  const from = clockText(clockOf(g.begin)), to = clockText(clockOf(g.end));
  return one ? [long(first), g.end > g.begin ? `${from} to ${to}` : from] : [<>{long(first)}, {from}</>, <>To {long(last)}, {to}</>];
}

/** An event that only Google Calendar can change: it is someone else's, or it has guests, who would be written to. */
export function GoogleEvent({ event, phone = false, onClose }: { event: CalendarEvent; phone?: boolean; onClose: () => void }) {
  const g = event.google!, day = parseISODateString(event.date), [date, hours] = whenOf(event);
  return (
    <div className="modal-overlay form-overlay">
      <div className="event-form reading" role="dialog" aria-modal="true" aria-label={event.title}>
        <header className="form-top">
          <div className="form-bar"><button type="button" className="round" onClick={onClose} aria-label="Close"><Icon name="close" size={24} /></button><h2>Event</h2></div>
          <EventFace phone={phone} day={day} time={event.time ?? ''} color={event.color ?? '#dcae58'} holiday={!!event.holiday} onStep={() => undefined} picture={event.emoji}><p className="read-name">{event.title}</p></EventFace>
        </header>
        <form onSubmit={(e) => e.preventDefault()}>
          <ul className="read-facts">
            <li><Icon name="events" size={20} /><span>{date}<br />{hours}</span></li>
            <li><Icon name="sync" size={20} /><span>{partOf(g)}</span></li>
            {g.where && <li><Icon name="place" size={20} /><span>{g.where}</span></li>}
          </ul>
          {event.description && <p className="read-note">{event.description}</p>}
          <p className="form-hint">{g.fixed === 'guests' ? 'This event has guests, so it is changed in Google Calendar.' : 'This calendar can only be read, so its events are not changed here.'}</p>
          <button type="button" className="save-button" onClick={() => openCalendar('event', g.event, g.begin)}>Open in Google Calendar</button>
        </form>
      </div>
    </div>
  );
}
