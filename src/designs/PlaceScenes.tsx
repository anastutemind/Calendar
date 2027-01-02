import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactElement } from 'react';
import { usePlaceSearch } from '../components/usePlaceSearch';
import { Icon } from '../components/ui';
import { useSettings } from '../context/SettingsContext';
import type { UserLocation } from '../types';
import { clock } from '../utils/astro';
import { formatCoordinates } from '../utils/locations';
import { Field } from './Field';
import { Half } from './Half';
import { landPath, seen, type View } from './globe';
import { HEAD, UNDER, usePage, useFit, useBig } from './settingParts';
import { useBeside } from './beside';
import { edgeOf, isBroad } from './edge';
import { Part } from './Part';
import { useShare } from './room';
import { useHalves } from './halves';
import { nameParts, sunway } from './sunway';
import { useEarth } from './useEarth';

/* The place the calendar is worked out for, as each design shows it. Under the picture all of them have the same: finding a town. */

type Search = ReturnType<typeof usePlaceSearch>;
/** Finding another town, or asking the phone. What is found takes the room of the picture. */
function Finder({ search, mine }: { search: Search; /** What the button that asks the phone says. */ mine: string }) {
  const { typed, setTyped, state, asked, found, take, locate, trouble } = search;
  return (<>
    <div className="finder">
      <label className="finder-field"><Icon name="find" size={20} /><input type="search" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Find a town" aria-label="Find your city or town" /></label>
      <button type="button" className="finder-mine" disabled={state === 'looking'} onClick={() => void locate()} aria-label="Use my location"><i><Icon name="here" size={24} /></i><span>{state === 'looking' ? 'Finding' : mine}</span></button>
    </div>
    {trouble && <p className="scene-says" role="status">{trouble}</p>}
    {asked && found.length === 0 && <p className="scene-says">No place by that name. Try the nearest town, or its latitude and longitude, such as 15.49, 73.83.</p>}
    {found.length > 0 && <ul className="finder-found">{found.map((l) => <li key={l.id}><button type="button" onClick={() => take(l)}><span>{l.name}</span><small>{l.country}</small></button></li>)}</ul>}
    {!asked && <p className="scene-credit">This app never sends your place anywhere.<br />Indian towns from GeoNames, CC BY 4.0</p>}
  </>);
}

interface Seen { place: UserLocation; name: string; region: string; at: string; way: ReturnType<typeof sunway>; rise: string; set: string; search: Search }
/** What every picture tells. */
function usePlace(): Seen {
  const { settings: { userLocation: place } } = useSettings(), search = usePlaceSearch(), [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30_000); return () => clearInterval(t); }, []);
  const way = useMemo(() => sunway(place, now), [place, now]), [name, region] = nameParts(place.name);
  return { place, name, region, way, search, at: formatCoordinates(place.latitude, place.longitude), rise: way.rise === null ? 'None' : clock(way.rise, place), set: way.set === null ? 'None' : clock(way.set, place) };
}

/* ---------- Tide: the sun goes over the water by day, and through it by night ---------- */
export const swell = (width: number, y: number, high: number) => Array.from({ length: Math.ceil(width / 6) + 1 }, (_, i) => { const x = Math.min(width, i * 6); return `L${x} ${(y + Math.sin((x / width) * Math.PI * 2 + 0.5) * high).toFixed(2)}`; }).join('');
function TidePlace({ name, region, at, way, rise, set, search }: Seen) {
  const room = useShare(), flat = room.low, edge = edgeOf(room), { width, height } = usePage(), ground = flat ? 92 : Math.round(Math.min(286, height * 0.29)), r = flat ? 22 : 40, side = room.side ? edge + 76 + r : 40, mid = width / 2, wide = mid - side, tall = ground - r - (flat ? 8 : 14);
  const size = useFit(name, "600 $ 'Familjen Grotesk'", isBroad(room) ? (width - 2 * edge - 32) / 2 : width - 48, flat ? 62 : 76, flat ? 34 : 42, -0.035), a = Math.PI * (1 - way.k), x = mid + (way.up ? wide : -wide) * Math.cos(a), y = way.up ? ground - tall * Math.sin(a) : ground + 26, deep = ground + (flat ? 52 : 70);
  return (
    <div className="scene scene-tide place-tide">
      {!search.asked && <svg className="scene-sky" width={width} height={deep} aria-hidden>
        <path className="way" d={`M${side} ${ground}A${wide} ${tall} 0 0 1 ${width - side} ${ground}`} />
        {way.up && <circle className="sun" cx={x} cy={y} r={r} />}
        <path className="water" d={`M0 ${deep}${swell(width, ground, 5)}L${width} ${deep}Z`} />
        {!way.up && <><clipPath id="place-wet"><path d={`M0 ${deep}${swell(width, ground, 5)}L${width} ${deep}Z`} /></clipPath><circle className="wet" cx={x} cy={y} r={r} clipPath="url(#place-wet)" /></>}
        {/* On its side the times stand on the water, outside the sun's way, by day and by night. */}
        {way.rise !== null && way.set !== null && (room.side ? <g className="time"><text x={edge} y={ground - 14}>{rise}</text><text x={width - edge} y={ground - 14} textAnchor="end">{set}</text></g> : <g className={`time ${way.up ? 'in-water' : ''}`}><text x={way.up ? 24 : side + 20} y={way.up ? ground + 36 : ground - 20}>{rise}</text><text x={width - (way.up ? 24 : side + 20)} y={way.up ? ground + 36 : ground - 20} textAnchor="end">{set}</text></g>)}
      </svg>}
      <div className="scene-sea" data-design="tide" data-deep>
        {!search.asked && <Part of="place-name"><h3 style={{ fontSize: size }}>{name}</h3><p>{way.says}</p><small>{region && `${region}, `}{at}</small></Part>}
        <Part of="place-find"><Finder search={search} mine="Use mine" /></Part>
      </div>
    </div>
  );
}

/* ---------- Poster: the name as large as the page allows ---------- */
function PosterPlace({ name, region, at, way, rise, set, search }: Seen) {
  // On its side the name has the left of the page, as large as that allows, and finding another town the right.
  const { width } = usePage(), halves = useHalves(), two = !!halves, size = useFit(name, "500 $ 'Bodoni Moda'", halves ? Math.round((halves.inner - 32) * 0.55) : width - 40, halves?.low ? 140 : 190, halves?.low ? 46 : 58, -0.02), part = (t: string) => { const [n, half] = t.split(' '); return <><b>{n}</b>{half && <i>{half}</i>}</>; };
  return (
    <div className={`scene scene-poster ${two ? 'halves' : ''}`}>
      {!search.asked && <Half on={two}>
        <h3 style={{ fontSize: size }}>{name}</h3>
        <small>{region && `${region}, `}{at}</small>
        {two ? null : way.rise !== null && way.set !== null ? <dl><div><dt>Up</dt><dd>{part(rise)}</dd></div><div><dt>Down</dt><dd>{part(set)}</dd></div></dl> : <dl />}
        <div className={`poster-way ${way.up ? '' : 'night'}`} style={{ '--k': way.k } as CSSProperties} aria-hidden><i /></div>
        <p>{way.says}</p>
      </Half>}
      <Half on={two}><Finder search={search} mine="Use where I am" /></Half>
    </div>
  );
}

/* ---------- Dark matter: an earth of points, and the lines that go round it ---------- */
const MAP = 160;
/** Where there is land, in a small picture of the ball that is quick to look up. */
function landMap(view: View): (x: number, y: number) => boolean {
  const e = document.createElement('canvas'); e.width = e.height = MAP; const c = e.getContext('2d', { willReadFrequently: true }); if (!c) return () => false;
  c.fill(landPath(view, MAP / 2), 'evenodd'); const all = c.getImageData(0, 0, MAP, MAP).data;
  return (x, y) => all[(Math.min(MAP - 1, Math.floor(((y + 1) / 2) * MAP)) * MAP + Math.min(MAP - 1, Math.floor(((x + 1) / 2) * MAP))) * 4 + 3] > 127;
}
function PointEarth({ place, size }: { place: UserLocation; size: number }) {
  const { settings: { theme } } = useSettings(), ink = theme === 'dark' ? '243,241,237' : '18,18,20';
  const { face, pin, held, again } = useEarth(place, size, 15, (e, view, sun, fine) => {
    const c = e.getContext('2d'); if (!c) return;
    const k = fine ? Math.min(3, window.devicePixelRatio || 1) : 1.5, px = Math.round(size * k), r = size / 2, step = size / 47, land = landMap(view), s = seen(sun, view);
    if (e.width !== px) e.width = e.height = px;
    c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, size, size);
    c.lineWidth = 1; c.strokeStyle = `rgba(${ink},0.5)`; c.beginPath(); c.arc(r, r, r - 0.5, 0, 7); c.stroke();
    // Points of the same strength are drawn in one go.
    const some: Path2D[] = Array.from({ length: 5 }, () => new Path2D()), rows = Math.floor((size - 4) / (step * 0.866));
    for (let j = 0; j <= rows; j++) for (let x0 = (j % 2) * (step / 2) + step / 4, i = 0; x0 + i * step < size; i++) {
      const px0 = x0 + i * step, py = 2 + j * step * 0.866, x = px0 / r - 1, y = py / r - 1, d = x * x + y * y; if (d > 0.95 || !land(x, y)) continue;
      const day = Math.min(1, Math.max(0, (x * s[0] - y * s[1] + Math.sqrt(1 - d) * s[2] + 0.12) / 0.3)), at = some[Math.round(day * 4)]; at.moveTo(px0 + step * 0.32, py); at.arc(px0, py, step * 0.32, 0, 7);
    }
    some.forEach((p, i) => { c.fillStyle = `rgba(${ink},${0.36 + 0.15 * i})`; c.fill(p); });
  });
  useEffect(() => again(), [theme, again]);
  return <div className="great-stone globe point-earth" style={{ width: size, height: size }} role="img" aria-label={`The earth, turned to ${place.name}`} {...held}><canvas ref={face} /><span ref={pin} className="point-pin" /></div>;
}
function MatterPlace({ place, name, region, at, way, rise, set, search }: Seen) {
  const { width: page, height } = usePage(), side = useBeside(), share = side ? (side.two ? 0.44 : 0.38) : 1, width = Math.round(page * share), room = useBig(276, 0.31);
  // On its side the earth stands at the left in lines as tall as the page, and the place is told beside it.
  const size = side ? Math.min(room, width - 40, side.tall - HEAD - side.foot - 56) : room, tall = side ? Math.min(460, side.tall - HEAD - UNDER - side.foot) : Math.round(Math.min(size * 1.42, height * 0.46)), fit = useFit(name, "500 $ 'Sora'", side ? page - width - side.edge - 24 : width - 48, side?.low ? 38 : 46, side ? 26 : 30, -0.035);
  return (
    <div className="scene scene-matter">
      {!search.asked && <div className="scene-field" style={{ height: tall }}><Field width={width} height={tall} gap={6} bodies={[{ x: width / 2, y: tall / 2, r: size / 2 + 2 }]} /><PointEarth place={place} size={size} /></div>}
      <div className="scene-tell">
      {!search.asked && <>
        <h3 style={{ fontSize: fit }}>{name}</h3>
        <p>{way.rise !== null && way.set !== null ? <>Sun up <b>{rise}</b>, down <b>{set}</b></> : way.says}</p>
        <small>{region && `${region}, `}{at}</small>
      </>}
      <Finder search={search} mine="Use mine" />
      </div>
    </div>
  );
}

/* ---------- Wall calendar: a leaf with the place printed on it ---------- */
const STARS = [[8, 16], [19, 38], [31, 12], [44, 30], [57, 10], [68, 34], [81, 14], [92, 40], [12, 58], [88, 62]];
export const Punched = ({ n }: { n: number }) => <span className="holes" aria-hidden>{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>;
function WallPlace({ name, region, at, way, rise, set, search }: Seen) {
  const room = useShare(), flat = room.low, { width: page, height } = usePage(), all = room.side ? page - 2 * edgeOf(room) : page - 44, width = isBroad(room) ? Math.round((all - 26) * 0.556) : all, tall = flat ? 84 : Math.round(Math.min(246, height * 0.25)), sea = tall * 0.72, r = flat ? 17 : Math.min(38, tall * 0.17), size = useFit(name, "400 $ 'Rozha'", width - 36, flat ? 40 : 52, flat ? 28 : 34, -0.01);
  const x = 46 + way.k * (width - 92), y = sea - 8 - Math.sin(Math.PI * way.k) * (sea - r - 20), w = width;
  return (
    <div className="scene scene-wall">
      {!search.asked && <div className="scene-leaf">
        <Punched n={15} />
        <svg className={way.up ? 'day' : 'night'} width={w} height={tall} viewBox={`0 0 ${w} ${tall}`} aria-hidden>
          <rect className="air" width={w} height={tall} />
          {way.up ? <g className="rays" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>{Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, b = a + Math.PI / 24; return <path key={i} d={`M0 0L${(Math.cos(a) * 620).toFixed(1)} ${(Math.sin(a) * 620).toFixed(1)}L${(Math.cos(b) * 620).toFixed(1)} ${(Math.sin(b) * 620).toFixed(1)}Z`} />; })}</g>
            : STARS.filter(([a, b]) => Math.hypot((a / 100) * w - x, (b / 100) * sea * 0.9 - y) > r + 8).map(([a, b]) => <circle key={a} className="star" cx={(a / 100) * w} cy={(b / 100) * sea * 0.9} r="1.8" />)}
          <circle className="sun" cx={x} cy={y} r={r} />
          <path className="far" d={`M0 ${sea}V${sea * 0.93}C${w * 0.1} ${sea * 0.72} ${w * 0.24} ${sea * 0.66} ${w * 0.36} ${sea * 0.86}S${w * 0.52} ${sea} ${w * 0.56} ${sea}Z`} />
          <rect className="sea" y={sea} width={w} height={tall - sea} />
          {[[0.58, 0.26], [0.72, 0.52], [0.5, 0.36]].map(([a, b], i) => <path key={i} className="glint" d={`M${w * a} ${sea + (tall - sea) * b}h${w * 0.13}`} />)}
          <path className="near" d={`M0 ${tall}V${sea + 8}C${w * 0.16} ${sea + 2} ${w * 0.3} ${sea + 14} ${w * 0.46} ${tall - 12}S${w * 0.72} ${tall} ${w * 0.8} ${tall}Z`} />
        </svg>
        <h3 style={{ fontSize: size }}>{name}</h3>
        <small>{region && `${region}, `}{at}</small>
        <p className="place-foot"><span>Sun up <b>{rise}</b></span><span>Sun down <b>{set}</b></span></p>
      </div>}
      <Part of="place-find"><Finder search={search} mine="Use where I am" /></Part>
    </div>
  );
}

/* ---------- Colour tiles: the land round the place in little tiles ---------- */
const STEP = 15, TURN = 0.82;
function TileMap({ place, width, height }: { place: UserLocation; width: number; height: number }) {
  const ref = useRef<HTMLCanvasElement>(null), { latitude, longitude } = place;
  useEffect(() => {
    const e = ref.current, c = e?.getContext('2d'); if (!e || !c) return;
    const k = Math.min(3, window.devicePixelRatio || 1), cols = Math.ceil(width / STEP) + 1, rows = Math.ceil(height / STEP) + 1, cx = Math.floor(cols * 0.5), cy = Math.floor(rows * 0.42), fine = 4;
    // The land is drawn small first: a tile is land where most of it is.
    const small = document.createElement('canvas'); small.width = cols * fine; small.height = rows * fine; const s = small.getContext('2d', { willReadFrequently: true }); if (!s) return;
    const r = fine / ((TURN * Math.PI) / 180); s.translate((cx + 0.5) * fine - r, (cy + 0.5) * fine - r); s.fill(landPath({ latitude, longitude }, r), 'evenodd');
    const all = s.getImageData(0, 0, small.width, small.height).data, x0 = width / 2 - (cx + 0.5) * STEP, y0 = height * 0.42 - (cy + 0.5) * STEP;
    e.width = Math.round(width * k); e.height = Math.round(height * k); c.setTransform(k, 0, 0, k, 0, 0);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      let sum = 0; for (let b = 0; b < fine; b++) for (let a = 0; a < fine; a++) sum += all[((j * fine + b) * small.width + i * fine + a) * 4 + 3];
      if (sum < 255 * fine * fine * 0.5) continue;
      const x = x0 + i * STEP, y = y0 + j * STEP, low = Math.max(0, Math.min(1, (height - 78 - y) / 70));
      c.fillStyle = `rgba(255,255,255,${(0.07 + 0.28 * low).toFixed(3)})`; c.beginPath(); c.roundRect(x + 1.5, y + 1.5, STEP - 3, STEP - 3, 3.5); c.fill();
    }
  }, [latitude, longitude, width, height]);
  return <canvas ref={ref} style={{ width, height }} aria-hidden />;
}
function TilesPlace({ place, name, region, at, rise, set, search }: Seen) {
  // On its side the map has the left of the page down to its foot, and finding another town the right. When the sun is up stands there already.
  const { width: page, height } = usePage(), room = useShare(), halves = useHalves(), two = !!halves, width = halves ? Math.round((halves.inner - 8) * 0.56) : room.side ? page - 2 * edgeOf(room) : page - 28, tall = halves ? Math.round(Math.min(420, Math.max(190, halves.tall - 74 - halves.foot))) : Math.round(Math.min(320, height * 0.34)), size = useFit(name, "800 $ 'Bricolage Grotesque'", width - 40, 52, 34, -0.035);
  return (
    <div className={`scene scene-tiles ${two ? 'halves' : ''}`}>
      {!search.asked && <Half on={two}>
        <div className="map-tile" style={{ height: tall }}><TileMap key={`${place.latitude} ${place.longitude}`} place={place} width={width} height={tall} /><i style={{ top: tall * 0.42 }} /><div><h3 style={{ fontSize: size }}>{name}</h3><small>{region && `${region}, `}{at}</small></div></div>
        {!room.side && <div className="sun-tiles"><p><Icon name="light" size={28} /><span>Sun up</span><b>{rise}</b></p><p><Icon name="dark" size={28} /><span>Sun down</span><b>{set}</b></p></div>}
      </Half>}
      <Half on={two}><Finder search={search} mine="Use mine" /></Half>
    </div>
  );
}

const SCENES: Record<string, (s: Seen) => ReactElement> = { tide: TidePlace, poster: PosterPlace, matter: MatterPlace, wall: WallPlace, tiles: TilesPlace };
export function PlaceScene({ design }: { design: string }) { const all = usePlace(), Scene = SCENES[design]; return <Scene {...all} />; }
