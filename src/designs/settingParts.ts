import { useEffect, useMemo, useState } from 'react';
import { useAlertStatus } from '../components/useAlerts';
import { useTryAlert } from '../components/useTryAlert';
import type { IconName } from '../components/ui';
import { feel } from './sound';
import { roomNow } from './room';
import { useBeside } from './beside';

/* What the Location, Event alerts and holidays pages of all designs have in common. */

/** As large as the page has room for. */
export function useRoom(most: number, tall: number) {
  const room = () => Math.round(Math.min(most, roomNow().page - 72, window.innerHeight * tall));
  const [size, setSize] = useState(room);
  useEffect(() => { const look = () => setSize(room()); window.addEventListener('resize', look); return () => window.removeEventListener('resize', look); });
  return size;
}
/** The same for the picture of a page that has its words beside it on a screen that lies on its side: as tall as what is under the page's name, and never more than its share of the width. */
export function useBig(most: number, tall: number) {
  const size = useRoom(most, tall), side = useBeside();
  return side ? Math.round(Math.min(most, side.two ? (side.page - 2 * side.edge - 32) * 0.456 : side.page * 0.34, side.tall - HEAD - side.foot - 30)) : size;
}
/** How high the line with a page's name is on a screen that lies on its side, and what is left free under a page. */
export const HEAD = 48, UNDER = 18;
/** How wide and tall the page is. */
export function usePage() {
  const now = () => ({ width: roomNow().page, height: window.innerHeight }), [page, setPage] = useState(now);
  useEffect(() => { const look = () => setPage(now()); window.addEventListener('resize', look); return () => window.removeEventListener('resize', look); }, []);
  return page;
}

/** The size in which a name just fills its line, between the least and the most it may have. Below the least it goes on over two lines. */
export function useFit(text: string, font: string, width: number, most: number, least: number, spacing = 0) {
  const [loaded, setLoaded] = useState(0);
  useEffect(() => { let on = true; void document.fonts?.load(font.replace('$', '40px'), text).then(() => { if (on) setLoaded((n) => n + 1); }).catch(() => undefined); return () => { on = false; }; }, [font, text]);
  return useMemo(() => {
    const c = document.createElement('canvas').getContext('2d'); if (!c || loaded < 0) return least;
    c.font = font.replace('$', '100px');
    const wide = (t: string) => c.measureText(t).width / 100 + spacing * t.length, whole = width / wide(text), word = Math.min(...text.split(' ').map((t) => width / wide(t)));
    return Math.floor(whole >= least ? Math.min(most, whole) : Math.min(least, word));
  }, [text, font, width, most, least, spacing, loaded]);
}

export type Need = 'notify' | 'exact' | 'full';
export const ALLOW: { key: Need; icon: IconName; name: string; without: string }[] = [
  { key: 'notify', icon: 'bell', name: 'Notifications', without: 'Without notifications, no event can alert you.' },
  { key: 'exact', icon: 'clock', name: 'On the minute', without: 'Without the exact minute, alerts can come a little late.' },
  { key: 'full', icon: 'screen', name: 'Fill the screen', without: 'Without the full screen, an alarm shows only a small banner.' },
];

/** Trying an alert, and what the phone allows. */
export function useAlertScene() {
  const phone = useAlertStatus(), status = phone ?? { notify: true, exact: true, full: true };
  const { tried, attempt } = useTryAlert(status.notify), [ring, set] = useState<'notice' | 'alarm'>('notice'), on = status.notify, left = tried?.left ?? 0;
  return {
    phone: !!phone, status, on, left, ring, setRing: (r: 'notice' | 'alarm') => { feel(); set(r); }, tap: () => { feel(); attempt(ring === 'alarm'); },
    words: !on ? 'Tap to allow' : left > 0 ? `In ${left}` : 'Tap to try',
    lock: !phone ? 'Alerts work in the Android app. Here you can still set them.' : left > 0 && tried?.ring ? 'Lock your phone now to see it fill the screen.' : '',
    off: ALLOW.filter((a) => !status[a.key]).map((a) => a.without).join(' '),
  };
}
