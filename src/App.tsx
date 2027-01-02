import { useEffect, useState } from 'react';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import { EventsProvider, useEvents } from './context/EventsContext';
import { CalendarGrid } from './components/Calendar/CalendarGrid';
import { useToday } from './components/Calendar/useMonth';
import { DayDetails } from './components/Day/DayDetails';
import { EventModal } from './components/Events/EventModal';
import { EventsView } from './components/Events/EventsView';
import { Sky } from './components/Sky';
import { PlaceQuestion } from './components/PlaceChooser';
import { SettingsView } from './components/Settings/SettingsView';
import type { SettingsPage } from './components/Settings/pages';
import { Icon } from './components/ui';
import { useAlertSync, useAskedDay } from './components/useAlerts';
import { setStatusIcons } from './native';
import { MobileCalendar } from './mobile/MobileCalendar';
import type { CalendarEvent } from './types';

type Panel = 'day' | 'events' | 'settings';
const PANELS: Record<Panel, string> = { day: 'Day', events: 'Events', settings: 'Settings' };

/** Large screens: the month, with one panel beside it that shows the day, events or settings. */
function CalendarApp() {
  const { settings, toggleTheme } = useSettings();
  const today = useToday();
  const [panel, setPanel] = useState<Panel | null>('day');
  const [page, setPage] = useState<SettingsPage | null>(null);
  const [date, setDate] = useState(today);
  const [event, setEvent] = useState<CalendarEvent | 'new' | null>(null);
  useEffect(() => setStatusIcons(settings.theme === 'light'), [settings.theme]);
  useAskedDay((d) => { setDate(d); setPanel('day'); });
  const showDay = (d: Date) => { setDate(new Date(d)); setPanel('day'); };

  return (
    <div className="h-screen flex flex-col relative z-10">
      <header className="top-bar no-print">
        <h1>Celestial Calendar</h1>
        <nav aria-label="Panels">
          {(Object.keys(PANELS) as Panel[]).map((p) => (
            <button key={p} type="button" aria-pressed={panel === p} onClick={() => { setPage(null); setPanel(panel === p && !(p === 'settings' && page) ? null : p); }}>
              <Icon name={p} size={18} />{PANELS[p]}
            </button>
          ))}
        </nav>
        <button type="button" className="round" onClick={toggleTheme} aria-label={settings.theme === 'dark' ? 'Use the light theme' : 'Use the dark theme'}>
          <Icon name={settings.theme === 'dark' ? 'light' : 'dark'} size={20} />
        </button>
      </header>
      <PlaceQuestion />
      <main className="flex flex-1 min-h-0">
        {panel && (
          <aside className="side-panel no-print" aria-label={PANELS[panel]}>
            {panel === 'day' && <DayDetails date={date} onAddEvent={() => setEvent('new')} onEditEvent={setEvent} onDay={showDay} />}
            {panel === 'events' && <EventsView today={today} onDay={showDay} onAdd={() => setEvent('new')} onEdit={setEvent} onHolidays={() => { setPanel('settings'); setPage('holidays'); }} />}
            {panel === 'settings' && <SettingsView page={page} onPage={setPage} />}
          </aside>
        )}
        <div className="flex-1 min-w-0 overflow-y-auto p-5">
          <div className="max-w-6xl mx-auto no-print wide-sky"><Sky date={date} settings={settings} onPlace={() => { setPanel('settings'); setPage('place'); }} short legend={panel !== 'day'} /></div>
          <div className="max-w-6xl mx-auto">
            <CalendarGrid onDaySelect={showDay} selectedDate={date} onCalendars={() => { setPanel('settings'); setPage(null); }} />
          </div>
        </div>
      </main>
      <EventModal isOpen={event !== null} onClose={() => setEvent(null)} selectedDate={date} editEvent={event === 'new' ? null : event} />
    </div>
  );
}

/** Below this width the phone layout, with its tabs along the bottom, is the better fit. */
function useIsPhone(): boolean {
  const query = '(max-width: 1023px)';
  const [isPhone, setIsPhone] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setIsPhone(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isPhone;
}

function Root() {
  useAlertSync();
  return <>{useIsPhone() ? <MobileCalendar /> : <CalendarApp />}<Notice /></>;
}

/** What did not work, said once and put away with a tap. */
function Notice() {
  const { notice, hush } = useEvents();
  useEffect(() => { if (!notice) return; const t = setTimeout(hush, 9000); return () => clearTimeout(t); }, [notice, hush]);
  return notice ? <button type="button" className="app-notice" role="status" onClick={hush}>{notice}</button> : null;
}

export default function App() {
  return (
    <SettingsProvider>
      <EventsProvider>
        <Root />
      </EventsProvider>
    </SettingsProvider>
  );
}
