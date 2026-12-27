import type { CSSProperties } from 'react';
import { useMemo } from 'react';
import type { CalendarEvent, CalendarType, DayData } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { clock, moonRiseSet, sunDay } from '../utils/astro';
import { getMoonPhase, phaseAt } from '../utils/moonPhase';
import { CRESCENT_TEXT, crescentTonight, describeDay, keyDays, toISODateString } from '../utils/monthView';
import { DayTimeline } from '../components/Day/DayTimeline';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { Trackers } from '../components/Trackers';
import { ButtonGroup, Icon } from '../components/ui';

const MAIN_PHASES = new Set(['new', 'first-quarter', 'full', 'last-quarter']);

/** The space under a square grid: the chosen day at a glance, then what else the month holds. */
export function DayGlance({ today, date, days, calendars, onOpen, onPick, onAdd, onEdit }: {
  today: Date; date: Date; days: DayData[]; calendars: CalendarType[];
  onOpen: () => void; onPick: (d: Date) => void; onAdd: () => void; onEdit: (e: CalendarEvent) => void;
}) {
  const { settings, updateSettings } = useSettings();
  const { events } = useEvents();
  const place = settings.userLocation;
  const day = useMemo(() => describeDay(date, events, settings), [date, events, settings]);
  const { sun, moon, moonTimes } = useMemo(() => {
    const sun = sunDay(date, place);
    return { sun, moonTimes: moonRiseSet(sun.start, place), moon: phaseAt(sun.sunset ?? sun.start + 18 * 3_600_000) };
  }, [date, place]);
  const { hijri, panchang } = day;
  const sighting = calendars.includes('hijri') ? crescentTonight(day, settings) : null;
  const notes = keyDays(day, calendars, settings);
  const ahead = useMemo(() => days
    .filter((d) => d.isCurrentMonth && toISODateString(d.date) !== toISODateString(date))
    .flatMap((d) => [
      ...keyDays(d, [settings.primaryCalendar], settings).map((n) => ({ date: d.date, name: n.name, mark: n.calendar as string, color: undefined as string | undefined })),
      ...d.events.map((e) => ({ date: d.date, name: e.title, mark: 'event', color: e.color || 'var(--gold-primary)' })),
    ]), [days, date, settings]);

  const phases = useMemo(() => days.filter((d) => d.isCurrentMonth)
    .map((d) => ({ date: d.date, moon: getMoonPhase(d.date, place) })).filter((p) => MAIN_PHASES.has(p.moon.phase)), [days, place]);

  return (
    <section className="glance" aria-label="Chosen day">
      <ButtonGroup options={['day', 'trackers'] as const} value={settings.glance} onChange={(glance) => updateSettings({ glance })} labels={{ day: 'Day', trackers: 'My trackers' }} />
      {settings.glance === 'trackers' ? <Trackers today={today} /> : (<>
      <button className="glance-day" onClick={onOpen}>
        <MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={44} south={place.latitude < 0} />
        <span className="min-w-0 flex-1">
          <strong>{date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' })}{day.isToday && <span className="today-pill">Today</span>}</strong>
          {calendars.includes('hijri') && <span className="also hijri">{hijri.day} {hijri.monthName} {hijri.year}</span>}
          {calendars.includes('panchang') && (
            <span className="also panchang">{panchang.masa.isAdhik && 'Adhik '}{panchang.masa.name} {panchang.tithi.paksha === 'shukla' ? 'Shukla' : 'Krishna'} {panchang.tithi.name}</span>
          )}
          <small>{moon.name}, {moon.illumination}% lit</small>
        </span>
        <span className="glance-more">Full day <Icon name="next" size={16} /></span>
      </button>

      <div className="glance-facts">
        <span><small>Sunrise</small>{clock(sun.sunrise, place)}</span>
        <span><small>Sunset</small>{clock(sun.sunset, place)}</span>
        <span><small>Moonrise</small>{clock(moonTimes.rise, place)}</span>
        <span><small>Moonset</small>{clock(moonTimes.set, place)}</span>
      </div>

      {sighting && <p className={`sighting ${sighting.band}`}>{CRESCENT_TEXT[sighting.band].long}</p>}
      <div className="glance-list">
        {notes.map((n) => <span key={n.name} className={`key-day big ${n.calendar}`}>{n.name}</span>)}
        {day.events.map((e) => (
          <button key={e.id} onClick={() => onEdit(e)} className={`glance-event ${e.holiday ? 'holiday' : ''}`} style={{ '--own': e.color || 'var(--gold-primary)' } as CSSProperties}>{e.emoji} {e.title}</button>
        ))}
        <button onClick={onAdd} className="add-event big"><Icon name="add" size={20} />Add event on {date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</button>
      </div>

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

      {calendars.length > 1 && <div className="glance-line"><DayTimeline day={day} settings={settings} basis={settings} calendars={calendars} /></div>}
      </>)}
    </section>
  );
}
