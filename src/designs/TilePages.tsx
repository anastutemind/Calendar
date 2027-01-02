import { useMemo, useRef, type PointerEvent, type ReactNode } from 'react';
import { sunAltitude } from '../utils/astro';
import { stageAt } from '../utils/skyColor';
import { Half } from './Half';
import { useHalves } from './halves';
import { bento, type DayLight, type Item, type Moon } from './inner';
import { MoonWhen } from './MoonWhen';
import { BackTo, Evening, FlatMoon, kinds, Stages } from './InnerParts';
import { play } from './sound';

/** The moons as tiles, each in a colour of its own. */
export const TileMoons = ({ moons, south, width }: { moons: Moon[]; south: boolean; width: number }) => (
  <div className="tile-moons">
    {moons.map((m) => <button key={m.key} type="button" className={m.name.toLowerCase().replace(/^next /, '').split(' ')[0]} aria-label={`${m.name}, ${m.sub}`} onClick={m.onPick}><FlatMoon angle={m.angle} size={54} south={south} /><b>{m.name}</b><small><MoonWhen of={m} room={Math.min(150, (width - 60) / moons.length - 8)} /></small></button>)}
  </div>
);

/** Blocks that always fill their rows; what matters more is larger and has a colour. */
function Blocks({ items, foot, corner }: { items: Item[]; foot: (i: Item) => ReactNode; corner?: (i: Item) => ReactNode }) {
  const wide = bento(items.map((i) => i.off || i.own));
  return (
    <div className="bento">
      {items.map((i, n) => (
        <button key={i.key} type="button" className={`day-tile w${wide[n]} ${kinds(i)}`} aria-label={i.say} onClick={i.onPick}>
          <span className="tile-top"><span className={`tile-day ${i.language}`}>{i.number}</span>{i.emoji && (i.off || i.own) ? <i className="emoji">{i.emoji}</i> : corner && <small>{corner(i)}</small>}<Evening of={i} /></span>
          <b>{i.name}</b><small>{foot(i)}</small>
        </button>
      ))}
    </div>
  );
}
export const TileDays = ({ items }: { items: Item[] }) => <Blocks items={items} foot={(i) => <span>{i.sub}{i.off && ', day off'}</span>} />;

/** A tile for every hour, in the colour of its light. A finger goes over them from hour to hour. */
export function TileLight({ light }: { light: DayLight }) {
  const grid = useRef<HTMLDivElement>(null), held = useRef(false), two = !!useHalves(), hour = Math.floor((light.at - light.start) / 3_600_000);
  const colours = useMemo(() => Array.from({ length: 24 }, (_, h) => { const alt = sunAltitude(light.start + (h + 0.5) * 3_600_000, light.place), s = stageAt(alt); return s === 'day' ? (alt < 20 ? 'soft' : 'day') : s; }), [light.start, light.place]);
  const to = (h: number) => { if (h === hour) return; play('tile', `tile-${1 + (h % 3)}` as 'tile-1', 0.3); light.go(light.start + h * 3_600_000); };
  const move = (e: PointerEvent) => { const b = grid.current!.getBoundingClientRect(), c = Math.floor(((e.clientX - b.left) / b.width) * 6), r = Math.floor(((e.clientY - b.top) / b.height) * 4); if (c >= 0 && c < 6 && r >= 0 && r < 4) to(r * 6 + c); };
  return (
    <section className={`tile-light ${two ? 'halves' : ''}`}>
      <Half on={two}><div className="light-head"><h3>Light</h3><span>{light.place.name}</span></div>
      <div ref={grid} className="hour-tiles" onPointerMove={(e) => { if (held.current) move(e); }} onPointerUp={() => { held.current = false; }} onPointerCancel={() => { held.current = false; }}>
        {colours.map((c, h) => <button key={h} type="button" className={`${c} ${h === hour ? 'on' : ''}`} aria-pressed={h === hour} aria-label={`${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`} data-own-drag={h === hour ? true : undefined} onPointerDown={h === hour ? (e) => { held.current = true; grid.current!.setPointerCapture(e.pointerId); } : undefined} onClick={() => to(h)}><b>{h % 12 || 12}</b><small>{h < 12 ? 'AM' : 'PM'}</small></button>)}
      </div>
      <div className="light-tiles" aria-live="polite">
        <div className="now-tile"><b>{light.time}</b><span>{light.name}, {light.says}</span><small>Highest {light.highest}</small><BackTo light={light} /></div>
        <div className="sun-tile"><p><span>Sunrise</span><b>{light.sunrise}</b></p><p><span>Sunset</span><b>{light.sunset}</b></p><p><b>{light.length}</b></p></div>
      </div></Half>
      <Half on={two}><p className="light-length">{light.change}</p>
      <div className="reach-tiles"><Stages light={light} day /></div></Half>
    </section>
  );
}

export function TileYear({ months, next }: { months: { key: string; title: ReactNode; items: Item[] }[]; next?: Item }) {
  return (
    <div className="tile-year">
      {next && <button type="button" className={`big-tile ${kinds(next)}`} aria-label={next.say} onClick={next.onPick}><span className="tile-top"><span className={`tile-day ${next.language}`}>{next.number}</span><Evening of={next} />{next.emoji && <i className="emoji">{next.emoji}</i>}</span><strong>{next.name}</strong><small>{next.detail}, {next.away?.toLowerCase()}</small></button>}
      {months.map((m) => <section key={m.key}><div className="tile-title">{m.title}</div><Blocks items={m.items} corner={(i) => i.sub} foot={(i) => <>{i.detail && !i.lesser && <span>{i.detail}</span>}{i.away}</>} /></section>)}
    </div>
  );
}
