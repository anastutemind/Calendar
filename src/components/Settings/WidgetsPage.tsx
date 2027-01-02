import { useSyncExternalStore } from 'react';
import { DESIGN_NAME } from '../../designs/palettes';
import { addWidget, dressWidget, placedWidgets, type PlacedWidget } from '../../native';
import { Icon } from '../ui';

const listen = (tell: () => void) => { window.addEventListener('app-shown', tell); return () => window.removeEventListener('app-shown', tell); };
const LIGHT = { phone: 'as the phone', light: 'light', dark: 'dark' };

/** The widgets on the home screen, each with what it wears. Tapping one opens the page that changes it. */
export function WidgetsPage() {
  const placed: PlacedWidget[] = JSON.parse(useSyncExternalStore(listen, placedWidgets));
  return (
    <div className="settings-card widgets-card">
      <p className="form-hint">{placed.length ? 'Tap one to give it a design of its own.' : 'You have none on your home screen yet. Each can have a design of its own.'}</p>
      {placed.length > 0 && (
        <ul className="allow-list placed-widgets">
          {placed.map((w) => (
            <li key={w.id}>
              <button type="button" onClick={() => dressWidget(w.id)}>
                <span><b>{w.name}</b><small>{w.design ? `${DESIGN_NAME[w.design].name}, ${LIGHT[w.mode ?? 'phone']}` : 'Same as the app'}</small></span>
                <Icon name="next" size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" className="soft-button mt-3" onClick={addWidget}>Add a widget</button>
    </div>
  );
}
