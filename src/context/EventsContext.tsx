import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { CalendarEvent, Tracker } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { repairOldPaste } from '../utils/holidays';
import { useSettings } from './SettingsContext';
import { HERE, useGoogle, type Only } from './useGoogle';

// Sample default events
const defaultEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'New Year',
    date: '2026-01-01',
    emoji: '🎉',
    recurring: 'yearly',
    calendarType: 'gregorian',
  },
];

const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

interface EventsContextType {
  /** Yours on this phone and those of the Google calendars on show. */
  events: CalendarEvent[];
  /** `to` is a Google calendar, or left out for this phone. */
  addEvent: (event: Omit<CalendarEvent, 'id'>, to?: string) => void;
  /** `only` asks for one occurrence of an event that repeats in Google. `to` moves it somewhere else. */
  updateEvent: (id: string, updates: Partial<CalendarEvent>, how?: { only?: Only; to?: string }) => void;
  deleteEvent: (id: string, only?: Only) => void;
  addEvents: (events: Omit<CalendarEvent, 'id'>[]) => void;
  deleteEvents: (ids: string[]) => void;
  trackers: Tracker[];
  saveTracker: (tracker: Omit<Tracker, 'id'> & { id?: string }) => void;
  deleteTracker: (id: string) => void;
  google: Pick<ReturnType<typeof useGoogle>, 'sync' | 'setSync' | 'allowed' | 'setAllowed' | 'live' | 'shelves' | 'load' | 'reach'> & {
    /** Yours on this phone that could go to Google: not the holiday lists, which this app looks after, nor the sample it came with. */
    here: CalendarEvent[];
    /** Moves them there one by one. One that does not go stays where it is. */
    send: (events: CalendarEvent[], to: string) => Promise<number>;
    begin: (sync: { shown: string[]; to: string }) => Promise<void>;
    stop: (keep: boolean) => Promise<void>;
  };
  /** Something that did not work, in words. */
  notice: string; hush: () => void;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [own, setEvents] = useLocalStorage<CalendarEvent[]>('calendar-events', defaultEvents);
  useEffect(() => { if (repairOldPaste(own) !== own) setEvents(repairOldPaste); }, [own, setEvents]);

  const [trackers, setTrackers] = useLocalStorage<Tracker[]>('calendar-trackers', []);
  const { settings } = useSettings(), g = useGoogle(settings), { live, load, add, change, remove, bring, setSync } = g;
  const [notice, setNotice] = useState(''), hush = useCallback(() => setNotice(''), [setNotice]);

  const events = useMemo(() => (g.events.length ? [...own, ...g.events] : own), [own, g.events]);
  const latest = useRef({ own, events });
  useEffect(() => { latest.current = { own, events }; });

  const addEvent = useCallback((event: Omit<CalendarEvent, 'id'>, to = HERE) => {
    const made: CalendarEvent = { ...event, id: generateId() }, here = () => setEvents((prev) => [...prev, made]);
    if (to === HERE || !live) { here(); return; }
    void add(event, to, made.id).then((went) => { if (!went) { here(); setNotice('Google Calendar did not take this event. It is saved on this phone.'); } return load(); });
  }, [setEvents, setNotice, live, add, load]);

  const updateEvent = useCallback((id: string, updates: Partial<CalendarEvent>, { only = 'all', to }: { only?: Only; to?: string } = {}) => {
    const was = latest.current.events.find((e) => e.id === id), google = was?.google;
    if (!was || !google) {
      if (!was || !to || to === HERE || !live) { setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e))); return; }
      const next = { ...was, ...updates };
      void add(next, to, id).then((went) => { setEvents((prev) => (went ? prev.filter((e) => e.id !== id) : prev.map((e) => (e.id === id ? next : e)))); if (!went) setNotice('Google Calendar did not take this event. It is saved on this phone.'); return load(); });
      return;
    }
    if (!to || to === google.calendar) { void change(was, updates, only).then((did) => { if (!did) setNotice('Google Calendar did not take this change.'); return load(); }); return; }
    // To another place: it is there before it leaves the old one, so that nothing can be lost on the way.
    const { google: _old, after: _after, ...rest } = { ...was, ...updates }, moved = { ...rest, id: generateId() };
    void _old; void _after;
    void (async () => {
      if (to === HERE) setEvents((prev) => [...prev, moved]); else if (!(await add(moved, to, moved.id))) { setNotice('Google Calendar did not take this event, so it stays where it was.'); return; }
      await remove(was, 'all'); await load();
    })();
  }, [setEvents, setNotice, live, add, change, remove, load]);

  const deleteEvent = useCallback((id: string, only: Only = 'all') => {
    const was = latest.current.events.find((e) => e.id === id);
    if (!was?.google) { setEvents((prev) => prev.filter((event) => event.id !== id)); return; }
    void remove(was, only).then((did) => { if (!did) setNotice('Google Calendar did not delete this event.'); return load(); });
  }, [setEvents, setNotice, remove, load]);

  const addEvents = useCallback((list: Omit<CalendarEvent, 'id'>[]) => {
    setEvents((prev) => [...prev, ...list.map((e) => ({ ...e, id: generateId() }))]);
  }, [setEvents]);

  const deleteEvents = useCallback((ids: string[]) => {
    const gone = new Set(ids);
    setEvents((prev) => prev.filter((event) => !gone.has(event.id)));
  }, [setEvents]);

  const saveTracker = useCallback((t: Omit<Tracker, 'id'> & { id?: string }) => {
    setTrackers((prev) => (t.id ? prev.map((x) => (x.id === t.id ? { ...t, id: x.id } : x)) : [...prev, { ...t, id: generateId() }]));
  }, [setTrackers]);
  const deleteTracker = useCallback((id: string) => setTrackers((prev) => prev.filter((t) => t.id !== id)), [setTrackers]);

  const here = useMemo(() => own.filter((e) => !e.list && !(e.id === '1' && e.title === 'New Year' && e.date === '2026-01-01')), [own]);
  const send = useCallback(async (list: CalendarEvent[], to: string) => {
    const gone = new Set<string>();
    for (const e of list) if (await add(e, to, e.id)) gone.add(e.id);
    if (gone.size) setEvents((prev) => prev.filter((e) => !gone.has(e.id)));
    if (gone.size < list.length) setNotice(`${list.length - gone.size} of ${list.length} events did not go to Google Calendar. They are still on this phone.`);
    await load();
    return gone.size;
  }, [add, load, setEvents, setNotice]);
  const begin = useCallback(async (to: { shown: string[]; to: string }) => {
    // Copies kept when the sync was last stopped give way to the same events in Google.
    const twins = new Map((await bring()).map((e) => [e.id, `${e.title}|${e.date}|${e.time ?? ''}`]));
    if (twins.size) setEvents((prev) => prev.filter((e) => twins.get(e.id) !== `${e.title}|${e.date}|${e.time ?? ''}`));
    setSync({ on: true, ...to });
  }, [bring, setEvents, setSync]);
  const stop = useCallback(async (keep: boolean) => {
    if (keep) { const back = await bring(); setEvents((prev) => { const had = new Set(prev.map((e) => e.id)); return [...prev, ...back.filter((e) => !had.has(e.id))]; }); }
    setSync((s) => ({ ...s, on: false }));
  }, [bring, setEvents, setSync]);

  const { sync, allowed, setAllowed, shelves, reach } = g;
  const google = useMemo(() => ({ sync, setSync, allowed, setAllowed, live, shelves, load, reach, here, send, begin, stop }), [sync, setSync, allowed, setAllowed, live, shelves, load, reach, here, send, begin, stop]);
  const value = useMemo(
    () => ({ events, addEvent, addEvents, updateEvent, deleteEvent, deleteEvents, trackers, saveTracker, deleteTracker, google, notice, hush }),
    [events, addEvent, addEvents, updateEvent, deleteEvent, deleteEvents, trackers, saveTracker, deleteTracker, google, notice, hush],
  );
  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventsProvider');
  }
  return context;
}
