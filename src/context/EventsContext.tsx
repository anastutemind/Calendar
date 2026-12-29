import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react';
import type { CalendarEvent, Tracker } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { repairOldPaste } from '../utils/holidays';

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
  events: CalendarEvent[];
  addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
  addEvents: (events: Omit<CalendarEvent, 'id'>[]) => void;
  deleteEvents: (ids: string[]) => void;
  trackers: Tracker[];
  saveTracker: (tracker: Omit<Tracker, 'id'> & { id?: string }) => void;
  deleteTracker: (id: string) => void;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useLocalStorage<CalendarEvent[]>('calendar-events', defaultEvents);
  useEffect(() => { if (repairOldPaste(events) !== events) setEvents(repairOldPaste); }, [events, setEvents]);

  const [trackers, setTrackers] = useLocalStorage<Tracker[]>('calendar-trackers', []);

  const addEvent = useCallback((event: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: generateId(),
    };
    setEvents((prev) => [...prev, newEvent]);
  }, [setEvents]);

  const updateEvent = useCallback((id: string, updates: Partial<CalendarEvent>) => {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, ...updates } : event))
    );
  }, [setEvents]);

  const deleteEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  }, [setEvents]);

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

  const value = useMemo(
    () => ({ events, addEvent, addEvents, updateEvent, deleteEvent, deleteEvents, trackers, saveTracker, deleteTracker }),
    [events, addEvent, addEvents, updateEvent, deleteEvent, deleteEvents, trackers, saveTracker, deleteTracker],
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
