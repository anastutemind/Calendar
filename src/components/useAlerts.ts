import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useEvents } from '../context/EventsContext';
import { useSettings } from '../context/SettingsContext';
import { alertStatus, isNativeApp, setAlerts, setWidgets, startDate, startPage } from '../native';
import { dueAlerts } from '../utils/alerts';
import { parseISODateString } from '../utils/monthView';
import { widgetData } from '../utils/widgetData';

/** Keeps the phone's list of alerts in step with the events and with how the calendars are set. */
export function useAlertSync() {
  const { events } = useEvents(), { settings } = useSettings();
  const [turn, setTurn] = useState(0);
  // Looked at again each time the app is opened, so the list never runs out.
  useEffect(() => { const again = () => setTurn((t) => t + 1); window.addEventListener('app-shown', again); return () => window.removeEventListener('app-shown', again); }, []);
  useEffect(() => {
    if (!isNativeApp()) return;
    const wait = setTimeout(() => setAlerts(JSON.stringify(dueAlerts(events, new Date(), settings))), 250);
    return () => clearTimeout(wait);
  }, [events, settings, turn]);
  useEffect(() => {
    if (!isNativeApp()) return;
    // Two hundred days of sun and moon take a moment, so they wait until the page is at rest.
    const wait = setTimeout(() => setWidgets(JSON.stringify(widgetData(new Date(), events, settings))), 1500);
    return () => clearTimeout(wait);
  }, [events, settings, turn]);
}

const listen = (tell: () => void) => { window.addEventListener('app-shown', tell); return () => window.removeEventListener('app-shown', tell); };
const fallback = '{"notify":true,"exact":true,"full":true}';

/** What Android allows at the moment. Null outside the app, where there are no alerts. */
export function useAlertStatus(): { notify: boolean; exact: boolean; full: boolean } | null {
  const text = useSyncExternalStore(listen, () => alertStatus() ?? fallback);
  return isNativeApp() ? JSON.parse(text) : null;
}

/** Runs for what the phone asked the app to open, whether that started the app or found it open. */
function useAsked(read: () => string | null, open: (what: string) => void) {
  const latest = useRef(open);
  useEffect(() => { latest.current = open; });
  useEffect(() => {
    const look = () => { const what = read(); if (what) latest.current(what); };
    look();
    window.addEventListener('app-shown', look);
    return () => window.removeEventListener('app-shown', look);
  }, [read]);
}

/** The day of a notification that was tapped. */
export const useAskedDay = (open: (d: Date) => void) => useAsked(startDate, (day) => open(parseISODateString(day)));
/** An action chosen by a long press on the app's icon. */
export const useAskedPage = (open: (page: string) => void) => useAsked(startPage, open);
