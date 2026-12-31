import { useMemo, type CSSProperties } from 'react';
import type { CalendarEvent } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { Icon } from '../components/ui';
import { clock, dateAt, utcOffset, type SunDay } from '../utils/astro';
import { clockText } from '../utils/alerts';
import { hoursAndMinutes, placeInYear } from '../utils/dayFacts';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { describeDay } from '../utils/monthView';
import { limbEnds, rahuKaal, tithisBetween } from '../utils/panchangCalculator';
import { mainOthers, namesOf, skyOf } from './words';

/* What the heads of the Day page share, whatever the design. */

const HOUR = 3_600_000;
export interface DayActs { onStep: (by: 1 | -1) => void; onToday: () => void; onPlace: () => void; onAdd: () => void; onEdit: (e: CalendarEvent) => void; onDay: (d: Date) => void; /** The torn leaf is out of sight. */ onTorn: () => void }
/** The leaf that was on top, for as long as it takes to tear it off or put it back. */
export interface Torn { date: Date; by: 1 | -1; to: number }
export interface DayProps extends DayActs { date: Date; today: Date; torn: Torn | null; /** Already there, so without an entrance. */ calm: boolean }

/** "8:09 to 9:40 AM": the half of the day is said once when both times are in it. */
const between = (a: string, b: string) => `${a.slice(-3) === b.slice(-3) ? a.slice(0, -3) : a} to ${b}`;

/** Everything the heads of the three Day pages show, worked out once for a day. */
export function useDay(date: Date) {
  const { settings } = useSettings(), { events } = useEvents(), place = settings.userLocation;
  return useMemo(() => {
    const day = describeDay(date, events, settings), { sun, moon, rise } = skyOf(date, settings), calendars = [settings.primaryCalendar, ...mainOthers(settings)];
    const time = (ms: number | null) => clock(ms, place), dated = (ms: number) => new Date(ms + utcOffset(place, ms) * HOUR).toLocaleDateString('en-US', { timeZone: 'UTC', day: 'numeric', month: 'short' });
    const until = (ms: number) => `until ${time(ms)}${dayNumber(dateAt(ms, place)) !== dayNumber(date) ? `, ${dated(ms)}` : ''}`;
    const rows: { name: string; value: string; short: string; of: 'panchang' | 'hijri' | 'gregorian' }[] = [];
    let rahu: [number, number] | null = null;
    if (calendars.includes('panchang')) {
      const hindi = settings.panchangSettings.language === 'hindi', word = (x: { name: string; nameHindi: string }) => (hindi ? x.nameHindi : x.name), limbs = limbEnds(date, place), dawn = sun.sunrise ?? sun.start + 6 * HOUR;
      const tithi = tithisBetween(dawn, dawn + 1)[0];
      rows.push({ name: 'Tithi', value: word(day.panchang.tithi), short: settings.panchangAdjustment === 0 ? until(tithi.to) : '', of: 'panchang' }, { name: 'Nakshatra', value: word(day.panchang.nakshatra), short: until(limbs.nakshatra), of: 'panchang' });
      if (sun.sunrise && sun.sunset) { rahu = rahuKaal(date.getDay(), sun.sunrise, sun.sunset); rows.push({ name: 'Rahu Kaal', value: between(time(rahu[0]), time(rahu[1])), short: '', of: 'panchang' }); }
    }
    if (calendars.includes('hijri') && sun.sunset !== null) { const next = describeDay(addDays(date, 1), [], settings).hijri; rows.push({ name: 'Hijri date', value: `${next.day} ${next.monthName}`, short: `from sunset, ${time(sun.sunset)}`, of: 'hijri' }); }
    // The wall calendar prints this on its leaf.
    if (settings.design !== 'wall') { const y = placeInYear(date); rows.push({ name: 'Day of the year', value: `${y.day} of ${y.of}`, short: `week ${y.week}`, of: 'gregorian' }); }
    const times: [string, string][] = [['Sunrise', time(sun.sunrise)], ['Sunset', time(sun.sunset)], ['Moonrise', rise.rise === null ? 'None' : time(rise.rise)], ['Moonset', rise.set === null ? 'None' : time(rise.set)]];
    return { settings, day, sun, moon, rise, rows, rahu, times, names: namesOf(day, calendars, settings), place };
  }, [date, events, settings, place]);
}
export type Day = ReturnType<typeof useDay>;

export function Planned({ d, onAdd, onEdit }: { d: Day } & Pick<DayProps, 'onAdd' | 'onEdit'>) {
  return (
    <section className="day-planned">
      {d.day.events.length === 0 && <button type="button" className="plan none" onClick={onAdd}><span><b>Nothing planned</b><small>Tap to add an event</small></span><i className="plan-add"><Icon name="add" size={20} /></i></button>}
      {d.day.events.map((e, i) => (
        <div key={e.id} className="plan" style={{ '--own': e.holiday ? 'var(--holiday)' : e.color || 'var(--gold-primary)' } as CSSProperties}>
          <button type="button" onClick={() => onEdit(e)}>
            <i className="plan-time">{e.time ? clockText(e.time) : 'All day'}</i>
            <span><b>{e.emoji && <><i className="emoji">{e.emoji}</i> </>}{e.title}</b><small>{[e.holiday && 'Holiday', e.alerts && (e.ring ? 'Alarm set' : 'Alert set'), e.recurring !== 'none' && `Repeats ${e.recurring}`, e.description].filter(Boolean).join(', ') || 'Tap to change it'}</small></span>
            {e.imageUrl && <img src={e.imageUrl} alt="" />}
          </button>
          {i === 0 && <button type="button" className="plan-add" onClick={onAdd} aria-label="Add another event"><Icon name="add" size={20} /></button>}
        </div>
      ))}
    </section>
  );
}

export const Rows = ({ d, skip = [] }: { d: Day; skip?: string[] }) => (
  <dl className="day-rows">{d.rows.filter((r) => !skip.includes(r.name)).map((r) => <div key={r.name} className={r.of}><dt>{r.name}</dt><dd>{r.value} {r.short && <small>{r.short}</small>}</dd></div>)}</dl>
);

export const NamesLine = ({ d }: { d: Day }) => (d.names.filter((n) => n.of !== 'yours').length === 0 ? null : <p className="day-names">{d.names.filter((n) => n.of !== 'yours').map((n) => <b key={n.name} style={{ color: n.color }}>{n.name}</b>)}</p>);

export function stateAt(ms: number, sun: SunDay, altitude: number): { name: string; line: string } {
  const { sunrise, sunset } = sun;
  if (sunrise === null || sunset === null) return { name: altitude > 0 ? 'Daylight' : 'Night', line: altitude > 0 ? 'The sun does not set' : 'The sun does not rise' };
  if (ms < sunrise) return { name: altitude > -18 ? 'First light' : 'Night', line: `Sun rises in ${hoursAndMinutes(sunrise - ms)}` };
  if (ms < sunset) return { name: 'Daylight', line: `Sun sets in ${hoursAndMinutes(sunset - ms)}` };
  return { name: altitude > -18 ? 'Dusk' : 'Night', line: `${hoursAndMinutes(ms - sunset)} after sunset` };
}

