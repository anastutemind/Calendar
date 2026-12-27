import { useState } from 'react';
import { allowAlerts, tryAlert } from '../../native';
import { useAlertStatus } from '../useAlerts';

/** What Android allows, in plain words, and a way to hear and see an alert before relying on it. */
export function AlertsPage() {
  const status = useAlertStatus();
  const [tried, setTried] = useState<'none' | 'notice' | 'alarm'>('none');
  if (!status) return <div className="settings-card"><p className="form-hint">Alerts work in the Android app. Here you can still set them, and they stay with your events.</p></div>;
  const rows = [
    { key: 'notify' as const, ok: status.notify, name: 'Notifications', off: 'Off, so no event can alert you' },
    { key: 'exact' as const, ok: status.exact, name: 'On the exact minute', off: 'Off, so alerts can come some minutes late' },
    { key: 'full' as const, ok: status.full, name: 'Alarms fill the locked screen', off: 'Off, so an alarm rings with a small banner only' },
  ];
  const attempt = (ring: boolean) => {
    if (!status.notify) { allowAlerts('notify'); return; }
    tryAlert(JSON.stringify({ id: ring ? 'try-alarm' : 'try-notice', at: '', title: ring ? 'This is an alarm' : 'This is a notification', text: 'Your events will look like this', note: '', emoji: '', date: '', ring }));
    setTried(ring ? 'alarm' : 'notice');
  };
  return (<>
    <div className="settings-card">
      <p className="form-hint">Set alerts on each event, when you add or edit it. An event without a time alerts you at 9:00 AM.</p>
      <ul className="allow-list">
        {rows.map((r) => (
          <li key={r.key}>
            <span><b>{r.name}</b><small>{r.ok ? 'Allowed' : r.off}</small></span>
            {!r.ok && <button type="button" className="soft-button" onClick={() => allowAlerts(r.key)}>Allow</button>}
          </li>
        ))}
      </ul>
    </div>
    <div className="settings-card">
      <p className="form-label">Try one</p>
      <div className="try-alerts">
        <button type="button" className="soft-button" onClick={() => attempt(false)}>Notification</button>
        <button type="button" className="soft-button" onClick={() => attempt(true)}>Alarm</button>
      </div>
      {tried !== 'none' && <p className="form-hint" role="status">{tried === 'alarm' ? 'Lock your phone now. It rings in 5 seconds.' : 'It arrives in 5 seconds.'}</p>}
    </div>
  </>);
}
