import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import type { CalendarEvent } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useEvents } from '../../context/EventsContext';
import { dayNumber } from '../../utils/hijriCalendar';
import { hijriOf, panchangOf, parseISODateString, toISODateString } from '../../utils/monthView';
import { occasions, type Family, type Occasion } from '../../utils/upcoming';

const MONTHS = 12;
const REPEATS = { none: 'Once', weekly: 'Every week', monthly: 'Every month', yearly: 'Every year' };
const LABEL: Record<Family, string> = { yours: 'Yours', hijri: 'Islamic', panchang: 'Hindu', gregorian: 'General', sky: 'Moon and sky' };
const colorOf = (o: Occasion) => o.color || (o.family === 'yours' ? 'var(--gold-primary)' : `var(--${o.family})`);

/** The year ahead, month by month: the big days in full, the ones that come round every month in small. */
export function EventsView({ today, onDay, onAdd, onEdit }: { today: Date; onDay: (d: Date) => void; onAdd: () => void; onEdit: (e: CalendarEvent) => void }) {
  const { settings } = useSettings();
  const { events } = useEvents();
  const [family, setFamily] = useState<Family | 'all'>('all');
  // The first months appear at once; the rest of the year is worked out just after.
  const [ready, setReady] = useState(2);
  useEffect(() => {
    if (ready >= MONTHS) return;
    const t = setTimeout(() => setReady(ready + 1), 30);
    return () => clearTimeout(t);
  }, [ready]);
  const monthOf = useCallback((i: number) => {
    const from = i === 0 ? today : new Date(today.getFullYear(), today.getMonth() + i, 1);
    return occasions(from, new Date(today.getFullYear(), today.getMonth() + i + 1, 1), events, settings);
  }, [today, events, settings]);

  const away = (d: Date) => { const n = dayNumber(d) - dayNumber(today); return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n < 60 ? `In ${n} days` : `In ${Math.round(n / 30.4)} months`; };
  const other = (o: Occasion) => {
    if (o.family === 'hijri') { const h = hijriOf(o.date, settings); return `${h.day} ${h.monthName} ${h.year}`; }
    if (o.family !== 'panchang') return null;
    const p = panchangOf(o.date, settings);
    return `${p.masa.name} ${p.tithi.paksha === 'shukla' ? 'Shukla' : 'Krishna'} ${p.tithi.name}`;
  };
  const families: Family[] = ['yours', ...(['hijri', 'panchang'] as const).filter((c) => settings.enabledCalendars.includes(c)), 'gregorian', 'sky'];
  const picked = family !== 'all' && families.includes(family) ? family : 'all';
  const year = useMemo(() => Array.from({ length: ready }, (_, i) => i).map(monthOf), [ready, monthOf]);
  const shown = year.map((all, i) => ({
    date: new Date(today.getFullYear(), today.getMonth() + i, 1),
    // Full and new moons already stand for these two in the mixed list.
    list: all.filter((o) => (picked === 'all' ? o.name !== 'Purnima' && o.name !== 'Amavasya' : o.family === picked)),
  }));
  const next = shown.flatMap((m) => m.list).find((o) => !o.regular);

  return (
    <div className="events">
      <div className="page-head"><h2>Events</h2><button type="button" className="main-button" onClick={onAdd}>Add event</button></div>
      <div className="filters" role="radiogroup" aria-label="Show">
        {(['all', ...families] as const).map((f) => (
          <button key={f} type="button" role="radio" aria-checked={picked === f} onClick={() => setFamily(f)}>
            {f !== 'all' && <i style={{ background: f === 'yours' ? 'var(--gold-primary)' : `var(--${f})` }} />}{f === 'all' ? 'All' : LABEL[f]}
          </button>
        ))}
      </div>

      {next && (
        <button type="button" className="next-up" style={{ '--own': colorOf(next) } as CSSProperties} onClick={() => onDay(next.date)}>
          <span className="min-w-0 flex-1">
            <small>Next up</small>
            <strong>{next.event?.emoji} {next.name}</strong>
            <span>{next.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
          </span>
          <b>{away(next.date)}</b>
        </button>
      )}

      {shown.map(({ date, list }) => {
        const main = list.filter((o) => !o.regular), regular = list.filter((o) => o.regular);
        if (!list.length) return null;
        return (
          <section key={date.getTime()}>
            <h3>{date.toLocaleDateString('en-US', { month: 'long' })} <span>{date.getFullYear()}</span></h3>
            {main.length > 0 && (
              <div className="settings-list">
                {main.map((o) => {
                  const detail = [o.note, other(o)].filter(Boolean).join(' · ');
                  return (
                    <button key={`${toISODateString(o.date)}${o.family}${o.event?.id ?? o.name}`} type="button" className="occasion" style={{ '--own': colorOf(o) } as CSSProperties} onClick={() => onDay(o.date)}>
                      <span className="date-block"><b>{o.date.getDate()}</b>{o.date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                      <span className="min-w-0 flex-1"><span>{o.event?.emoji} {o.name}</span>{detail && <small>{detail}</small>}</span>
                      <small className="away">{away(o.date)}</small>
                    </button>
                  );
                })}
              </div>
            )}
            {regular.length > 0 && (
              <div className="regulars">
                {regular.map((o) => (
                  <button key={`${toISODateString(o.date)}${o.event?.id ?? o.name}`} type="button" onClick={() => onDay(o.date)}>
                    <i style={{ background: colorOf(o) }} /><b>{o.date.getDate()}</b> {o.name}
                  </button>
                ))}
              </div>
            )}
          </section>
        );
      })}
      {picked === 'yours' && ready >= MONTHS && !next && <p className="quiet p-1">Nothing of yours in the next 12 months.</p>}
      <p className="quiet px-1 mt-4">Islamic dates are calculated for {settings.userLocation.name}; your local announcement decides. Festival dates can differ by a day between regions.</p>

      <section>
        <h3>All your events</h3>
        {events.length === 0 ? <p className="quiet px-1">You have not added any yet</p> : (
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
