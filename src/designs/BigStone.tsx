import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import drop from '../assets/marble/drop.webp';
import shade from '../assets/marble/shade.webp';
import { useAlertStatus } from '../components/useAlerts';
import { usePlaceSearch } from '../components/usePlaceSearch';
import { useTryAlert } from '../components/useTryAlert';
import { ButtonGroup, Icon, type IconName } from '../components/ui';
import { useSettings } from '../context/SettingsContext';
import { allowAlerts } from '../native';
import type { UserLocation } from '../types';
import { clock } from '../utils/astro';
import { formatCoordinates } from '../utils/locations';

import { Ball } from './Ball';
import { between, landPath, seen, spotOf, sunOverhead, viewOf, type Spot, type View } from './globe';
import { clamp, easeInOut, prefersStill } from './motion';
import { feel } from './sound';
import { stillBall } from './still';
import { drawFace, DROP, pictures, type Pictures } from './stone';
import { skyOf } from './words';

/* Two pages with one great stone each: the earth, turned to the place the calendar is worked out for, and a bell to try an alert. */

/** As large as the page has room for. */
function useRoom(most: number, tall: number) {
  const room = () => Math.round(Math.min(most, window.innerWidth - 72, window.innerHeight * tall));
  const [size, setSize] = useState(room);
  useEffect(() => { const look = () => setSize(room()); window.addEventListener('resize', look); return () => window.removeEventListener('resize', look); });
  return size;
}

const SEA = stillBall('past', 3), PIN = 26;
/** What stays the same while the earth turns, made once for each size: the bare stone, and the pale one that the land is cut from. */
interface Stuff { px: number; sea: HTMLCanvasElement; land: HTMLCanvasElement }
const sheetOf = (px: number, draw: (c: CanvasRenderingContext2D) => void) => { const e = document.createElement('canvas'); e.width = e.height = px; const c = e.getContext('2d'); if (c) draw(c); return e; };
const stuffFor = (p: Pictures, px: number): Stuff => ({
  px, sea: sheetOf(px, (c) => drawFace(c, p, SEA, px / 2)),
  land: sheetOf(px, (c) => { c.fillStyle = '#d8c9aa'; c.fillRect(0, 0, px, px); c.globalCompositeOperation = 'multiply'; c.globalAlpha = 0.85; c.drawImage(p.light, 0, 0, px, px); }),
});
/** It grows dark little by little, from just before the sun has set until the sky is black. Worked out small, since it has no edge. */
const DIM = 64, NIGHT = 0.34;
function dusk(sun: Spot, view: View): HTMLCanvasElement {
  return sheetOf(DIM, (c) => {
    const all = c.createImageData(DIM, DIM), s = seen(sun, view);
    for (let j = 0, k = 0; j < DIM; j++) for (let i = 0; i < DIM; i++, k += 4) {
      const x = (i + 0.5) / (DIM / 2) - 1, y = 1 - (j + 0.5) / (DIM / 2), d = Math.min(1, x * x + y * y), high = Math.asin(x * s[0] + y * s[1] + Math.sqrt(1 - d) * s[2]) * 57.3, t = clamp((4 - high) / 24);
      all.data[k] = 14; all.data[k + 1] = 13; all.data[k + 2] = 12; all.data[k + 3] = 255 * NIGHT * t * t * (3 - 2 * t);
    }
    c.putImageData(all, 0, 0);
  });
}

function paint(c: CanvasRenderingContext2D, { px, sea, land }: Stuff, view: View, sun: Spot) {
  const r = px / 2, edge = Math.max(1, r / 150), shape = landPath(view, r);
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, px, px); c.drawImage(sea, 0, 0);
  c.globalCompositeOperation = 'source-atop';
  // The land is laid into the stone, so its far edge is in shadow.
  c.translate(edge, edge * 1.3); c.fillStyle = 'rgb(18 17 15 / 0.55)'; c.fill(shape, 'evenodd'); c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = c.createPattern(land, 'no-repeat') ?? '#b9aa8c'; c.fill(shape, 'evenodd');
  c.imageSmoothingEnabled = true; c.drawImage(dusk(sun, view), 0, 0, px, px);
  c.globalCompositeOperation = 'source-over';
}

/** The earth. It turns to a new place when one is chosen, and can be turned by hand; let go, it comes back. */
export function Globe({ place, size }: { place: UserLocation; size: number }) {
  const face = useRef<HTMLCanvasElement>(null), pin = useRef<HTMLSpanElement>(null), now = useRef<View>(viewOf(place)), art = useRef<Pictures | null>(null), stuff = useRef<Stuff[]>([]), frame = useRef(0);
  const sun = useMemo(() => sunOverhead(Date.now()), []), { latitude, longitude } = place;
  const held = useRef<{ x: number; from: number } | null>(null), r = size / 2;
  const draw = (fine: boolean) => {
    const c = face.current, ctx = c?.getContext('2d'), p = art.current; if (!c || !ctx) return;
    const [x, y, z] = seen(spotOf(latitude, longitude), now.current), s = pin.current;
    if (s) { s.style.transform = `translate(${r + x * r - PIN / 2}px, ${r - y * r - PIN / 2}px)`; s.style.opacity = String(Math.max(0, Math.min(1, z * 6))); }
    if (!p) return;
    const px = Math.round(size * Math.min(fine ? 3 : 1.25, window.devicePixelRatio || 1)), ready = stuff.current.find((t) => t.px === px) ?? stuffFor(p, px);
    if (!stuff.current.includes(ready)) stuff.current = [...stuff.current.slice(-1), ready];
    if (c.width !== px) c.width = c.height = px;
    paint(ctx, ready, now.current, sun);
  };
  const latest = useRef(draw); useLayoutEffect(() => { latest.current = draw; });
  const go = (to: View) => {
    cancelAnimationFrame(frame.current);
    const from = { ...now.current }, far = Math.hypot(to.latitude - from.latitude, between(from, to, 1).longitude - from.longitude);
    if (far < 0.05 || prefersStill()) { now.current = to; latest.current(true); return; }
    const long = 420 + Math.min(900, far * 9); let start = 0;
    const step = (t: number) => { start ||= t; const k = Math.min(1, (t - start) / long); now.current = between(from, to, easeInOut(k)); latest.current(k === 1); if (k < 1) frame.current = requestAnimationFrame(step); };
    frame.current = requestAnimationFrame(step);
  };
  const turn = useRef(go); useLayoutEffect(() => { turn.current = go; });
  useLayoutEffect(() => { latest.current(true); }, [size]);
  useEffect(() => { let on = true; void pictures().then((p) => { if (on) { art.current = p; latest.current(true); } }).catch(() => undefined); return () => { on = false; cancelAnimationFrame(frame.current); }; }, []);
  useEffect(() => { turn.current(viewOf({ latitude, longitude })); }, [latitude, longitude]);
  const down = (e: PointerEvent) => { if (!e.isPrimary) return; cancelAnimationFrame(frame.current); held.current = { x: e.clientX, from: now.current.longitude }; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => { const h = held.current; if (!h) return; now.current = { ...now.current, longitude: h.from - ((e.clientX - h.x) / r) * 57.3 }; cancelAnimationFrame(frame.current); frame.current = requestAnimationFrame(() => latest.current(false)); };
  const up = () => { if (!held.current) return; held.current = null; feel(); go(viewOf(place)); };
  const d = r * DROP;
  return (
    <div className="stone great-stone globe" style={{ width: size, height: size }} role="img" aria-label={`The earth, turned to ${place.name}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <img className="stone-drop" src={drop} alt="" style={{ width: d, height: d, left: (size - d) / 2, top: (size - d) / 2 }} />
      <canvas ref={face} className="stone-face" />
      <img className="stone-light" src={shade} alt="" />
      <span ref={pin} className="globe-pin" style={{ width: PIN, height: PIN }}><Ball look={stillBall('today', 1)} size={PIN} shadow={false} /></span>
    </div>
  );
}

/** A mark cut into a stone. */
const Cut = ({ name, size }: { name: IconName; size: number }) => <span className="cut"><Icon name={name} size={size} /></span>;

export function StonePlace() {
  const { settings } = useSettings(), place = settings.userLocation, size = useRoom(336, 0.37);
  const { typed, setTyped, state, asked, found, take, locate, trouble } = usePlaceSearch();
  const { sun } = useMemo(() => skyOf(new Date(), settings), [settings]);
  return (
    <div className={`big-stone-page ${asked ? 'finding' : ''}`}>
      {!asked && <>
        <Globe place={place} size={size} />
        <h3>{place.name}</h3>
        <p>{sun.sunrise !== null && sun.sunset !== null ? <>Sun up <b>{clock(sun.sunrise, place)}</b>, down <b>{clock(sun.sunset, place)}</b></> : 'The sun does not rise and set here today'}</p>
        <small>{formatCoordinates(place.latitude, place.longitude)}</small>
      </>}
      <div className="find-row">
        <label className="well"><Icon name="find" size={20} /><input type="search" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Find a town" aria-label="Find your city or town" /></label>
        <button type="button" disabled={state === 'looking'} onClick={() => void locate()} aria-label="Use my location"><span><Ball look={stillBall('ahead', 2)} size={56} /><Cut name="here" size={26} /></span>{state === 'looking' ? 'Finding' : 'Use mine'}</button>
      </div>
      {trouble && <p role="status">{trouble}</p>}
      {asked && found.length === 0 && <p>No place by that name. Try the nearest town, or its latitude and longitude, such as 15.49, 73.83.</p>}
      {found.length > 0 && <ul className="found">{found.map((l) => <li key={l.id}><button type="button" onClick={() => take(l)}><span>{l.name}</span><small>{l.country}</small></button></li>)}</ul>}
      {!asked && <p className="credit">This app never sends your place anywhere.<br />Indian towns from GeoNames, CC BY 4.0</p>}
    </div>
  );
}

const ALLOW: { key: 'notify' | 'exact' | 'full'; icon: IconName; name: string; without: string }[] = [
  { key: 'notify', icon: 'bell', name: 'Notifications', without: 'Without notifications, no event can alert you.' },
  { key: 'exact', icon: 'clock', name: 'On the minute', without: 'Without the exact minute, alerts can come a little late.' },
  { key: 'full', icon: 'screen', name: 'Fill the screen', without: 'Without the full screen, an alarm shows only a small banner.' },
];

export function StoneAlerts() {
  const phone = useAlertStatus(), status = phone ?? { notify: true, exact: true, full: true }, size = useRoom(284, 0.32);
  const { tried, attempt } = useTryAlert(status.notify), [ring, setRing] = useState<'notice' | 'alarm'>('notice');
  const on = status.notify, left = tried?.left ?? 0, off = ALLOW.filter((a) => !status[a.key]);
  const words: ReactNode = !on ? 'Tap to allow' : left > 0 ? `In ${left}` : 'Tap to try';
  return (
    <div className="big-stone-page">
      <button type="button" className={`great-stone bell ${left > 0 ? 'rung' : ''}`} style={{ width: size, height: size }} disabled={!phone} onClick={() => { feel(); attempt(ring === 'alarm'); }}>
        <Ball look={stillBall(on ? 'today' : 'past', 1)} size={size} />
        <span className={on ? '' : 'pale'} style={{ paddingTop: size * 0.2 }}><Cut name={ring === 'alarm' ? 'alarm' : 'bell'} size={Math.round(size * 0.42)} /><b>{words}</b></span>
      </button>
      <ButtonGroup label="Which to try" options={['notice', 'alarm'] as const} value={ring} onChange={(r) => { feel(); setRing(r); }} labels={{ notice: 'Notification', alarm: 'Alarm' }} />
      <p role="status">{!phone ? 'Alerts work in the Android app. Here you can still set them.' : left > 0 && tried?.ring ? 'Lock your phone now to see it fill the screen.' : '\u00a0'}</p>
      <ul className="allow-stones">
        {ALLOW.map(({ key, icon, name }, i) => (
          <li key={key} className={status[key] ? '' : 'off'}>
            {status[key] ? <span><Ball look={stillBall('ahead', i + 1)} size={56} /><Cut name={icon} size={26} /></span> : <span className="pocket"><Icon name={icon} size={26} /></span>}
            {name}{status[key] ? <small>On</small> : <button type="button" className="allow" aria-label={`Allow: ${name}`} onClick={() => allowAlerts(key)}>Allow</button>}
          </li>
        ))}
      </ul>
      {off.length > 0 && <p>{off.map((a) => a.without).join(' ')}</p>}
      <p className="credit">No time on an event? It alerts you at 9:00 AM.</p>
    </div>
  );
}
