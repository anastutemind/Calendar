import { Icon, ThemeButton } from '../components/ui';
import { tick } from '../native';
import type { Tab } from './Dock';

/** The one line of buttons of the wide layout. It stays where it is, whatever is open under it. */
export function WideBar({ tab, here, still, size, onTab, onStep, onToday, onAdd }: { tab: Tab; /** Today is the chosen day. */ here: boolean; still: boolean; /** Against a phone's. */ size: number; onTab: (t: Tab) => void; onStep: (by: 1 | -1) => void; onToday: () => void; onAdd: () => void }) {
  const of = tab === 'day' ? 'day' : 'month', go = (t: Tab) => { tick(); onTab(tab === t ? 'month' : t); }, px = (n: number) => Math.round(n * size);
  return (
    <nav className="wide-bar" aria-label="Main" inert={still}>
      {tab !== 'month' && <button type="button" className="word" onClick={() => go('month')}><Icon name="month" size={px(19)} />Month</button>}
      {(tab === 'month' || tab === 'day') && <>{!here && <button type="button" className="to-today" onClick={onToday}>Today</button>}
        <button type="button" className="turn" onClick={() => onStep(-1)} aria-label={`Previous ${of}`}><Icon name="back" size={px(23)} /></button><button type="button" className="turn" onClick={() => onStep(1)} aria-label={`Next ${of}`}><Icon name="next" size={px(23)} /></button></>}
      {(['events', 'settings'] as const).map((t) => <button key={t} type="button" className="word" aria-current={tab === t ? 'page' : undefined} onClick={() => go(t)}>{t === 'events' ? 'Events' : 'Settings'}</button>)}
      <ThemeButton />
      <button type="button" className="add" onClick={onAdd} aria-label="Add an event"><Icon name="add" size={px(20)} /></button>
    </nav>
  );
}
