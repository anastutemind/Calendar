import { useState, type CSSProperties } from 'react';
import type { Design } from '../types';
import { Icon } from '../components/ui';
import { tick } from '../native';

export type Tab = 'month' | 'day' | 'events' | 'settings';
const NAMES: Record<Tab, string> = { month: 'Month', day: 'Day', events: 'Events', settings: 'Settings' };
const TABS: Tab[] = ['month', 'day', 'events', 'settings'];

/** The way between the four pages. Two of the designs keep adding an event in the middle of it; the wall calendar has that beside the day. */
export function Dock({ design, tab, onTab, onAdd, away = false, side = false, paired = false, still = false }: { /** It stands along the left edge. */ side?: boolean; /** The month is always in view, and needs no button. */ paired?: boolean; /** An event is being written beside the month: nothing here may put it away. */ still?: boolean; /** Steps aside, and keeps its room, while the look of the month is being changed. */ away?: boolean; design: Design; tab: Tab; onTab: (t: Tab) => void; onAdd: () => void }) {
  // The mark moves the moment a tab is touched, and does not wait for its page.
  const [asked, setAsked] = useState({ from: tab, to: tab }), on = asked.from === tab ? asked.to : tab, tabs = paired ? TABS.slice(1) : TABS, at = tabs.indexOf(on), first = paired ? 1 : 2, plus = design !== 'wall' || paired;
  const button = (t: Tab) => (
    <button key={t} type="button" aria-current={on === t ? 'page' : undefined} aria-label={NAMES[t]} onClick={() => { if (on !== t) tick(); setAsked({ from: tab, to: t }); onTab(t); }}>
      <span><Icon name={t} size={design === 'tiles' ? 25 : 22} /></span>{design !== 'tiles' && <b>{NAMES[t]}</b>}
    </button>
  );
  return (
    <nav className={`dock dock-${design} ${side ? 'rail' : ''}`} aria-label="Main" inert={still} style={{ visibility: away ? 'hidden' : undefined, '--on': plus && at >= first ? at + 1 : at, '--many': tabs.length + (plus ? 1 : 0) } as CSSProperties}>
      <i className="dock-on" aria-hidden />
      {!plus ? tabs.map(button) : <>{tabs.slice(0, first).map(button)}<button type="button" className="dock-add" aria-label="Add an event" onClick={onAdd}><Icon name="add" size={28} /></button>{tabs.slice(first).map(button)}</>}
    </nav>
  );
}
