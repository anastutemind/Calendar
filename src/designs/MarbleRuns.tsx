import { memo, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import type { ThemeMode } from '../types';
import { useSettings } from '../context/SettingsContext';
import { inkWidth } from './words';
import { whenNear } from './near';
import { drawMoon, ladder, paintOnce, ready, REST, track, type Point } from './rails';

/** The moon as one of the stones, as it is on an evening. */
export const MoonStone = memo(function MoonStone({ angle, size, later = false }: { angle: number; size: number; /** In a long list: drawn when it comes near the screen. */ later?: boolean }) {
  const { settings: { theme, userLocation } } = useSettings(), canvas = useRef<HTMLCanvasElement>(null), south = userLocation.latitude < 0;
  useEffect(() => { const c = canvas.current; if (!c) return; const draw = () => void drawMoon(c, Math.round(size * Math.min(3, window.devicePixelRatio || 1)), angle, theme, south).catch(() => undefined); if (later) return whenNear(c, draw); draw(); }, [angle, size, theme, south, later]);
  return <span className="moon-stone" style={{ width: size, height: size }} aria-hidden><canvas ref={canvas} /></span>;
});

/** A date with a dash in it, or two words joined by one, stays on one line. */
const whole = (name: string) => name.replace(/[-–]/g, '\u2060$&\u2060');

/** The names and times under a stone take this much, and the track under it this much. */
const WORDS = 48, UNDER = 32;
export interface OnTrack { key: string; r: number; stone: ReactNode; name: string; sub: ReactNode; off?: boolean; say: string; onClick: () => void }

/** Stones in rows, each row resting on its own piece of track, which leans one way and the next one the other. */
export function StoneRun({ items, per, width, bleed, posts = false, lines = 1, clear = 0, more = 0 }: { /** How much taller the words are where a date takes lines of its own. */ more?: number; items: OnTrack[]; per: number; width: number; /** Left free at the right end of the track. */ clear?: number; /** How far the track runs past the words on each side. */ bleed: number; posts?: boolean; /** Lines a name may take. */ lines?: 1 | 2 }) {
  const rows = Array.from({ length: Math.ceil(items.length / per) }, (_, i) => items.slice(i * per, (i + 1) * per));
  return <div className="stone-run" style={{ margin: `0 ${-bleed}px` }}>{rows.map((row, i) => <Row key={row[0].key} {...{ row, per, width, posts, lines, clear, more }} lean={i % 2 ? -1 : 1} from={[22, 38, 30][i % 3]} />)}</div>;
}

/** The line that a piece of track follows, and where a stone's middle is so that it just rests in it. */
const lineOf = (width: number, top: number, lean: 1 | -1) => (x: number) => { const u = (x + 14) / (width + 28); return top + 15 * (lean > 0 ? u : 1 - u) - 3 * Math.sin(Math.PI * u); };
export const seatOn = (width: number, top: number, lean: 1 | -1, x: number, r: number) => lineOf(width, top, lean)(x) - Math.sqrt((r + REST) ** 2 - 49) + 0.5;
function layTrack(c: HTMLCanvasElement | null, width: number, tall: number, y: (x: number) => number, theme: ThemeMode, from: number, line: string) {
  paintOnce(c, width, tall, `track ${line} ${theme} ${from}`, (g) => track(g, Array.from({ length: 121 }, (_, i): Point => { const x = -14 + (i / 120) * (width + 28); return [x, y(x)]; }), theme, from));
}
/** A piece of track with nothing on it yet. */
export function Bed({ width, top, lean = 1, from = 22 }: { width: number; top: number; lean?: 1 | -1; from?: number }) {
  const { settings: { theme } } = useSettings(), canvas = useRef<HTMLCanvasElement>(null), tall = top + 15 + UNDER + 40;
  useEffect(() => {
    layTrack(canvas.current, width, tall, lineOf(width, top, lean), theme, from, `${top} ${lean}`);
  }, [theme, width, top, tall, lean, from]);
  return <canvas ref={canvas} className="bed" style={{ width, height: tall }} aria-hidden />;
}

/** The width that the words under a stone have. A name of two lines stays as far from the side of the page as everything else does. */
export const roomOf = (free: number, per: number, lines: 1 | 2) => (lines === 2 ? Math.min(free / per - 8, 2 * ((free / per) * 0.5 + ((per - 1) / 2) * (per > 3 ? 7 : per > 2 ? 12 : 0) - 22)) : free / per - 8);
function Row({ row, per, width, posts, lines, clear, more, lean, from }: { more: number; row: OnTrack[]; per: number; width: number; clear: number; posts: boolean; lines: 1 | 2; lean: 1 | -1; from: number }) {
  const { settings: { theme } } = useSettings(), canvas = useRef<HTMLCanvasElement>(null);
  const most = Math.max(...row.map((o) => o.r)), top = 2 * most + 6, tall = top + 15 + UNDER + 40, down = 15;
  const y = (x: number) => { const u = (x + 14) / (width + 28); return top + down * (lean > 0 ? u : 1 - u) - 3 * Math.sin(Math.PI * u); };
  /** Where a stone's middle is, so that it just rests in the track. */
  const seat = (x: number, r: number) => y(x) - Math.sqrt((r + REST) ** 2 - 49) + 0.5;
  const free = width - clear, at = (i: number) => (free / per) * (i + 0.5) + ((per - 1) / 2 - i) * (per > 3 ? 7 : per > 2 ? 12 : 0);
  const room = roomOf(free, per, lines);
  useEffect(() => {
    layTrack(canvas.current, width, tall, y, theme, from, `${top} ${lean}`);
    // The line is made of these and nothing else.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, width, tall, lean, from]);
  return (
    <div className={`stone-row ${posts ? 'held' : ''}`} style={{ '--w': `${width}px`, height: top + 15 + UNDER - 12 + WORDS + (lines - 1) * 17 + more } as CSSProperties}>
      <canvas ref={canvas} style={{ width, height: tall }} aria-hidden />
      {row.map((o, i) => (
        <button key={o.key} type="button" aria-label={o.say} onClick={o.onClick} style={{ left: at(i) - room / 2, width: room }}>
          <span className="on-track" style={{ '--r': `${o.r}px`, top: seat(at(i), o.r) - o.r, marginLeft: -o.r } as CSSProperties}>{o.stone}</span>
          <span className="stone-words" style={{ top: top + 15 + UNDER - 12 }}><b className={o.off ? 'off' : ''} style={{ WebkitLineClamp: lines, fontSize: lines === 1 ? Math.max(11.5, Math.min(13.5, (free / per - 8) / inkWidth(o.name, 1, 'english'))) : undefined }}>{whole(o.name)}</b><small>{o.sub}</small></span>
        </button>
      ))}
    </div>
  );
}

/* ---------- a track that winds down the page ---------- */

/** One bend and back again. The picture of it repeats down the page. */
const BEND = 576, WAY = 112;
const wind = (y: number) => 56 + 8 * Math.sin((y / BEND) * 2 * Math.PI + 2.4);
const ways = new Map<ThemeMode, string>();
function wayOf(theme: ThemeMode): string {
  const old = ways.get(theme); if (old) return old;
  const c = document.createElement('canvas'), g = ready(c, WAY, BEND); if (!g) return '';
  // Drawn well past both ends, so that the next piece goes on where this one stops.
  const p: Point[] = Array.from({ length: 321 }, (_, i) => { const y = -96 + (i / 320) * (BEND + 192); return [wind(y), y]; });
  ladder(g, p, theme);
  const url = c.toDataURL('image/png'); ways.set(theme, url); return url;
}

export interface Halt { key: string; height: number; /** Nothing rests here when left out. */ stone?: { r: number; node: ReactNode }; className?: string; say?: string; onClick?: () => void; children: ReactNode }

/** Stones one under the other on the winding track, with what each one is beside it. */
export function Way({ halts }: { halts: Halt[] }) {
  const { settings: { theme } } = useSettings(), box = useRef<HTMLDivElement>(null), lead = 26;
  useEffect(() => { const b = box.current; if (b) b.style.backgroundImage = `url(${wayOf(theme)})`; }, [theme]);
  const middles = halts.reduce<number[]>((all, h, i) => [...all, i ? all[i - 1] + (halts[i - 1].height + h.height) / 2 : lead + h.height / 2], []);
  return (
    <div ref={box} className="stone-way" style={{ paddingTop: lead, backgroundSize: `${WAY}px ${BEND}px` }}>
      {halts.map(({ key, height, stone, className = '', say, onClick, children }, i) => {
        const inside = <>{stone && <span className="on-track" style={{ '--r': `${stone.r}px`, left: wind(middles[i]) - stone.r, top: height / 2 - stone.r } as CSSProperties}>{stone.node}</span>}{children}</>, style = { height } as CSSProperties;
        return onClick ? <button key={key} type="button" className={`halt ${className}`} aria-label={say} style={style} onClick={onClick}>{inside}</button> : <div key={key} className={`halt ${className}`} style={style}>{inside}</div>;
      })}
    </div>
  );
}
