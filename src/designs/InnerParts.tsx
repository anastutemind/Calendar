import type { CSSProperties, ReactNode } from 'react';
import { clamp } from './motion';
import { lateHalf, type DayLight, type Item } from './inner';
import { layNumber } from './bigNumber';

/** A moon in two flat colours: what is lit, and what is not. */
export function FlatMoon({ angle, size, south = false }: { angle: number; size: number; south?: boolean }) {
  const r = 50, a = ((angle % 360) + 360) % 360, bulge = Math.abs(Math.cos((a * Math.PI) / 180)) * r, thin = a < 90 || a > 270, full = Math.abs(a - 180) < 9, none = a < 9 || a > 351;
  return (
    <svg className="flat-moon" width={size} height={size} viewBox="0 0 100 100" aria-hidden style={south ? { transform: 'rotate(180deg)' } : undefined}>
      <circle className="dark" cx="50" cy="50" r={full ? 49 : r} />
      {full ? <circle className="lit" cx="50" cy="50" r={r} /> : !none && <path className="lit" d={`M50 0A50 50 0 0 1 50 100A${bulge} 50 0 0 ${thin ? 0 : 1} 50 0Z`} transform={a < 180 ? undefined : 'matrix(-1 0 0 1 100 0)'} />}
    </svg>
  );
}

/** A number in Poster's big figures, as wide as it is. */
export function Figure({ text, language, size }: { text: string; language: string; size: number }) {
  // Laid out in far more room than it needs, so that only the height decides its size.
  const { parts, at, k, line, top, seen, tall } = layNumber(text, language, 9999, size, undefined, 0), px = (n: number) => Math.round(n * 100) / 100;
  return <svg className="big-figure" width={px(seen)} height={size} aria-hidden><g transform={`translate(0 ${px(line + Math.min(0, size - top - tall))}) scale(${k.toFixed(4)})`}>{parts.map((f, i) => <path key={i} d={f.d} transform={`translate(${at[i].toFixed(2)} 0)`} />)}</g></svg>;
}

/** Days one under the other: the number, what it is, and when. */
export function Lines({ items, number, far, style, className = '' }: { items: Item[]; /** The number in the design's own way. */ number?: (i: Item) => ReactNode; far?: (i: Item) => ReactNode; style?: (i: Item, n: number) => CSSProperties | undefined; className?: string }) {
  return (
    <div className={`lines ${className}`}>
      {items.map((i, n) => (
        <button key={i.key} type="button" aria-label={i.say} className={kinds(i)} style={style?.(i, n)} onClick={i.onPick}>
          <span className={`line-number ${i.language}`}>{number ? number(i) : i.number}</span>
          <span className="line-name"><b>{i.emoji && <><i className="emoji">{i.emoji}</i> </>}{i.name}</b>{i.detail && !i.lesser && <small>{i.detail}</small>}</span>
          <span className="line-far">{far ? far(i) : <span>{i.sub}{i.off && ', day off'}</span>}</span>
        </button>
      ))}
    </div>
  );
}
/** The moon on the evening of a day, where it is told. */
export const Evening = ({ of: i }: { of: Item }) => (i.moon === undefined ? null : <FlatMoon angle={i.moon} size={14} />);
export const kinds = (i: Item) => `${i.off ? 'off' : i.own ? 'own' : ''} ${i.lesser ? 'lesser' : ''} ${i.past ? 'past' : ''} of-${i.family}`;

/** The place, the time that is looked at, and the way back to now. */
export function LightHead({ light, children }: { light: DayLight; children?: ReactNode }) {
  return (
    <>
      <div className="light-head"><h3>Light</h3><span>{light.place.name}</span></div>
      {children ?? <p className="light-now" aria-live="polite"><b>{light.time}</b><span>{light.name}, {light.says}</span><BackTo light={light} /></p>}
    </>
  );
}
export const BackTo = ({ light }: { light: DayLight }) => (light.back ? <button type="button" className="light-back" onClick={light.back}>{light.isToday ? 'Now' : 'Noon'}</button> : null);

/** Every kind of light with its two times. A touch on the left goes to the morning's, on the right to the evening's. */
export function Stages({ light, day = false, children }: { light: DayLight; /** Full daylight too. */ day?: boolean; children?: (id: string, i: number) => ReactNode }) {
  return (
    <>
      {light.stages.filter((s) => day || s.id !== 'day').map((s, i) => (
        <button key={s.id} type="button" className={`reach ${s.id} ${light.stage === s.id ? 'on' : ''}`} aria-label={`${s.name}: ${s.id === 'night' ? `until ${s.early.from}, from ${s.late.from}` : `${s.early.from} ${s.early.to}, ${s.late.from} ${s.late.to}`}`} onClick={(e) => light.toStage(s.id, lateHalf(e))}>
          {children?.(s.id, i)}
          <span className="early"><b>{s.early.from}</b><small>{s.early.to}</small></span>
          <span className="what"><b>{s.name}</b><small>{s.looks}</small></span>
          {s.id !== 'day' && <span className="late"><b>{s.late.from}</b><small>{s.late.to}</small></span>}
        </button>
      ))}
    </>
  );
}

/** Where the sun is on its way over the page: the kinds of light near the ground get a height of their own, so that there is room to name them. */
export const heightOf = (alt: number, noonAlt: number, tall: number, low: number) => (alt <= 6 ? (low * (alt + 0.833)) / 6.833 : low + ((tall - low) * (alt - 6)) / Math.max(1, noonAlt - 6));
export const along = (light: DayLight, t: number) => clamp((t - light.moments[4]) / (light.moments[7] - light.moments[4]));
