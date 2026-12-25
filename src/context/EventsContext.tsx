import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import { CalendarEvent } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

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

interface EventsContextType {
  events: CalendarEvent[];
  addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
  clearAllEvents: () => void;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useLocalStorage<CalendarEvent[]>('calendar-events', defaultEvents);

  const generateId = () => {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  };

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

  const clearAllEvents = useCallback(() => {
    setEvents([]);
  }, [setEvents]);

  const value = useMemo(
    () => ({ events, addEvent, updateEvent, deleteEvent, clearAllEvents }),
    [events, addEvent, updateEvent, deleteEvent, clearAllEvents],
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
