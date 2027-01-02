import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import type { ThemeMode, UserLocation } from '../types';
import { useSettings } from '../context/SettingsContext';
import { clock, sunAltitude, type SunDay } from '../utils/astro';
import { daylight, hoursAndMinutes } from '../utils/dayFacts';
import { STAGES, stageAt, type StageName } from '../utils/skyColor';
import { Ball } from './Ball';
import { changes } from './inner';
import { even, ladder, paintOnce, picture, type Point } from './rails';
import { clamp } from './motion';
import { feel, rolling } from './sound';
import plain from '../assets/marble/tex-p.webp';
import type { MarbleLook } from './stone';
import { usePageWidth } from './room';
import { useBeside } from './beside';

/** Layers of coloured stone, one on the other, from full day down to night: the stone, what is written on it, and what is said more quietly. */
const LAYERS: Record<ThemeMode, Record<StageName, [stone: string, ink: string, soft: string]>> = {
  light: { day: ['#9fbcc4', '#24241f', '#2f3f41'], golden: ['#dba95f', '#2c1a08', '#45290c'], civil: ['#c07f66', '#1a0f0a', '#2c1710'], nautical: ['#75637c', '#f7f1e8', '#efe6ec'], astronomical: ['#4d5470', '#f3efe6', '#dcdee6'], night: ['#2c3040', '#f3efe6', '#c9cdd8'] },
  dark: { day: ['#56727b', '#f7f3ea', '#e6ecea'], golden: ['#936a2f', '#fdf6e8', '#f8ead0'], civil: ['#85503f', '#fbf1ea', '#f4ddd3'], nautical: ['#584a5e', '#f3ecf0', '#dccfdc'], astronomical: ['#363c53', '#ece9e2', '#c6cad8'], night: ['#1c1f2b', '#ece9e2', '#b3b8c6'] },
};
const ORDER: StageName[] = ['day', 'golden', 'civil', 'nautical', 'astronomical', 'night'];
const STONE: MarbleLook = { stone: 'ahead', main: { text: '', language: 'english' }, subs: [], dots: [], seed: 2 }, SIZE = 30;
/** How high the layers are, and where the arch of the track has its top and the ends it stands on. */
function cutNiche(day: number, each: number, night: number, crest: number, spring: number) {
  const TALL: Record<StageName, number> = { day, golden: each, civil: each, nautical: each, astronomical: each, night }, HEIGHT = ORDER.reduce((s, n) => s + TALL[n], 0);
  const TOPS = ORDER.reduce<Record<string, number>>((all, n, i) => ({ ...all, [n]: i ? all[ORDER[i - 1]] + TALL[ORDER[i - 1]] : 0 }), {});
  return { TALL, HEIGHT, TOPS, crest, spring, /** The lowest place a stone can stand, a hair above the floor of the niche. */ FLOOR: HEIGHT - SIZE / 2 - 4 };
}
const NICHE = cutNiche(198, 69, 72, 46, 140);

/** The whole day's light in a niche of coloured stone, with a stone that rolls along the day from night to night. */
export function MarbleLight({ date, sun, place, isToday }: { date: Date; sun: SunDay; place: UserLocation; isToday: boolean }) {
  const { settings: { theme } } = useSettings(), page = usePageWidth(), side = useBeside(), flat = !!side?.two, width = side ? Math.round(side.page - 2 * side.edge) : Math.min(520, page) - 44, canvas = useRef<HTMLCanvasElement>(null);
  const [opened] = useState(() => Date.now()), [picked, setPicked] = useState<number | null>(null), [turn, setTurn] = useState(0), moments = changes(sun)!, end = moments[11];
  const at = picked ?? (isToday && opened >= sun.start && opened < end ? opened : sun.noon), alt = sunAltitude(at, place), stage = stageAt(alt), colours = LAYERS[theme];

  // Where the page is wide and low every layer is one line high, so that the whole day is seen at once.
  const free = side ? side.tall - side.foot : 0, { TALL, HEIGHT, TOPS, FLOOR, crest, spring } = useMemo(() => {
    if (!flat) return NICHE;
    const each = Math.round(Math.min(46, Math.max(32, (free - 180) / 5))), day = Math.round(Math.min(168, Math.max(96, free - 78 - 5 * each)));
    return cutNiche(day, each, each, 42, Math.round(day * 0.82));
  }, [flat, free]);
  const way = useMemo(() => {
    const k = width / 380, left = flat ? 140 : 96 * k, right = flat ? width - 140 : 284 * k, cx = (left + right) / 2, rx = (right - left) / 2, ry = spring - crest, p: Point[] = [];
    for (let y = HEIGHT + 30; y > spring; y -= 3) p.push([left, y]);
    for (let a = 180; a >= 0; a -= 1.5) { const g = (a * Math.PI) / 180; p.push([cx + rx * Math.cos(g), spring - ry * Math.sin(g)]); }
    for (let y = spring; y <= HEIGHT + 30; y += 3) p.push([right, y]);
    const arch = even(p).filter(([, y]) => y <= TOPS.golden);
    return { p, arch, left, right, cx };
  }, [width, flat, HEIGHT, TOPS, crest, spring]);
  // Down the sides a kind of light has the height of its layer; full day has the whole arch.
  const lows = [FLOOR, TOPS.night, TOPS.astronomical, TOPS.nautical, TOPS.civil, TOPS.golden];
  const placeOf = (t: number): Point => {
    const i = Math.max(0, Math.min(10, moments.findIndex((m, n) => n > 0 && t <= m) - 1)), k = clamp((t - moments[i]) / (moments[i + 1] - moments[i]));
    if (i === 5) return way.arch[Math.round(k * (way.arch.length - 1))];
    return i < 5 ? [way.left, lows[i] + (lows[i + 1] - lows[i]) * k] : [way.right, lows[11 - i] + (lows[10 - i] - lows[11 - i]) * k];
  };
  const timeAt = (x: number, y: number): number => {
    if (y <= TOPS.golden) {
      let best = 0, near = Infinity;
      way.arch.forEach(([a, b], i) => { const d = Math.hypot(a - x, b - y); if (d < near) { near = d; best = i; } });
      return moments[5] + (moments[6] - moments[5]) * (best / (way.arch.length - 1));
    }
    const low = Math.min(y, FLOOR), i = lows.findIndex((l, n) => n > 0 && low >= l) - 1, k = (lows[i] - low) / (lows[i] - lows[i + 1]), early = Math.abs(x - way.cx) < 34 ? at < sun.noon : x < way.cx;
    return Math.min(end - 60_000, early ? moments[i] + (moments[i + 1] - moments[i]) * k : moments[11 - i] - (moments[11 - i] - moments[10 - i]) * k);
  };
  const [x, y] = placeOf(at), roll = useRef({ x, y, t: 0, stage });
  const go = (t: number, now: number) => {
    const was = roll.current, [a, b] = placeOf(t), far = Math.hypot(a - was.x, b - was.y), next = stageAt(sunAltitude(t, place));
    rolling(clamp(far / Math.max(8, now - was.t) / 0.9)); if (next !== was.stage) feel();
    roll.current = { x: a, y: b, t: now, stage: next }; setTurn((r) => r + (Math.sign(t - at) * far) / (SIZE / 2)); setPicked(t);
  };
  const from = (e: { clientX: number; clientY: number; timeStamp: number }) => { const b = canvas.current!.getBoundingClientRect(); go(timeAt(e.clientX - b.left, e.clientY - b.top), e.timeStamp); };
  const keys = (e: KeyboardEvent) => { const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (by) { e.preventDefault(); go(clamp(at + by * 300_000, sun.start, end - 60_000), e.timeStamp); rolling(0); } };

  useEffect(() => {
    let on = true;
    picture(plain).then((grain) => {
      if (on) paintOnce(canvas.current, width, HEIGHT, `niche ${theme} ${HEIGHT}`, (g) => {
      const dark = theme === 'dark';
      ORDER.forEach((n) => {
        const top = TOPS[n], tall = TALL[n], [stone] = LAYERS[theme][n], zoom = g.getTransform().a;
        g.save(); if (n !== 'day') { g.shadowColor = 'rgba(15,10,5,.42)'; g.shadowBlur = 6 * zoom; g.shadowOffsetY = -2 * zoom; } g.fillStyle = stone; g.fillRect(-10, top, width + 20, HEIGHT - top + 10); g.restore();
        g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.5; g.drawImage(grain, 60, 120, 520, (520 * tall) / width, 0, top, width, tall); g.restore();
        if (n !== 'day') { g.fillStyle = 'rgba(255,248,235,.22)'; g.fillRect(0, top, width, 1); }
      });
      // The edge of the niche throws a shadow into it.
      const zoom = g.getTransform().a; g.save(); g.shadowColor = 'rgba(15,10,5,.55)'; g.shadowBlur = 9 * zoom; g.shadowOffsetX = 2 * zoom; g.shadowOffsetY = 4 * zoom; g.lineWidth = 8; g.strokeStyle = '#000'; g.beginPath(); g.roundRect(-5, -5, width + 10, HEIGHT + 10, 27); g.stroke(); g.restore();
      ladder(g, way.p, dark ? 'dark' : 'light', { half: 6, rung: 9, first: 6, cast: 0.66 });
      });
    }).catch(() => undefined);
    return () => { on = false; };
  }, [theme, width, way, TALL, TOPS, HEIGHT]);

  const time = (ms: number) => clock(ms, place), light = daylight(date, place);
  return (
    <section className="marble-light">
      <div className="light-head"><h3>Light</h3><span>{place.name}</span></div>
      <p className="light-now" aria-live="polite"><b>{time(at)}</b><span>{STAGES[stage].name}, sun is {Math.abs(alt).toFixed(0)}° {alt >= 0 ? 'up' : 'down'}</span>{picked !== null && <button type="button" onClick={() => { setTurn(0); setPicked(null); }}>{isToday ? 'Now' : 'Noon'}</button>}</p>
      <div className={`niche ${flat ? 'flat' : ''} ${flat && width < 600 ? 'slim' : ''}`} style={{ height: HEIGHT }} onClick={(e) => { from(e); rolling(0); }}>
        <canvas ref={canvas} style={{ width, height: HEIGHT }} aria-hidden />
        {ORDER.map((n, i) => {
          const [, ink, soft] = colours[n], j = 5 - i, style = { top: TOPS[n], height: TALL[n], color: ink, '--soft': soft } as CSSProperties;
          const early = n === 'night' ? ['until', time(moments[1])] : n === 'day' ? ['from', time(moments[5])] : [time(moments[j]), `to ${clock(moments[j + 1], place, true)}`];
          const late = n === 'night' ? ['from', time(moments[10])] : n === 'day' ? ['until', time(moments[6])] : [time(moments[10 - j]), `to ${clock(moments[11 - j], place, true)}`];
          const side = (words: string[], c: string) => <span className={`when ${c}`}>{words.map((w) => (/ [AP]M$/.test(w) ? <b key={w}>{w}</b> : <small key={w}>{w}</small>))}</span>;
          return (
            <div key={n} className={`layer ${n} ${n === stage ? 'on' : ''}`} style={style}>
              {n === 'day' && <><small className="early">Morning</small><small className="late">Evening</small><small className="peak">Highest {time(sun.noon)}, {Math.round(sunAltitude(sun.noon, place))}° up</small></>}
              {side(early, 'early')}{side(late, 'late')}
              <span className="what"><b>{STAGES[n].name}</b><small>{STAGES[n].looks.replace(/still |all /, '')}</small></span>
            </div>
          );
        })}
        <span role="slider" tabIndex={0} aria-label="Time of day" aria-valuemin={0} aria-valuemax={1440} aria-valuenow={Math.round((at - sun.start) / 60_000)} aria-valuetext={`${time(at)}, ${STAGES[stage].name}`} className="light-stone" data-own-drag
          style={{ left: x, top: y, '--turn': `${turn.toFixed(2)}rad` } as CSSProperties} onKeyDown={keys} onClick={(e) => e.stopPropagation()}
          onPointerDown={(e: PointerEvent) => { roll.current = { ...roll.current, x, y, t: e.timeStamp }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e: PointerEvent) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) from(e); }} onPointerUp={() => rolling(0)} onPointerCancel={() => rolling(0)}>
          <Ball look={STONE} size={SIZE} shadow={false} />
        </span>
      </div>
      <div className="light-facts">
        <span><small>Sunrise</small><b>{time(sun.sunrise!)}</b></span><span><small>Sunset</small><b>{time(sun.sunset!)}</b></span>
        {light && <span className="long"><small>Sunrise to sunset</small><b>{hoursAndMinutes(light.length)}</b><small>{light.change}</small></span>}
      </div>
    </section>
  );
}
