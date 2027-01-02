import { WhenField } from '../WhenField';
import { useState, type FormEvent } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useEvents } from '../../context/EventsContext';
import { parseISODateString, toISODateString } from '../../utils/monthView';
import { dayNumber } from '../../utils/hijriCalendar';
import { holidayMonths, nextHoliday, planImport, readHolidays, type HolidayLine } from '../../utils/holidays';
import { STATE_LISTS } from '../../utils/stateHolidays';
import { CountMark, DayMark, HolidayScene } from '../../designs/HolidayScenes';
import { Half } from '../../designs/Half';
import { useHalves } from '../../designs/halves';
import { ButtonGroup, Icon, Toggle } from '../ui';

/** Your own days off, such as a state government's list. Their numbers are red on the grid. */
export function HolidaysPage({ phone = false }: { phone?: boolean }) {
  const { events, addEvents, updateEvent, deleteEvent, deleteEvents } = useEvents();
  const now = new Date(), [title, setTitle] = useState(''), [date, setDate] = useState(toISODateString(now));
  const [yearly, setYearly] = useState(false), [text, setText] = useState(''), [year, setYear] = useState(now.getMonth() > 9 ? now.getFullYear() + 1 : now.getFullYear());
  const [said, setSaid] = useState(''), [adding, setAdding] = useState(false);
  const mine = events.filter((e) => e.holiday && !e.google).sort((a, b) => a.date.localeCompare(b.date));
  const { found, missed } = readHolidays(text, year);
  const [list, setList] = useLocalStorage('calendar-holiday-list', 'Goa holidays');
  const [opened, setOpened] = useLocalStorage<string[]>('calendar-holiday-open', []);
  const turn = (name: string) => setOpened(opened.includes(name) ? opened.filter((n) => n !== name) : [...opened, name]);
  // Holidays without a list come last, under no name.
  const names = [...new Set(mine.map((e) => e.list ?? ''))].sort((a, b) => (a && b ? a.localeCompare(b) : a ? -1 : 1));
  const save = (lines: HolidayLine[], more: { list?: string; recurring: 'yearly' | 'none' }) => {
    const { fresh, join, same } = planImport(lines, mine, more.list ?? '');
    addEvents(fresh.map((h) => ({ ...h, ...more, holiday: true, color: '#d9545c', calendarType: 'gregorian' as const })));
    for (const { id, line } of join) updateEvent(id, { list: more.list, ...(line.description && { description: line.description }) });
    setAdding(true);
    setSaid([`${fresh.length} added`, join.length && `${join.length} moved into this list`, same && `${same} already there`].filter(Boolean).join(', '));
  };
  const one = (e: FormEvent) => { e.preventDefault(); if (!title.trim() || !date) return; save([{ title: title.trim(), date }], { recurring: yearly ? 'yearly' : 'none' }); setTitle(''); };
  // Pasted dates belong to one year, so they never repeat: Eid and Diwali move.
  const paste = () => { save(found, { list: list.trim() || undefined, recurring: 'none' }); setText(''); };
  const today = toISODateString(now), next = nextHoliday(mine, today), shown = Number((next?.date ?? today).slice(0, 4));
  const ahead = next && { title: next.event.title, date: next.date, note: next.event.description };
  const [way, setWay] = useState<'state' | 'list' | 'one'>('state');
  const [picked, setPicked] = useState(0), [every, setEvery] = useState(false), offer = STATE_LISTS[picked];
  const official = readHolidays(offer.csv, offer.year).found, offered = official.filter((h) => every || h.description?.startsWith('Public'));
  const choose = () => save(offered, { list: `${offer.state} holidays`, recurring: 'none' });
  const remove = (name: string, n: number) => { if (window.confirm(`Remove all ${n} holidays in ${name}?`)) deleteEvents(mine.filter((e) => e.list === name).map((e) => e.id)); };
  // On its side the next day off stands at the left, and the year and the lists go past it.
  const two = !!useHalves() && phone && mine.length > 0, left = next ? dayNumber(parseISODateString(next.date)) - dayNumber(now) : 0, months = holidayMonths(mine, shown);
  const scene = (part?: 'day' | 'year') => mine.length > 0 && (phone ? <HolidayScene next={ahead} left={left} year={shown} months={months} part={part} /> : <Ahead next={ahead} today={today} year={shown} months={months} />);
  const lists = (<>
    <div className={`holiday-bar ${phone ? 'on-phone' : ''}`}>
      <h3>{mine.length > 0 ? 'Your lists' : 'Add your holidays'}</h3>
      {mine.length > 0 && <button type="button" className="soft-button" aria-expanded={adding} onClick={() => { setAdding(!adding); setSaid(''); }}><Icon name={adding ? 'close' : 'add'} size={18} />{adding ? 'Close' : 'Add holidays'}</button>}
    </div>
    {(adding || mine.length === 0 || said) && <div className="holiday-add">
      <ButtonGroup options={['state', 'list', 'one'] as const} value={way} onChange={(w) => { setWay(w); setSaid(''); }} labels={{ state: 'Choose a state', list: 'Paste a list', one: 'Add one' }} label="How to add holidays" />
      {way === 'state' ? <div className="holiday-form">
      <select className="field" value={picked} onChange={(e) => { setPicked(Number(e.target.value)); setSaid(''); }} aria-label="State and year">
        {STATE_LISTS.map((l, i) => <option key={`${l.state} ${l.year}`} value={i}>{l.state}, {l.year}</option>)}
      </select>
      <Toggle checked={every} onChange={(v) => { setEvery(v); setSaid(''); }} label="Restricted, special and bank holidays too" description="Not everyone has these days off" />
      <Found lines={offered} />
      <p className="form-hint">More states come with updates of the app. For another state, paste its list.</p>
      <button type="button" className="main-button" onClick={choose}>Add {offered.length} holidays</button>
      {said && <p className="form-hint" role="status">{said}</p>}
    </div> : way === 'one' ? <form className="holiday-form" onSubmit={one}>
      <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Goa Liberation Day" aria-label="Name of the holiday" maxLength={80} />
      <WhenField type="date" value={date} onValue={setDate} aria-label="Date of the holiday" />
      <Toggle checked={yearly} onChange={setYearly} label="Same date every year" description="Leave off for Eid, Diwali and others that move" />
      <button type="submit" className="main-button" disabled={!title.trim() || !date}>Add holiday</button>
      {said && <p className="form-hint" role="status">{said}</p>}
    </form> : <div className="holiday-form">
      <p className="form-hint">Paste a CSV with the columns date, name, type and note, or write one holiday to a line, such as “26 Jan Republic Day”.</p>
      <textarea className="field" rows={5} value={text} onChange={(e) => { setText(e.target.value); setSaid(''); }} aria-label="List of holidays" placeholder={'date,name,type,note\n2027-12-19,Goa Liberation Day,Public,'} />
      <label className="grid gap-1"><span className="form-hint">Put them in the list</span>
        <input className="field" value={list} onChange={(e) => setList(e.target.value)} placeholder="Goa holidays" maxLength={40} /></label>
      <label className="flex items-center gap-3"><span className="form-hint flex-1">Year, for lines that leave it out</span>
        <input className="field !w-24" type="number" value={year} min={1900} max={2200} onChange={(e) => setYear(Number(e.target.value))} /></label>
      {found.length > 0 && <Found lines={found} />}
      {missed.length > 0 && <p className="form-hint">No date and name found in: {missed.join('; ')}</p>}
      <button type="button" className="main-button" disabled={!found.length} onClick={paste}>{found.length ? `Add ${found.length} holiday${found.length === 1 ? '' : 's'}` : 'Add holidays'}</button>
      {said && <p className="form-hint" role="status">{said}</p>}
    </div>}
    </div>}
    {names.map((name) => {
      const held = mine.filter((e) => (e.list ?? '') === name), open = opened.includes(name), id = `holidays-${names.indexOf(name)}`;
      const called = name || (names.length > 1 ? 'Other holidays' : 'Your holidays');
      const years = [...new Set(held.map((e) => e.date.slice(0, 4)))];
      return (
        <section key={name} className={`holiday-list ${phone ? 'on-phone' : ''} ${open ? 'open' : ''}`}>
          <div className="holiday-list-head">
            <h3><button type="button" aria-expanded={open} aria-controls={id} onClick={() => turn(name)}>
              {phone ? <CountMark n={held.length} /> : <Icon name="open" size={18} />}
              <span><b>{called}</b><small>{held.length} holiday{held.length === 1 ? '' : 's'}, {years.length > 1 ? `${years[0]} to ${years[years.length - 1]}` : years[0]}</small></span>{phone && <Icon name="open" size={20} />}
            </button></h3>
            {name && !phone && <button type="button" className="add-event" aria-label={`Remove the list ${name}`} onClick={() => remove(name, held.length)}>Remove list</button>}
          </div>
          {open && <div className="settings-list" id={id}>
            {held.map((e) => (
              <div key={e.id} className={`holiday-row ${e.recurring === 'none' && e.date < today ? 'gone' : ''}`}>
                {phone ? <DayMark date={e.date} /> : <DateTile date={e.date} />}
                <span className="min-w-0 flex-1"><b>{e.title}</b><small>{parseISODateString(e.date).toLocaleDateString('en-US', { weekday: 'long' })}, {e.date.slice(0, 4)}{e.recurring === 'yearly' && ', every year'}{e.description && `. ${e.description}`}</small></span>
                <button type="button" className="round" aria-label={`Remove ${e.title}`} onClick={() => { if (window.confirm(`Remove ${e.title}?`)) deleteEvent(e.id); }}><Icon name="close" size={18} /></button>
              </div>
            ))}
            {name && phone && <button type="button" className="list-away" onClick={() => remove(name, held.length)}>Remove this list</button>}
          </div>}
        </section>
      );
    })}
  </>);
  return two ? <div className="halves"><Half on className="stays">{scene('day')}</Half><Half on>{scene('year')}{lists}</Half></div> : <>{scene()}{lists}</>;
}

/** What is about to be added. */
function Found({ lines }: { lines: HolidayLine[] }) {
  return <ul className="holiday-found">{lines.map((h, i) => <li key={i}><b>{parseISODateString(h.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</b> {h.title}{h.description && <small>{h.description}</small>}</li>)}</ul>;
}

/** A date as a leaf of a wall calendar. */
function DateTile({ date }: { date: string }) {
  const d = parseISODateString(date);
  return <span className="holiday-date"><small>{d.toLocaleDateString('en-US', { month: 'short' })}</small><b>{d.getDate()}</b></span>;
}

/** The next day off, and how the year's days off are spread over its months. */
function Ahead({ next, today, year, months }: { next: { title: string; date: string; note?: string } | null; today: string; year: number; months: number[] }) {
  const left = next ? dayNumber(parseISODateString(next.date)) - dayNumber(parseISODateString(today)) : 0;
  const total = months.reduce((a, b) => a + b, 0), month = (m: number, how: 'narrow' | 'long') => new Date(year, m, 1).toLocaleDateString('en-US', { month: how });
  return (
    <section className="holiday-ahead">
      {next ? <div className="holiday-next">
        <DateTile date={next.date} />
        <p><small>Next holiday</small><b>{next.title}</b><span>{parseISODateString(next.date).toLocaleDateString('en-US', { weekday: 'long' })}, {left === 0 ? 'today' : left === 1 ? 'tomorrow' : `in ${left} days`}{next.note && `. ${next.note}`}</span></p>
      </div> : <p className="holiday-none"><b>No holidays ahead</b><span>Add the list for the coming year.</span></p>}
      <div className="holiday-year" role="img" aria-label={`${year}: ${months.map((n, m) => (n ? `${month(m, 'long')} ${n}` : '')).filter(Boolean).join(', ') || 'no days off'}`}>
        <p><b>{year}</b><span>{total} day{total === 1 ? '' : 's'} off</span></p>
        <ol>{months.map((n, m) => <li key={m} className={n ? 'has' : ''}><i>{Array.from({ length: Math.min(n, 6) }, (_, i) => <u key={i} />)}</i>{month(m, 'narrow')}</li>)}</ol>
      </div>
    </section>
  );
}
