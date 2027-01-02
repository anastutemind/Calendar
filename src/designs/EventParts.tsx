import { useMemo, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { Icon } from '../components/ui';
import { WhenField } from '../components/WhenField';
import { useSettings } from '../context/SettingsContext';
import { clockText } from '../utils/alerts';
import { Written } from './Written';
import { heightFor } from './bigNumber';
import { inkWidth } from './words';
import { sunDay, sunAltitude } from '../utils/astro';
import { pakshaName, panchangOf, toISODateString } from '../utils/monthView';
import { ownCalendar } from '../utils/ownCalendar';
import { dayIn, languageOf, monthIn, spoken, weekdayLanguage, weekdayName } from '../utils/written';
import type { Settings } from '../types';
import { Ball } from './Ball';
import { Field } from './Field';
import { Figure } from './InnerParts';
import { Bed, seatOn } from './MarbleRuns';
import { feel, play } from './sound';
import { asStone } from './stone';
import { clamp } from './motion';
import { stillBall } from './still';
import { usePageWidth } from './room';
import { useBeside } from './beside';

/** How wide a track or a field of lines is: the whole page on a screen that lies on its side. */
const useWide = () => { const page = usePageWidth(), side = useBeside(); return side ? page : Math.min(520, page); };
/** Black or white, whichever reads better on a colour. */
const inkOn = (hex: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255); return 0.299 * r + 0.587 * g + 0.114 * b > 0.58 ? '#17142e' : '#fff'; };
/** Yellows and ambers, which the gold stone stands for. */
const golden = (hex: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return r >= g && g > b && r - b > 70 && (g - b) / (r - b) > 0.45; };
const Holes = ({ n }: { n: number }) => <span className="holes" aria-hidden>{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>;

/** What a day is called in the main calendar, where the Gregorian one is hidden. The half of the month goes with a tithi, as its number comes twice. */
const ownDay = (d: Date, s: Settings) => {
  const calendar = ownCalendar(s), language = languageOf(s), at = d.getDay();
  return calendar && { n: dayIn(d, s), language, week: weekdayLanguage(s), weekday: weekdayName(at, 'long', s), short: weekdayName(at, 'short', s), letter: weekdayName(at, weekdayLanguage(s) === 'english' ? 'narrow' : 'short', s), month: monthIn(d, s), half: calendar === 'panchang' && pakshaName(panchangOf(d, s).tithi.paksha, language) };
};
/** The size at which a word keeps within its room. */
const fits = (text: string, px: number, room: number, language: string, latin?: string) => ({ fontSize: Math.min(px, Math.floor((10 * px * room) / inkWidth(text, px, language, 600, latin)) / 10) });

/** The day of the event, as this design shows a day, with its name written on it. */
export function EventFace({ phone, day, date, time, color, holiday, picture, onDate, onStep, children }: { phone: boolean; day: Date; /** As it is written, empty while it is being changed. */ date?: string; time: string; color: string; holiday: boolean; /** Its emoji or photo. */ picture?: ReactNode; /** Left out where the date cannot be changed here. */ onDate?: (d: string) => void; onStep: (by: number) => void; children: ReactNode }) {
  const { settings } = useSettings(), { design } = settings, side = useBeside(), page = useWide(), w = Math.min(520, page), own = ownDay(day, settings), n = own ? own.n : String(day.getDate()), language = own ? own.language : 'english', weekday = day.toLocaleDateString('en-US', { weekday: 'long' }), month = day.toLocaleDateString('en-US', { month: 'long' }), when = time ? clockText(time) : 'All day';
  const at = holiday ? '#d3330f' : color, name = <div className="face-name">{picture && <span className="face-picture">{picture}</span>}{children}</div>;
  const arrow = (by: -1 | 1) => <button type="button" className="face-step" onClick={() => onStep(by)} aria-label={by < 0 ? 'A day earlier' : 'A day later'}><Icon name={by < 0 ? 'back' : 'next'} size={18} /></button>;
  // On its side the large number stands at the left of the page already, and the day is said with its number.
  const said = own ? <Written date={day} parts={{ weekday: side ? 'short' : 'long', day: 'numeric', month: 'long' }} /> : side ? `${weekday}, ${month.slice(0, 3)} ${n}` : `${weekday}, ${month}`;
  const look = { type: Object.values(settings.fonts).join(), stone: holiday ? 'holiday' : golden(color) ? 'today' : asStone(color), main: { text: n, language }, subs: [own ? { text: own.short, language: own.week } : { text: day.toLocaleDateString('en-US', { weekday: 'short' }), language: 'english' }], dots: [], seed: day.getDate() * 3 };
  if (!phone) return <>{children}</>;
  switch (design) {
    case 'marble': { const r = side?.low ? 48 : Math.round(Math.min(72, w * 0.175)); return <div className="event-face face-marble"><Ball size={2 * r} look={look} /><div>{children}<p>{picture && <span className="face-picture">{picture}</span>}<span>{own ? <Written date={day} parts={{ weekday: 'long', day: 'numeric', month: 'long' }} /> : <>{weekday}, {month} {n}</>}</span></p></div></div>; }
    case 'poster': return <div className="event-face face-poster"><div className="face-day"><Figure text={n} language={language} size={own ? heightFor(n, language, w - 180, Math.round(Math.min(214, w * 0.52))) : Math.round(Math.min(214, w * 0.52))} /><p>{own ? <><b className={own.week}>{own.weekday}</b><b className={language}>{own.month}</b>{own.half && <b className={language}>{own.half}</b>}</> : <><b>{weekday}</b><b>{month}</b></>}<span>{when}</span></p></div><div className="face-name">{children}{picture && <span className="face-picture">{picture}</span>}</div></div>;
    case 'matter': { const lines = side ? (side.two ? Math.round(page * 0.42) : page) : w, tall = side?.low ? 148 : 192, r = side?.low ? 50 : 62 * Math.min(1, lines / 412); return <div className="event-face face-matter"><div className="face-day"><Field width={lines} height={tall} gap={6} bodies={[{ x: lines / 2, y: side ? tall / 2 : 98, r }]} />{arrow(-1)}{own
      ? <span className="face-body own" style={{ width: 2 * r, height: 2 * r, color: inkOn(at), background: at, fontSize: r < 56 ? 11.5 : 13 }}><small className={own.week}>{own.short}</small><b className={language}>{n}</b><small className={language} style={fits(own.month, r < 56 ? 11.5 : 13, 1.66 * r, language)}>{own.month}</small>{own.half && <small className={language}>{own.half}</small>}</span>
      : <span className="face-body" style={{ width: 2 * r, height: 2 * r, color: inkOn(at), background: at }}><b>{n}</b><small>{weekday.slice(0, 3)}, {month.slice(0, 3)}</small></span>}{arrow(1)}</div>{name}</div>; }
    case 'wall': { const left = w - (w < 390 ? 126 : 162) - inkWidth(n, 84, language, 400, 'Rozha'), sized = (text: string, l: string) => (side ? undefined : fits(text, 20, left, l, 'Rozha')); return <div className="event-face face-wall"><div className="face-leaf"><Holes n={13} /><div className="face-day"><b className={own ? language : undefined}>{n}</b><p>{own ? <><strong className={own.week} style={sized(own.weekday, own.week)}>{own.weekday}</strong><strong className={language} style={sized(own.month, language)}>{own.month}</strong>{own.half && <strong className={language}>{own.half}</strong>}</> : <><strong>{weekday}</strong><strong>{month}</strong></>}<span>{when}</span></p></div>{name}</div></div>; }
    case 'tiles': return <div className="event-face face-tiles" style={{ color: inkOn(at), background: at }}><div className="face-day"><b className={own ? language : undefined}>{n}</b>{picture && <span className="face-picture">{picture}</span>}</div>{children}<div className="face-foot">{onDate ? <WhenField type="date" form="event-form" aria-label="Date" value={date ?? ''} words={said} onValue={onDate} required /> : <span>{said}</span>}{arrow(-1)}{arrow(1)}</div></div>;
    default: return <div className="event-face face-tide">{name}<svg className="face-wave" viewBox="0 0 412 16" preserveAspectRatio="none" aria-hidden><path d="M0 9C60 14 110 13 170 8S320 1 412 7V16H0Z" /></svg></div>;
  }
}

/** A week to pick the day from. In Marbles it is seven stones on a piece of track. */
export function WeekPick({ phone, week, date, onDate, onStep }: { phone: boolean; week: Date[]; date: string; onDate: (d: string) => void; onStep: (by: number) => void }) {
  const { settings } = useSettings(), stones = phone && settings.design === 'marble', w = useWide(), free = w - (useBeside()?.right ?? 0), k = Math.min(1, w / 412), type = Object.values(settings.fonts).join(), at = week.findIndex((d) => toISODateString(d) === date);
  return (
    <div className={`week-pick ${stones ? 'of-stones' : ''}`}>
      {stones && <Bed width={w} top={54} />}
      <button type="button" onClick={() => onStep(-7)} aria-label="A week earlier"><Icon name="back" size={20} /></button>
      {week.map((d, i) => {
        const iso = toISODateString(d), on = iso === date, own = ownDay(d, settings), r = (on ? 26 : 21.5) * k, x = (free / 7) * (i + 0.5) + (3 - i) * 3;
        return (
          <button key={i} type="button" aria-pressed={on} className={i < at ? 'before' : ''} aria-label={own ? spoken(d, settings, { weekday: 'long', day: 'numeric', month: 'long' }) : d.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })} onClick={() => onDate(iso)}>
            {stones ? <span className="week-stone" style={{ marginTop: seatOn(w, 54, 1, x, r) - r, width: 2 * r, height: 2 * r, translate: `${x - (free / 7) * (i + 0.5)}px 0` }}><Ball size={2 * r} look={{ ...stillBall(on ? 'today' : 'ahead', d.getDate()), type, main: own ? { text: own.n, language: own.language } : { text: String(d.getDate()), language: 'english' } }} /></span> : <b className={own?.language}>{own ? own.n : d.getDate()}</b>}
            <small className={own?.week} style={stones ? { translate: `${x - (free / 7) * (i + 0.5)}px 0` } : undefined}>{own ? own.letter : d.toLocaleDateString('en-US', { weekday: 'narrow' })}</small>
          </button>
        );
      })}
      <button type="button" onClick={() => onStep(7)} aria-label="A week later"><Icon name="next" size={20} /></button>
    </div>
  );
}

/** How often it comes back, as stones that grow, where the design has them. */
export function StonesFor({ n, at }: { n: number; at: number }) {
  const { settings: { design } } = useSettings(), w = useWide(), free = w - (useBeside()?.right ?? 0), k = Math.min(1, w / 412);
  if (design !== 'marble') return null;
  return <div className="repeat-stones" aria-hidden><Bed width={w} top={66} />{Array.from({ length: n }, (_, i) => { const r = (i === at ? 30 : 13 + i * 3.4) * k, x = (free / n) * (i + 0.5); return <span key={i} style={{ left: x - r, top: seatOn(w, 66, 1, x, r) - r }}><Ball size={2 * r} look={stillBall(i === at ? 'today' : 'ahead', i * 5 + 3)} /></span>; })}</div>;
}

const DAY = 1440, STEP = 15;
const minutesOf = (time: string) => { const [h, m] = time.split(':').map(Number); return h * 60 + m; };
const timeOf = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
/** The whole day from midnight to midnight with its light, and a sun to drag to the hour. */
export function DaySlider({ day, time, onTime }: { day: Date; time: string; onTime: (t: string) => void }) {
  const { settings } = useSettings(), { design, theme, userLocation: place } = settings, iso = toISODateString(day);
  const heights = useMemo(() => { const { start } = sunDay(new Date(`${iso}T12:00:00`), place); return Array.from({ length: 97 }, (_, i) => sunAltitude(start + i * STEP * 60_000, place)); }, [iso, place]);
  if (design !== 'marble' && design !== 'tide' && design !== 'matter') return null;
  const m = time ? minutesOf(time) : null, k = (m ?? 720) / DAY, top = Math.max(...heights), low = Math.min(...heights);
  const set = (t: number) => { const next = timeOf(clamp(Math.round(t / STEP) * STEP, 0, DAY - STEP)); if (next !== time) { onTime(next); feel(); if (design === 'matter') play('light', 'light-bend', 0.15); } };
  const from = (e: PointerEvent<HTMLElement>) => { const b = e.currentTarget.getBoundingClientRect(); set(((e.clientX - b.left) / b.width) * DAY); };
  const keys = (e: KeyboardEvent) => { const by = { ArrowRight: STEP, ArrowUp: STEP, ArrowLeft: -STEP, ArrowDown: -STEP }[e.key]; if (by) { e.preventDefault(); set((m ?? 720) + by); } };
  const y = (a: number) => (a > 0 ? 52 - (a / top) * 40 : 52 + (a / low) * 42), now = heights[Math.round(k * 96)];
  const light = (a: number) => (a > 8 ? '#a8c9cf' : a > -0.8 ? '#dfa552' : a > -6 ? '#c77a5c' : a > -12 ? '#6f5a7c' : a > -18 ? '#46496c' : '#2b2c46');
  return (
    <div className={`day-slider slide-${design} ${time ? '' : 'none'}`}>
      <div role="slider" tabIndex={0} aria-label="Time of the event" aria-valuemin={0} aria-valuemax={DAY - STEP} aria-valuenow={m ?? 0} aria-valuetext={time ? clockText(time) : 'All day'} onKeyDown={keys}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); from(e); }} onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) from(e); }}
        style={design === 'marble' ? { background: `linear-gradient(90deg, ${heights.filter((_, i) => i % 2 === 0).map((a, i) => `${light(a)} ${((i / 48) * 100).toFixed(1)}%`).join(',')})` } : undefined}>
        {design === 'tide' && <svg viewBox="0 0 96 100" preserveAspectRatio="none" aria-hidden><rect y="52" width="96" height="48" /><path d={heights.map((a, i) => `${i ? 'L' : 'M'}${i} ${y(a).toFixed(1)}`).join('')} /></svg>}
        {design === 'matter' && <span className="ticks" aria-hidden>{heights.slice(0, 96).map((a, i) => <i key={i} style={{ '--t': (a > 0 ? 0.5 + (0.5 * a) / top : 0.22).toFixed(2), opacity: a > 0 ? 0.9 : a > -18 ? 0.5 : 0.3 } as CSSProperties} />)}</span>}
        {design === 'marble' && <i className="slide-groove" aria-hidden />}
        <span className="slide-knob" style={{ left: `${k * 100}%`, top: design === 'tide' ? `${y(now)}%` : '50%' }}>{design === 'marble' && <Ball size={32} look={stillBall(theme === 'dark' && !time ? 'past' : 'today', 4)} />}</span>
      </div>
      <p aria-hidden>{['6 AM', '12 PM', '6 PM'].map((t, i) => <span key={t} style={{ left: `${(i + 1) * 25}%` }}>{t}</span>)}</p>
    </div>
  );
}
