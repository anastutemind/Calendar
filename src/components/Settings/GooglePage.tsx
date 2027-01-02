import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useEvents } from '../../context/EventsContext';
import { HERE } from '../../context/useGoogle';
import { Ask, Dot, Seats, Twins, type Seat } from '../../designs/SyncParts';
import { allowCalendar, calendarAllowed, openCalendar } from '../../native';
import { accountOf, type Shelf } from '../../utils/google';
import { Icon } from '../ui';
import type { IconName } from '../ui/Icon';

const Say = ({ icon, children }: { icon: IconName; children: ReactNode }) => <li><Icon name={icon} size={21} /><span>{children}</span></li>;
const count = (n: number) => (n === 1 ? '1 event' : `${n} events`);

/** The calendars of each account, with a switch for each. */
function Shelves({ shelves, shown, onChange }: { shelves: Shelf[]; shown: string[]; onChange: (shown: string[]) => void }) {
  return [...new Set(shelves.map((s) => s.account))].map((account) => (
    <section key={account} className="sync-account">
      <h4>{account}</h4>
      <div className="sync-card">
        {shelves.filter((s) => s.account === account).map((s, i) => (
          <label key={s.key} className="toggle"><Dot color={s.color} seed={i * 3 + 1} /><span className="min-w-0 flex-1"><span className="form-label">{s.name}</span>{s.about && <span className="form-hint">{s.about}</span>}</span>
            <input type="checkbox" role="switch" checked={shown.includes(s.key)} onChange={(e) => onChange(e.target.checked ? [...shown, s.key] : shown.filter((k) => k !== s.key))} aria-label={s.name} /><i aria-hidden /></label>
        ))}
      </div>
    </section>
  ));
}
/** Where new events can go, given the calendars on show. */
function seatsFor(shelves: Shelf[], shown: string[]): Seat[] {
  const open = shelves.filter((s) => s.write && shown.includes(s.key)), all = open.map((s) => s.account);
  return [...open.map((s) => ({ id: s.key, name: s.name, sub: accountOf(s.account, all), color: s.color })), { id: HERE, name: 'This app', sub: 'Not synced' }];
}
const Alerting = () => <section className="sync-note"><Icon name="bell" size={21} /><p><b>One alert for each event</b><span>This app alerts you for events made here, and Google Calendar for the others.</span></p></section>;

export function GooglePage() {
  const { google } = useEvents(), { sync, allowed, load } = google;
  // The calendars of the phone are read while this page is open, also before anything is turned on.
  useEffect(() => {
    if (allowed) void load();
    const again = () => { if (calendarAllowed()) void load(); };
    window.addEventListener('app-shown', again); return () => window.removeEventListener('app-shown', again);
  }, [allowed, load]);
  return sync.on && allowed ? <On /> : <Start />;
}

function Start() {
  const { google: { sync, shelves, allowed, setAllowed, here, begin, send } } = useEvents();
  const [step, setStep] = useState<'start' | 'calendars' | 'events'>('start'), [shut, setShut] = useState(false), [said, setSaid] = useState(false), [busy, setBusy] = useState(false);
  const [chosen, setChosen] = useState<string[] | null>(null), [where, setWhere] = useState<string | null>(null), [old, setOld] = useState('keep');
  const shown = chosen ?? shelves.filter((s) => s.first).map((s) => s.key), seats = seatsFor(shelves, shown), to = seats.find((s) => s.id === where)?.id ?? shelves.find((s) => s.main && s.write && shown.includes(s.key))?.key ?? seats[0].id, goal = seats.find((s) => s.id === to)!;
  const turnOn = async () => {
    if (shut) { openCalendar('settings'); return; }
    let may = calendarAllowed();
    if (!may) { const told = await allowCalendar(); may = told.allowed; setShut(told.shut); setSaid(!may); }
    setAllowed(may); if (may && !sync.on) setStep('calendars');
  };
  // Each step is read from its top, however far the one before it was scrolled.
  const page = useRef<HTMLDivElement>(null);
  const go = (s: typeof step) => { setStep(s); for (let e = page.current?.parentElement; e; e = e.parentElement) if (e.scrollTop) e.scrollTop = 0; };
  const start = async () => {
    setBusy(true);
    await begin({ shown, to });
    if (old === 'move' && to !== HERE) await send(here, to);
  };

  if (step === 'start' || !allowed) return (
    <div className="sync-page sync-start" ref={page}>
      <Twins />
      <h3 className="sync-lead">{sync.on ? 'Your calendar needs to be allowed again' : 'Your events, the same in both'}</h3>
      <ul className="sync-says">
        <Say icon="account">Uses the Google account already on this phone</Say>
        <Say icon="sync">Add, change or delete in either app, and the other follows</Say>
        <Say icon="lock">Your events go to Google Calendar only if you choose it</Say>
      </ul>
      {said && !allowed && <p className="sync-stop" role="status">{shut ? 'Android no longer asks. Allow “Calendar” under Permissions in the settings of this app.' : 'Without this the app cannot see your Google calendars. Your events stay in this app.'}</p>}
      <button type="button" className="sync-go" onClick={() => void turnOn()}>{shut && !allowed ? 'Open settings' : sync.on ? 'Allow' : 'Turn on'}</button>
    </div>
  );
  if (!shelves.length) return (
    <div className="sync-page sync-none" ref={page}>
      <h3 className="sync-lead">No Google calendar on this phone yet</h3>
      <p className="sync-text">Add your Google account in the settings of the phone, then come back here. Its calendars can take a minute to arrive.</p>
      <button type="button" className="sync-go" onClick={() => openCalendar('account')}>Add a Google account</button>
      <button type="button" className="sync-back" data-back onClick={() => go('start')}>Back</button>
    </div>
  );
  if (step === 'calendars') return (
    <div className="sync-page sync-pick" ref={page}>
      <h3 className="sync-lead">Which calendars should show here?</h3>
      <div className="sync-half"><Shelves shelves={shelves} shown={shown} onChange={setChosen} /></div>
      <button type="button" className="sync-go" disabled={!shown.length} onClick={() => go('events')}>Next</button>
      <button type="button" className="sync-back" data-back onClick={() => go('start')}>Back</button>
    </div>
  );
  return (
    <div className="sync-page sync-last" ref={page}>
      <div className="sync-half"><section><h3>Save new events in</h3><Seats label="Save new events in" options={seats} value={to} onChange={setWhere} /><p className="form-hint">You can choose again on each event.</p></section>
      {here.length > 0 && to !== HERE && <section><h3>{here.length === 1 ? 'The event you already have' : `The ${here.length} events you already have`}</h3>
        <Seats one label="The events you already have" options={[{ id: 'keep', name: 'Keep in this app' }, { id: 'move', name: `Move to ${goal.name}, in Google`, color: goal.color }]} value={old} onChange={setOld} /></section>}</div>
      <div className="sync-half"><Alerting />
      <button type="button" className="sync-go" disabled={busy} onClick={() => void start()}>{busy ? 'One moment' : 'Start syncing'}</button>
      <button type="button" className="sync-back" data-back disabled={busy} onClick={() => go('calendars')}>Back</button></div>
    </div>
  );
}

/** The same page once it is on. */
function On() {
  const { google: { sync, setSync, shelves, here, send, stop } } = useEvents(), [asking, setAsking] = useState<'stop' | 'move' | null>(null), [busy, setBusy] = useState(false);
  const seats = seatsFor(shelves, sync.shown), to = seats.find((s) => s.id === sync.to) ?? seats.at(-1)!;
  const move = async () => { setBusy(true); await send(here, to.id); setBusy(false); };
  return (
    <div className="sync-page sync-on">
      <div className="sync-half"><h3 className="sync-lead">Shown in this app</h3>
        <Shelves shelves={shelves} shown={sync.shown} onChange={(shown) => setSync((s) => ({ ...s, shown }))} /></div>
      <div className="sync-half"><section><h3>Save new events in</h3><Seats label="Save new events in" options={seats} value={to.id} onChange={(id) => setSync((s) => ({ ...s, to: id }))} /></section>
      {here.length > 0 && <section><h3>{count(here.length)} only in this app</h3>
        {to.id === HERE ? <p className="form-hint">To move them to Google, first choose a Google calendar above.</p> : <button type="button" className="sync-move" disabled={busy} onClick={() => setAsking('move')}>{busy ? 'Moving them' : `Move to ${to.name}, in Google`}</button>}</section>}
      <Alerting />
      <button type="button" className="reset" onClick={() => setAsking('stop')}>Stop syncing</button></div>
      {asking === 'move' && <Ask title={`Move ${count(here.length)} to ${to.name}?`} text="They will be in Google Calendar and still show here." onClose={() => setAsking(null)} options={[{ label: 'Move', pick: () => void move() }]} />}
      {asking === 'stop' && <Ask title="Stop syncing?" text="Google Calendar keeps everything. The events you made in this app can stay here as well." onClose={() => setAsking(null)}
        options={[{ label: 'Stop, and keep mine here', pick: () => void stop(true) }, { label: 'Stop, and take them off this app', bad: true, pick: () => void stop(false) }]} />}
    </div>
  );
}
