/** When the user's own events are due to be announced, and in what words. */
import type { CalendarEvent, Settings } from '../types';
import { addDays, dayNumber } from './hijriCalendar';
import { eventsOn, toISODateString } from './monthView';
import { spoken } from './written';

const DAY = 1440;
/** An event without a time is announced at nine in the morning. */
export const ALL_DAY_AT = '09:00';

/** Minutes before the event, and what each is called. Shorter ones only make sense for an event with a time. */
export const LEADS: { minutes: number; timed: string; allDay?: string }[] = [
  { minutes: 0, timed: 'At the time', allDay: 'On the day' }, { minutes: 10, timed: '10 min before' }, { minutes: 60, timed: '1 hour before' },
  { minutes: DAY, timed: '1 day before', allDay: '1 day before' }, { minutes: 2 * DAY, timed: '2 days before', allDay: '2 days before' }, { minutes: 7 * DAY, timed: '1 week before', allDay: '1 week before' },
];

export const clockText = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

export interface DueAlert { id: string; at: string; title: string; text: string; note: string; emoji: string; date: string; ring: boolean; /** Looked up again in Google Calendar before it is shown. */ google?: { event: number; begin: number; allDay: boolean; /** If it was moved meanwhile, the phone can only count the days to it: the date in words is another calendar's. */ counted?: true } }

const pad = (n: number) => String(n).padStart(2, '0');
const local = (d: Date) => `${toISODateString(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;

/** "Tomorrow at 7:00 PM", as it reads at the moment of the alert. */
function wording(event: CalendarEvent, day: Date, at: Date, s: Settings): string {
  const n = dayNumber(day) - dayNumber(at), time = event.time ? clockText(event.time) : '';
  const when = n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : spoken(day, s, { weekday: 'long', day: 'numeric', month: 'long' });
  if (!time) return n > 1 ? `${when}, in ${n} days` : when;
  const [h, m] = event.time!.split(':').map(Number), left = (new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m).getTime() - at.getTime()) / 60_000;
  if (left === 0) return `Now, ${time}`;
  if (left <= 60) return `In ${left === 60 ? '1 hour' : `${left} minutes`}, at ${time}`;
  return `${when} at ${time}`;
}

/** Every alert after `now`, soonest first: far enough ahead for a yearly event, even if the app is not opened for months. */
export function dueAlerts(events: CalendarEvent[], now: Date, s: Settings, days = 400, most = 300): DueAlert[] {
  const asking = events.filter((e) => e.alerts?.length), out: DueAlert[] = [];
  if (!asking.length) return out;
  for (let i = 0; i <= days; i++) {
    const day = addDays(new Date(now.getFullYear(), now.getMonth(), now.getDate()), i);
    for (const e of eventsOn(asking, day, s)) {
      const [h, m] = (e.time ?? ALL_DAY_AT).split(':').map(Number);
      for (const lead of new Set(e.alerts)) {
        // Whole days are counted on the calendar, so a change of clocks does not move the hour.
        const from = addDays(day, -Math.floor(lead / DAY)), at = new Date(from.getFullYear(), from.getMonth(), from.getDate(), h, m - (lead % DAY));
        if (at <= now) continue;
        out.push({ id: `${e.id}/${toISODateString(day)}/${lead}`, at: local(at), title: e.title, text: wording(e, day, at, s), note: e.description ?? '', emoji: e.emoji ?? '', date: toISODateString(day), ring: !!e.ring, ...(e.google && e.recurring === 'none' && { google: { event: e.google.event, begin: e.google.begin, allDay: e.google.allDay, ...(s.primaryCalendar !== 'gregorian' && { counted: true as const }) } }) });
      }
    }
  }
  return out.sort((a, b) => a.at.localeCompare(b.at)).slice(0, most);
}

/** The first event of the user's own from `from` on, for the line under the month. */
export function nextEvent(events: CalendarEvent[], from: Date, s: Settings, days = 370): { event: CalendarEvent; date: Date; days: number } | null {
  if (!events.length) return null;
  const day = toISODateString(from), last = toISODateString(addDays(from, days));
  if (!events.some((e) => e.recurring !== 'none' || (e.date >= day && e.date <= last))) return null;
  for (let i = 0; i <= days; i++) {
    const date = addDays(from, i), found = eventsOn(events, date, s)[0];
    if (found) return { event: found, date, days: i };
  }
  return null;
}

/** Events with a time in order, after those that last all day. */
export const byTime = (a: CalendarEvent, b: CalendarEvent) => (a.time ?? '').localeCompare(b.time ?? '');

export const inDays = (n: number) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`);
