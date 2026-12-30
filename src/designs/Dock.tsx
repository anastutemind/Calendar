import type { Design } from '../types';
import { Icon } from '../components/ui';

export type Tab = 'month' | 'day' | 'events' | 'settings';
const NAMES: Record<Tab, string> = { month: 'Month', day: 'Day', events: 'Events', settings: 'Settings' };
const TABS: Tab[] = ['month', 'day', 'events', 'settings'];

/** The way between the four pages. Two of the designs keep adding an event in the middle of it; the wall calendar has that beside the day. */
export function Dock({ design, tab, onTab, onAdd }: { design: Design; tab: Tab; onTab: (t: Tab) => void; onAdd: () => void }) {
  const button = (t: Tab) => (
    <button key={t} type="button" aria-current={tab === t ? 'page' : undefined} aria-label={NAMES[t]} onClick={() => onTab(t)}>
      {design !== 'wall' && <span><Icon name={t} size={design === 'tiles' ? 25 : 22} /></span>}{design !== 'tiles' && <b>{NAMES[t]}</b>}
    </button>
  );
  return (
    <nav className={`dock dock-${design}`} aria-label="Main">
      {design === 'wall' ? TABS.map(button) : <>{TABS.slice(0, 2).map(button)}<button type="button" className="dock-add" aria-label="Add an event" onClick={onAdd}><Icon name="add" size={28} /></button>{TABS.slice(2).map(button)}</>}
    </nav>
  );
}
