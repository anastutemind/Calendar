import { useLayoutEffect, useRef, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import type { Design, ThemeMode } from '../types';
import { useSettings } from '../context/SettingsContext';
import { Icon } from '../components/ui';
import { DESIGNS } from '../utils/settings';
import marbleLight from '../assets/faces/marble-light.webp';
import marbleDark from '../assets/faces/marble-dark.webp';
import tideLight from '../assets/faces/tide-light.webp';
import tideDark from '../assets/faces/tide-dark.webp';
import posterLight from '../assets/faces/poster-light.webp';
import posterDark from '../assets/faces/poster-dark.webp';
import matterLight from '../assets/faces/matter-light.webp';
import matterDark from '../assets/faces/matter-dark.webp';
import wallLight from '../assets/faces/wall-light.webp';
import wallDark from '../assets/faces/wall-dark.webp';
import tilesLight from '../assets/faces/tiles-light.webp';
import tilesDark from '../assets/faces/tiles-dark.webp';
import { prefersStill } from './motion';
import { DESIGN_NAME } from './palettes';

/** The Month page of each design as the app draws it, light and dark. Ready pictures, so that the page opens at once. */
const FACE: Record<Design, Record<ThemeMode, string>> = {
  marble: { light: marbleLight, dark: marbleDark },
  tide: { light: tideLight, dark: tideDark },
  poster: { light: posterLight, dark: posterDark },
  matter: { light: matterLight, dark: matterDark },
  wall: { light: wallLight, dark: wallDark },
  tiles: { light: tilesLight, dark: tilesDark },
};

/** The new design spreads over the old one from where the finger was. Older phones simply change over. */
function spread(e: MouseEvent, change: () => void) {
  const page = document as Document & { startViewTransition?: (f: () => void) => { ready: Promise<void> } };
  if (!page.startViewTransition || prefersStill()) { change(); return; }
  const x = e.clientX || window.innerWidth / 2, y = e.clientY || window.innerHeight / 2, far = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  page.startViewTransition(() => flushSync(change)).ready.then(() => {
    document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 620, easing: 'cubic-bezier(0.3, 0, 0.1, 1)', pseudoElement: '::view-transition-new(root)' });
  }).catch(() => undefined);
}

/** The designs, each as a whole screen. One tap changes every page. */
export function DesignPage() {
  const { settings, updateSettings } = useSettings(), now = DESIGN_NAME[settings.design], list = useRef<HTMLDivElement>(null);
  // The one in use is never left half out of sight, also when light and dark change.
  useLayoutEffect(() => { list.current?.querySelector('[aria-checked="true"]')?.scrollIntoView({ block: 'nearest' }); }, [settings.design, settings.theme]);
  return (
    <>
      <p className="form-hint design-hint">Tap one to use it. Your events and settings stay.</p>
      <div ref={list} className="design-choices" role="radiogroup" aria-label="Design">
        {DESIGNS.map((d) => {
          const on = settings.design === d;
          return (
            <button key={d} type="button" role="radio" aria-checked={on} className="design-choice" onClick={(e) => { if (!on) spread(e, () => updateSettings({ design: d })); }}>
              <span className="design-face"><img src={FACE[d][settings.theme]} alt="" width="540" height="1113" decoding="async" draggable={false} /></span>
              <strong>{on && <Icon name="tick" size={18} />}{DESIGN_NAME[d].name}</strong>
            </button>
          );
        })}
      </div>
      <div className="design-about"><strong>{now.name}</strong><p>{now.about}.</p><p>Each design has a light and a dark side, on the button at the top.</p></div>
    </>
  );
}
