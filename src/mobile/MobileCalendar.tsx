import { useEffect, useMemo, useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { CalendarEvent, DayData } from '../types';
import { getMonthDays, getNextMonth, getPreviousMonth, toISODateString } from '../utils/dateUtils';
import { gregorianToHijri } from '../utils/hijriCalendar';
import { MobileDaySheet } from './MobileDaySheet';
import { EventModal } from '../components/Events/EventModal';
import { PdfExportButton } from '../components/PdfExport';
import { IntegratedSidebar } from '../components/Sidebar';

const WEEKDAY_LABELS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

interface MobileCalendarProps {
  /** Optional hook for a parent that wants to trap the drawer state. */
  onSettingsOpenChange?: (open: boolean) => void;
}

/**
 * Phone layout: one month grid, big day numbers, Hijri underneath, and every
 * other calendar plus events in the tap-through sheet.
 *
 * The desktop view stacks up to three calendars inside every cell, which reads
 * as a wall of tiny numbers on a 390 px screen; this surface keeps the same
 * data and puts it where a thumb can reach it.
 */
export function MobileCalendar({ onSettingsOpenChange }: MobileCalendarProps) {
  const { settings, toggleTheme } = useSettings();
  const { events } = useEvents();

  const today = useMemo(() => new Date(), []);
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [selectedDay, setSelectedDay] = useState<DayData | null>(null);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpenState] = useState(false);

  const setSettingsOpen = (open: boolean) => {
    setSettingsOpenState(open);
    onSettingsOpenChange?.(open);
  };

  // The Android shell calls this on the hardware/gesture back press so the
  // topmost layer closes before the app does.
  useEffect(() => {
    const host = window as unknown as { __closeTopLayer?: () => boolean };
    host.__closeTopLayer = () => {
      if (settingsOpen) {
        setSettingsOpen(false);
        return true;
      }
      if (eventModalOpen) {
        setEventModalOpen(false);
        setEditingEvent(null);
        return true;
      }
      if (selectedDay) {
        setSelectedDay(null);
        return true;
      }
      return false;
    };
    return () => {
      delete host.__closeTopLayer;
    };
  }, [settingsOpen, eventModalOpen, selectedDay]);

  const showHijri = settings.enabledCalendars.includes('hijri');
  const showPanchang = settings.enabledCalendars.includes('panchang');

  const days = useMemo(
    () => getMonthDays(view.year, view.month, settings.firstDayOfWeek, events),
    [view.year, view.month, settings.firstDayOfWeek, events],
  );

  const weekdayLabels = useMemo(() => {
    const order: number[] = [];
    for (let i = 0; i < 7; i++) order.push((settings.firstDayOfWeek + i) % 7);
    return order.map((index) => ({ index, label: WEEKDAY_LABELS[index] }));
  }, [settings.firstDayOfWeek]);

  const hijriLabel = useMemo(() => {
    const first = gregorianToHijri(new Date(view.year, view.month, 1), settings.hijriAdjustment);
    const last = gregorianToHijri(
      new Date(view.year, view.month, new Date(view.year, view.month + 1, 0).getDate()),
      settings.hijriAdjustment,
    );
    if (!first || !last) return '';
    return first.month === last.month && first.year === last.year
      ? `${first.monthName} ${first.year}`
      : `${first.monthName} – ${last.monthName} ${last.year}`;
  }, [view.year, view.month, settings.hijriAdjustment]);

  const isCurrentMonth =
    view.year === today.getFullYear() && view.month === today.getMonth();

  const goToMonth = (delta: number) => {
    const next = delta > 0 ? getNextMonth(view.year, view.month) : getPreviousMonth(view.year, view.month);
    setView({ year: next.year, month: next.month });
  };

  const goToToday = () => setView({ year: today.getFullYear(), month: today.getMonth() });

  const openEventModal = (event: CalendarEvent | null) => {
    setEditingEvent(event);
    setEventModalOpen(true);
  };

  const monthTitle = new Date(view.year, view.month, 1).toLocaleDateString('en-US', {
    month: 'long',
  });

  return (
    <div className="h-[100dvh] flex flex-col overflow-hidden">
      {/* App bar */}
      <header
        className="sticky top-0 z-40 border-b border-[var(--border-subtle)]"
        style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(14px)' }}
      >
        <div className="flex items-center justify-between px-4 pt-3 pb-1">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--gold-primary)]">
              Celestial Calendar
            </p>
            <p className="text-[11px] text-[var(--text-muted)] truncate">
              {settings.userLocation.name}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
            >
              {settings.theme === 'dark' ? (
                <svg className="w-4 h-4 text-[var(--gold-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <PdfExportButton />

            <button
              onClick={() => setSettingsOpen(true)}
              aria-label="Settings"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
            >
              <svg className="w-4 h-4 text-[var(--text-secondary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Month navigator */}
        <div className="flex items-center justify-between px-2 pb-2">
          <button
            onClick={() => goToMonth(-1)}
            aria-label="Previous month"
            className="w-11 h-11 flex items-center justify-center rounded-full text-[var(--text-secondary)] active:bg-[var(--bg-elevated)]"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button onClick={goToToday} className="text-center flex-1 min-w-0">
            <span
              className="block text-xl leading-tight text-[var(--text-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {monthTitle} <span className="text-[var(--text-muted)]">{view.year}</span>
            </span>
            {showHijri && hijriLabel && (
              <span className="block text-[11px] text-[var(--hijri)] truncate">{hijriLabel}</span>
            )}
          </button>

          <button
            onClick={() => goToMonth(1)}
            aria-label="Next month"
            className="w-11 h-11 flex items-center justify-center rounded-full text-[var(--text-secondary)] active:bg-[var(--bg-elevated)]"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-2 pb-3 min-h-0" id="calendar-export-root">
        {/* Weekday header */}
        <div className="grid grid-cols-7 gap-1 px-1 pb-1">
          {weekdayLabels.map(({ index, label }) => (
            <div
              key={index}
              className="text-center text-[10px] tracking-wider py-1"
              style={{ color: weekdayColor(index, settings.weekdayColors) }}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Month grid - rows stretch so the month fills a tall phone screen */}
        <div className="flex-1 grid grid-cols-7 gap-1 auto-rows-fr pb-2">
          {days.map((day) => (
            <button
              key={toISODateString(day.date)}
              onClick={() => setSelectedDay(day)}
              className={`relative rounded-xl flex flex-col items-center justify-center py-1.5 border transition-colors ${
                day.isToday
                  ? 'border-[var(--gold-primary)] bg-[var(--bg-elevated)]'
                  : 'border-transparent bg-[var(--bg-surface)]'
              } ${day.isCurrentMonth ? '' : 'opacity-35'}`}
            >
              <span
                className={`text-[17px] leading-none font-semibold ${
                  day.isToday ? 'text-[var(--gold-primary)]' : 'text-[var(--text-primary)]'
                }`}
              >
                {day.gregorian.day}
              </span>

              {showHijri && (
                <span className="text-[10px] leading-tight mt-0.5 text-[var(--hijri)]">
                  {gregorianToHijri(day.date, settings.hijriAdjustment).day}
                </span>
              )}

              {day.events.length > 0 && (
                <span
                  className="absolute bottom-1 flex gap-0.5"
                  aria-label={`${day.events.length} events`}
                >
                  {day.events.slice(0, 3).map((event) => (
                    <span
                      key={event.id}
                      className="w-1 h-1 rounded-full"
                      style={{ background: event.color || 'var(--gold-primary)' }}
                    />
                  ))}
                </span>
              )}

              {showPanchang && day.isToday && (
                <span className="absolute top-1 right-1 w-1 h-1 rounded-full bg-[var(--panchang)]" />
              )}
            </button>
          ))}
        </div>
      </main>

      {!isCurrentMonth && (
        <button
          onClick={goToToday}
          className="fixed bottom-6 right-4 z-50 px-4 py-3 rounded-full shadow-xl text-sm font-medium"
          style={{ background: 'var(--gold-primary)', color: 'var(--bg-deep)' }}
        >
          Today
        </button>
      )}

      {selectedDay && (
        <MobileDaySheet
          day={selectedDay}
          onClose={() => setSelectedDay(null)}
          onAddEvent={() => openEventModal(null)}
          onEditEvent={(event) => openEventModal(event)}
        />
      )}

      <EventModal
        isOpen={eventModalOpen}
        onClose={() => {
          setEventModalOpen(false);
          setEditingEvent(null);
        }}
        selectedDate={selectedDay?.date || null}
        editEvent={editingEvent}
      />

      {settingsOpen && (
        <div className="fixed inset-0 z-[80]">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSettingsOpen(false)} />
          <div
            className="absolute right-0 top-0 bottom-0 w-[94%] max-w-sm shadow-2xl"
            style={{ background: 'var(--bg-surface)' }}
          >
            <IntegratedSidebar
              mobile
              isOpen
              onToggle={() => setSettingsOpen(false)}
              selectedDay={selectedDay}
              onAddEvent={() => {
                setSettingsOpen(false);
                openEventModal(null);
              }}
              onEditEvent={(event) => {
                setSettingsOpen(false);
                openEventModal(event);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/** Weekend colours come from the user's weekday settings, defaulting to the theme. */
function weekdayColor(dayIndex: number, colors: {
  default: string;
  friday?: string;
  saturday?: string;
  sunday?: string;
}): string {
  if (dayIndex === 5 && colors.friday) return colors.friday;
  if (dayIndex === 6 && colors.saturday) return colors.saturday;
  if (dayIndex === 0 && colors.sunday) return colors.sunday;
  return colors.default;
}

// Everything the mobile surface needs is already imported above; the settings
// drawer is rendered here so the phone shell has no extra plumbing.
