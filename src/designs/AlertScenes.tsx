import type { ReactElement, ReactNode } from 'react';
import { ButtonGroup, Icon } from '../components/ui';
import { allowAlerts } from '../native';
import { Field } from './Field';
import { Punched } from './PlaceScenes';
import { ALLOW, HEAD, UNDER, useAlertScene, usePage, useRoom } from './settingParts';
import { useBeside } from './beside';
import { useShare } from './room';
import { useHalves } from './halves';

/* Trying an alert, and what the phone allows, as each design shows it. */

type Scene = ReturnType<typeof useAlertScene>;
/** The three things the phone may allow. What surrounds the mark is the design's own. */
function Needs({ s, children, size = 28 }: { s: Scene; children?: (on: boolean, i: number) => ReactNode; size?: number }) {
  return (
    <ul className="needs">
      {ALLOW.map(({ key, icon, name }, i) => (
        <li key={key} className={s.status[key] ? 'on' : 'off'}>
          {children?.(s.status[key], i)}<i><Icon name={icon} size={size} /></i><span>{name}</span>
          {s.status[key] ? <small>On</small> : <button type="button" aria-label={`Allow: ${name}`} onClick={() => allowAlerts(key)}>Allow</button>}
        </li>
      ))}
    </ul>
  );
}
const Which = ({ s }: { s: Scene }) => <ButtonGroup label="Which to try" options={['notice', 'alarm'] as const} value={s.ring} onChange={s.setRing} labels={{ notice: 'Notification', alarm: 'Alarm' }} />;
const Says = ({ s }: { s: Scene }) => (<>{s.lock && <p className="scene-says" role="status">{s.lock}</p>}{s.off && <p className="scene-says">{s.off}</p>}<p className="scene-credit">No time on an event? It alerts you at 9:00 AM.</p></>);
const Bell = ({ s, size }: { s: Scene; size: number }) => <span className={`bell-mark ${s.left > 0 ? 'rung' : ''}`}><Icon name={s.ring === 'alarm' ? 'alarm' : 'bell'} size={size} /></span>;

/** The bell is the sun, half in the water. What is allowed is full of water. */
function TideAlerts({ s }: { s: Scene }) {
  const room = useShare(), { width } = usePage(), own = Math.round(useRoom(236, 0.25) / 2), r = !room.side ? own : room.low ? 92 : 122, sky = !room.side ? Math.round(r * 1.04) + 82 : room.low ? 180 : 250, wave = (y: number, w: number, high: number) => Array.from({ length: Math.ceil(w / 6) + 1 }, (_, i) => { const x = Math.min(w, i * 6); return `L${x} ${(y + Math.sin((x / w) * Math.PI * 2 + 0.5) * high).toFixed(2)}`; }).join('');
  return (
    <div className="scene scene-tide alert-tide">
      <Needs s={s}>{() => <svg className="fill" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden><path d="M0 6C20 0 32 1 50 5S82 12 100 5V12H0Z" /></svg>}</Needs>
      <div className="alert-sun" style={{ height: sky }}>
        <button type="button" className={s.on ? '' : 'pale'} disabled={!s.phone} onClick={s.tap} style={{ width: 2 * r, height: 2 * r, paddingTop: r * 0.28 }}><Bell s={s} size={Math.round(r * 0.74)} /><b>{s.words}</b></button>
        <svg className="scene-sky" width={width} height="40" aria-hidden><path className="water" d={`M0 40${wave(14, width, 6)}L${width} 40Z`} /></svg>
      </div>
      <div className="scene-sea" data-design="tide" data-deep><Which s={s} /><Says s={s} /></div>
    </div>
  );
}
/** Lines of print, and a bell as large as the page allows. */
function PosterAlerts({ s }: { s: Scene }) {
  const halves = useHalves(), size = useRoom(262, halves ? 0.29 : 0.27), bell = <button type="button" className={`great-bell ${s.on ? '' : 'pale'}`} disabled={!s.phone} onClick={s.tap}><Bell s={s} size={size} /><b>{s.words}</b></button>;
  // On its side the bell stands at the left with what it rings as, and what the phone allows at the right.
  if (halves) return <div className="scene scene-poster alert-poster halves"><div className="half">{bell}<Which s={s} /></div><div className="half"><Needs s={s} /><Says s={s} /></div></div>;
  return (
    <div className="scene scene-poster alert-poster">
      <Needs s={s} />
      {bell}
      <Which s={s} /><Says s={s} />
    </div>
  );
}
const ring = (size: number, k: number) => { const r = size / 2 + 11 + k * 11.5, bend = 0.5 + k * 0.62; return Array.from({ length: 121 }, (_, i) => { const a = (i / 120) * Math.PI * 2, q = r + bend * (Math.sin(a * 5 + k * 0.5) + 0.7 * Math.sin(a * 3 - k * 0.8)); return `${i ? 'L' : 'M'}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z'; };
/** A bell in the dark, and its sound going out from it. */
function MatterAlerts({ s }: { s: Scene }) {
  const { width: page, height } = usePage(), side = useBeside(), width = side ? Math.round(page * (side.two ? 0.44 : 0.38)) : page;
  // On its side the bell stands at the left, its rings as tall as the page, and what to choose stands beside it.
  const size = side ? Math.round(Math.min(168, width * (side.two ? 0.5 : 0.62))) : Math.round(Math.min(168, height * 0.18)), tall = side ? Math.min(460, side.tall - HEAD - UNDER - side.foot) : Math.round(Math.min(size + 200, height * 0.38)), rings = Math.ceil(Math.hypot(width / 2, tall / 2) / 11.5);
  const row = side ? page - width : page, step = side ? (row - side.edge) / 3 : (width - 32) / 3, from = side ? 0 : 16;
  return (
    <div className="scene scene-matter alert-matter">
      <div className="scene-field" style={{ height: tall }}>
        <svg className={s.left > 0 ? 'rung' : ''} width={width} height={tall} viewBox={`${-width / 2} ${-tall / 2} ${width} ${tall}`} aria-hidden>{Array.from({ length: rings }, (_, k) => <path key={k} d={ring(size, k)} style={{ animationDelay: `${k * 70}ms` }} opacity={Math.max(0, 0.66 * (1 - (size / 2 + 11 + k * 11.5) / (tall * 0.56))).toFixed(3)} />)}</svg>
        <button type="button" className={s.on ? '' : 'pale'} disabled={!s.phone} onClick={s.tap} style={{ width: size, height: size }}><Bell s={s} size={Math.round(size * 0.36)} /><b>{s.words}</b></button>
      </div>
      <div className="scene-tell">
      <Which s={s} />
      <div className="needs-field"><Field width={row} height={96} gap={6} bodies={ALLOW.map((_, i) => ({ x: from + step * (i + 0.5), y: 48, r: 27 }))} /><Needs s={s} size={24} /></div>
      <Says s={s} />
      </div>
    </div>
  );
}
/** A leaf for each thing that is allowed, and the bell printed in red. */
function WallAlerts({ s }: { s: Scene }) {
  const { side, low } = useShare(), { height } = usePage(), tall = !side ? Math.round(Math.min(300, height * 0.33)) : low ? 190 : 300;
  return (
    <div className="scene scene-wall alert-wall">
      <Needs s={s} size={40}>{(on) => on && <Punched n={6} />}</Needs>
      <button type="button" className={`printed-bell ${s.on ? '' : 'pale'}`} style={{ height: tall }} disabled={!s.phone} onClick={s.tap}><Bell s={s} size={Math.round(tall * 0.5)} /><b>{s.words}</b></button>
      <Which s={s} /><Says s={s} />
    </div>
  );
}
function TilesAlerts({ s }: { s: Scene }) {
  const { height } = usePage(), halves = useHalves(), tall = Math.round(halves ? Math.min(316, Math.max(120, halves.tall - 160 - halves.foot)) : Math.min(316, height * 0.34)), bell = <button type="button" className={`bell-tile ${s.on ? '' : 'pale'}`} style={{ height: tall }} disabled={!s.phone} onClick={s.tap}><Bell s={s} size={Math.round(tall * 0.52)} /><b>{s.words}</b></button>;
  // On its side the bell stands at the left with what it rings as, and what the phone allows one under the other at the right.
  if (halves) return <div className="scene scene-tiles alert-tiles halves"><div className="half">{bell}<Which s={s} /></div><Needs s={s} size={28} /><Says s={s} /></div>;
  return (
    <div className="scene scene-tiles alert-tiles">
      <Needs s={s} size={30} />
      {bell}
      <Which s={s} /><Says s={s} />
    </div>
  );
}

const SCENES: Record<string, (p: { s: Scene }) => ReactElement> = { tide: TideAlerts, poster: PosterAlerts, matter: MatterAlerts, wall: WallAlerts, tiles: TilesAlerts };
export function AlertScene({ design }: { design: string }) { const s = useAlertScene(), Scene = SCENES[design]; return <Scene s={s} />; }
