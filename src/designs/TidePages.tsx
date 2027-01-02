import { useMemo, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { useSettings } from '../context/SettingsContext';
import { sunAltitude } from '../utils/astro';
import type { DayLight, Item, Moon } from './inner';
import { MoonWhen, moreUnder } from './MoonWhen';
import { along, Evening, heightOf, LightHead, Lines, Stages } from './InnerParts';
import { washing } from './sound';
import { edgeOf, isBroad } from './edge';
import { useShare } from './room';

const wave = (width: number, y: number, high: number, from = 0) => Array.from({ length: Math.ceil(width / 6) + 1 }, (_, i) => { const x = Math.min(width, i * 6); return `L${x} ${(y + Math.sin((x / width) * Math.PI * 2 + from) * high).toFixed(2)}`; }).join('');

/** The moons float: as much of each is out of the water as is lit. */
export function TideMoons({ moons, width }: { moons: Moon[]; width: number }) {
  const { settings } = useSettings();
  const edge = 20, step = (width - 2 * edge) / moons.length, r = Math.min(34, step / 2 - 9), line = 2 * r + 14, tall = line + 2 * r + 16;
  const at = (i: number) => edge + step * (i + 0.5), surface = (x: number) => line + Math.sin((x / width) * Math.PI * 2) * 4;
  return (
    <div className="tide-moons" style={{ height: tall + 42 + moreUnder(moons, settings) }}>
      <svg width={width} height={tall} aria-hidden>
        <path className="water" d={`M0 ${tall}${wave(width, line, 4)}L${width} ${tall}Z`} />
        {moons.map((m, i) => {
          const lit = (1 - Math.cos((m.angle * Math.PI) / 180)) / 2, x = at(i), s = surface(x), out = lit > 0.97 ? 2 * r + 3 : lit < 0.03 ? -3 : 2 * r * lit, y = s + r - out, id = `under-${m.key}`;
          return <g key={m.key}><clipPath id={id}><path d={`M0 ${2 * tall}${wave(width, line, 4)}L${width} ${2 * tall}Z`} /></clipPath><circle className="dry" cx={x} cy={y} r={r} />{lit < 0.97 && <circle className="wet" cx={x} cy={y} r={r + 0.4} clipPath={`url(#${id})`} />}</g>;
        })}
      </svg>
      {moons.map((m, i) => <button key={m.key} type="button" aria-label={`${m.name}, ${m.sub}`} onClick={m.onPick} style={{ left: at(i) - step / 2, width: step }}><b>{m.name}</b><small><MoonWhen of={m} room={step - 6} px={13.5} /></small></button>)}
    </div>
  );
}

export const TideDays = ({ items }: { items: Item[] }) => <Lines items={items} className="tide-lines" />;

/** The day as the sun's way over the water, and the evening as the water growing deeper under it. On a phone that lies on its side both are seen together. */
export function TideLight({ light, width: upright }: { light: DayLight; width: number }) {
  const room = useShare(), edge = edgeOf(room), flat = room.low, width = room.side ? room.page : upright;
  const ground = flat ? 150 : 316, top = flat ? 38 : 44, low = flat ? 34 : 48, side = room.side ? edge + 6 : 30, row = flat ? 42 : 70, across = (t: number) => side + along(light, t) * (width - 2 * side);
  const way = useMemo(() => Array.from({ length: 73 }, (_, i) => { const t = light.moments[4] + ((light.moments[7] - light.moments[4]) * i) / 72; return `${i ? 'L' : 'M'}${(side + (i / 72) * (width - 2 * side)).toFixed(1)} ${(ground - heightOf(sunAltitude(t, light.place), light.noonAlt, ground - top, low)).toFixed(1)}`; }).join(''), [light.moments, light.place, light.noonAlt, width, ground, top, low, side]);
  const up = light.at >= light.moments[4] && light.at <= light.moments[7], late = light.at > light.noon;
  // Below the ground the sun sinks through one kind of light after the other, beside their names.
  const off = flat ? edge + 108 : 0.262 * width, x = up ? across(light.at) : late ? width - off : off;
  const deep = () => { const { moments, at } = light, i = moments.findIndex((m, n) => n > 0 && at < m) - 1, k = (at - moments[i]) / (moments[i + 1] - moments[i]), rowOf = i < 5 ? 3 - i : i - 7; return ground + row * (rowOf + (i < 5 ? 1 - k : k)); };
  const y = up ? ground - heightOf(light.alt, light.noonAlt, ground - top, low) : Math.min(ground + row * 4 - 16, Math.max(ground + 14, deep()));
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.type === 'pointermove' && !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const b = (e.currentTarget.closest('.tide-light-sky') ?? e.currentTarget).getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top, { moments } = light;
    if (e.type === 'pointermove') washing(Math.min(1, Math.hypot(e.movementX, e.movementY) / 14));
    if (py <= ground) { light.go(moments[4] + ((px - side) / (width - 2 * side)) * (moments[7] - moments[4])); return; }
    const n = Math.min(3, Math.floor((py - ground) / row)), k = Math.min(0.98, (py - ground) / row - n), i = px < width / 2 ? 3 - n : 7 + n;
    light.go(moments[i] + (moments[i + 1] - moments[i]) * (px < width / 2 ? 1 - k : k));
  };
  return (
    <section className="tide-light">
      <LightHead light={light} />
      <div className="tide-light-sky" style={{ '--ground': `${ground}px`, '--line': `${row}px`, '--low': `${low}px` } as CSSProperties}>
        <div className="air" onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); light.go(light.moments[4] + ((e.clientX - b.left - side) / (width - 2 * side)) * (light.moments[7] - light.moments[4])); }}>
          <svg width={width} height={ground + 2} aria-hidden>
            <clipPath id="tide-low"><rect x="0" y={ground - low} width={width} height={low} /></clipPath>
            <path className="day" d={`${way}Z`} /><path className="golden" d={`${way}Z`} clipPath="url(#tide-low)" /><path className="way" d={way} />
          </svg>
          <span className="peak">Highest {light.highest}</span>
          <span className="rise"><small>Sunrise</small><b>{light.sunrise}</b></span><span className="set"><small>Sunset</small><b>{light.sunset}</b></span>
          <span className="full"><b>Daylight</b><small>{light.length}</small><small>{light.change}</small></span>
          <span className="low"><b>Golden hour</b><small>until {light.golden[0]}, and from {light.golden[1]}</small></span>
        </div>
        <div className="depths"><Stages light={light} /></div>
        <i className={`sun ${up ? '' : 'under'}`} {...light.slider} style={{ left: x, top: y }} onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={move} onPointerUp={() => washing(0)} onPointerCancel={() => washing(0)} />
      </div>
    </section>
  );
}

/** What is coming, near the surface; the further off, the deeper. */
export function TideYear({ months, next }: { months: { key: string; title: ReactNode; items: Item[] }[]; next?: Item }) {
  const { settings: { theme } } = useSettings(), deep = theme === 'dark' ? ['#1e5a49', '#1b5243', '#184a3c', '#154236', '#123b30', '#10342a', '#0d2d25', '#0b2720', '#09211b', '#081c17', '#071813', '#061410', '#05110e'] : ['#e4eee2', '#d5e7da', '#c0dccc', '#a9d2bf', '#8cc3ab', '#63ab90', '#37856b', '#287a61', '#1e715a', '#14654f', '#0d5b47', '#0a4c3b', '#083f31'];
  // Where there is room two days stand side by side, equally deep.
  const two = isBroad(useShare()), rows = (n: number) => (two ? Math.ceil(n / 2) : n);
  const starts = months.reduce<number[]>((all, m, i) => [...all, i ? all[i - 1] + rows(months[i - 1].items.length) + 1 : 0], []), at = (n: number) => Math.min(12, n), wet = (n: number) => theme === 'dark' || at(n) > 5;
  return (
    <div className="tide-year">
      {next && <button type="button" className={`tide-next ${next.off ? 'off' : ''}`} aria-label={next.say} onClick={next.onPick}><b className={next.language}>{next.number}</b><span><strong>{next.emoji && `${next.emoji} `}{next.name}</strong><small>{next.detail}</small><em>{next.away}<Evening of={next} /></em></span></button>}
      <div className="depth-list">
        {months.map((m, i) => (
          <section key={m.key} className={two ? 'pairs' : undefined}>
            <div className={`depth-title ${wet(starts[i]) ? 'wet' : ''}`} style={{ background: deep[at(starts[i])] }}>{m.title}</div>
            {m.items.map((o, n) => { const k = starts[i] + 1 + (two ? n >> 1 : n); return <Lines key={o.key} items={[o]} className={wet(k) ? 'wet' : at(k) > 2 ? 'mid' : ''} style={() => ({ background: deep[at(k)] })} far={(x) => <>{x.sub !== '' && <i>{x.sub}</i>}{x.away}<Evening of={x} /></>} />; })}
            {two && m.items.length % 2 === 1 && <i style={{ background: deep[at(starts[i] + rows(m.items.length))] }} />}
          </section>
        ))}
      </div>
    </div>
  );
}
