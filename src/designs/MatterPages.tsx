import { useEffect, useMemo, useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { useBeside } from './beside';
import { Field } from './Field';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import type { MoonPhase } from '../utils/moonPhase';
import type { ThemeMode } from '../types';
import { useSettings } from '../context/SettingsContext';
import { sunAltitude } from '../utils/astro';
import type { DayLight, Item, Moon } from './inner';
import { MoonWhen, moreUnder, whenWidth } from './MoonWhen';
import { Evening, LightHead, Lines, Stages } from './InnerParts';
import { ready } from './rails';
import { play } from './sound';

const INKS: Record<ThemeMode, string> = { dark: '243,241,237', light: '18,18,20' };
const PHASE = (a: number): MoonPhase => (a < 45 || a > 315 ? 'new' : a < 135 ? 'first-quarter' : a < 225 ? 'full' : 'last-quarter');
/** How far a line that passes `off` from a body of radius r is pushed aside, `past` along its way. */
const push = (r: number, past: number, off: number) => (r + 3) * Math.exp(-(past * past) / (2 * (r * 1.02 + 5) ** 2)) * Math.exp(-Math.abs(off) / (r * 1.5 + 10));

/** The moons on one line, and the thin lines of light that each of them bends, the full one most. */
export function MatterMoons({ moons, width }: { moons: Moon[]; width: number }) {
  const { settings } = useSettings(), canvas = useRef<HTMLCanvasElement>(null), pad = useBeside()?.edge ?? 22, tall = 204, mid = tall / 2, k = Math.min(1, width / 412);
  const laid = useMemo(() => {
    const radii = moons.map((m) => (22 + 27 * ((1 - Math.cos((m.angle * Math.PI) / 180)) / 2) ** 2) * k), gap = (width - 2 * pad - radii.reduce((a, r) => a + 2 * Math.max(r, 34 * k), 0)) / Math.max(1, moons.length - 1);
    return radii.map((r, i) => ({ r, x: moons.length === 1 ? width / 2 : pad + radii.slice(0, i).reduce((a, q) => a + 2 * Math.max(q, 34 * k), 0) + i * gap + Math.max(r, 34 * k) }));
  }, [moons, width, k, pad]);
  useEffect(() => {
    const g = ready(canvas.current, width, tall); if (!g) return;
    for (let n = -15; n <= 15; n++) {
      if (!n) continue;
      const off = n * 5.4; g.lineWidth = 0.8; g.strokeStyle = `rgba(${INKS[settings.theme]},${0.5 - 0.026 * Math.abs(n)})`; g.beginPath();
      for (let x = 0; x <= width; x += 3) g.lineTo(x, mid + off + laid.reduce((a, b) => a + Math.sign(n) * push(b.r, x - b.x, off), 0));
      g.stroke();
    }
  }, [laid, width, mid, settings.theme]);
  return (
    <div className="matter-moons" style={{ height: tall + 46 + moreUnder(moons, settings) }}>
      <canvas ref={canvas} style={{ width, height: tall }} aria-hidden />
      {moons.map((m, i) => { const { r, x } = laid[i], w = Math.max(74, 2 * r, m.time ? Math.min(160, whenWidth(m, settings, 12.5)) : 0); return (
        <button key={m.key} type="button" aria-label={`${m.name}, ${m.sub}`} onClick={m.onPick} style={{ left: Math.max(4, Math.min(width - w - 4, x - w / 2)), width: w }}>
          <span style={{ top: mid - r - 3, left: x - r - 3 - Math.max(4, Math.min(width - w - 4, x - w / 2)), width: 2 * r + 6, height: 2 * r + 6 }}><MoonIcon phase={PHASE(m.angle)} angle={m.angle} style={settings.moonIconStyle} size={Math.round(2 * r)} south={settings.userLocation.latitude < 0} /></span>
          <b>{m.name}</b><small><MoonWhen of={m} room={m.time ? w : Math.max(w, 78)} px={12.5} /></small>
        </button>); })}
    </div>
  );
}
export const MatterDays = ({ items }: { items: Item[] }) => <Lines items={items} className="matter-lines" />;

/** The day as a ring of fine lines, one for every five minutes, each as long and as bright as the light is strong. */
export function MatterLight({ light, width }: { light: DayLight; width: number }) {
  const { settings: { theme } } = useSettings(), canvas = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null), heard = useRef(0), side = useBeside(), split = !!side && side.page - 2 * side.edge >= 580;
  // On a screen that lies on its side the ring is as tall as the page, so that the whole day is seen at once, with what it tells beside it.
  const k = side ? Math.max(0.6, Math.min(1, (side.tall - side.foot - 52) / 372)) : Math.min(1, width / 412), r = 94 * k, size = 2 * (r + 92 * k) + 44, half = size / 2, turn = (t: number) => ((t - light.start) / 86_400_000) * Math.PI * 2 + Math.PI / 2;
  useEffect(() => {
    const g = ready(canvas.current, size, size); if (!g) return;
    for (let m = 0; m < 1440; m += 5) {
      const e = sunAltitude(light.start + m * 60_000, light.place), a = (m / 1440) * Math.PI * 2 + Math.PI / 2, high = Math.max(20, light.noonAlt);
      const bright = e > 0 ? 0.42 + (0.58 * e) / high : Math.max(0, (e + 18) / 18) * 0.4, long = (9 + 80 * Math.max(0, e > 0 ? 0.2 + (0.8 * e) / high : ((e + 18) / 18) * 0.2)) * k;
      const ink = e > 6 || e < -18 ? INKS[theme] : e > -0.833 ? (theme === 'dark' ? '255,196,120' : '176,98,8') : theme === 'dark' ? '222,160,150' : '150,66,52';
      g.strokeStyle = `rgba(${ink},${Math.max(0.2, bright)})`; g.lineWidth = 1.15; g.beginPath(); g.moveTo(half + Math.cos(a) * r, half + Math.sin(a) * r); g.lineTo(half + Math.cos(a) * (r + long), half + Math.sin(a) * (r + long)); g.stroke();
    }
  }, [light.start, light.place, light.noonAlt, theme, size, half, r, k]);
  const from = (x: number, y: number) => { const b = box.current!.getBoundingClientRect(), a = Math.atan2(y - b.top - half, x - b.left - half) - Math.PI / 2; light.go(light.start + ((a / (Math.PI * 2) + 2) % 1) * 86_400_000); };
  // The two words at the sides stand clear of the longest ray there.
  const ray = (m: number) => { const e = sunAltitude(light.start + m * 60_000, light.place), high = Math.max(20, light.noonAlt); return (9 + 80 * Math.max(0, e > 0 ? 0.2 + (0.8 * e) / high : ((e + 18) / 18) * 0.2)) * k; };
  // Where the page is too narrow for that, they go down to the shorter rays of the night.
  const wanted = r + 8 + Math.max(14, ray(345), ray(375), ray(1065), ray(1095)), most = (side ? size : width) / 2 - 46, aside = Math.min(wanted, most), lower = wanted > most ? 30 : 0;
  const a = turn(light.at), [time, ap] = light.time.split(' ');
  return (
    <section className={`matter-light ${split ? 'split' : ''}`} style={split ? { '--ring': `${size}px` } as CSSProperties : undefined}>
      <LightHead light={light}><></></LightHead>
      <div ref={box} className="light-ring" style={{ width: size, height: size, marginLeft: `calc(50% - ${half}px)` }} onClick={(e) => { const b = box.current!.getBoundingClientRect(), d = Math.hypot(e.clientX - b.left - half, e.clientY - b.top - half); if (d > r - 22) { from(e.clientX, e.clientY); play('glow', 'light-touch', 0.5); } }}>
        <canvas ref={canvas} style={{ width: size, height: size }} aria-hidden />
        <i className="at-noon">12 PM</i><i className="at-night">12 AM</i><i className="at-six" style={{ right: `calc(50% + ${aside}px)`, marginTop: lower }}>6 AM</i><i className="at-six" style={{ left: `calc(50% + ${aside}px)`, marginTop: lower }}>6 PM</i>
        <div className="ring-now" style={{ width: 2 * r - 20 }}><b>{time}<em>{ap}</em></b><strong>{light.name}</strong><small>{light.says}</small>{light.back && <button type="button" className="light-back" onClick={(e) => { e.stopPropagation(); light.back!(); }}>{light.isToday ? 'Now' : 'Noon'}</button>}</div>
        <i className="bead" {...light.slider} style={{ left: half + Math.cos(a) * (r - 11), top: half + Math.sin(a) * (r - 11) }} onClick={(e) => e.stopPropagation()} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); play('glow', 'light-touch', 0.5); }}
          onPointerMove={(e: PointerEvent) => { if (!e.currentTarget.hasPointerCapture(e.pointerId)) return; from(e.clientX, e.clientY); if (e.timeStamp - heard.current > 900) { heard.current = e.timeStamp; play('light', 'light-bend', 0.35); } }} />
      </div>
      <div className="ring-facts"><span><small>Sunrise</small><b>{light.sunrise}</b></span><span><small>Highest</small><b>{light.highest.replace(' up', '')}</b></span><span><small>Sunset</small><b>{light.sunset}</b></span></div>
      <p className="light-length">{light.length} of daylight, {light.change.replace(/^S/, 's')}</p>
      <div className="ring-stages"><Stages light={light} /></div>
    </section>
  );
}

/** The thin lines beside one day, as a picture that is stretched to its height: they bend round the body and run on into the next day's. */
function streams(r: number, theme: ThemeMode): string {
  const tall = 2 * r + 46, mid = tall / 2, paths: string[] = [];
  for (let n = -11; n <= 11; n++) {
    const off = n * 5.6 || 0.01; let d = '';
    for (let y = 0; y <= tall + 0.1; y += tall / 24) { const calm = Math.max(0, Math.sin((Math.PI * y) / tall)) ** 0.9; d += `${d ? 'L' : 'M'}${(74 + off + Math.sign(off) * (r + 4) * Math.exp(-((y - mid) ** 2) / (2 * (r * 0.9 + 5) ** 2)) * Math.exp(-Math.abs(off) / (r * 1.6 + 12)) * calm).toFixed(1)} ${y.toFixed(1)}`; }
    if (n) paths.push(`<path d='${d}' stroke-opacity='${(0.5 - 0.034 * Math.abs(n)).toFixed(2)}'/>`);
  }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 148 ${tall}' preserveAspectRatio='none' width='148' height='${tall}'><g fill='none' stroke='rgb(${INKS[theme]})' stroke-width='.8'>${paths.join('')}</g></svg>`)}")`;
}
const kept = new Map<string, string>();
const streamsOf = (r: number, theme: ThemeMode) => { const id = `${r}${theme}`; if (!kept.has(id)) kept.set(id, streams(r, theme)); return kept.get(id)!; };

/** Time runs down in fine lines. What weighs more bends them more, and the next big day most. */
export function MatterYear({ months, next }: { months: { key: string; title: ReactNode; items: Item[] }[]; next?: Item }) {
  const { settings: { theme } } = useSettings(), side = useBeside(), lead = side?.lead ? next : undefined;
  const row = (i: Item, r: number, big = false) => (
    <button key={i.key} type="button" className={`fall ${big ? 'big' : r > 10 ? 'body' : 'light'} ${i.off ? 'off' : i.own ? 'own' : ''} ${i.past ? 'past' : ''}`} aria-label={i.say} onClick={i.onPick} style={{ backgroundImage: streamsOf(r, theme), minHeight: big ? 2 * r + 46 : r > 10 ? 2 * r + 34 : 42 }}>
      <span className={`mass ${i.language}`} style={{ width: 2 * r, height: 2 * r }}>{r > 10 && <b>{i.number}</b>}{r > 20 && <small>{i.sub}</small>}</span>
      <span className="line-name"><b>{i.emoji && <><i className="emoji">{i.emoji}</i> </>}{i.name}</b>{i.detail && !i.lesser && <small>{i.detail}</small>}{big && <em>{i.away}<Evening of={i} /></em>}</span>
      {!big && <span className="line-far">{r > 10 ? <b>{i.away}<Evening of={i} /></b> : (typeof i.sub !== 'string' ? <>{i.sub} <span className={i.language}>{i.number}</span></> : /\d/.test(i.sub) ? <><span className={i.language}>{i.number}</span>, {i.sub}</> : `${i.sub} ${i.number}`)}{r > 10 && r <= 20 && <i>{i.sub}</i>}</span>}
    </button>
  );
  return (
    <div className={`matter-year ${lead ? 'beside' : ''}`}>
      {lead ? <LeadBody of={lead} width={side!.edge + side!.lead!} r={side!.low ? Math.round(Math.min(48, (side!.tall - side!.foot - 212) / 2)) : 78} /> : next && row(next, 46, true)}
      <div className="matter-falls">
      {months.map((m) => <section key={m.key}><div className="fall-title" style={{ backgroundImage: streamsOf(0, theme) }}>{m.title}</div>{m.items.map((i) => row(i, i.off ? 23 : i.lesser ? 5 : 17))}</section>)}
      </div>
    </div>
  );
}

/** On a screen that lies on its side the next big day stands still beside the others, and the lines pass round it from the edge. */
function LeadBody({ of: i, width, r }: { of: Item; width: number; r: number }) {
  const tall = 2 * r + 56;
  return (
    <button type="button" className={`lead-body ${i.off ? 'off' : ''}`} aria-label={i.say} onClick={i.onPick} style={{ '--lead': `${width}px` } as CSSProperties}>
      <span className="lead-lines" style={{ width, height: tall }}><Field width={width} height={tall} gap={5.6} bodies={[{ x: width * 0.46, y: tall / 2, r: r + 2 }]} /><span className={`mass ${i.language}`} style={{ left: width * 0.46, width: 2 * r, height: 2 * r }}><b>{i.number}</b><small>{i.sub}</small></span></span>
      <b>{i.emoji && <><i className="emoji">{i.emoji}</i> </>}{i.name}</b>{i.detail && <small>{i.detail}</small>}<em>{i.away}<Evening of={i} /></em>
    </button>
  );
}
