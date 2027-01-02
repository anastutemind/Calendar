import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../components/ui';
import { setFoot } from '../native';
import { useSettings } from '../context/SettingsContext';
import { Ball } from './Ball';
import { Field } from './Field';
import { Figure } from './InnerParts';
import { Bed, seatOn } from './MarbleRuns';
import { stillBall } from './still';
import { asStone } from './stone';
import { useShare } from './room';

/** The colour of a calendar, as a small stone where the design has stones. Without a colour it is this phone. */
export function Dot({ color, seed = 1, size = 26 }: { color?: string; seed?: number; size?: number }) {
  const { settings: { design } } = useSettings();
  if (design === 'marble') return <Ball size={size} shadow={false} className="shelf-dot" look={stillBall(color ? (color.toLowerCase() === '#dcae58' ? 'today' : asStone(color)) : 'ahead', seed)} />;
  return <span className={`shelf-dot flat ${color ? '' : 'none'}`} style={color ? { background: color } : undefined} aria-hidden />;
}

export interface Seat { id: string; name: string; sub?: string; color?: string }
/** One of a few, each in its seat. */
export function Seats({ options, value, onChange, label, one = false }: { options: Seat[]; value: string; onChange: (id: string) => void; label: string; /** One under the other. */ one?: boolean }) {
  return (
    <div className={`seats ${one ? 'one' : ''}`} role="radiogroup" aria-label={label}>
      {options.map((o, i) => (
        <button key={o.id} type="button" role="radio" aria-checked={value === o.id} onClick={() => onChange(o.id)}>
          <Dot color={o.color} seed={i * 5 + 2} /><span className="seat-words"><b>{o.name}</b>{o.sub && <small>{o.sub}</small>}</span>{value === o.id && <Icon name="tick" size={18} />}
        </button>
      ))}
    </div>
  );
}

/** Today in this app and in Google Calendar, side by side, as the design shows a day. */
export function Twins() {
  // On its side they have the left half of the page, where that is wide enough, and are drawn larger on a tablet.
  const { settings: { design } } = useSettings(), { side, low, aside, field, page } = useShare(), half = side && aside + field >= 730, w = half ? Math.round(page / (low ? 2 : 2.7)) : Math.min(520, page), day = String(new Date().getDate());
  const xs = half ? [w * 0.27, w * 0.73] : [w * 0.29, w * 0.71], r = Math.round(Math.min(46, w * (half ? 0.145 : 0.112))), box = Math.min(48, Math.round(w * 0.15));
  const top = 104, at = (x: number, half: number, y: number): CSSProperties => ({ left: x - half, top: y });
  const face = (i: number) => {
    if (design === 'marble') return <span key={i} className="twin" style={at(xs[i], r, seatOn(w, top, 1, xs[i], r) - r)}><Ball size={2 * r} look={{ ...stillBall(i ? 'ahead' : 'today', 4 + i * 7), type: 'x', main: { text: day, language: 'english' } }} /></span>;
    if (design === 'poster') return <span key={i} className="twin" style={{ left: xs[i], top: 34, translate: '-50% 0' }}><Figure text={day} language="english" size={124} /></span>;
    return <span key={i} className="twin" style={at(xs[i], box, design === 'wall' ? 32 : (design === 'tide' ? 92 : 80) - box)}><b>{day}</b></span>;
  };
  return (
    <div className={`sync-twins twins-${design}`} style={{ '--twin': `${2 * box}px` } as CSSProperties}><div className="twins-in">
      {design === 'marble' && <Bed width={w} top={top} />}
      {design === 'matter' && <Field width={w} height={160} bodies={xs.map((x) => ({ x, y: 80, r: box }))} />}
      {face(0)}{face(1)}
      <i className="twin-link" aria-hidden><Icon name="sync" size={26} /></i>
      <p style={{ left: xs[0] }}>This app</p><p style={{ left: xs[1] }}>Google Calendar</p>
    </div></div>
  );
}

/** A question over the page, with its answers one under the other. */
export function Ask({ title, text, options, onClose }: { title: string; text?: ReactNode; options: { label: string; bad?: boolean; pick: () => void }[]; onClose: () => void }) {
  // It stands on the foot of the screen, and the strip behind the phone's own bar goes on in its colour.
  const sheet = useRef<HTMLDivElement>(null);
  useEffect(() => { if (sheet.current) setFoot(getComputedStyle(sheet.current).backgroundColor); return () => { window.dispatchEvent(new Event('app-foot')); }; }, []);
  return createPortal(
    <div className="ask-shade" onClick={onClose}>
      <div ref={sheet} className="ask" role="alertdialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>{text && <p>{text}</p>}
        {options.map((o) => <button key={o.label} type="button" className={o.bad ? 'bad' : ''} onClick={() => { onClose(); o.pick(); }}>{o.label}</button>)}
        <button type="button" className="ask-not" data-ask-close onClick={onClose}>Cancel</button>
      </div>
    </div>, document.body);
}
