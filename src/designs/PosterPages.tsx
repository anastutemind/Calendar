import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import type { DayLight, Item, Moon } from './inner';
import { MoonWhen } from './MoonWhen';
import { heightFor } from './bigNumber';
import { useHalves } from './halves';
import { BackTo, Evening, Figure, FlatMoon, LightHead, Lines, Stages } from './InnerParts';
import { useShare } from './room';

/** Four discs, the full one the largest, in black and red. */
export function PosterMoons({ moons, width, south }: { moons: Moon[]; width: number; south: boolean }) {
  // In half a page two of them have less room than they would take.
  const halves = useHalves(), few = halves ? Math.min(124, Math.floor(((halves.inner - 32) / 2 - 28) / 2)) : 124;
  const room = width - 40 - (moons.length - 1) * 10, sizes = moons.map((m) => 0.8 + 0.4 * ((1 - Math.cos((m.angle * Math.PI) / 180)) / 2) ** 1.6), sum = sizes.reduce((a, b) => a + b, 0), most = moons.length < 4 ? few : 999;
  return (
    <div className="poster-moons">
      {moons.map((m, i) => { const d = Math.floor(Math.min(most, (room * sizes[i]) / sum)); return <button key={m.key} type="button" aria-label={`${m.name}, ${m.sub}`} onClick={m.onPick} style={{ width: d }}><FlatMoon angle={m.angle} size={d} south={south} /><b>{m.name}</b><small><MoonWhen of={m} room={d + (moons.length < 4 ? (halves ? 20 : 36) : 6)} px={13.5} /></small></button>; })}
    </div>
  );
}

const Big = (i: Item) => <Figure text={i.number} language={i.language} size={i.off || i.own ? 54 : 27} />;
export const PosterDays = ({ items }: { items: Item[] }) => <Lines items={items} className="poster-lines" number={Big} />;

/** The sun as one red disc that sinks behind the lines of the evening. The time stands still on it, and turns black where the sun has left it. */
export function PosterLight({ light, width: whole }: { light: DayLight; width: number }) {
  // On its side it has the left of the page, and the evening the right.
  const halves = useHalves(), { side, page } = useShare(), width = halves ? Math.round(halves.page * 0.42) : side ? page : whole, ground = halves?.low ? 250 : 318, d = Math.min(300, width * 0.73, halves ? (ground - 30) / 0.95 : 300), figure = halves ? Math.min(62, Math.floor(width * 0.22)) : 62, up = Math.max(-0.2, Math.min(1, (light.alt + 0.833) / (light.noonAlt + 0.833))), y = ground + d / 2 - up * d * 0.95, middle = ground - d * 0.44, held = useRef<{ x: number; at: number } | null>(null);
  const [clockNow, half] = light.time.split(' '), [h, m] = clockNow.split(':');
  const words = <span className="sun-words" style={{ width }}><b><Figure text={h} language="english" size={figure} /><i /><Figure text={m} language="english" size={figure} /><em>{half}</em></b><small className="now">{light.name}, {light.says}</small></span>;
  const move = (e: PointerEvent) => { if (held.current) light.go(held.current.at + ((e.clientX - held.current.x) / width) * 20 * 3_600_000); };
  return (
    <section className="poster-light" style={halves ? { '--half': `${width}px` } as CSSProperties : undefined}>
      <LightHead light={light}><p className="light-back-line"><BackTo light={light} /></p></LightHead>
      <div className="sunset" style={{ height: ground, '--d': `${d}px` } as CSSProperties}>
        <div className="in-ink" style={{ top: middle }}>{words}</div>
        <div className="disc" style={{ left: width / 2 - d / 2, top: y - d / 2, width: d, height: d }} aria-hidden><div style={{ left: d / 2 - width / 2, top: middle - (y - d / 2) }}>{words}</div></div>
        <small className="noon">Highest {light.highest}</small><span className="rise"><small>Sunrise</small><b>{light.sunrise}</b></span><span className="set"><small>Sunset</small><b>{light.sunset}</b></span>
        <i className="grip" {...light.slider} style={{ left: width / 2 - d / 2, width: d }} onPointerDown={(e) => { held.current = { x: e.clientX, at: light.at }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={move} onPointerUp={() => { held.current = null; }} onPointerCancel={() => { held.current = null; }} />
      </div>
      <div className="blinds"><Stages light={light} /></div>
      <p className="light-length"><b>{light.length}</b><span>of sun, {light.change.replace(/^S/, 's')}</span></p>
    </section>
  );
}

export function PosterYear({ months, next, width }: { months: { key: string; title: ReactNode; items: Item[] }[]; next?: Item; width: number }) {
  // On its side the next one stands at the left and stays there, and the year goes past at the right.
  const halves = useHalves(), { side } = useShare(), most = Math.min(208, width * (width < 400 && next && next.number.length > 1 ? 0.42 : 0.5)), size = next && halves ? heightFor(next.number, next.language, halves.hero, halves.low ? Math.min(170, halves.tall - 206) : 250) : side ? 96 : most;
  return (
    <div className="poster-year">
      {next && <button type="button" className={`poster-soon ${next.off ? 'off' : ''}`} aria-label={next.say} onClick={next.onPick}><Figure text={next.number} language={next.language} size={size} /><span><strong>{next.emoji && `${next.emoji} `}{next.name}</strong><small>{next.detail}</small><b><Evening of={next} />{next.away}</b></span></button>}
      {months.map((m) => <section key={m.key}><div className="poster-month">{m.title}</div><Lines items={m.items} className="poster-lines" number={Big} far={(i) => <>{i.sub !== '' && <i>{i.sub}</i>}<b>{i.away}<Evening of={i} /></b></>} /></section>)}
    </div>
  );
}
