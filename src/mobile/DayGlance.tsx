import type { CSSProperties } from 'react';
import { useMemo } from 'react';
import type { CalendarEvent, CalendarType, DayData } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { CRESCENT_TEXT, crescentTonight, describeDay, keyDays } from '../utils/monthView';
import { clockText } from '../utils/alerts';
import { Trackers } from '../components/Trackers';
import { ButtonGroup } from '../components/ui';
import { MonthAhead } from '../designs/InnerPages';

/** Below the month: what the chosen day holds, the moons to come, and what else the month has. */
export function DayGlance({ today, date, days, calendars, onPick, onEdit }: {
  today: Date; date: Date; days: DayData[]; calendars: CalendarType[];
  onPick: (d: Date) => void; onEdit: (e: CalendarEvent) => void;
}) {
  const { settings, updateSettings } = useSettings();
  const { events } = useEvents();
  const day = useMemo(() => describeDay(date, events, settings), [date, events, settings]);
  const sighting = calendars.includes('hijri') ? crescentTonight(day, settings) : null;
  const notes = keyDays(day, calendars, settings);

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

      <MonthAhead {...{ today, date, days, calendars, onPick, onEdit }} />
      </>)}
    </section>
  );
}
