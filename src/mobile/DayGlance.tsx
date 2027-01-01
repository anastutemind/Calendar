import type { CSSProperties } from 'react';
import { useMemo } from 'react';
import type { CalendarEvent, CalendarType, DayData } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { comingPhases } from '../utils/moonPhase';
import { CRESCENT_TEXT, crescentTonight, describeDay, keyDays, toISODateString } from '../utils/monthView';
import { clockText } from '../utils/alerts';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { Trackers } from '../components/Trackers';
import { ButtonGroup } from '../components/ui';
import { MarbleGlance } from '../designs/MarbleGlance';

/** Below the month: what the chosen day holds, the moons to come, and what else the month has. */
export function DayGlance({ today, date, days, calendars, onPick, onEdit }: {
  today: Date; date: Date; days: DayData[]; calendars: CalendarType[];
  onPick: (d: Date) => void; onEdit: (e: CalendarEvent) => void;
}) {
  const { settings, updateSettings } = useSettings();
  const { events } = useEvents();
  const place = settings.userLocation;
  const day = useMemo(() => describeDay(date, events, settings), [date, events, settings]);
  const sighting = calendars.includes('hijri') ? crescentTonight(day, settings) : null;
  const notes = keyDays(day, calendars, settings);
  const ahead = useMemo(() => days
    .filter((d) => d.isCurrentMonth && toISODateString(d.date) !== toISODateString(date))
    .flatMap((d) => [
      ...keyDays(d, [settings.primaryCalendar], settings).map((n) => ({ date: d.date, name: n.name, mark: n.calendar as string, color: undefined as string | undefined })),
      ...d.events.map((e) => ({ date: d.date, name: e.title, mark: 'event', color: e.color || 'var(--gold-primary)' })),
    ]), [days, date, settings]);

  // What is still to come: from today, or from the chosen day when that is later.
  const phases = useMemo(() => comingPhases(date > today ? date : today, place), [date, today, place]);

  return (
    <section className="glance" aria-label="Chosen day">
      <ButtonGroup options={['day', 'trackers'] as const} value={settings.glance} onChange={(glance) => updateSettings({ glance })} labels={{ day: 'Day', trackers: 'My trackers' }} />
      {settings.glance === 'trackers' ? <Trackers today={today} /> : (<>
      {sighting && <p className={`sighting ${sighting.band}`}>{CRESCENT_TEXT[sighting.band].long}</p>}
      {notes.length + day.events.length > (settings.design === 'marble' ? 1 : 0) && <div className="glance-list">
        {notes.map((n) => <span key={n.name} className={`key-day big ${n.calendar}`}>{n.name}</span>)}
        {day.events.map((e) => (
          <button key={e.id} onClick={() => onEdit(e)} className={`glance-event ${e.holiday ? 'holiday' : ''}`} style={{ '--own': e.color || 'var(--gold-primary)' } as CSSProperties}>{e.emoji} {e.title}{e.time && `, ${clockText(e.time)}`}</button>
        ))}
      </div>}

      {settings.design === 'marble' ? <MarbleGlance {...{ today, date, days, calendars, onPick, onEdit }} /> : (<>
      <div className="glance-moons">
        {phases.map((p) => (
          <button key={toISODateString(p.date)} onClick={() => onPick(p.date)}>
            <MoonIcon phase={p.moon.phase} angle={p.moon.angle} style={settings.moonIconStyle} size={26} south={place.latitude < 0} />
            <span>{p.moon.name}</span>
            <small>{p.date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</small>
          </button>
        ))}
      </div>

      {ahead.length > 0 && (
        <div className="glance-ahead">
          <h4>Also this month</h4>
          {ahead.map((a) => (
            <button key={`${toISODateString(a.date)}-${a.name}`} onClick={() => onPick(a.date)}>
              <i className={a.mark} style={{ background: a.color }} />
              <span className="flex-1 truncate">{a.name}</span>
              <small>{a.date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}</small>
            </button>
          ))}
        </div>
      )}
      </>)}
      </>)}
    </section>
  );
}
