import { WhenField } from './WhenField';
import { useState, type FormEvent } from 'react';
import type { Tracker } from '../types';
import { useEvents } from '../context/EventsContext';
import { useSettings } from '../context/SettingsContext';
import { Written } from '../designs/Written';
import { toISODateString } from '../utils/monthView';
import { readTracker, WHOLE_DATE } from '../utils/trackers';
import { ButtonGroup, Icon, Toggle } from './ui';

const EMOJI = ['🎂', '💍', '🎓', '💼', '🏠', '✈️', '👶', '🕌', '🛕', '⭐'];

/** Favourite dates: how long since, or how long until. */
export function Trackers({ today }: { today: Date }) {
  const { trackers } = useEvents(), { settings } = useSettings();
  const [open, setOpen] = useState<Tracker | 'new' | null>(null);
  if (open) return <TrackerForm key={open === 'new' ? 'new' : open.id} tracker={open === 'new' ? null : open} today={today} onClose={() => setOpen(null)} />;
  return (
    <div className="trackers">
      {trackers.length === 0 && <p className="quiet">Keep the dates that matter to you here: your age, an anniversary, or the days left until a trip.</p>}
      {trackers.map((t) => {
        const r = readTracker(t, today, settings);
        return (
          <button key={t.id} type="button" className="tracker" onClick={() => setOpen(t)}>
            <span className="tracker-count"><b>{r.value}</b><small>{r.unit}</small></span>
            <span className="min-w-0 flex-1">
              <strong>{t.emoji} {t.title}</strong>
              <span>{r.date ? <Written date={r.date} parts={WHOLE_DATE} /> : r.line}</span>
              {r.note && <small>{r.note}</small>}
              {r.part !== null && <i className="tracker-bar" aria-hidden><i style={{ width: `${Math.round(r.part * 100)}%` }} /></i>}
            </span>
          </button>
        );
      })}
      <button type="button" className="main-button w-full" onClick={() => setOpen('new')}>Add a tracker</button>
    </div>
  );
}

function TrackerForm({ tracker, today, onClose }: { tracker: Tracker | null; today: Date; onClose: () => void }) {
  const { saveTracker, deleteTracker } = useEvents();
  const [title, setTitle] = useState(tracker?.title ?? '');
  const [date, setDate] = useState(tracker?.date ?? toISODateString(today));
  const [kind, setKind] = useState<Tracker['kind']>(tracker?.kind ?? 'up');
  const [yearly, setYearly] = useState(tracker?.yearly ?? false);
  const [emoji, setEmoji] = useState(tracker?.emoji ?? '');
  const early = kind === 'up' && date > toISODateString(today);
  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date || early) return;
    saveTracker({ id: tracker?.id, title: title.trim(), date, kind, yearly: kind === 'down' && yearly, emoji: emoji || undefined });
    onClose();
  };
  return (
    <form className="tracker-form" onSubmit={save}>
      <div className="card-head"><h4>{tracker ? 'Change tracker' : 'New tracker'}</h4><button type="button" className="round" onClick={onClose} aria-label="Close" data-back><Icon name="close" size={20} /></button></div>
      <ButtonGroup options={['up', 'down'] as const} value={kind} onChange={setKind} labels={{ up: 'Time since', down: 'Days until' }} />
      <label><span className="form-label">Name</span><input className="field" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={kind === 'up' ? 'My age' : 'Trip to Goa'} required maxLength={60} /></label>
      <label><span className="form-label">{kind === 'up' ? 'Date it began' : 'Date'}</span><WhenField type="date" value={date} onValue={setDate} required /></label>
      {early && <p className="form-hint">That date has not come yet. Choose “Days until” to count down to it.</p>}
      {kind === 'down' && <Toggle checked={yearly} onChange={setYearly} label="Comes round every year" description="Starts again after each one" />}
      <div className="emoji-row" role="group" aria-label="Icon">
        {EMOJI.map((x) => <button key={x} type="button" aria-pressed={emoji === x} onClick={() => setEmoji(emoji === x ? '' : x)}>{x}</button>)}
      </div>
      <div className="flex gap-2">
        {tracker && <button type="button" className="plain-button" onClick={() => { if (window.confirm(`Delete “${tracker.title}”?`)) { deleteTracker(tracker.id); onClose(); } }}>Delete</button>}
        <button type="submit" className="main-button flex-1" disabled={early}>Save</button>
      </div>
    </form>
  );
}
