import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CalendarEvent, Settings } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { calendar, calendarAllowed, calendarNow, hasCalendar, watchCalendar } from '../native';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { toISODateString } from '../utils/monthView';
import { AHEAD, basisKey, byMoon, canSplit, extraOf, fromGoogle, fromMade, nameFor, nearestColor, nextDates, ruleFor, shelvesOf, windowAround, type Extra, type Extras, type MadeEvent, type PhoneCalendar, type PhoneColor, type PhoneEvent } from '../utils/google';
import { softColor } from '../utils/softColor';
import { parseISODateString } from '../utils/monthView';

/** Where new events go when they are to stay on this phone. */
export const HERE = 'phone';
export interface Sync { on: boolean; /** The calendars on show. */ shown: string[]; /** Where a new event goes unless it is told otherwise. */ to: string }
const OFF: Sync = { on: false, shown: [], to: HERE };
type Calendars = { calendars: PhoneCalendar[]; colors: PhoneColor[] };
type Seen = { events: PhoneEvent[] };
export type Only = 'one' | 'all';

/** The chosen Google calendars of this phone, read straight from Android and written straight to it. Without the sync this does nothing at all. */
export function useGoogle(settings: Settings) {
  const [sync, setSync] = useLocalStorage<Sync>('calendar-google', OFF), [extras, setExtras] = useLocalStorage<Extras>('calendar-google-extras', {});
  const [allowed, setAllowed] = useState(() => hasCalendar() && calendarAllowed());
  const live = sync.on && allowed;
  // What the first picture of the month needs is asked for at once, so that no event comes in late.
  const [start] = useState(() => {
    const phone = live ? calendarNow<Calendars>('calendars') : null, shelves = shelvesOf(phone?.calendars ?? []), now = new Date();
    const read = phone && calendarNow<Seen>('read', { calendars: shelves.filter((s) => sync.shown.includes(s.key)).map((s) => s.id), from: addDays(now, -50).getTime(), to: addDays(now, 50).getTime() });
    return { shelves, colors: phone?.colors ?? [], seen: read?.events ?? [] };
  });
  const [shelves, setShelves] = useState(start.shelves), [colors, setColors] = useState(start.colors), [seen, setSeen] = useState(start.seen), [ready, setReady] = useState(false);

  const latest = useRef({ sync, shelves, colors, settings });
  useEffect(() => { latest.current = { sync, shelves, colors, settings }; });
  // Several of these can change before the page is drawn again, so each builds on the one before and never on what was last drawn.
  const held = useRef(extras);
  const keep = useCallback((to: (x: Extras) => Extras) => setExtras((was) => (held.current = to(was))), [setExtras]);

  /* ---------- reading ---------- */

  const far = useRef<Date[]>([]), turn = useRef(0), told = useRef('');
  const load = useCallback(async () => {
    const mine = ++turn.current; if (!hasCalendar() || !calendarAllowed()) return;
    const phone = await calendar<Calendars>('calendars'); if (phone.error || mine !== turn.current) return;
    const all = shelvesOf(phone.calendars), { sync } = latest.current, { from, to } = windowAround(new Date(), far.current);
    const read = sync.on ? await calendar<Seen>('read', { calendars: all.filter((s) => sync.shown.includes(s.key)).map((s) => s.id), from: from.getTime(), to: to.getTime() }) : { events: [], error: undefined };
    if (read.error || mine !== turn.current) return;
    // The page is drawn again only if something is different.
    const text = JSON.stringify([phone, read.events]); if (text === told.current) return; told.current = text;
    setShelves(all); setColors(phone.colors); setSeen(read.events); setReady(true);
    // Google's numbers for what was made here, once it has them, and the colour it gave it.
    const news: Extras = {};
    for (const [key, x] of Object.entries(held.current)) {
      const e = read.events.find((e) => e.event === x.event || (e.mine === key && !e.changed) || (!!e.sync && e.sync === x.sync)); if (!e) continue;
      const next = { ...x, event: e.event, sync: e.sync ?? x.sync, ...(x.color && !x.given && { given: e.color }) };
      if (next.event !== x.event || next.sync !== x.sync || next.given !== x.given) news[key] = next;
    }
    if (Object.keys(news).length) keep((all) => ({ ...all, ...news }));
  }, [keep]);
  useEffect(() => {
    if (!hasCalendar()) return;
    const look = () => { const may = calendarAllowed(); setAllowed(may); if (may && latest.current.sync.on) void load(); };
    const hear = (e: Event) => { const { what } = (e as CustomEvent<{ what: string }>).detail; if (what === 'changed' || what === 'allowed') look(); };
    look();
    window.addEventListener('app-shown', look); window.addEventListener('app-calendar', hear);
    return () => { window.removeEventListener('app-shown', look); window.removeEventListener('app-calendar', hear); };
  }, [load]);
  useEffect(() => { if (live) { told.current = ''; void load(); } }, [live, sync.shown, load]);
  /** Goes and looks when the calendar is turned to a time that has not been read yet. */
  const reach = useCallback((d: Date) => {
    if (!latest.current.sync.on) return;
    const { from, to } = windowAround(new Date(), far.current);
    if (dayNumber(d) - 50 < dayNumber(from) || dayNumber(d) + 50 > dayNumber(to)) { far.current = [...far.current.slice(-3), d]; void load(); }
  }, [load]);

  const shown = useMemo(() => shelves.filter((s) => sync.shown.includes(s.key)), [shelves, sync.shown]);
  const events = useMemo(() => (live ? fromGoogle(seen, shown, extras) : []), [live, seen, shown, extras]);
  const { theme } = settings;
  useEffect(() => { if (hasCalendar()) watchCalendar(live ? shown.map((s) => ({ id: s.id, color: softColor(s.color, theme) })) : []); }, [live, shown, theme]);

  /* ---------- writing ---------- */

  const words = (e: Partial<CalendarEvent>) => ({ title: nameFor({ title: e.title ?? '', emoji: e.emoji }), note: e.description ?? '' });
  /** When it is and how it comes back, as Google is told it. */
  const whenOf = useCallback((e: Pick<CalendarEvent, 'date' | 'time' | 'recurring' | 'calendarType'>, skip: string[] = []) => {
    if (!byMoon(e)) return { when: { date: e.date, time: e.time ?? null, rule: ruleFor(e) }, more: {} };
    const s = latest.current.settings, dates = nextDates(e, new Date(), s).filter((d) => !skip.includes(d));
    return { when: { date: dates[0] ?? e.date, time: e.time ?? null, dates }, more: { rule: { recurring: e.recurring as 'monthly' | 'yearly', calendarType: e.calendarType, date: e.date }, dates, by: basisKey(s) } };
  }, []);
  const tint = (color: string | undefined, shelf: { account: string; color: string }) => (!color || color.toLowerCase() === shelf.color.toLowerCase() ? null : nearestColor(color, shelf.account, latest.current.colors)?.key ?? null);

  const add = useCallback(async (e: Omit<CalendarEvent, 'id'>, to: string, id: string): Promise<boolean> => {
    const shelf = latest.current.shelves.find((s) => s.key === to && s.write); if (!shelf) return false;
    const { when, more } = whenOf(e), colorKey = tint(e.color, shelf);
    const made = await calendar<{ event: number }>('add', { calendar: shelf.id, mine: id, ...words(e), ...when, ...(colorKey && { colorKey }) });
    if (made.error) return false;
    keep((all) => ({ ...all, [id]: extraOf(e, { event: made.event, ...more, ...(e.color && e.color.toLowerCase() !== shelf.color.toLowerCase() && { color: e.color }) }) }));
    return true;
  }, [keep, whenOf]);

  const change = useCallback(async (was: CalendarEvent, u: Partial<CalendarEvent>, only: Only): Promise<boolean> => {
    const g = was.google!, next = { ...was, ...u }, shelf = latest.current.shelves.find((s) => s.key === g.calendar); if (!shelf) return false;
    const old = g.mine ? held.current[g.mine] : undefined, rule = old?.rule, again = g.again ?? 'none', back = again === 'other' ? 'none' : again;
    const alone = only === 'one' && canSplit(was), { title, note } = words(next), said = words(was), o: Record<string, unknown> = { event: g.event, begin: g.begin, only };
    if (title !== said.title) o.title = title;
    if (note !== said.note) o.note = note;
    const recolored = (next.color ?? '') !== (was.color ?? ''); if (recolored) o.colorKey = tint(next.color, shelf);
    const moved = next.date !== was.date || (next.time ?? '') !== (was.time ?? ''), turned = !alone && 'recurring' in u && (next.recurring !== back || (back !== 'none' && back !== 'weekly' && next.calendarType !== (rule?.calendarType ?? 'gregorian')));
    let more: Partial<Extra> = {};
    if (alone) Object.assign(o, { date: next.date, time: next.time ?? null, named: said.title, noted: said.note });
    else if (moved || turned) {
      const series = { date: next.date, time: next.time, recurring: turned || again === 'other' ? next.recurring : back, calendarType: next.calendarType } as const;
      if (again === 'other' && !turned) Object.assign(o, { time: next.time ?? null, shift: 0 });
      else if (rule && !turned) { const w = whenOf({ ...series, date: next.date === was.date ? rule.date : next.date }, next.date === was.date ? old?.skip : []); Object.assign(o, w.when); more = w.more; }
      else if (again !== 'none' && !turned) Object.assign(o, { time: next.time ?? null, rule: ruleFor(series), shift: dayNumber(parseISODateString(next.date)) - dayNumber(parseISODateString(was.date)) });
      else { const w = whenOf(series); Object.assign(o, w.when); more = Object.keys(w.more).length ? w.more : { rule: undefined, dates: undefined, skip: undefined, by: undefined }; }
    }
    const did = await calendar<{ event: number }>('change', o); if (did.error) return false;
    const color = recolored ? { color: next.color, given: undefined } : { color: old?.color, given: old?.given };
    const extra = extraOf(next, { ...(alone ? {} : { sync: old?.sync, rule: old?.rule, dates: old?.dates, skip: old?.skip, by: old?.by }), ...color, ...more, event: did.event });
    // An occurrence set apart is an event of its own from now on. What is kept here of the others stays theirs.
    const key = alone || !g.mine ? `x${did.event}-${Date.now()}` : g.mine, empty = Object.keys(extra).every((k) => k === 'event' || k === 'sync');
    keep((all) => {
      const out = { ...all };
      if (alone && g.mine && out[g.mine]?.rule) out[g.mine] = { ...out[g.mine], skip: [...(out[g.mine].skip ?? []), was.date] };
      if (empty && !g.mine) return out;
      return { ...out, [key]: extra };
    });
    return true;
  }, [keep, whenOf]);

  const remove = useCallback(async (e: CalendarEvent, only: Only): Promise<boolean> => {
    const g = e.google!, alone = only === 'one' && canSplit(e);
    const did = await calendar('remove', { event: g.event, begin: g.begin, only: alone ? 'one' : 'all' }); if (did.error) return false;
    if (g.mine) keep((all) => {
      const { [g.mine!]: x, ...rest } = all;
      if (!alone) return x?.event === g.event ? rest : all;
      return x?.rule ? { ...rest, [g.mine!]: { ...x, skip: [...(x.skip ?? []), e.date] } } : all;
    });
    return true;
  }, [keep]);

  /** Everything that was made here and now lives in Google, as events of this phone again. */
  const bring = useCallback(async (): Promise<CalendarEvent[]> => {
    const extras = held.current, { shelves } = latest.current, got = await calendar<{ events: MadeEvent[] }>('made', { events: Object.values(extras).map((x) => x.event) });
    return (got.events ?? []).flatMap((m) => { const key = m.mine || Object.keys(extras).find((k) => extras[k].event === m.event); return key && !key.startsWith('x') ? [fromMade(m, key, extras[key], shelves.find((s) => s.id === m.calendar)?.color)] : []; });
  }, []);

  // Events that follow the moon are given their next dates in good time, and new ones if the calendar is set differently.
  useEffect(() => {
    if (!live || !ready) return;
    const s = latest.current.settings, by = basisKey(s), today = toISODateString(new Date());
    const due = Object.entries(extras).filter(([, x]) => x.rule && x.dates && (x.by !== by || x.dates.filter((d) => d >= today).length < AHEAD - 2));
    if (!due.length) return;
    const wait = setTimeout(async () => {
      for (const [key, x] of due) {
        const now = events.find((e) => e.google?.event === x.event); if (!now) continue;
        const { when, more } = whenOf({ ...x.rule!, time: now.time }, x.skip), did = JSON.stringify(more.dates) === JSON.stringify(x.dates) ? {} as { error?: string } : await calendar('change', { event: x.event, ...when });
        if (!did.error) keep((all) => (all[key] ? { ...all, [key]: { ...all[key], ...more } } : all));
      }
    }, 2500);
    return () => clearTimeout(wait);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, ready, events, extras, settings.hijriAdjustment, settings.hijriRule, settings.monthSystem, settings.panchangAdjustment, settings.userLocation]);

  return { sync, setSync, allowed, setAllowed, live, shelves, events, load, reach, add, change, remove, bring };
}
