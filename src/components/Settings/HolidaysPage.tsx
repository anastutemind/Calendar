import { useState, type FormEvent } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useEvents } from '../../context/EventsContext';
import { parseISODateString, toISODateString } from '../../utils/monthView';
import { planImport, readHolidays, type HolidayLine } from '../../utils/holidays';
import { Icon, Toggle } from '../ui';

/** Your own days off, such as a state government's list. Their numbers are red on the grid. */
export function HolidaysPage() {
  const { events, addEvents, updateEvent, deleteEvent, deleteEvents } = useEvents();
  const now = new Date(), [title, setTitle] = useState(''), [date, setDate] = useState(toISODateString(now));
  const [yearly, setYearly] = useState(false), [text, setText] = useState(''), [year, setYear] = useState(now.getMonth() > 9 ? now.getFullYear() + 1 : now.getFullYear());
  const [said, setSaid] = useState('');
  const mine = events.filter((e) => e.holiday).sort((a, b) => a.date.localeCompare(b.date));
  const { found, missed } = readHolidays(text, year);
  const [list, setList] = useLocalStorage('calendar-holiday-list', 'Goa holidays');
  // Holidays without a list come last, under no name.
  const names = [...new Set(mine.map((e) => e.list ?? ''))].sort((a, b) => (a && b ? a.localeCompare(b) : a ? -1 : 1));
  const save = (lines: HolidayLine[], more: { list?: string; recurring: 'yearly' | 'none' }) => {
    const { fresh, join, same } = planImport(lines, mine, more.list ?? '');
    addEvents(fresh.map((h) => ({ ...h, ...more, holiday: true, color: '#d9545c', calendarType: 'gregorian' as const })));
    for (const { id, line } of join) updateEvent(id, { list: more.list, ...(line.description && { description: line.description }) });
    setSaid([`${fresh.length} added`, join.length && `${join.length} moved into this list`, same && `${same} already there`].filter(Boolean).join(', '));
  };
  const one = (e: FormEvent) => { e.preventDefault(); if (!title.trim() || !date) return; save([{ title: title.trim(), date }], { recurring: yearly ? 'yearly' : 'none' }); setTitle(''); };
  // Pasted dates belong to one year, so they never repeat: Eid and Diwali move.
  const paste = () => { save(found, { list: list.trim() || undefined, recurring: 'none' }); setText(''); };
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
      <p className="form-hint">Paste a CSV with the columns date, name, type and note, or write one holiday to a line, such as “26 Jan Republic Day”.</p>
      <textarea className="field" rows={5} value={text} onChange={(e) => { setText(e.target.value); setSaid(''); }} aria-label="List of holidays" placeholder={'date,name,type,note\n2027-12-19,Goa Liberation Day,Public,'} />
      <label className="grid gap-1"><span className="form-hint">Put them in the list</span>
        <input className="field" value={list} onChange={(e) => setList(e.target.value)} placeholder="Goa holidays" maxLength={40} /></label>
      <label className="flex items-center gap-3"><span className="form-hint flex-1">Year, for lines that leave it out</span>
        <input className="field !w-24" type="number" value={year} min={1900} max={2200} onChange={(e) => setYear(Number(e.target.value))} /></label>
      {found.length > 0 && <ul className="holiday-found">{found.map((h, i) => <li key={i}><b>{parseISODateString(h.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</b> {h.title}{h.description && <small>{h.description}</small>}</li>)}</ul>}
      {missed.length > 0 && <p className="form-hint">No date and name found in: {missed.join('; ')}</p>}
      <button type="button" className="main-button" disabled={!found.length} onClick={paste}>{found.length ? `Add ${found.length} holiday${found.length === 1 ? '' : 's'}` : 'Add holidays'}</button>
      {said && <p className="form-hint" role="status">{said}</p>}
    </div>
    {names.map((name) => {
      const held = mine.filter((e) => (e.list ?? '') === name);
      return (
        <section key={name}>
          {(name || names.length > 1) && <div className="card-head"><h3>{name || 'Other holidays'}, {held.length}</h3>
            {name && <button type="button" className="add-event" onClick={() => { if (window.confirm(`Remove all ${held.length} holidays in ${name}?`)) deleteEvents(held.map((e) => e.id)); }}>Remove list</button>}</div>}
          <div className="settings-list">
            {held.map((e) => (
              <div key={e.id} className="holiday-row">
                <span className="min-w-0 flex-1"><b>{e.title}</b><small>{parseISODateString(e.date).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}{e.recurring === 'yearly' && ', every year'}{e.description && `. ${e.description}`}</small></span>
                <button type="button" className="round" aria-label={`Remove ${e.title}`} onClick={() => { if (window.confirm(`Remove ${e.title}?`)) deleteEvent(e.id); }}><Icon name="close" size={18} /></button>
              </div>
            ))}
          </div>
        </section>
      );
    })}
  </>);
}
