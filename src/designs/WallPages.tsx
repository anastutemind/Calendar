import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import type { DayLight, Item, Moon } from './inner';
import { MoonWhen } from './MoonWhen';
import { along, BackTo, Evening, FlatMoon, kinds, LightHead, Stages } from './InnerParts';
import { edgeOf } from './edge';
import { useShare } from './room';

// Between the moons, and never on a word.
const FOUR = [[2, 14], [25, 11], [50, 34], [75, 12], [98, 30], [25, 47], [75, 45], [50, 8], [1.5, 62], [98.5, 64]], TWO = [[5, 20], [49, 10], [53, 42], [95, 16], [9, 52], [91, 50], [42, 24], [60, 22]];
/** The moons printed in yellow on the night. */
export const WallMoons = ({ moons, south, width }: { moons: Moon[]; south: boolean; width: number }) => (
  <div className="wall-moons">
    {(moons.length > 2 ? FOUR : TWO).map(([x, y]) => <i key={`${x} ${y}`} style={{ left: `${x}%`, top: `${y}%` }} />)}
    {moons.map((m) => <button key={m.key} type="button" aria-label={`${m.name}, ${m.sub}`} onClick={m.onPick}><span><FlatMoon angle={m.angle} size={60} south={south} /></span><b>{m.name}</b><small><MoonWhen of={m} room={moons.length > 2 ? Math.min(150, (width - 24) / moons.length - 6) : 150} px={14} /></small></button>)}
  </div>
);

const Holes = ({ n }: { n: number }) => <span className="holes" aria-hidden>{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>;
/** A leaf of the calendar for each day, three to a row. */
const Leaves = ({ items, foot }: { items: Item[]; foot: (i: Item) => ReactNode }) => (
  <div className="day-leaves">
    {items.map((i) => (
      <button key={i.key} type="button" className={`day-leaf ${kinds(i)}`} aria-label={i.say} onClick={i.onPick}>
        <Holes n={6} /><span className={`leaf-day ${i.language}`}>{i.number}</span><b><span>{i.emoji && <i className="emoji">{i.emoji} </i>}{i.name}</span></b><small>{foot(i)}</small><Evening of={i} />
      </button>
    ))}
  </div>
);
export const WallDays = ({ items }: { items: Item[] }) => <Leaves items={items} foot={(i) => <>{i.sub}{i.off && ', day off'}</>} />;

/** A torn edge of hills, the same on every phone. */
const ridge = (width: number, tall: number, seed: number, high: number) => {
  let d = `M0 ${tall}`;
  for (let x = 0; x <= width + 3; x += 3) { let v = 0; for (let o = 0; o < 5; o++) { const q = x * 0.011 * 2 ** o + seed * (o + 1.7); v += (Math.abs((((q % 2) + 2) % 2) - 1) * high) / 1.75 ** o; } d += `L${x} ${(high * 2.2 - v).toFixed(1)}`; }
  return `${d}L${width + 3} ${tall}Z`;
};
const SEEDS = [0.35, 1.9, 3.3, 5.2, 7.6], ROW = 92, PEAK = 42;

/**
 * Where the printed sun stands at a part `k` of the day and `up` of its highest. It climbs fast at first, and the word under it makes
 * room, so that the two never touch.
 */
export function sunOver(width: number, k: number, up: number | undefined) {
  const sky = 232, side = 54, x = side + k * (width - 2 * side), y = sky + 34 - (up === undefined ? 0 : 16 + Math.pow(up, 0.42) * (sky - 62));
  return { x, y, aside: up === undefined ? 0 : makeRoom(width, sky, x, y) };
}
/** How far the word "Daylight" steps aside for the sun. */
function makeRoom(width: number, sky: number, x: number, y: number) {
  const r = 34, top = sky - 84, half = 60;
  const away = x - width / 2, near = top - 5 - y, reach = near >= r ? 0 : Math.sqrt(r * r - Math.max(0, near) ** 2), need = half + reach + 5 - Math.abs(away);
  return reach === 0 || need <= 0 ? 0 : -Math.sign(away || 1) * need;
}
/** The same on a screen that lies on its side. By day it stays over the hills and between the two times at the edges; after sunset a small sun stands in the hill of its hour, beside the name. Nothing lies over it, so that it can always be taken. */
export function sunWide(light: Pick<DayLight, 'at' | 'moments' | 'noon'>, { width, edge, sky, row, flat }: { width: number; edge: number; sky: number; row: number; flat: boolean }, k: number, up: number | undefined) {
  const low = sky - 58, side = edge + 110, i = light.moments.findIndex((m, n) => n > 0 && light.at < m) - 1;
  if (up === undefined) { const off = flat ? 106 : 0.262 * width, hill = i < 5 ? 4 - i : i - 6; return { x: light.at > light.noon ? width - edge - off : edge + off, y: sky - 14 + row * Math.min(4, Math.max(1, hill)) + (flat ? 25 : 34), aside: 0 }; }
  const x = side + k * (width - 2 * side), y = low - Math.pow(up, 0.42) * (low - 40);
  return { x, y, aside: makeRoom(width, sky, x, y) };
}

/** Printed hills, one behind the other, from noon down to the night. The sun sinks behind the first of them. */
export function WallLight({ light, width: upright }: { light: DayLight; width: number }) {
  const room = useShare(), edge = edgeOf(room), flat = room.low, width = room.side ? room.page : upright, sky = flat ? 180 : 232, row = flat ? 50 : ROW, side = room.side ? edge + 110 : 54;
  const k = along(light, light.at), set = light.at < light.moments[4] || light.at > light.moments[7], up = Math.max(0, light.alt) / Math.max(1, light.noonAlt), r = room.side && set ? 22 : 34, far = room.side ? 1400 : 700;
  const { x, y, aside } = room.side ? sunWide(light, { width, edge, sky, row, flat }, k, set ? undefined : up) : sunOver(width, k, set ? undefined : up), held = useRef(false), box = useRef<HTMLDivElement>(null);
  const move = (e: { clientX: number; clientY: number }) => {
    const b = box.current!.getBoundingClientRect(), down = e.clientY - b.top - (sky - 14), { moments } = light;
    // On its side the sun can also be led down through the hills: the morning's at the left, the evening's at the right.
    if (room.side && down > 0) { const early = e.clientX - b.left < width / 2, n = Math.min(4, Math.floor(down / row)), part = Math.min(0.98, down / row - n), j = early ? 4 - n : 6 + n; light.go(moments[j] + (moments[j + 1] - moments[j]) * (early ? 1 - part : part)); return; }
    light.go(light.moments[4] + ((e.clientX - b.left - side) / (width - 2 * side)) * (light.moments[7] - light.moments[4]));
  };
  const day = light.stages[0];
  const sun = <i className={`printed-sun ${room.side && set ? 'under' : ''}`} {...light.slider} style={{ left: x - r, top: y - r, width: 2 * r, height: 2 * r }} onClick={(e) => e.stopPropagation()} onPointerDown={(e) => { held.current = true; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e: PointerEvent) => { if (held.current) move(e); }} onPointerUp={() => { held.current = false; }} onPointerCancel={() => { held.current = false; }}>{room.side && set ? null : light.time.split(' ')[0]}</i>;
  return (
    <section className="wall-light">
      <LightHead light={light}><p className="light-now" aria-live="polite"><b>{light.time}</b><span>{light.name}, {light.says}</span><BackTo light={light} /></p></LightHead>
      <div ref={box} className="printed" style={{ '--sky': `${sky}px`, '--row': `${row}px` } as CSSProperties}>
        <div className="air" onClick={move}>
          <svg width={width} height={sky + 60} aria-hidden><g style={{ transform: `translate(${x.toFixed(1)}px, ${(room.side && set ? sky + 34 : y).toFixed(1)}px)` }}>{Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2, b = a + Math.PI / 28; return <path key={i} d={`M0 0L${(Math.cos(a) * far).toFixed(1)} ${(Math.sin(a) * far).toFixed(1)}L${(Math.cos(b) * far).toFixed(1)} ${(Math.sin(b) * far).toFixed(1)}Z`} />; })}</g></svg>
          {!room.side && <span className="peak"><small>Highest</small><b>{light.highest}</b></span>}
          <span className="full" style={{ transform: `translateX(${aside.toFixed(1)}px)` }}><b>Daylight</b><small>Full, clear light</small></span>
          <b className="from">{light.golden[0]}</b><b className="until">{light.golden[1]}</b>
          <span className="sr-only">{day.early.from}</span>
          {!room.side && sun}
        </div>
        <div className="hills"><Stages light={light}>{(id, i) => <svg className={`hill ${id}`} width={width + 3} height={row + PEAK + 2} aria-hidden><path d={ridge(width, row + PEAK + 2, SEEDS[i], 19)} /></svg>}</Stages></div>
        {room.side && sun}
      </div>
      <div className="printed-facts"><span><small>Sunrise</small><b>{light.sunrise}</b></span><span><small>{light.length}</small><small>{light.change}</small></span>{room.side && <span><small>Highest</small><b>{light.highest}</b></span>}<span><small>Sunset</small><b>{light.sunset}</b></span></div>
    </section>
  );
}

export function WallYear({ months, next, left, children }: { months: { key: string; title: ReactNode; items: Item[] }[]; next?: Item; left: { days: number; sundays: number; /** As the main calendar counts it. */ year: ReactNode }; children?: ReactNode }) {
  return (
    <div className="wall-year">
      {next && <button type="button" className={`big-leaf ${next.off ? 'off' : next.own ? 'own' : ''}`} aria-label={next.say} onClick={next.onPick}><Holes n={14} /><span className={`leaf-day ${next.language}`}>{next.number}</span><span className="big-leaf-words"><strong>{next.emoji && `${next.emoji} `}{next.name}</strong><small>{next.detail}</small></span><span className="big-leaf-foot"><b>{next.away}<Evening of={next} /></b>{left.days > 0 && <span>{left.days} {left.days === 1 ? 'day' : 'days'} off left in {left.year}{left.sundays > 0 && `, ${left.sundays} on a Sunday`}</span>}</span></button>}
      {children}
      {months.map((m) => <section key={m.key}><div className="leaf-title">{m.title}</div><Leaves items={m.items} foot={(i) => <>{i.sub}{i.sub && ', '}{i.away?.toLowerCase()}</>} /></section>)}
    </div>
  );
}
