import { WhenField } from '../WhenField';
import { DaySlider } from '../../designs/EventParts';
import { allowAlerts } from '../../native';
import { clockText, LEADS } from '../../utils/alerts';
import { ButtonGroup, Icon } from '../ui';
import { useAlertStatus } from '../useAlerts';

/** When an event is, and how and when to be told about it. */
export function AlertFields({ day, already, time, alerts, ring, onTime, onAlerts, onRing }: {
  /** Given on a phone, where the time is also set on the light of that day. */ day?: Date; /** Google Calendar has an alert of its own for it. */ already?: boolean; time: string; alerts: number[]; ring: boolean; onTime: (t: string) => void; onAlerts: (a: number[]) => void; onRing: (r: boolean) => void;
}) {
  const status = useAlertStatus();
  const leads = LEADS.filter((l) => time || l.allDay), on = alerts.filter((a) => leads.some((l) => l.minutes === a));
  const toggle = (m: number) => {
    onAlerts(on.includes(m) ? on.filter((a) => a !== m) : [...on, m]);
    if (!on.includes(m) && status && !status.notify) allowAlerts('notify');
  };
  return (
    <div className="alert-fields">
      <div className="time-part">
        <label className="form-label" htmlFor="event-time">Time</label>
        <div className="time-row">
          <WhenField id="event-time" type="time" value={time} onValue={onTime} />
          {time ? <button type="button" className="soft-button" onClick={() => onTime('')}>All day</button> : <span>All day</span>}
        </div>
        {day && <DaySlider day={day} time={time} onTime={onTime} />}
      </div>
      <div className="alert-rest">
      <div role="group" aria-label="Alert me">
        <p className="form-label">Alert me</p>
        <div className="lead-choices">
          {leads.map((l) => <button key={l.minutes} type="button" aria-pressed={on.includes(l.minutes)} onClick={() => toggle(l.minutes)}>{on.includes(l.minutes) && <Icon name="tick" size={14} />}{time ? l.timed : l.allDay}</button>)}
        </div>
      </div>
      {already && <p className="form-hint">Google Calendar alerts you for this event too.</p>}
      {on.length > 0 && (<>
        <ButtonGroup options={['notice', 'alarm'] as const} value={ring ? 'alarm' : 'notice'} onChange={(v) => onRing(v === 'alarm')} labels={{ notice: 'Notification', alarm: 'Alarm' }} />
        <p className="form-hint">{ring ? 'Rings with a full screen until you stop it.' : 'One sound and a notification.'}{!time && ` Comes at ${clockText('09:00')}.`}</p>
        {status && (!status.notify || !status.exact || (ring && !status.full)) && (
          <button type="button" className="allow-note" onClick={() => allowAlerts(!status.notify ? 'notify' : !status.exact ? 'exact' : 'full')}>
            {!status.notify ? 'Notifications are off for this app. Tap to allow them.' : !status.exact ? 'Alerts can come late. Tap to allow exact times.' : 'Tap to let alarms fill the locked screen.'}
          </button>
        )}
      </>)}
      </div>
    </div>
  );
}
