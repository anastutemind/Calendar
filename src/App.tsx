import { useEffect } from 'react';
import { SettingsProvider } from './context/SettingsContext';
import { EventsProvider, useEvents } from './context/EventsContext';
import { useAlertSync } from './components/useAlerts';
import { MobileCalendar } from './mobile/MobileCalendar';

function Root() {
  useAlertSync();
  return <><MobileCalendar /><Notice /></>;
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
