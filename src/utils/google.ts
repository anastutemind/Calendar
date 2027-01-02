/** Between this app's events and those in the Google calendars on the phone. Nothing here touches the phone itself. */
import type { CalendarEvent, CalendarType, GoogleLink } from '../types';
import { addDays, dayNumber } from './hijriCalendar';
import { fallsOn, parseISODateString, toISODateString, type Basis } from './monthView';

/* ---------- what the phone says ---------- */

export interface PhoneCalendar { id: number; account: string; name: string; color: string; write: boolean; visible: boolean; owner: string }
export interface PhoneColor { account: string; key: string; color: string }
export interface PhoneEvent {
  event: number; begin: number; end: number; allDay: boolean; title: string; color: string; calendar: number;
  note?: string; where?: string; rule?: string; dates?: string; sync?: string; mine?: string; alerted?: boolean; guests?: boolean; changed?: boolean;
}
export interface MadeEvent { event: number; title: string; note: string; begin: number; allDay: boolean; rule: string; dates: string; mine: string; calendar: number }

/** A calendar as the app lists it. Its key outlives the number the phone gives it, which is new on every phone. */
export interface Shelf { key: string; id: number; account: string; name: string; color: string; write: boolean; /** Shown from the start. */ first: boolean; /** The account's own calendar. */ main?: boolean; /** What to say of it. */ about?: string }

const HOLIDAYS = /holiday@group\.v\.calendar\.google\.com$/, CONTACTS = /#contacts@group\.v\.calendar\.google\.com$/;
/** The main calendar of an account bears its address as a name, which says nothing beside that address. */
export function shelvesOf(all: PhoneCalendar[]): Shelf[] {
  const accounts = new Set(all.map((c) => c.account));
  return all.map((c) => {
    const holidays = HOLIDAYS.test(c.owner), own = c.name === c.account || !c.name;
    return {
      key: `${c.account}|${c.owner || c.name}`, id: c.id, account: c.account, name: own ? (accounts.size > 1 ? c.account.split('@')[0] : 'Main calendar') : c.name, color: c.color, write: c.write,
      first: c.visible && !holidays, main: own, about: holidays ? 'This app already has them' : CONTACTS.test(c.owner) || !c.write ? 'Read only' : undefined,
    };
  });
}

/** Which account a calendar belongs to, as short as can be told apart: nothing where there is one, then where it is, then who. */
export function accountOf(account: string, all: string[]): string {
  const each = [...new Set(all)], end = (a: string) => a.split('@')[1] ?? a;
  return each.length < 2 ? 'Google' : new Set(each.map(end)).size === each.length ? end(account) : account;
}

/* ---------- what only this app knows ---------- */

/** Kept here beside an event that lives in Google, as Google has no place for it. */
export interface Extra {
  event: number; sync?: string;
  imageUrl?: string; holiday?: boolean; list?: string; alerts?: number[]; ring?: boolean;
  /** The very colour that was picked, for as long as Google still shows the one it was given for it. */ color?: string; given?: string;
  /** An event that follows the moon: how it comes back, the dates Google was given, and those taken out again. */
  rule?: { recurring: 'monthly' | 'yearly'; calendarType: CalendarType; date: string }; dates?: string[]; skip?: string[]; by?: string;
}
export type Extras = Record<string, Extra>;

const PICTURE = /^((?:\p{RI}\p{RI}|\p{Extended_Pictographic}(?:\uFE0F|\p{EMod})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{EMod})?)*))\s+(\S.*)$/u;
/** An emoji in front of a name is the event's picture. */
export function named(title: string): { emoji?: string; title: string } {
  const m = PICTURE.exec(title);
  return m ? { emoji: m[1], title: m[2] } : { title: title || 'No title' };
}
export const nameFor = (e: Pick<CalendarEvent, 'title' | 'emoji'>) => (e.emoji ? `${e.emoji} ${e.title}` : e.title);

/** Google lets notes hold a little HTML. Here they are plain words. */
export function plain(note: string): string {
  if (!/<[a-z/][^>]*>|&\w+;|&#\d+;/i.test(note)) return note.trim();
  return note.replace(/<br\s*\/?>|<\/(?:p|div|li|h\d)>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, '’').replace(/&amp;/g, '&').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

/* ---------- how things come back ---------- */

// Android works the last day out rightly only when it goes month by month.
const LAST_OF_FEBRUARY = 'FREQ=MONTHLY;BYMONTH=2;BYMONTHDAY=-1', FEBRUARY = `\n${LAST_OF_FEBRUARY}`;
const two = (n: number) => String(n).padStart(2, '0');
/** In Google's words. The last days of a month mean its last day, as they do here. */
export function ruleFor(e: Pick<CalendarEvent, 'recurring' | 'date'>): string | null {
  const d = parseISODateString(e.date), last = d.getDate() === 31 || (d.getMonth() === 1 && d.getDate() === 29);
  if (e.recurring === 'weekly') return `FREQ=WEEKLY;BYDAY=${['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][d.getDay()]}`;
  // A 29th or 30th is the last day of February here, which Google has to be told by itself.
  if (e.recurring === 'monthly') return `FREQ=MONTHLY;BYMONTHDAY=${d.getDate() === 31 ? -1 : d.getDate()}${d.getDate() === 29 || d.getDate() === 30 ? FEBRUARY : ''}`;
  if (e.recurring === 'yearly') return last && d.getMonth() === 1 ? LAST_OF_FEBRUARY : 'FREQ=YEARLY';
  return null;
}
/** The ways of coming back that this app has as well. Anything finer stays Google Calendar's to change. */
export function againOf(rule: string): NonNullable<GoogleLink['again']> {
  const [first, second] = rule.replace(/RRULE:/g, '').split('\n');
  if (first === LAST_OF_FEBRUARY && !second) return 'yearly';
  if (second) return /^FREQ=MONTHLY;BYMONTHDAY=(29|30)$/.test(first) && rule.endsWith(FEBRUARY) ? 'monthly' : 'other';
  const parts = Object.fromEntries(first.split(';').filter(Boolean).map((p) => p.split('=') as [string, string]));
  const { FREQ, INTERVAL = '1', WKST: _week, BYDAY = '', BYMONTHDAY = '', BYMONTH = '', ...more } = parts;
  void _week;
  if (INTERVAL !== '1' || Object.keys(more).length || BYDAY.includes(',') || BYMONTHDAY.includes(',') || BYMONTH.includes(',')) return 'other';
  if (FREQ === 'WEEKLY' && !BYMONTHDAY && !BYMONTH) return 'weekly';
  if (FREQ === 'MONTHLY' && !BYDAY && !BYMONTH) return 'monthly';
  return FREQ === 'YEARLY' && !BYDAY ? 'yearly' : 'other';
}
/** Whether Google can repeat it by itself. The moon's calendars it does not know. */
export const byMoon = (e: Pick<CalendarEvent, 'recurring' | 'calendarType'>) => e.calendarType !== 'gregorian' && (e.recurring === 'monthly' || e.recurring === 'yearly');

/** How many dates of an event that follows the moon Google is given at a time. */
export const AHEAD = 10;
/** Its dates from a year back to the tenth one still to come. Each is looked for where it can be, since a lunar year is known to within a month. */
export function nextDates(e: Pick<CalendarEvent, 'date' | 'recurring' | 'calendarType'>, today: Date, s: Basis, ahead = AHEAD): string[] {
  const event = { ...e, id: '', title: '' } as CalendarEvent, first = parseISODateString(e.date), out: string[] = [], yearly = e.recurring === 'yearly', skip = yearly ? 345 : 26, most = yearly ? 420 : 64, now = toISODateString(today), back = addDays(today, -370);
  let at = dayNumber(back) > dayNumber(first) ? back : first, misses = 0;
  while (out.filter((d) => d >= now).length < ahead && misses < 3) {
    let found = false;
    for (let i = 0; i < most && !found; i++) { const d = addDays(at, i); if (fallsOn(event, d, s)) { out.push(toISODateString(d)); at = addDays(d, skip); found = true; } }
    if (!found) { at = addDays(at, most); misses++; }
  }
  return out;
}
/** What the dates were worked out by: when this changes they are worked out again. */
export const basisKey = (s: Basis) => [s.hijriAdjustment, s.hijriRule, s.monthSystem, s.panchangAdjustment, s.userLocation.latitude.toFixed(2), s.userLocation.longitude.toFixed(2)].join(' ');

/* ---------- from Google ---------- */

export const clockOf = (ms: number) => { const d = new Date(ms); return `${two(d.getHours())}:${two(d.getMinutes())}`; };
/** All-day events are kept from midnight to midnight in UTC, whatever the phone's own zone. */
export const dayOf = (ms: number, allDay: boolean) => { const d = new Date(ms); return allDay ? new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) : new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const MOST_DAYS = 62;

/** By the phone's number for it, or by Google's own, which stays the same on another phone. An occurrence set apart still bears the name of the event it came from. */
export const extraFor = (e: { event: number; sync?: string; mine?: string; changed?: boolean }, extras: Extras): [string, Extra] | null => {
  const own = () => Object.entries(extras).find(([, x]) => (e.sync && x.sync ? x.sync === e.sync : x.event === e.event)) ?? null, name = (): [string, Extra] | null => (e.mine && extras[e.mine] ? [e.mine, extras[e.mine]] : null);
  return e.changed ? own() ?? name() : name() ?? own();
};

/** Google's events as this app's own kind, one for each day they are on. */
export function fromGoogle(list: PhoneEvent[], shelves: Shelf[], extras: Extras): CalendarEvent[] {
  const by = new Map(shelves.map((s) => [s.id, s])), held = new Map<string, [string, Extra] | null>(), tails = new Map<string, { last: CalendarEvent; key: string; extra: Extra }>(), out: CalendarEvent[] = [];
  for (const e of list) {
    const shelf = by.get(e.calendar); if (!shelf) continue;
    const who = `${e.event} ${e.mine ?? ''}`; if (!held.has(who)) held.set(who, extraFor(e, extras));
    const found = held.get(who), [key, extra] = found ?? [], { emoji, title } = named(e.title);
    const moon = extra?.rule && e.dates ? extra.rule : undefined, again = moon ? moon.recurring : e.rule ? againOf(e.rule) : e.dates ? 'other' as const : undefined;
    const first = dayOf(e.begin, e.allDay), days = Math.min(MOST_DAYS, dayNumber(dayOf(Math.max(e.begin, e.end - 1), e.allDay)) - dayNumber(first) + 1);
    for (let i = 0; i < days; i++) {
      const event: CalendarEvent = {
        id: `g${e.event}@${e.begin}${i ? `+${i}` : ''}`, title, emoji, date: toISODateString(addDays(first, i)), recurring: 'none', calendarType: moon?.calendarType ?? 'gregorian',
        color: extra?.color && extra.given === e.color ? extra.color : e.color, time: e.allDay || i ? undefined : clockOf(e.begin), description: e.note ? plain(e.note) || undefined : undefined,
        imageUrl: extra?.imageUrl, holiday: extra?.holiday, list: extra?.list, alerts: i ? undefined : extra?.alerts, ring: extra?.ring,
        google: {
          event: e.event, begin: e.begin, end: e.end, allDay: e.allDay, calendar: shelf.key, name: shelf.name, fixed: !shelf.write ? 'calendar' : e.guests ? 'guests' : undefined, again,
          often: (e.rule && /FREQ=(?:DAILY|WEEKLY)/.test(e.rule)) || undefined, alerted: e.alerted, mine: key, where: e.where, part: days > 1 ? [i + 1, days] : undefined,
        },
      };
      out.push(event);
      // Google holds only the next dates of what follows the moon. Past the last of them the app goes on by itself.
      if (moon && key && extra) { const t = tails.get(key); if (!t || t.last.date < event.date) tails.set(key, { last: event, key, extra }); }
    }
  }
  for (const { last, extra } of tails.values()) {
    const after = extra.dates?.at(-1) ?? last.date, rule = extra.rule!;
    out.push({ ...last, id: `g${last.google!.event}@on`, date: rule.date, recurring: rule.recurring, calendarType: rule.calendarType, after: after > last.date ? after : last.date });
  }
  return out;
}

/** "Work", or "Work, day 2 of 4". */
export const partOf = (g: GoogleLink) => (g.part ? `${g.name}, day ${g.part[0]} of ${g.part[1]}` : g.name);
/** The same in a list, where it stands once: "Work, 4 days". */
export const spanOf = (g: GoogleLink) => (g.part?.[0] === 1 ? `${g.name}, ${g.part[1]} days` : partOf(g));
/** Only Google's later dates, or this very one, can be changed alone. */
export const canSplit = (e: CalendarEvent) => !!e.google?.again && !e.id.endsWith('@on');

/** The events that are yours, each of them once: those of this phone, and those made here that live in Google, at their next date. */
export function onceEach(events: CalendarEvent[], today: string): CalendarEvent[] {
  const made = new Map<string, CalendarEvent>();
  for (const e of events) {
    if (!e.google?.mine || (e.google.part && e.google.part[0] > 1) || e.id.endsWith('@on')) continue;
    const key = `${e.google.event}`, had = made.get(key);
    if (!had || (had.date < today ? e.date > had.date : e.date >= today && e.date < had.date)) made.set(key, e);
  }
  return [...events.filter((e) => !e.google), ...made.values()];
}

/** An event that was made here, brought back whole from Google. */
export function fromMade(m: MadeEvent, id: string, extra: Extra | undefined, color: string | undefined): CalendarEvent {
  const { emoji, title } = named(m.title), again = m.rule ? againOf(m.rule) : 'none', rule = m.dates ? extra?.rule : undefined;
  return {
    id, title, emoji, date: rule?.date ?? toISODateString(dayOf(m.begin, m.allDay)), time: m.allDay ? undefined : clockOf(m.begin), recurring: rule?.recurring ?? (again === 'other' ? 'none' : again), calendarType: rule?.calendarType ?? 'gregorian',
    description: plain(m.note) || undefined, color: extra?.color ?? color, imageUrl: extra?.imageUrl, holiday: extra?.holiday, list: extra?.list, alerts: extra?.alerts, ring: extra?.ring,
  };
}

/* ---------- to Google ---------- */

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
/** Google has a few colours of its own for events: the one nearest to the colour that was picked. */
export function nearestColor(hex: string, account: string, colors: PhoneColor[]): PhoneColor | null {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return null;
  const a = rgb(hex), far = (c: PhoneColor) => rgb(c.color).reduce((n, v, i) => n + (v - a[i]) ** 2 * [2, 4, 3][i], 0);
  return colors.filter((c) => c.account === account).sort((x, y) => far(x) - far(y))[0] ?? null;
}

/** What is kept here of an event that goes to Google. */
export function extraOf(e: Partial<CalendarEvent>, more: Partial<Extra> & { event: number }): Extra {
  const { imageUrl, holiday, list, alerts, ring } = e;
  return Object.fromEntries(Object.entries({ imageUrl, holiday, list, alerts, ring, ...more }).filter(([, v]) => v !== undefined)) as unknown as Extra;
}

/** The days to read: a year back and a little over a year ahead, or further where someone has gone to look. */
export function windowAround(today: Date, seen: Date[] = []): { from: Date; to: Date } {
  let from = addDays(today, -370), to = addDays(today, 430);
  for (const d of seen) { if (dayNumber(d) - 70 < dayNumber(from)) from = addDays(d, -200); if (dayNumber(d) + 70 > dayNumber(to)) to = addDays(d, 200); }
  return { from, to };
}
