import { useId, useMemo, useState, type PointerEvent } from 'react';
import type { UserLocation } from '../../types';
import { clock, sunAltitude, type SunDay } from '../../utils/astro';
import { dawnsAndDusks } from '../../utils/dayFacts';
import { skyAt, stageAt, STAGES, type StageName } from '../../utils/skyColor';

const W = 360, H = 190, TOP = 22, FOOT = 24, HOUR = 3_600_000;

/** The sun's whole day as a picture: its path, the colour of the sky, and a hand to drag through it. */
export function SunChart({ sun, place, isToday }: { sun: SunDay; place: UserLocation; isToday: boolean }) {
  const id = useId().replace(/:/g, '');
  const [opened] = useState(() => Date.now());
  const [picked, setPicked] = useState<number | null>(null);
  const end = sun.start + 24 * HOUR;
  const at = picked ?? (isToday && opened >= sun.start && opened < end ? opened : sun.noon);

  const { path, stops, ground, y } = useMemo(() => {
    const samples = Array.from({ length: 97 }, (_, i) => { const t = sun.start + i * HOUR / 4; return { t, alt: sunAltitude(t, place) }; });
    // Height is the sine of the altitude, which is what makes the real path one smooth wave.
    const lift = (alt: number) => Math.sin(alt * Math.PI / 180);
    const high = Math.max(...samples.map((s) => lift(s.alt)), 0.12), low = Math.min(...samples.map((s) => lift(s.alt)), -0.12);
    const y = (alt: number) => TOP + (high - lift(alt)) / (high - low) * (H - TOP - FOOT - 12);
    const x = (t: number) => (t - sun.start) / (24 * HOUR) * W;
    return {
      y, ground: y(0),
      path: samples.map((s, i) => `${i ? 'L' : 'M'}${x(s.t).toFixed(1)} ${y(s.alt).toFixed(1)}`).join(''),
      stops: samples.filter((_, i) => i % 2 === 0).map((s) => ({ at: (s.t - sun.start) / (24 * HOUR), color: skyAt(s.alt) })),
    };
  }, [sun, place]);

  const x = (t: number) => (t - sun.start) / (24 * HOUR) * W;
  const alt = sunAltitude(at, place), stage = stageAt(alt);
  const drag = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setPicked(sun.start + Math.min(0.9999, Math.max(0, (e.clientX - box.left) / box.width)) * 24 * HOUR);
  };
  const marks = ([['↑', sun.sunrise], ['↓', sun.sunset]] as const).filter((m): m is readonly ['↑' | '↓', number] => m[1] !== null);
  const span = (a: number | null, b: number | null) => (a === null || b === null ? '—' : `${clock(a, place, true)} – ${clock(b, place, true)}`);
  const dawn: Record<StageName, string> = {
    night: `until ${clock(sun.astronomical[0], place, true)}`, astronomical: span(sun.astronomical[0], sun.nautical[0]), nautical: span(sun.nautical[0], sun.civil[0]),
    civil: span(sun.civil[0], sun.sunrise), golden: span(sun.sunrise, sun.golden[0]), day: `from ${clock(sun.golden[0], place, true)}`,
  };
  const dusk: Record<StageName, string> = {
    night: `from ${clock(sun.astronomical[1], place, true)}`, astronomical: span(sun.nautical[1], sun.astronomical[1]), nautical: span(sun.civil[1], sun.nautical[1]),
    civil: span(sun.sunset, sun.civil[1]), golden: span(sun.golden[1], sun.sunset), day: `until ${clock(sun.golden[1], place, true)}`,
  };

  return (
    <>
      <p className="sun-now" aria-live="polite">
        <i style={{ background: skyAt(alt) }} />
        <span><b>{clock(at, place)}</b> {STAGES[stage].name}</span>
        <small>Sun {Math.abs(alt).toFixed(0)}° {alt >= 0 ? 'up' : 'below horizon'}</small>
      </p>
      <svg className="sun-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`The sun from midnight to midnight. Sunrise ${clock(sun.sunrise, place)}, sunset ${clock(sun.sunset, place)}.`}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag(e); }} onPointerMove={(e) => e.buttons > 0 && drag(e)}>
        <defs>
          <linearGradient id={`${id}s`}>{stops.map((s) => <stop key={s.at} offset={s.at} stopColor={s.color} />)}</linearGradient>
          <radialGradient id={`${id}g`}><stop offset="0" stopColor="#f9d791" stopOpacity="0.75" /><stop offset="1" stopColor="#f2b053" stopOpacity="0" /></radialGradient>
          <clipPath id={`${id}a`}><rect width={W} height={ground} /></clipPath>
          <clipPath id={`${id}b`}><rect y={ground} width={W} height={H - ground} /></clipPath>
        </defs>
        <rect width={W} height={H} fill={`url(#${id}s)`} />
        <path d={`M0 ${ground}C50 ${ground - 9} 90 ${ground - 2} 140 ${ground - 6}S230 ${ground - 11} 280 ${ground - 4}S340 ${ground - 8} ${W} ${ground - 3}V${H}H0Z`} fill="#0c1320" opacity="0.42" />
        <rect y={ground} width={W} height={H - ground} fill="#0c1320" opacity="0.5" />
        <path d={path} clipPath={`url(#${id}b)`} fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 4" />
        <path d={path} clipPath={`url(#${id}a)`} fill="none" stroke="#fff" strokeOpacity="0.95" strokeWidth="2.2" />
        <line x2={W} y1={ground} y2={ground} stroke="#fff" strokeOpacity="0.5" />
        {marks.map(([arrow, t]) => (
          <g key={arrow}>
            <circle cx={x(t)} cy={ground} r="3.4" fill="#fff" />
            <text x={x(t)} y={ground + 15} textAnchor="middle" className="sun-mark">{arrow} {clock(t, place)}</text>
          </g>
        ))}
        <line x1={x(at)} x2={x(at)} y1={0} y2={H - FOOT + 6} stroke="#fff" strokeOpacity="0.55" />
        {alt > -1 && <circle cx={x(at)} cy={y(alt)} r="26" fill={`url(#${id}g)`} />}
        <circle cx={x(at)} cy={y(alt)} r="8" fill={alt > -1 ? '#fae1a6' : 'none'} stroke={alt > -1 ? '#fff' : '#fae1a6'} strokeWidth="1.6" strokeDasharray={alt > -1 ? undefined : '3 2.4'} />
        {['12 AM', '6 AM', '12 PM', '6 PM', '12 AM'].map((h, i) => (
          <text key={i} x={i === 0 ? 8 : i === 4 ? W - 8 : i * W / 4} y={H - 8} textAnchor={i === 0 ? 'start' : i === 4 ? 'end' : 'middle'} className="sun-hour">{h}</text>
        ))}
      </svg>
      <p className="quiet sun-hint">Drag across the picture to see any moment of the day.</p>

      <div className="stages dawns">
        <div className="stages-head"><span /><b>Dawn</b><b>Dusk</b></div>
        {dawnsAndDusks(sun, place).map((d) => (
          <div key={d.name} className="stage">
            <p><b>{d.name}</b><small>{d.means}</small></p>
            <span>{d.dawn}</span><span>{d.dusk}</span>
          </div>
        ))}
      </div>

      <div className="stages">
        <div className="stages-head"><span /><b>Morning</b><b>Evening</b></div>
        {(['day', 'golden', 'civil', 'nautical', 'astronomical', 'night'] as const).map((s) => (
          <div key={s} className={`stage ${s === stage ? 'on' : ''}`}>
            <Scene stage={s} />
            <p><b>{STAGES[s].name}</b><small>{STAGES[s].looks}</small></p>
            <span>{dawn[s]}</span><span>{dusk[s]}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/** What it looks like outside at each stage: how bright the sky is, how clear the trees, how many stars. */
function Scene({ stage }: { stage: StageName }) {
  const { scene: [high, low], land, stars, sun } = STAGES[stage], id = `scene-${stage}`;
  return (
    <svg viewBox="0 0 56 44" className="scene" aria-hidden>
      <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor={high} /><stop offset="0.85" stopColor={low} /></linearGradient></defs>
      <rect width="56" height="44" fill={`url(#${id})`} />
      {[[9, 7], [31, 5], [46, 12], [20, 14], [39, 19], [5, 20], [27, 23], [50, 25]].slice(0, stars).map(([x, y]) => <circle key={x} cx={x} cy={y} r="0.9" fill="#fff" />)}
      {sun !== null && <circle cx="38" cy={sun} r="5" fill="#fcf1d1" />}
      <path d="M0 35Q14 29 28 34T56 32V44H0Z" fill={land} />
      <path d="M12 36V27M12 28c-5 0-5-7 0-8 5 1 5 8 0 8Z" fill={land} stroke={land} strokeWidth="1.6" />
    </svg>
  );
}
