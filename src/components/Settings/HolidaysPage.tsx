import { useState, type FormEvent } from 'react';
import { useEvents } from '../../context/EventsContext';
import { parseISODateString, toISODateString } from '../../utils/monthView';
import { readHolidays, type HolidayLine } from '../../utils/holidays';
import { Icon, Toggle } from '../ui';

/** Your own days off, such as a state government's list. Their numbers are red on the grid. */
export function HolidaysPage() {
  const { events, addEvents, deleteEvent } = useEvents();
  const now = new Date(), [title, setTitle] = useState(''), [date, setDate] = useState(toISODateString(now));
  const [yearly, setYearly] = useState(false), [text, setText] = useState(''), [year, setYear] = useState(now.getMonth() > 9 ? now.getFullYear() + 1 : now.getFullYear());
  const [said, setSaid] = useState('');
  const mine = events.filter((e) => e.holiday).sort((a, b) => a.date.localeCompare(b.date));
  const { found, missed } = readHolidays(text, year);
  const add = (list: HolidayLine[]) => {
    const known = new Set(mine.map((e) => `${e.date}|${e.title.toLowerCase()}`));
    const fresh = list.filter((h) => { const k = `${h.date}|${h.title.toLowerCase()}`; return !known.has(k) && !!known.add(k); });
    addEvents(fresh.map((h) => ({ ...h, holiday: true, color: '#d9545c', recurring: yearly ? 'yearly' as const : 'none' as const, calendarType: 'gregorian' as const })));
    setSaid(`${fresh.length} added${fresh.length < list.length ? `, ${list.length - fresh.length} already there` : ''}`);
  };
  const one = (e: FormEvent) => { e.preventDefault(); if (!title.trim() || !date) return; add([{ title: title.trim(), date }]); setTitle(''); };
  return (<>
    <form className="settings-card holiday-form" onSubmit={one}>
      <p className="form-label">Add one holiday</p>
      <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Goa Liberation Day" aria-label="Name of the holiday" maxLength={80} />
      <input className="field" type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Date of the holiday" />
      <Toggle checked={yearly} onChange={setYearly} label="Same date every year" description="Leave off for Eid, Diwali and others that move" />
      <button type="submit" className="main-button" disabled={!title.trim() || !date}>Add holiday</button>
    </form>
    <div className="settings-card holiday-form">
      <p className="form-label">Paste a whole list</p>
      <p className="form-hint">One holiday to a line, with its date, such as “26 Jan Republic Day” or “19/12/2027 Goa Liberation Day”.</p>
      <textarea className="field" rows={5} value={text} onChange={(e) => { setText(e.target.value); setSaid(''); }} aria-label="List of holidays" placeholder={'26 Jan Republic Day\n19 Dec Goa Liberation Day'} />
      <label className="flex items-center gap-3"><span className="form-hint flex-1">Year, for lines that leave it out</span>
        <input className="field !w-24" type="number" value={year} min={1900} max={2200} onChange={(e) => setYear(Number(e.target.value))} /></label>
      {found.length > 0 && <ul className="holiday-found">{found.map((h, i) => <li key={i}><b>{parseISODateString(h.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</b> {h.title}</li>)}</ul>}
      {missed.length > 0 && <p className="form-hint">No date and name found in: {missed.join('; ')}</p>}
      <button type="button" className="main-button" disabled={!found.length} onClick={() => { add(found); setText(''); }}>{found.length ? `Add ${found.length} holiday${found.length === 1 ? '' : 's'}` : 'Add holidays'}</button>
      {said && <p className="form-hint" role="status">{said}</p>}
    </div>
    {mine.length > 0 && (
      <div className="settings-list">
        {mine.map((e) => (
          <div key={e.id} className="holiday-row">
            <span className="min-w-0 flex-1"><b>{e.title}</b><small>{parseISODateString(e.date).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}{e.recurring === 'yearly' && ', every year'}</small></span>
            <button type="button" className="round" aria-label={`Remove ${e.title}`} onClick={() => { if (window.confirm(`Remove ${e.title}?`)) deleteEvent(e.id); }}><Icon name="close" size={18} /></button>
          </div>
        ))}
      </div>
    )}
  </>);
}
