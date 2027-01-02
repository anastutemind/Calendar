import { PlaceName } from './PlaceChooser';
import { useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { tick } from '../native';
import type { CalendarType, Settings } from '../types';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { clock, moonAltitude, moonRiseSet, sunAltitude, sunDay } from '../utils/astro';
import { phaseAt } from '../utils/moonPhase';
import { dayNumberOf, describeDay, monthNameOf, pakshaName } from '../utils/monthView';
import { convertNumber, numeralsOf } from '../utils/numberSystems';
import { tithisBetween } from '../utils/panchangCalculator';
import { CALENDAR_LABEL } from '../utils/labels';
import { landAt, skyAround, stageAt, STAGES } from '../utils/skyColor';
import { weekdayIn, weekdayOf } from '../utils/ownDay';
import { yearIn } from '../utils/written';
import { Icon } from './ui';
import { MoonIcon } from './Calendar/MoonIcon';

const HOUR = 3_600_000, DAY = 24 * HOUR;
const lift = (altitude: number) => Math.sin((altitude * Math.PI) / 180);

/** Fixed places for the stars, scattered but the same every time. */
const STARS = Array.from({ length: 64 }, (_, i) => ({ x: (i * 61.8 + 7) % 100, y: ((i * 37.7 + 11) % 92), r: i % 11 === 0 ? 2.5 : i % 4 === 0 ? 1.75 : 1 }));

/** A line of hills across the sky, always the same one. Several waves of different lengths make it uneven, as real ridges are. */
const ridge = (seed: number, low: number, high: number) => {
  const points = Array.from({ length: 101 }, (_, i) => {
    const wave = [[0.045, 1], [0.11, 0.55], [0.27, 0.28], [0.61, 0.13], [1.37, 0.06]].reduce((sum, [f, size], n) => sum + size * (1 - 2 * Math.abs(Math.sin(i * f + seed * (n + 1)))), 0);
    return `L${i} ${(40 - low - ((wave + 2) / 4) * (high - low)).toFixed(2)}`;
  });
  return `M0 40${points.join('')}L100 40Z`;
};
const FAR = ridge(1.7, 6, 34), MIDDLE = ridge(4.1, 1, 21);
/** The lights of towns along the foot of the hills. */
const LIGHTS = Array.from({ length: 34 }, (_, i) => ({ x: (i % 3 === 0 ? 14 : i % 3 === 1 ? 46 : 79) + Math.sin(i * 12.9) * 13, y: 1 + ((i * 7.3) % 6), r: i % 5 === 0 ? 2.5 : 1.5 }));

/** Hours into the day that are being looked at. The same hour is kept from one day to the next. */
const hourNow = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };

/**
 * The sky over the chosen place, for one moment of the chosen day. A finger can start anywhere on it:
 * moving sideways moves the time, and with it the sun and moon along their real paths, and each
 * calendar's date turns when its own day ends.
 */
export function Sky({ date, settings, short = false, arc, legend = true, corner, onPlace }: { /** Shows the place, and opens it. */ onPlace?: () => void; date: Date; settings: Settings; short?: boolean; /** The times of sun and moon below. Off where the page shows them larger. */ legend?: boolean; corner?: ReactNode; /** Height left for the path of the sun, on a page the whole month has to fit. */ arc?: number; }) {
  const reach = arc ?? (short ? 60 : 108), body = reach < 70 ? 36 : 48, /** Keeps the whole sun and moon below the words. */ pad = Math.min(body / 2 - 2, reach * 0.4);
  const place = settings.userLocation, main = settings.primaryCalendar;
  const [hour, setHour] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  const { sun, moonUp, sunPath, moonPath, top } = useMemo(() => {
    const sun = sunDay(date, place);
    const times = Array.from({ length: 97 }, (_, i) => sun.start + (i * DAY) / 96);
    const s = times.map((t) => lift(sunAltitude(t, place))), m = times.map((t) => lift(moonAltitude(t, place)));
    const top = Math.max(0.2, ...s, ...m);
    const path = (h: number[]) => h.map((v, i) => `${i ? 'L' : 'M'}${((i / 96) * 100).toFixed(2)} ${(pad + (1 - v / top) * (reach - pad)).toFixed(1)}`).join('');
    return { sun, moonUp: moonRiseSet(sun.start, place), sunPath: path(s), moonPath: path(m), top };
  }, [date, place, reach, pad]);

  const today = describeDay(date, [], settings), next = useMemo(() => describeDay(addDays(date, 1), [], settings), [date, settings]);
  const tithis = useMemo(() => tithisBetween(sun.start, sun.start + DAY), [sun]);
  const dusk = sun.sunset ?? sun.start + DAY;

  const h = hour ?? hourNow(), at = sun.start + h * HOUR, x = (h / 24) * 100;
  const sunHigh = sunAltitude(at, place), moonHigh = moonAltitude(at, place);
  const y = (altitude: number) => pad + (1 - lift(altitude) / top) * (reach - pad);
  const [high, low] = skyAround(sunHigh), [far, middle, ground] = landAt(sunHigh), dark = Math.min(1, Math.max(0, (-sunHigh - 3) / 11)), moon = phaseAt(at);

  /** What a calendar reads at this very moment. */
  const reads = (c: CalendarType): { number: string; month: string } => {
    const { language } = settings[`${c}Settings`];
    if (c === 'panchang' && settings.panchangAdjustment === 0) {
      const t = tithis.find((t) => at >= t.from && at < t.to) ?? tithis[0], day = t.name === next.panchang.tithi.name && t.paksha === next.panchang.tithi.paksha ? next : today;
      return { number: convertNumber(t.number, numeralsOf(language)), month: `${pakshaName(t.paksha, language)} ${monthNameOf(day, c, language)}` };
    }
    const day = c === 'hijri' && at >= dusk ? next : today;
    return { number: dayNumberOf(day, c, language), month: `${c === 'panchang' ? `${pakshaName(day.panchang.tithi.paksha, language)} ` : ''}${monthNameOf(day, c, language)}` };
  };
  const order = [main, ...settings.enabledCalendars.filter((c) => c !== main)], own = settings[`${main}Settings`].language;

  // The four moments of the day, in the order they come, then every moment a date turns.
  const times: { name: string; kind: string; ms: number | null }[] = [
    { name: 'Sunrise', kind: 'sun up', ms: sun.sunrise }, { name: 'Sunset', kind: 'sun down', ms: sun.sunset },
    { name: 'Moonrise', kind: 'moon up', ms: moonUp.rise }, { name: 'Moonset', kind: 'moon down', ms: moonUp.set },
  ].sort((a, b) => (a.ms ?? Infinity) - (b.ms ?? Infinity));
  const turns: { ms: number; calendar: CalendarType; text: string; language: string }[] = [
    ...(sun.sunset && settings.enabledCalendars.includes('hijri')
      ? [{ ms: sun.sunset, calendar: 'hijri' as const, text: `${dayNumberOf(next, 'hijri', settings.hijriSettings.language)} ${monthNameOf(next, 'hijri', settings.hijriSettings.language)}`, language: settings.hijriSettings.language }] : []),
    ...(settings.enabledCalendars.includes('panchang') && settings.panchangAdjustment === 0 ? tithis.slice(1).filter((t) => t.from < sun.start + DAY).map((t) => ({
      ms: t.from, calendar: 'panchang' as const, language: settings.panchangSettings.language,
      text: `${pakshaName(t.paksha, settings.panchangSettings.language)} ${convertNumber(t.number, numeralsOf(settings.panchangSettings.language))}`,
    })) : []),
  ].sort((a, b) => a.ms - b.ms);
  const marks = [...times.flatMap((t) => (t.ms === null ? [] : [t.ms])), ...turns.map((t) => t.ms)];
  const across = (ms: number) => ((ms - sun.start) / DAY) * 100;

  // The time follows the finger from wherever it was, so nothing has to be aimed at, and settles on five minutes.
  const from = useRef<{ x: number; y: number; hour: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = useState(false);
  const goTo = (to: number) => {
    const next = Math.min(24 - 1 / 12, Math.max(0, Math.round(to * 12) / 12));
    // Felt as the sun rises or sets, or a date turns.
    if (marks.some((m) => { const t = (m - sun.start) / HOUR; return (t > h) !== (t > next); })) tick();
    setHour(next);
  };
  const width = () => stage.current!.getBoundingClientRect();
  const down = (e: PointerEvent<HTMLDivElement>) => { from.current = (e.target as Element).closest('button') || e.button ? null : { x: e.clientX, y: e.clientY, hour: h, moved: false }; };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const f = from.current;
    if (!f) return;
    if (!f.moved) {
      if (Math.abs(e.clientX - f.x) < 5) return;
      f.moved = true; setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    goTo(f.hour + ((e.clientX - f.x) / width().width) * 24);
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const f = from.current, box = width();
    // A plain tap on the paths goes straight to that hour.
    if (f && !f.moved && e.type === 'pointerup' && e.clientY > box.top - 12 && Math.abs(e.clientY - f.y) < 8) goTo(((e.clientX - box.left) / box.width) * 24);
    from.current = null; setDragging(false);
  };
  const keys = (e: KeyboardEvent) => {
    const by = { ArrowLeft: -0.25, ArrowRight: 0.25, PageDown: -1, PageUp: 1 }[e.key];
    if (by) { e.preventDefault(); goTo(h + by); }
  };
  const isToday = dayNumber(date) === dayNumber(new Date());

  return (
    <div className={`sky ${arc === undefined ? '' : 'trim'} ${dragging ? 'dragging' : ''}`} style={{ '--high': high, '--low': low, '--far': far, '--middle': middle, '--ground': ground } as CSSProperties} onTouchStart={(e) => e.stopPropagation()} onTouchEnd={(e) => e.stopPropagation()}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <div className="sky-air">
        <div className="sky-stars" aria-hidden style={{ opacity: dark }}>{STARS.map((s, i) => <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r, height: s.r }} />)}</div>
        <i className="sky-glow" aria-hidden style={{ left: `${x}%`, opacity: Math.max(0, 1 - Math.abs(sunHigh + 1) / 13) }} />
        <div className="sky-date" aria-live="polite">
          <span className={`sky-day ${own}`}>{reads(main).number}</span>
          <div className="sky-reads">
            <strong className={weekdayIn(settings)}>{weekdayOf(date, 'long', settings)}</strong>
            {order.map((c, i) => {
              const r = reads(c), { language } = settings[`${c}Settings`];
              return <span key={c} className={language}>{i > 0 && `${r.number} `}{r.month}{i === 0 && ` ${c === 'gregorian' ? date.getFullYear() : yearIn(date, settings)}`}</span>;
            })}
            {onPlace && !legend && <PlaceName onOpen={onPlace} />}
          </div>
          <div className="sky-when">
            <b>{clock(at, place)}</b>
            <span>{STAGES[stageAt(sunHigh)].name}</span>
            <span>{moonHigh > -0.6 ? 'Moon is up' : 'Moon is down'}</span>
            {hour !== null ? <button type="button" onClick={() => setHour(null)}>{isToday ? 'Back to now' : 'Reset'}</button> : <small>Drag to change</small>}
          </div>
          {corner}
        </div>
        <div ref={stage} className="sky-arc" style={{ height: reach }} role="slider" tabIndex={0} aria-label="Time of day" aria-valuemin={0} aria-valuemax={24} aria-valuenow={Math.round(h * 4) / 4}
          aria-valuetext={`${clock(at, place)}, ${STAGES[stageAt(sunHigh)].name}. ${order.map((c) => `${CALENDAR_LABEL[c]} ${reads(c).number} ${reads(c).month}`).join(', ')}`}
          onKeyDown={keys}>
          <svg viewBox={`0 0 100 ${reach}`} preserveAspectRatio="none" aria-hidden>
            <path d={moonPath} className="moon-path" /><path d={sunPath} />
          </svg>
          <span className="sky-moon" style={{ left: `${x}%`, top: y(moonHigh), opacity: 0.75 + dark * 0.25, '--shine': dark } as CSSProperties}><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle === 'emoji' ? 'emoji' : 'realistic'} size={body} south={place.latitude < 0} /></span>
          <span className="sky-sun" style={{ width: body * 0.85, height: body * 0.85, left: `${x}%`, top: y(sunHigh), background: sunHigh < 7 ? '#ffd592' : '#fff8e2' }} />
          <svg className="sky-hills" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden><path className="far" d={FAR} /><path className="middle" d={MIDDLE} /></svg>
          <span className="sky-lights" aria-hidden style={{ opacity: dark }}>{LIGHTS.map((l, i) => <i key={i} style={{ left: `${l.x}%`, bottom: l.y, width: l.r, height: l.r }} />)}</span>
          {times.map((t) => t.ms !== null && <i key={t.name} className={`sky-cross ${t.kind}`} style={{ left: `${across(t.ms)}%` }} />)}
          <i className="sky-now" style={{ left: `${x}%` }} />
        </div>
      </div>
      <i className="sky-grip" aria-hidden style={{ left: `clamp(20px, ${x}%, calc(100% - 20px))` }}><Icon name="back" size={12} /><Icon name="next" size={12} /></i>
      {legend ? (<>
        <div className="sky-times">
          {times.map((t) => (
            <button key={t.name} type="button" className={t.kind} disabled={t.ms === null} aria-pressed={t.ms !== null && Math.abs(at - t.ms) < 90_000} onClick={() => t.ms !== null && setHour((t.ms - sun.start) / HOUR)}>
              <Rise kind={t.kind} /><small>{t.name}</small><b>{t.ms === null ? 'None today' : clock(t.ms, place)}</b>
            </button>
          ))}
        </div>
        {(onPlace || turns.length > 0) && <p className="sky-turns">{onPlace && <PlaceName onOpen={onPlace} />}{turns.map((t) => <span key={t.ms} className={t.calendar}><b className={t.language}>{t.text}</b> from {clock(t.ms, place)}</span>)}</p>}
      </>) : <div className="sky-foot" />}
    </div>
  );
}

/** The sun or moon crossing the horizon, with an arrow for the way it goes. */
function Rise({ kind }: { kind: string }) {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden>
      <path className="body" d={kind.startsWith('sun') ? 'M3 13.500a5.500 5.500 0 0111 0z' : 'M10.500 3.700a6.300 6.300 0 00.900 9.800H4.200A6 6 0 0110.500 3.700z'} />
      <path className="edge" d={`M1 14.500h20M18 ${kind.endsWith('up') ? '10V3m-2.500 2.500L18 3l2.500 2.500' : '3v7m-2.500-2.500L18 10l2.500-2.500'}`} />
    </svg>
  );
}
