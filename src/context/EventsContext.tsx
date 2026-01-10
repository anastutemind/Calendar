import { createContext, useContext, ReactNode, useCallback } from 'react';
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
  getEventsForDate: (dateStr: string) => CalendarEvent[];
  clearAllEvents: () => void;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useLocalStorage<CalendarEvent[]>('calendar-events', defaultEvents);

  const generateId = () => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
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

  const getEventsForDate = useCallback(
    (dateStr: string) => {
      const targetDate = new Date(dateStr);

      return events.filter((event) => {
        const eventDate = new Date(event.date);

        // Exact match
        if (event.date === dateStr) return true;

        // Yearly recurring - same month and day
        if (event.recurring === 'yearly') {
          return (
            eventDate.getMonth() === targetDate.getMonth() &&
            eventDate.getDate() === targetDate.getDate()
          );
        }

        // Monthly recurring - same day of month
        if (event.recurring === 'monthly') {
          return eventDate.getDate() === targetDate.getDate();
        }

        // Weekly recurring - same day of week
        if (event.recurring === 'weekly') {
          return eventDate.getDay() === targetDate.getDay();
        }

        return false;
      });
    },
    [events]
  );

  const clearAllEvents = useCallback(() => {
    setEvents([]);
  }, [setEvents]);

  return (
    <EventsContext.Provider
      value={{
        events,
        addEvent,
        updateEvent,
        deleteEvent,
        getEventsForDate,
        clearAllEvents,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventsProvider');
  }
  return context;
}
