import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { tick } from '../native';
import type { CalendarEvent } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { Icon } from '../components/ui';
import { clock, dateAt, sunAltitude, type SunDay } from '../utils/astro';
import { clockText } from '../utils/alerts';
import { hoursAndMinutes, placeInYear } from '../utils/dayFacts';
import { partOf } from '../utils/google';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { describeDay } from '../utils/monthView';
import { limbEnds, rahuKaal, tithisBetween } from '../utils/panchangCalculator';
import { dayAndMonth, dayOfMoment } from '../utils/ownDay';
import { clamp } from './motion';
import { Said } from './DayWords';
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
  const { settings } = useSettings(), { events, google: { reach } } = useEvents(), place = settings.userLocation;
  useEffect(() => reach(date), [reach, date]);
  return useMemo(() => {
    const day = describeDay(date, events, settings), { sun, moon, rise } = skyOf(date, settings), calendars = [settings.primaryCalendar, ...mainOthers(settings)];
    const time = (ms: number | null) => clock(ms, place), main = settings.primaryCalendar;
    const until = (ms: number) => { const on = dateAt(ms, place); return <>until {time(ms)}{dayNumber(on) !== dayNumber(date) && <>, <Said of={dayOfMoment(on, settings, { day: 'numeric', month: 'short' })} /></>}</>; };
    const rows: { name: string; value: ReactNode; short: ReactNode; of: 'panchang' | 'hijri' | 'gregorian' }[] = [];
    let rahu: [number, number] | null = null;
    if (calendars.includes('panchang')) {
      const hindi = settings.panchangSettings.language === 'hindi', word = (x: { name: string; nameHindi: string }) => (hindi ? x.nameHindi : x.name), limbs = limbEnds(date, place), dawn = sun.sunrise ?? sun.start + 6 * HOUR;
      const tithi = tithisBetween(dawn, dawn + 1)[0];
      rows.push({ name: 'Tithi', value: word(day.panchang.tithi), short: settings.panchangAdjustment === 0 ? until(tithi.to) : '', of: 'panchang' }, { name: 'Nakshatra', value: word(day.panchang.nakshatra), short: until(limbs.nakshatra), of: 'panchang' });
      if (sun.sunrise && sun.sunset) { rahu = rahuKaal(date.getDay(), sun.sunrise, sun.sunset); rows.push({ name: 'Rahu Kaal', value: between(time(rahu[0]), time(rahu[1])), short: '', of: 'panchang' }); }
    }
    if (calendars.includes('hijri') && sun.sunset !== null) { const on = addDays(date, 1), next = describeDay(on, [], settings).hijri; rows.push({ name: 'Hijri date', value: main === 'hijri' ? <Said of={[dayAndMonth(on, settings)]} /> : `${next.day} ${next.monthName}`, short: `from sunset, ${time(sun.sunset)}`, of: 'hijri' }); }
    // The wall calendar prints this on its leaf. It is told of the Gregorian year, so not where that calendar is hidden.
    if (calendars.includes('gregorian') && !(settings.design === 'wall' && main === 'gregorian')) { const y = placeInYear(date); rows.push({ name: 'Day of the year', value: `${y.day} of ${y.of}`, short: `week ${y.week}`, of: 'gregorian' }); }
    const times: [string, string][] = [['Sunrise', time(sun.sunrise)], ['Sunset', time(sun.sunset)], ['Moonrise', rise.rise === null ? 'None' : time(rise.rise)], ['Moonset', rise.set === null ? 'None' : time(rise.set)]];
    return { settings, day, sun, moon, rise, rows, rahu, times, names: namesOf(day, calendars, settings), place };
  }, [date, events, settings, place]);
}
export type Day = ReturnType<typeof useDay>;

export function Planned({ d, onAdd, onEdit }: { d: Day } & Pick<DayProps, 'onAdd' | 'onEdit'>) {
  return (
    <section className="day-planned">
      {d.day.events.length === 0 && <button type="button" className="plan none" onClick={onAdd}><span><b>Nothing planned</b><small>Tap to add an event</small></span><i className="plan-add"><Icon name="add" size={20} /></i></button>}
      {d.day.events.map((e) => (
        <div key={e.id} className="plan" style={{ '--own': e.holiday ? 'var(--holiday)' : e.color || 'var(--gold-primary)' } as CSSProperties}>
          <button type="button" onClick={() => onEdit(e)}>
            <i className="plan-time">{e.time ? clockText(e.time) : 'All day'}</i>
            <span><b>{e.emoji && <><i className="emoji">{e.emoji}</i> </>}{e.title}</b><small>{[e.holiday && 'Holiday', e.alerts && (e.ring ? 'Alarm set' : 'Alert set'), e.recurring !== 'none' && `Repeats ${e.recurring}`, e.google ? partOf(e.google) : e.description].filter(Boolean).join(', ') || 'Tap to change it'}</small></span>
            {e.imageUrl && <img src={e.imageUrl} alt="" />}
          </button>
        </div>
      ))}
      {d.day.events.length > 0 && <button type="button" className="plan-more" onClick={onAdd}><Icon name="add" size={18} />Add an event</button>}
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


/** The hour that is looked at: now on today's page and noon on every other, until another is chosen on a line from midnight to midnight. */
export function useHour(d: Day, isToday: boolean) {
  const { sun, place } = d, [now] = useState(() => { const t = new Date(); return t.getHours() + t.getMinutes() / 60; }), [picked, setPicked] = useState<number | null>(null), box = useRef<HTMLDivElement>(null), last = useRef(-1);
  const hour = picked ?? (isToday ? now : 12), ms = sun.start + hour * HOUR, said = stateAt(ms, sun, sunAltitude(ms, place));
  const turn = (h: number) => { const quarter = Math.round(clamp(h, 0, 23.99) * 12) / 12; if (Math.floor(quarter * 2) !== last.current) { last.current = Math.floor(quarter * 2); tick(); } setPicked(quarter); };
  const from = (e: { clientX: number }) => { const b = box.current!.getBoundingClientRect(); turn(((e.clientX - b.left) / b.width) * 24); };
  return {
    now, hour, picked, setPicked, turn, time: clock(ms, place), said: `${said.name}, ${said.line.charAt(0).toLowerCase()}${said.line.slice(1)}`, name: said.name, sun: said.line,
    hours: (t: number) => (t - sun.start) / HOUR, at: (h: number) => `${((clamp(h, 0, 24) / 24) * 100).toFixed(2)}%`,
    line: { ref: box, role: 'slider', tabIndex: 0, 'aria-label': 'Time of day', 'aria-valuemin': 0, 'aria-valuemax': 24, 'aria-valuenow': Math.round(hour * 10) / 10, 'aria-valuetext': `${clock(ms, place)}, ${said.name}`, onClick: from, onKeyDown: (e: KeyboardEvent) => { const by = { ArrowRight: 0.25, ArrowUp: 0.25, ArrowLeft: -0.25, ArrowDown: -0.25 }[e.key]; if (by) { e.preventDefault(); turn(hour + by); } } } as const,
    knob: { 'data-own-drag': true, onClick: (e: { stopPropagation: () => void }) => e.stopPropagation(), onPointerDown: (e: PointerEvent) => e.currentTarget.setPointerCapture(e.pointerId), onPointerMove: (e: PointerEvent) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) from(e); } } as const,
  };
}
