import { useState, type CSSProperties } from 'react';
import type { Design } from '../types';
import { Icon } from '../components/ui';
import { tick } from '../native';

export type Tab = 'month' | 'day' | 'events' | 'settings';
const NAMES: Record<Tab, string> = { month: 'Month', day: 'Day', events: 'Events', settings: 'Settings' };
const TABS: Tab[] = ['month', 'day', 'events', 'settings'];

/** The way between the four pages. Two of the designs keep adding an event in the middle of it; the wall calendar has that beside the day. */
export function Dock({ design, tab, onTab, onAdd, away = false }: { /** Steps aside, and keeps its room, while the look of the month is being changed. */ away?: boolean; design: Design; tab: Tab; onTab: (t: Tab) => void; onAdd: () => void }) {
  // The mark moves the moment a tab is touched, and does not wait for its page.
  const [asked, setAsked] = useState({ from: tab, to: tab }), on = asked.from === tab ? asked.to : tab, at = TABS.indexOf(on), plus = design !== 'wall';
  const button = (t: Tab) => (
    <button key={t} type="button" aria-current={on === t ? 'page' : undefined} aria-label={NAMES[t]} onClick={() => { if (on !== t) tick(); setAsked({ from: tab, to: t }); onTab(t); }}>
      <span><Icon name={t} size={design === 'tiles' ? 25 : 22} /></span>{design !== 'tiles' && <b>{NAMES[t]}</b>}
    </button>
  );
  return (
    <nav className={`dock dock-${design}`} aria-label="Main" style={{ visibility: away ? 'hidden' : undefined, '--on': plus && at > 1 ? at + 1 : at } as CSSProperties}>
      <i className="dock-on" aria-hidden />
      {!plus ? TABS.map(button) : <>{TABS.slice(0, 2).map(button)}<button type="button" className="dock-add" aria-label="Add an event" onClick={onAdd}><Icon name="add" size={28} /></button>{TABS.slice(2).map(button)}</>}
    </nav>
  );
}
