import { useEffect, useState } from 'react';
import { allowAlerts, tryAlert } from '../native';

/** How long after the tap the sample comes, in seconds. */
const WAIT = 5;

/** Sends the phone a sample notification or alarm, and counts down to it. Where the phone does not allow any, it is asked first. */
export function useTryAlert(allowed: boolean) {
  const [tried, setTried] = useState<{ ring: boolean; left: number } | null>(null), left = tried?.left ?? 0;
  useEffect(() => { if (left <= 0) return; const t = setTimeout(() => setTried((was) => was && { ...was, left: was.left - 1 }), 1000); return () => clearTimeout(t); }, [left, tried]);
  const attempt = (ring: boolean) => {
    if (!allowed) { allowAlerts('notify'); return; }
    tryAlert(JSON.stringify({ id: ring ? 'try-alarm' : 'try-notice', at: '', title: ring ? 'This is an alarm' : 'This is a notification', text: 'Your events will look like this', note: '', emoji: '', date: '', ring }));
    setTried({ ring, left: WAIT });
  };
  return { tried, attempt };
}
