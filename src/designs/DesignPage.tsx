import { useMemo, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import type { DayData, Design, Settings } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { Icon } from '../components/ui';
import { DESIGNS } from '../utils/settings';
import { monthGrid } from '../utils/monthView';
import { getMoonPhase } from '../utils/moonPhase';
import { DESIGN_NAME, INK, MONTH_INK } from './palettes';
import { SCENES } from './scenes';
import shade from '../assets/marble/shade.webp';
import rail4 from '../assets/marble/rail4.webp';
import rail5 from '../assets/marble/rail5.webp';
import rail6 from '../assets/marble/rail6.webp';
import { lookOf } from './MarbleGrid';
import { columnX, lift, PITCH_UNITS, R, R_OTHER, R_TODAY, radius, railAt, railHeight, railTop, STONES } from './stone';
import { prefersStill } from './motion';
import { BigNumber } from './Poster';
import { dayPath, levelOf, seaPath } from './sea';
import { mainOthers, namesOf } from './words';

/** The new design spreads over the old one from where the finger was. Older phones simply change over. */
function spread(e: MouseEvent, change: () => void) {
  const page = document as Document & { startViewTransition?: (f: () => void) => { ready: Promise<void> } };
  if (!page.startViewTransition || prefersStill()) { change(); return; }
  const x = e.clientX || window.innerWidth / 2, y = e.clientY || window.innerHeight / 2, far = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  page.startViewTransition(() => flushSync(change)).ready.then(() => {
    document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 620, easing: 'cubic-bezier(0.3, 0, 0.1, 1)', pseudoElement: '::view-transition-new(root)' });
  }).catch(() => undefined);
}

/** The designs, each shown with this very month in it. */
export function DesignPage() {
  const { settings, updateSettings } = useSettings(), { events } = useEvents();
  const days = useMemo(() => monthGrid(new Date(), 'gregorian', settings.firstDayOfWeek, events, settings).days, [events, settings]);
  return (
    <>
      <div className="design-choices" role="radiogroup" aria-label="Design">
        {DESIGNS.map((d) => (
          <button key={d} type="button" role="radio" aria-checked={settings.design === d} className="design-choice" onClick={(e) => { if (settings.design !== d) spread(e, () => updateSettings({ design: d })); }}>
            <Preview design={d} days={days} settings={settings} />
            <span><strong>{DESIGN_NAME[d].name}{settings.design === d && <Icon name="tick" size={18} />}</strong><small>{DESIGN_NAME[d].about}</small></span>
          </button>
        ))}
      </div>
      <p className="form-hint">Your events, calendars and every other setting stay as they are. Each design has a light and a dark side, on the button at the top.</p>
    </>
  );
}

/** The lit part of a small moon: down the bright edge and back along the shadow's. */
function litPart(angle: number, x: number, y: number, r: number): string {
  const a = ((angle % 360) + 360) % 360, right = a < 180 ? 1 : 0, bulge = Math.abs(Math.cos((a * Math.PI) / 180)) * r, crescent = a < 90 || a > 270;
  return `M${x} ${y - r}A${r} ${r} 0 0 ${right} ${x} ${y + r}A${bulge.toFixed(2)} ${r} 0 0 ${crescent ? 1 - right : right} ${x} ${y - r}Z`;
}

/** The stones in small: the same picture of the track, with a stone for each day. */
function MarblePreview({ days, settings, name, width, height }: { days: DayData[]; settings: Settings; name: string; width: number; height: number }) {
  const q = INK.marble[settings.theme], weeks = days.length / 7, row = 23, place = { width, row, scale: 0.3 }, y0 = 34, others = mainOthers(settings);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="preview preview-marble" style={{ fontFamily: "'Geist', sans-serif" }} aria-hidden>
      <rect width={width} height={height} fill={q.page} /><text x="8" y="26" fontSize="15" fontWeight="500" letterSpacing="-0.5" fill={q.ink}>{name}</text><text x={width - 8} y="25" textAnchor="end" fontSize="6.5" fill={q.soft}>{days[10].date.getFullYear()}</text>
      <g style={settings.theme === 'dark' ? { filter: 'brightness(0.82)' } : undefined}>
        <image href={weeks === 6 ? rail6 : weeks === 4 ? rail4 : rail5} x="0" y={y0 + railTop(row, width)} width={width} height={(railHeight(weeks) / PITCH_UNITS) * row} preserveAspectRatio="none" />
        {days.map((d, i) => {
          const look = lookOf(d, settings, others, !d.isCurrentMonth), x = columnX(i % 7, width), k = d.isToday ? R_TODAY : d.isCurrentMonth ? R : R_OTHER, r = radius(k, place.scale), y = y0 + railAt(x, Math.floor(i / 7), place) - radius(lift(k), place.scale), [fill, , ink] = STONES[look.stone] ?? [look.stone, '', '#f8f1e6'];
          return <g key={i}><circle cx={x} cy={y} r={r} fill={fill} /><image href={shade} x={x - r} y={y - r} width={2 * r} height={2 * r} />{d.isCurrentMonth && <text x={x} y={y + 2.4} textAnchor="middle" fontSize="6.8" fontWeight="600" fill={ink}>{d.date.getDate()}</text>}</g>;
        })}
      </g>
      <rect x="8" y={height - 18} width="17" height="14" rx="4.500" fill={q.accent} />{[1, 2, 3, 4].map((i) => <circle key={i} cx={16 + i * 25} cy={height - 11} r="1.700" fill={q.ink} />)}
    </svg>
  );
}

/** The month under water as far as today. */
function TidePreview({ days, settings, name, width, height }: { days: DayData[]; settings: Settings; name: string; width: number; height: number }) {
  const q = INK.tide[settings.theme], rows = days.length / 7, row = Math.min(22, (height - 68) / rows), top = 46, side = 4, cw = (width - 2 * side) / 7, level = levelOf(days), here = level * 7, shore = { width, height, top, row, rows, columns: 7, side };
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="preview preview-tide" style={{ fontFamily: "'Familjen Grotesk', sans-serif" }} aria-hidden>
      <rect width={width} height={height} fill={q.page} /><path d={seaPath(level, shore)} fill={q.main} />
      <text x="8" y="31" fontSize={Math.min(21, 150 / name.length)} fontWeight="600" letterSpacing="-0.9" fill="#fff">{name}</text>
      {days.map((d, i) => { const x = side + cw * ((i % 7) + 0.5), y = top + row * (Math.floor(i / 7) + 0.5), off = d.events.some((e) => e.holiday), wet = i < here; return <g key={i} opacity={d.isCurrentMonth ? 1 : 0.34}>{d.isToday && d.isCurrentMonth && <path d={dayPath(i, shore)} fill="#ff6a45" />}<text x={x} y={y + 3} textAnchor="middle" fontSize="8.200" fontWeight="600" fill={d.isToday ? '#fff' : off ? (wet ? '#ffb39d' : q.holiday) : wet ? '#fff' : q.ink}>{d.date.getDate()}</text></g>; })}
      <rect x="6" y={height - 17} width="26" height="12" rx="6" fill={q.accent} />{[2, 3, 4].map((i) => <rect key={i} x={i * 27 - 8} y={height - 12} width="11" height="2" rx="1" fill={q.ink} />)}
    </svg>
  );
}

/** Today, huge, with its month around it. */
function PosterPreview({ days, settings, name, width, height }: { days: DayData[]; settings: Settings; name: string; width: number; height: number }) {
  const q = INK.poster[settings.theme], at = Math.max(0, days.findIndex((d) => d.isToday)), week = Math.floor(at / 7), rows = days.length / 7, row = 13, cw = (width - 12) / 7, tall = height - 30 - rows * row - 22;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="preview preview-poster" style={{ fontFamily: "'Instrument Sans', sans-serif" }} aria-hidden>
      <rect width={width} height={height} fill={q.page} /><text x="9" y="19" fontSize="8.500" fontWeight="600" letterSpacing="-0.2" fill={q.ink}>{name} {days[10].date.getFullYear()}</text>
      {days.map((d, i) => { const r = Math.floor(i / 7), x = 6 + cw * ((i % 7) + 0.5), y = 30 + r * row + (r > week ? tall : 0) + 8; return i === at ? null : <text key={i} x={x} y={y} textAnchor="middle" fontSize="7" fontWeight="500" fill={d.events.some((e) => e.holiday) ? q.holiday : d.isPast ? q.soft : q.ink} opacity={d.isCurrentMonth ? 1 : 0.3}>{d.date.getDate()}</text>; })}
      <g transform={`translate(0 ${30 + (week + 1) * row})`}><BigNumber text={`${days[at].date.getDate()}`} language="english" width={width} height={tall} from={6 + cw * ((at % 7) + 0.5)} reach={7} color={q.main} /></g>
      <rect x="6" y={height - 16} width="26" height="11" rx="2.500" fill={q.accent} />{[2, 3, 4].map((i) => <rect key={i} x={i * 27 - 8} y={height - 11.500} width="11" height="2" rx="1" fill={q.ink} />)}
    </svg>
  );
}

/** A month page in small, drawn from the same colours as the page itself. */
function Preview({ design, days, settings }: { design: Design; days: DayData[]; settings: Settings }) {
  const q = INK[design][settings.theme], month = days[10].date, name = month.toLocaleDateString('en-US', { month: 'long' }), W = 132, H = 190, weeks = days.length / 7, dark = settings.theme === 'dark';
  const top = design === 'wall' ? 60 : design === 'tiles' ? 52 : 82, cw = (W - (design === 'wall' ? 0 : 12)) / 7, x0 = design === 'wall' ? 0 : 6, rh = Math.min(20, (H - top - (design === 'wall' ? 8 : 22)) / weeks);
  const k = rh / 17.2, shown = [settings.primaryCalendar, ...mainOthers(settings)];
  const font = { matter: 'Sora', wall: 'Rozha', tiles: 'Bricolage Grotesque', marble: 'Geist', tide: 'Familjen Grotesk', poster: 'Instrument Sans' }[design], hue = MONTH_INK[month.getMonth()];
  const today = days.find((d) => d.isToday) ?? days[0], moon = getMoonPhase(today.date, settings.userLocation);
  if (design === 'marble') return <MarblePreview days={days} settings={settings} name={name} width={W} height={H} />;
  if (design === 'tide') return <TidePreview days={days} settings={settings} name={name} width={W} height={H} />;
  if (design === 'poster') return <PosterPreview days={days} settings={settings} name={name} width={W} height={H} />;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`preview preview-${design}`} style={{ fontFamily: `'${font}', sans-serif` }} aria-hidden>
      <rect width={W} height={H} fill={q.page} />
      {design === 'matter' && <g className="preview-moves">
        {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx="66" cy="30" rx={21 + i * 5} ry={13 + i * 1.2} transform="rotate(-20 66 30)" fill="none" stroke={q.ink} strokeWidth={0.7} strokeOpacity={0.75 - i * 0.09} strokeDasharray={`${18 + i * 7} ${9 + i * 5} ${4 + i} 12`} />)}
        <circle cx="66" cy="30" r="15" fill={q.page} /><circle cx="66" cy="30" r="13.500" fill={dark ? '#d6d3cc' : '#fbfaf7'} opacity={0.25 + 0.75 * (moon.illumination / 100)} />
        <text x="8" y="71" fontSize="24" fontWeight="200" letterSpacing="-1.500" fill={q.ink}>{today.date.getDate()}</text><text x="44" y="70" fontSize="8.500" fontWeight="600" fill={q.ink}>{name}</text></g>}
      {design === 'wall' && <><image href={SCENES[month.getMonth()]} width={W} height="50" preserveAspectRatio="xMidYMid slice" /><rect y="18" width={W} height="32" fill="url(#preview-foot)" /><defs><linearGradient id="preview-foot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2466" stopOpacity="0" /><stop offset="1" stopColor={dark ? '#0b0e22' : '#1c2466'} /></linearGradient></defs><text x="8" y="44" fontSize={Math.min(25, 158 / name.length)} fill="#fff">{name}</text><text x={W - 7} y="44" textAnchor="end" fontSize="10.500" fill={hue}>{month.getFullYear()}</text><rect y="50" width={W} height="10" fill={dark ? '#0b0e22' : q.ink} /></>}
      {design === 'tiles' && <><text x="7" y="25" fontSize={Math.min(21, 130 / name.length)} fontWeight="800" letterSpacing="-0.8" fill={q.ink}>{name}</text>{shown.map((c, i) => <rect key={c} x={6 + (i * 123) / shown.length} y="32" width={123 / shown.length - 3} height="14" rx="5" fill={{ gregorian: q.main, hijri: q.hijri, panchang: q.panchang }[c]} />)}</>}
      {days.map((d, i) => {
        const x = x0 + (i % 7) * cw + cw / 2, y = top + Math.floor(i / 7) * rh + rh / 2, off = d.events.some((e) => e.holiday), named = namesOf(d, shown, settings)[0], here = d.isToday, o = d.isCurrentMonth ? 1 : 0.3;
        const f = off || (i % 7 === (7 - settings.firstDayOfWeek) % 7 && design !== 'tiles') ? q.holiday : q.ink;
        return (
          <g key={i} opacity={o}>
            {design === 'matter' && <>{here && <rect x={x - cw / 2 + 1.2} y={y - rh / 2 + 0.3} width={cw - 2.4} height={rh - 0.6} rx="5.500" fill={q.accent} />}<circle cx={x} cy={y - 2.65 * k} r={3.7 * k} fill="#3a3a40" /><path d={litPart(getMoonPhase(d.date, settings.userLocation).angle, x, y - 2.65 * k, 3.7 * k)} fill="#d6d3cc" stroke={dark ? 'none' : '#8f8e94'} strokeWidth="0.300" /></>}
            {design === 'wall' && <rect x={x - cw / 2} y={y - rh / 2} width={cw} height={rh} fill={here ? q.accent : 'none'} stroke={q.line} strokeWidth="0.500" />}
            {design === 'tiles' && <rect x={x - cw / 2 + 0.8} y={y - rh / 2 + 0.8} width={cw - 1.6} height={rh - 1.6} rx="4" fill={off ? q.holiday : here ? q.main : named && named.of !== 'yours' ? { gregorian: q.main, hijri: q.hijri, panchang: q.panchang }[named.of] : q.card} />}
            <text x={x} y={y + (design === 'wall' ? 4 : design === 'matter' ? 6.3 * k : 2.500)} textAnchor="middle" fontSize={design === 'wall' ? 12 : design === 'matter' ? 5.2 * k : 7} fontWeight={design === 'matter' ? 500 : 800}
              fill={here && design !== 'tiles' ? q.onAccent : design === 'tiles' && (off || here || (named && named.of !== 'yours' && named.of !== 'hijri')) ? '#fff' : design === 'tiles' && named?.of === 'hijri' ? '#17142e' : f}>{d.date.getDate()}</text>
          </g>
        );
      })}
      {design !== 'wall' && <rect x="8" y={H - 17} width={W - 16} height="13" rx={design === 'tiles' ? 6.5 : 5} fill={design === 'matter' ? (dark ? '#161618' : '#121214') : dark ? '#2b2749' : '#17142e'} />}
    </svg>
  );
}
