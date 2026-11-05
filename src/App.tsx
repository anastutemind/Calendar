import { useEffect, useState } from 'react';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import { EventsProvider } from './context/EventsContext';
import { CalendarGrid } from './components/Calendar/CalendarGrid';
import { EventModal } from './components/Events/EventModal';
import { DayEventsPanel } from './components/Events/DayEventsPanel';
import { IntegratedSidebar } from './components/Sidebar';
import { PdfExportButton } from './components/PdfExport';
import { MobileCalendar } from './mobile/MobileCalendar';
import { DayData, CalendarEvent, CalendarType } from './types';

function CalendarApp() {
  const { settings, toggleCalendar, toggleTheme } = useSettings();
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<DayData | null>(null);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [showDayPanel, setShowDayPanel] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 1024,
  );
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);

  const handleDaySelect = (day: DayData) => {
    setSelectedDay(day);
    setShowDayPanel(true);
  };

  const handleAddEvent = () => {
    setEditingEvent(null);
    setIsEventModalOpen(true);
  };

  const handleEditEvent = (event: CalendarEvent) => {
    setEditingEvent(event);
    setIsEventModalOpen(true);
  };

  const handleCloseEventModal = () => {
    setIsEventModalOpen(false);
    setEditingEvent(null);
  };

  const handleCalendarTagClick = (calendar: CalendarType) => {
    // Always toggle the calendar - the toggleCalendar function handles the logic
    toggleCalendar(calendar);
  };

  const isCalendarEnabled = (calendar: CalendarType) => {
    return settings.enabledCalendars.includes(calendar);
  };

  return (
    <div className="min-h-screen relative z-10">
      {/* Header */}
      <header className="no-print sticky top-0 z-40 glass-card mx-4 mt-4 rounded-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Logo/Brand */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--gold-light)] to-[var(--gold-primary)] flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-[var(--bg-deep)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Celestial Calendar
                </h1>
                <p className="text-xs text-[var(--text-muted)] hidden sm:block">
                  Multi-Calendar System
                </p>
              </div>
            </div>
          </div>

          {/* Calendar Type Tags - Clickable */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => handleCalendarTagClick('gregorian')}
              className={`calendar-tag gregorian cursor-pointer transition-all ${
                !isCalendarEnabled('gregorian') ? 'opacity-40 grayscale' : ''
              }`}
              title={isCalendarEnabled('gregorian') ? 'Click to hide Gregorian' : 'Click to show Gregorian'}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
              Gregorian
            </button>
            <button
              onClick={() => handleCalendarTagClick('hijri')}
              className={`calendar-tag hijri cursor-pointer transition-all ${
                !isCalendarEnabled('hijri') ? 'opacity-40 grayscale' : ''
              }`}
              title={isCalendarEnabled('hijri') ? 'Click to hide Hijri' : 'Click to show Hijri'}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
              Hijri
            </button>
            <button
              onClick={() => handleCalendarTagClick('panchang')}
              className={`calendar-tag panchang cursor-pointer transition-all ${
                !isCalendarEnabled('panchang') ? 'opacity-40 grayscale' : ''
              }`}
              title={isCalendarEnabled('panchang') ? 'Click to hide Panchang' : 'Click to show Panchang'}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
              Panchang
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Mobile settings drawer - the sidebar column is desktop-only */}
            <button
              onClick={() => setMobileSettingsOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)]"
              title="Settings"
            >
              <svg className="w-5 h-5 text-[var(--text-secondary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--bg-glass)] hover:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] transition-all"
              title={settings.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {settings.theme === 'dark' ? (
                <svg className="w-5 h-5 text-[var(--gold-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <PdfExportButton />
          </div>
        </div>
      </header>

      {/* Main Content - Full width layout with sidebar at edge */}
      <main className="flex">
        {/* Integrated Sidebar - Fixed to left edge */}
        <IntegratedSidebar
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          selectedDay={selectedDay}
          onAddEvent={handleAddEvent}
          onEditEvent={handleEditEvent}
        />

        {/* Calendar Grid - Takes remaining space */}
        <div className="flex-1 p-4 pt-6 animate-fade-in min-w-0">
          <div className="max-w-5xl mx-auto" id="calendar-export-root">
            <CalendarGrid
              onDaySelect={handleDaySelect}
              selectedDate={selectedDay?.date || null}
            />
          </div>
        </div>

        {/* Day Events Panel - Mobile (Modal) */}
        {showDayPanel && (
          <div className="lg:hidden modal-overlay" onClick={() => setShowDayPanel(false)}>
            <div
              className="absolute bottom-0 left-0 right-0 modal-content rounded-t-3xl rounded-b-none max-h-[75vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-[var(--bg-surface)] p-3 flex justify-center rounded-t-3xl">
                <div className="w-12 h-1 bg-[var(--border-accent)] rounded-full" />
              </div>
              <div className="px-5 pb-6">
                <DayEventsPanel
                  day={selectedDay}
                  onAddEvent={handleAddEvent}
                  onEditEvent={handleEditEvent}
                  onClose={() => setShowDayPanel(false)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Footer for print */}
        <div className="hidden print:block mt-4 text-xs text-center opacity-50">
          Generated with Celestial Calendar
        </div>
      </main>

      {/* Event Modal */}
      <EventModal
        isOpen={isEventModalOpen}
        onClose={handleCloseEventModal}
        selectedDate={selectedDay?.date || null}
        editEvent={editingEvent}
      />

      {/* Settings drawer for phones - the sidebar column itself is desktop-only */}
      {mobileSettingsOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileSettingsOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[92%] max-w-sm shadow-2xl">
            <IntegratedSidebar
              mobile
              isOpen
              onToggle={() => setMobileSettingsOpen(false)}
              selectedDay={selectedDay}
              onAddEvent={() => {
                setMobileSettingsOpen(false);
                handleAddEvent();
              }}
              onEditEvent={(event) => {
                setMobileSettingsOpen(false);
                handleEditEvent(event);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/** Phone-width shell: a thumb-sized month grid instead of the desktop layout. */
function useIsPhone(): boolean {
  const query = '(max-width: 899px)';
  const [isPhone, setIsPhone] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (event: MediaQueryListEvent) => setIsPhone(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return isPhone;
}

function Root() {
  const isPhone = useIsPhone();
  return isPhone ? <MobileCalendar /> : <CalendarApp />;
}

function App() {
  return (
    <SettingsProvider>
      <EventsProvider>
        <Root />
      </EventsProvider>
    </SettingsProvider>
  );
}

export default App;
