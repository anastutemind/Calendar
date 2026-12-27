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
import { skyAround, stageAt, STAGES } from '../utils/skyColor';
import { Icon } from './ui';
import { MoonIcon } from './Calendar/MoonIcon';

const HOUR = 3_600_000, DAY = 24 * HOUR;
const lift = (altitude: number) => Math.sin((altitude * Math.PI) / 180);

/** Fixed places for the stars, scattered but the same every time. */
const STARS = Array.from({ length: 46 }, (_, i) => ({ x: (i * 61.8 + 7) % 100, y: ((i * 37.7 + 11) % 83), r: i % 7 === 0 ? 2 : i % 3 === 0 ? 1.5 : 1 }));

/** Hours into the day that are being looked at. The same hour is kept from one day to the next. */
const hourNow = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };

/**
 * The sky over the chosen place, for one moment of the chosen day. A finger can start anywhere on it:
 * moving sideways moves the time, and with it the sun and moon along their real paths, and each
 * calendar's date turns when its own day ends.
 */
export function Sky({ date, settings, short = false, arc, children }: { date: Date; settings: Settings; short?: boolean; /** Height left for the path of the sun, on a page the whole month has to fit. */ arc?: number; children?: ReactNode }) {
  const reach = arc ?? (short ? 60 : 108), body = reach < 70 ? 26 : 40;
  const place = settings.userLocation, main = settings.primaryCalendar;
  const [hour, setHour] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  const { sun, moonUp, sunPath, moonPath, top } = useMemo(() => {
    const sun = sunDay(date, place);
    const times = Array.from({ length: 97 }, (_, i) => sun.start + (i * DAY) / 96);
    const s = times.map((t) => lift(sunAltitude(t, place))), m = times.map((t) => lift(moonAltitude(t, place)));
    const top = Math.max(0.2, ...s, ...m);
    const path = (h: number[]) => h.map((v, i) => `${i ? 'L' : 'M'}${((i / 96) * 100).toFixed(2)} ${((1 - v / top) * reach).toFixed(1)}`).join('');
    return { sun, moonUp: moonRiseSet(sun.start, place), sunPath: path(s), moonPath: path(m), top };
  }, [date, place, reach]);

  const today = describeDay(date, [], settings), next = useMemo(() => describeDay(addDays(date, 1), [], settings), [date, settings]);
  const tithis = useMemo(() => tithisBetween(sun.start, sun.start + DAY), [sun]);
  const dusk = sun.sunset ?? sun.start + DAY;

  const h = hour ?? hourNow(), at = sun.start + h * HOUR, x = (h / 24) * 100;
  const sunHigh = sunAltitude(at, place), moonHigh = moonAltitude(at, place);
  const y = (altitude: number) => (1 - lift(altitude) / top) * reach;
  const [high, low] = skyAround(sunHigh), dark = Math.min(1, Math.max(0, (-sunHigh - 3) / 11)), moon = phaseAt(at);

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

  // Along the horizon: sunrise, sunset, and every moment a date turns.
  const marks: { ms: number; calendar?: CalendarType; text?: string; language?: string }[] = [
    ...(sun.sunrise ? [{ ms: sun.sunrise }] : []),
    ...(sun.sunset ? [settings.enabledCalendars.includes('hijri')
      ? { ms: sun.sunset, calendar: 'hijri' as const, text: `${dayNumberOf(next, 'hijri', settings.hijriSettings.language)} ${monthNameOf(next, 'hijri', settings.hijriSettings.language)}`, language: settings.hijriSettings.language }
      : { ms: sun.sunset }] : []),
    ...(settings.enabledCalendars.includes('panchang') && settings.panchangAdjustment === 0 ? tithis.slice(1).filter((t) => t.from < sun.start + DAY).map((t) => ({
      ms: t.from, calendar: 'panchang' as const, language: settings.panchangSettings.language,
      text: `${pakshaName(t.paksha, settings.panchangSettings.language)} ${convertNumber(t.number, numeralsOf(settings.panchangSettings.language))}`,
    })) : []),
  ].sort((a, b) => a.ms - b.ms);
  const GAP = 21, spots = marks.map((m) => Math.min(89, Math.max(11, ((m.ms - sun.start) / DAY) * 100)));
  for (let i = 1; i < spots.length; i++) spots[i] = Math.max(spots[i], spots[i - 1] + GAP);
  for (let i = spots.length - 1; i >= 0; i--) spots[i] = Math.min(spots[i], 89 - GAP * (spots.length - 1 - i));

  // The time follows the finger from wherever it was, so nothing has to be aimed at, and settles on five minutes.
  const from = useRef<{ x: number; y: number; hour: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = useState(false);
  const goTo = (to: number) => {
    const next = Math.min(24 - 1 / 12, Math.max(0, Math.round(to * 12) / 12));
    // Felt as the sun rises or sets, or a date turns.
    if (marks.some((m) => { const t = (m.ms - sun.start) / HOUR; return (t > h) !== (t > next); })) tick();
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
    <div className={`sky ${arc === undefined ? '' : 'trim'} ${dragging ? 'dragging' : ''}`} onTouchStart={(e) => e.stopPropagation()} onTouchEnd={(e) => e.stopPropagation()}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <div className="sky-air" style={{ '--high': high, '--low': low } as CSSProperties}>
        <div className="sky-stars" aria-hidden style={{ opacity: dark }}>{STARS.map((s, i) => <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r, height: s.r }} />)}</div>
        {children}
        <div className="sky-date" aria-live="polite">
          <span className={`sky-day ${own}`}>{reads(main).number}</span>
          <div className="sky-reads">
            <strong>{date.toLocaleDateString('en-US', { weekday: 'long' })}</strong>
            {order.map((c, i) => {
              const r = reads(c), { language } = settings[`${c}Settings`];
              return <span key={c} className={language}>{i > 0 && `${r.number} `}{r.month}{i === 0 && ` ${c === 'gregorian' ? date.getFullYear() : ''}`}</span>;
            })}
          </div>
          <div className="sky-when">
            <b>{clock(at, place)}</b>
            <span>{STAGES[stageAt(sunHigh)].name}</span>
            <span>{moonHigh > -0.6 ? 'Moon is up' : 'Moon is down'}</span>
            {hour !== null ? <button type="button" onClick={() => setHour(null)}>{isToday ? 'Back to now' : 'Reset'}</button> : <small>Drag to change</small>}
          </div>
        </div>
        <div ref={stage} className="sky-arc" style={{ height: reach }} role="slider" tabIndex={0} aria-label="Time of day" aria-valuemin={0} aria-valuemax={24} aria-valuenow={Math.round(h * 4) / 4}
          aria-valuetext={`${clock(at, place)}, ${STAGES[stageAt(sunHigh)].name}. ${order.map((c) => `${CALENDAR_LABEL[c]} ${reads(c).number} ${reads(c).month}`).join(', ')}`}
          onKeyDown={keys}>
          <svg viewBox={`0 0 100 ${reach}`} preserveAspectRatio="none" aria-hidden>
            <path d={moonPath} className="moon-path" /><path d={sunPath} />
          </svg>
          <i className="sky-now" style={{ left: `${x}%` }} />
          <span className="sky-moon" style={{ left: `${x}%`, top: y(moonHigh), opacity: 0.55 + dark * 0.45 }}><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle === 'emoji' ? 'emoji' : 'realistic'} size={body} south={place.latitude < 0} /></span>
          <span className="sky-sun" style={{ width: body * 0.85, height: body * 0.85, left: `${x}%`, top: y(sunHigh), background: sunHigh < 7 ? '#ffd08a' : '#fff6da' }} />
        </div>
      </div>
      <i className="sky-grip" aria-hidden style={{ left: `clamp(20px, ${x}%, calc(100% - 20px))` }}><Icon name="back" size={12} /><Icon name="next" size={12} /></i>
      <div className="sky-marks">
        {marks.map((m, i) => (
          <span key={m.ms} className={m.calendar} style={{ left: `${spots[i]}%` }}>
            <i className={m.ms === sun.sunrise ? 'up' : m.ms === sun.sunset ? 'down' : 'turn'} />{clock(m.ms, place)}
            {m.text && <b className={m.language}>{m.text}</b>}
          </span>
        ))}
      </div>
      <p className="sr-only">Moonrise {clock(moonUp.rise, place)}, moonset {clock(moonUp.set, place)}.</p>
    </div>
  );
}
