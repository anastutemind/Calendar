import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import type { CalendarEvent } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { DayDetails, NextInSky } from '../components/Day/DayDetails';
import { PlaceName } from '../components/PlaceChooser';
import { Icon, ThemeButton } from '../components/ui';
import { tick } from '../native';
import { clock, sunAltitude } from '../utils/astro';
import { clockText, inDays } from '../utils/alerts';
import { daylight, hoursAndMinutes, howFar, placeInYear } from '../utils/dayFacts';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { called, monthOf, weekdayIn, weekdayOf } from '../utils/ownDay';
import { yearIn } from '../utils/written';
import { dayNumberOf, describeDay, monthNameOf, toISODateString } from '../utils/monthView';
import { tithisBetween } from '../utils/panchangCalculator';
import { occasions } from '../utils/upcoming';
import { clamp, easeOut, useStill } from './motion';
import { play } from './sound';
import { NamesLine, Planned, Rows, stateAt, useDay, type Day, type DayActs, type DayProps } from './dayParts';
import { PosterDayPage, TideDay } from './FlatDays';
import { MarbleDay } from './MarbleDay';
import { Part } from './Part';
import { useHalves } from './halves';
import { INK } from './palettes';
import { usePageWidth, useShare } from './room';
import { Shape } from './marks';
import { Said } from './DayWords';
import { useLettering } from './lettering';
import { inDigits, inkWidth, mainOthers, otherScript, readsOn } from './words';
import { useBeside } from './beside';

const HOUR = 3_600_000;
/** The Day page. Its head is the design's own; under it the same facts follow for all three. */
export function DayPage({ acts, ...own }: Omit<DayProps, keyof DayActs> & { acts: DayActs }) {
  const props = { ...own, ...acts };
  const { settings: { design } } = useSettings(), d = useDay(props.date);
  const Head = design === 'wall' ? Leaves : design === 'tiles' ? Tiles : design === 'marble' ? MarbleDay : design === 'tide' ? TideDay : design === 'poster' ? PosterDayPage : Dial;
  return (
    <div className={`day-page day-${design}`}>
      <Head {...props} d={d} />
      <DayDetails date={props.date} onAddEvent={props.onAdd} onEditEvent={props.onEdit} onDay={props.onDay} brief ahead={design !== 'tiles'} />
    </div>
  );
}

/* ---------- Dark matter: the whole day as one ring ---------- */

const rndOf = (seed: number) => () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
const next = rndOf(4242);
const BAND = Array.from({ length: 3600 }, () => ({ h: next() * 24, q: next() + next() - 1, f: 0.3 + 0.7 * next(), z: next(), k: next() }));
const TOP = -Math.PI / 2, angle = (h: number) => ((h - 12) / 24) * 2 * Math.PI + TOP;

function Dial({ date, today, d, calm, onStep, onToday, onPlace, onAdd, onEdit }: DayProps & { d: Day }) {
  const { settings, sun, moon, rise, place, rahu, day } = d, isToday = dayNumber(date) === dayNumber(today), still = useStill();
  const [now] = useState(() => { const t = new Date(); return t.getHours() + t.getMinutes() / 60; });
  const [picked, setPicked] = useState<number | null>(null), hour = picked ?? now, ms = sun.start + hour * HOUR;
  const canvas = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null), opened = useRef(calm), last = useRef(-1);
  const light = useMemo(() => Array.from({ length: 97 }, (_, i) => sunAltitude(sun.start + (i * HOUR) / 4, place)), [sun, place]);
  // Turned with the phone the ring has another size, and is drawn anew.
  const side = useBeside(), across = side ? `${side.page} ${side.tall}` : '';
  const ink = INK.matter[settings.theme];

  useEffect(() => {
    const c = canvas.current!, ctx = c.getContext('2d');
    if (!ctx) return;
    const scale = Math.min(3, window.devicePixelRatio || 1);
    let frame = 0;
    const draw = (e: number) => {
      const width = box.current?.clientWidth || window.innerWidth, k = Math.min(1, width / 412), size = 372 * k, cx = width / 2, cy = size / 2;
      const w = Math.round(width * scale), h = Math.round(size * scale);
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      ctx.setTransform(scale, 0, 0, scale, 0, 0); ctx.clearRect(0, 0, width, size); ctx.lineCap = 'round';
      const at = (x: number, r: number): [number, number] => [cx + r * k * Math.cos(angle(x)), cy + r * k * Math.sin(angle(x))];
      ctx.fillStyle = settings.theme === 'dark' ? '#e9e6df' : '#1a1a1c';
      for (const b of BAND) {
        const alt = light[Math.min(96, Math.round(b.h * 4))], lum = alt > 0 ? 0.55 + 0.45 * Math.min(1, alt / 35) : alt > -18 ? 0.5 * (1 + alt / 18) ** 1.4 + 0.06 : 0.06;
        if (b.k > (alt > 0 ? 1 : alt > -18 ? 0.35 + 0.65 * (1 + alt / 18) : 0.3)) continue;
        // Under the finger the band parts a little, the way light does near a mass.
        const near = Math.abs(((b.h - hour + 36) % 24) - 12), r = 128 + b.q * 17 + Math.sign(b.q || 1) * Math.exp((-near * near) / 0.5) * 9 + (1 - e) * 90 * b.f;
        const [x, y] = at(b.h + (1 - e) * 5 * b.z, r), s = (0.8 + b.z * 1.2) * k;
        ctx.globalAlpha = Math.min(1, lum * b.f * e); ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
      ctx.globalAlpha = e;
      const arc = (a: number, b: number, r: number, color: string, wide: number) => { ctx.strokeStyle = color; ctx.lineWidth = wide * k; ctx.beginPath(); ctx.arc(cx, cy, r * k, angle(a), angle(Math.max(b, a + 0.01))); ctx.stroke(); };
      const hours = (t: number) => (t - sun.start) / HOUR;
      // The hours the moon is up, on the inside.
      if (rise.rise !== null && (rise.set === null || rise.set < rise.rise)) { arc(hours(rise.rise), 24, 98, ink.soft, 3.2); if (rise.set !== null) arc(0, hours(rise.set), 98, ink.soft, 3.2); }
      else if (rise.set !== null) arc(rise.rise === null ? 0 : hours(rise.rise), hours(rise.set), 98, ink.soft, 3.2);
      if (rahu) arc(hours(rahu[0]), hours(rahu[1]), 158, ink.panchang, 4);
      for (const e2 of day.events) if (e2.time) { const [h2, m2] = e2.time.split(':').map(Number), t = h2 + m2 / 60; arc(t, Math.min(24, t + 0.75), 158, e2.holiday ? ink.holiday : e2.color || ink.accent, 5); }
      for (const t of [sun.sunrise, sun.sunset]) if (t !== null) { const [x1, y1] = at(hours(t), 109), [x2, y2] = at(hours(t), 147); ctx.strokeStyle = ink.ink; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
      ctx.globalAlpha = 1;
      const [hx, hy] = at(hour, 128);
      for (const [r, color] of [[15, ink.page], [11.5, ink.accent], [4, ink.page]] as const) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(hx, hy, r * k, 0, 7); ctx.fill(); }
    };
    if (still || opened.current) { opened.current = true; draw(1); return; }
    const start = performance.now(), step = (t: number) => { const k = clamp((t - start) / 1200); draw(easeOut(k)); if (k < 1) frame = requestAnimationFrame(step); else opened.current = true; };
    frame = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(frame); opened.current = true; };
  }, [hour, light, sun, rise, rahu, day, ink, settings.theme, still, across]);

  const turn = (h: number) => { const quarter = Math.round(clamp(h, 0, 23.99) * 12) / 12; if (Math.floor(quarter * 2) !== last.current) { last.current = Math.floor(quarter * 2); tick(); } setPicked(quarter); };
  const middle = () => { const b = box.current!.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, k: Math.min(1, b.width / 412) }; };
  const from = (e: { clientX: number; clientY: number }) => { const m = middle(); turn((((Math.atan2(e.clientY - m.y, e.clientX - m.x) - TOP) / (2 * Math.PI)) * 24 + 36) % 24); };
  // The knob is dragged and any hour on the band can be tapped. Everywhere else on the ring a finger turns the day or scrolls, as on the rest of the page.
  const onBand = (e: MouseEvent) => { const m = middle(), r = Math.hypot(e.clientX - m.x, e.clientY - m.y) / m.k; if (r > 92 && r < 172) from(e); };
  const keys = (e: KeyboardEvent) => { const by = { ArrowRight: 0.25, ArrowUp: 0.25, ArrowLeft: -0.25, ArrowDown: -0.25 }[e.key]; if (by) { e.preventDefault(); turn(hour + by); } };
  const said = stateAt(ms, sun, sunAltitude(ms, place)), [time, half] = clock(ms, place).split(' ');
  // Each calendar reads what it reads at this very hour: the Islamic date turns at sunset, the lunar day when it ends.
  const evening = sun.sunset !== null && ms >= sun.sunset, later = evening ? describeDay(addDays(date, 1), [], settings) : day, tithi = tithisBetween(ms, ms + 1)[0], hindi = settings.panchangSettings.language === 'hindi';
  const reads = mainOthers(settings).map((c) => ({ c, language: settings[`${c}Settings`].language, text: c === 'hijri' ? `${readsOn(later, c, settings)} ${inDigits(later.hijri.year, settings, c)}` : c === 'panchang' && settings.panchangAdjustment === 0 ? `${monthNameOf(day, c, settings.panchangSettings.language)} ${hindi ? tithi.nameHindi : tithi.name}` : readsOn(day, c, settings) }));
  return (
    <>
      <div className="head-top"><PlaceName onOpen={onPlace} />{!isToday && <button type="button" className="to-today" onClick={onToday}>Today</button>}<ThemeButton /></div>
      <DayTitle date={date} onStep={onStep} />
      <p className="dial-dates">{reads.map((r) => <i key={r.c} className={`${r.c} ${r.language}`}>{r.text}</i>)}</p>
      <div ref={box} className="dial" role="slider" tabIndex={0} aria-label="Time of day" aria-valuemin={0} aria-valuemax={24} aria-valuenow={Math.round(hour * 10) / 10} aria-valuetext={`${time} ${half}, ${said.name}`} onKeyDown={keys}>
        <canvas ref={canvas} aria-hidden />
        <div className="dial-ring" onClick={onBand}><i className="dial-knob" data-own-drag style={{ left: `${50 + (128 / 372) * 100 * Math.cos(angle(hour))}%`, top: `${50 + (128 / 372) * 100 * Math.sin(angle(hour))}%` }} onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={(e: PointerEvent) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) from(e); }} /></div>
        <i className="dial-12">12 PM</i><i className="dial-6">6 PM</i><i className="dial-0">12 AM</i><i className="dial-18">6 AM</i>
        <div className="dial-now"><small>{said.name}</small><b>{time}</b><em>{half}</em><small>{said.line}</small>
          {picked !== null && <button type="button" onClick={() => setPicked(null)}>Back to now</button>}</div>
        <span className="dial-moon"><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={26} south={place.latitude < 0} /><small>{moon.name}, {moon.illumination}% lit</small></span>
      </div>
      <div className="day-times">{d.times.map(([n, v]) => <span key={n}><small>{n}</small><b>{v}</b></span>)}</div>
      <Planned d={d} onAdd={onAdd} onEdit={onEdit} />
      <NamesLine d={d} /><Rows d={d} />
    </>
  );
}

function DayTitle({ date, onStep }: { date: Date; onStep: (by: 1 | -1) => void }) {
  const { settings } = useSettings();
  return (
    <div className="day-title">
      <button type="button" className="turn" onClick={() => onStep(-1)} aria-label="Previous day"><Icon name="back" size={23} /></button>
      <h2 className={settings.primaryCalendar === 'gregorian' ? undefined : 'own'}><Said of={called(date, settings)} /></h2>
      <button type="button" className="turn" onClick={() => onStep(1)} aria-label="Next day"><Icon name="next" size={23} /></button>
    </div>
  );
}

/* ---------- Wall calendar: a pad with a leaf for each day ---------- */

function Leaves({ date, today, d, torn, onStep, onToday, onPlace, onAdd, onEdit, onTorn }: DayProps & { d: Day }) {
  const { side } = useShare(), isToday = dayNumber(date) === dayNumber(today), gone = torn && torn.by > 0 ? dayNumber(torn.date) : 0;
  useEffect(() => { if (gone) play('tear', 'paper-tear', 0.9); }, [gone]);
  // On its side the leaf itself hangs at the left, and the page is the almanac alone, in two columns.
  if (side) return (
    <>
      <Part of="almanac day-now"><Planned d={d} onAdd={onAdd} onEdit={onEdit} />{isToday && <NextInSky place={d.place} />}<div className="day-times">{d.times.slice(2).map(([n, v]) => <span key={n}><small>{n}</small><b>{v}</b></span>)}</div></Part>
      <Part of="almanac day-reads">{d.names.length > 2 && <NamesLine d={d} />}<Rows d={d} /></Part>
    </>
  );
  return (
    <>
      <div className="head-top"><PlaceName onOpen={onPlace} />{!isToday && <button type="button" className="to-today" onClick={onToday}>Today</button>}
        <button type="button" className="turn" onClick={() => onStep(-1)} aria-label="Previous day"><Icon name="back" size={23} /></button><button type="button" className="turn" onClick={() => onStep(1)} aria-label="Next day"><Icon name="next" size={23} /></button><ThemeButton /></div>
      <div className="pad">
        <span className="pad-under two" aria-hidden /><span className="pad-under" aria-hidden />
        <Leaf key={toISODateString(date)} date={date} className={torn && torn.by < 0 ? 'back' : ''} onAdd={onAdd} onEdit={onEdit} onTear={() => onStep(1)} />
        {torn && torn.by > 0 && <div key={`gone-${toISODateString(torn.date)}`} className="leaf-gone" aria-hidden inert onAnimationEnd={(e) => { if (e.target === e.currentTarget) onTorn(); }}><Leaf date={torn.date} /></div>}
        <span className="pad-binding" aria-hidden>{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</span>
      </div>
      <div className="almanac">
        <div className="day-times">{d.times.map(([n, v]) => <span key={n}><small>{n}</small><b>{v}</b></span>)}</div>
        <Rows d={d} />
      </div>
      {d.day.events.length > 0 && <Planned d={d} onAdd={onAdd} onEdit={onEdit} />}
    </>
  );
}

function Leaf({ date, className = '', onAdd, onEdit, onTear }: { date: Date; className?: string; onAdd?: () => void; onEdit?: (e: CalendarEvent) => void; onTear?: () => void }) {
  const { settings, day, names, moon } = useDay(date), main = settings.primaryCalendar, { language } = settings[`${main}Settings`], year = placeInYear(date), name = names[0]?.name ?? moon.name, holiday = day.events.some((e) => e.holiday);
  // The name of the month fills the line up to its year, and is set smaller where it would run into it.
  useLettering();
  const own = main !== 'gregorian', room = usePageWidth() - 116, month = monthOf(date, settings, true, !own), px = own ? Math.min(language === 'urdu' ? 24 : 28, room / inkWidth(month, 1, language, 400, 'Rozha')) : undefined;
  const script = otherScript(settings), [mine, next] = day.events.filter((e) => !e.holiday);
  return (
    <article className={`leaf ${holiday || date.getDay() === 0 ? 'red' : ''} ${className}`}>
      <p className="leaf-top"><b className={weekdayIn(settings)}>{weekdayOf(date, 'long', settings)}</b>{script && <i className={script}>{date.toLocaleDateString({ urdu: 'ur-PK', arabic: 'ar', hindi: 'hi-IN' }[script], { weekday: 'long' })}</i>}</p>
      <p className={`leaf-number ${language}`}>{dayNumberOf(day, main, language)}</p>
      <p className="leaf-month"><b className={own ? language : undefined} style={{ fontSize: px }}>{month}</b>{own ? <small className={language}>{yearIn(date, settings)}</small> : <small>Day {year.day}, week {year.week}</small>}</p>
      <div className="leaf-foot">
        <span><strong style={{ '--long': Math.max(10, name.length) } as CSSProperties}>{name}</strong>{mine && mine.title === name
          ? <><button type="button" onClick={() => onEdit?.(mine)}>{mine.time ? clockText(mine.time) : 'All day'}</button>{next ? <button type="button" onClick={() => onEdit?.(next)}>{next.title}{next.time && `, ${clockText(next.time)}`}</button> : names.length > 1 && <small>{names[1].name}</small>}</>
          : <><small>{holiday ? 'Holiday' : names.length > 1 && names[1].name !== mine?.title ? names[1].name : 'No holiday'}</small>{mine ? <button type="button" onClick={() => onEdit?.(mine)}>{mine.title}{mine.time && `, ${clockText(mine.time)}`}</button> : <small>Nothing planned</small>}</>}</span>
        <span className="leaf-others">{mainOthers(settings).map((c) => <i key={c} className={settings[`${c}Settings`].language}>{readsOn(day, c, settings)}</i>)}</span>
      </div>
      <button type="button" className="leaf-add" onClick={onAdd}><Icon name="add" size={18} />Add event</button>
      <button type="button" className="leaf-corner" onClick={onTear} aria-label="Tear off, to the next day" />
    </article>
  );
}

/* ---------- Colour tiles: everything about the day as blocks ---------- */

function Tiles({ date, today, d, onStep, onToday, onPlace, onAdd, onEdit, onDay }: DayProps & { d: Day }) {
  const { settings, day, sun, moon, place, names } = d, { events } = useEvents(), main = settings.primaryCalendar, isToday = dayNumber(date) === dayNumber(today), [now] = useState(() => Date.now());
  const ahead = useMemo(() => occasions(addDays(date, 1), addDays(date, 76), events, settings).filter((o) => !o.regular).slice(0, 3), [date, events, settings]);
  const at = isToday ? now : sun.noon, light = daylight(date, place), up = sun.sunrise !== null && sun.sunset !== null ? clamp((at - sun.sunrise) / (sun.sunset - sun.sunrise)) : 0, said = stateAt(at, sun, sunAltitude(at, place));
  const a = Math.PI * (1 - up), X = 100 + 78 * Math.cos(a), Y = 96 - 78 * Math.sin(a), { language } = settings[`${main}Settings`], holiday = day.events.some((e) => e.holiday);
  // On its side the three dates stand at the left of the page already, and how long the lunar day lasts has a tile of its own.
  const { side } = useShare(), halves = useHalves(), tithi = d.rows.find((r) => r.name === 'Tithi'), blocks: ReactNode[] = d.rows.filter((r) => side || r.name !== 'Tithi').map((r) => <div key={r.name} className={`tile pale ${r.of}`}><small>{r.name}</small><b>{r.value}</b><span>{r.short}</span></div>);
  const happens = (<>
    <div className="tile sun"><p><b>Sun</b><span>{light ? hoursAndMinutes(light.length) : ''}</span></p>
      <svg viewBox="0 0 200 112" aria-hidden><path d="M22 96A78 78 0 0 1 178 96" /><path className="run" pathLength={100} strokeDasharray={`${up * 100} 200`} d="M22 96A78 78 0 0 1 178 96" /><circle cx={X} cy={Y} r="12" /></svg>
      <div><strong>{isToday ? said.line.replace(/(\d) (h|min)/g, '$1\u00a0$2').replace('h ', 'h\u00a0') : `Noon at ${clock(sun.noon, place)}`}</strong></div><p className="ends"><span>{d.times[0][1]}</span><span>{d.times[1][1]}</span></p></div>
    <div className="tile night"><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={78} south={place.latitude < 0} /><b>{moon.name}</b><small>{d.rise.rise === null ? 'does not rise' : `up ${d.times[2][1]}`}</small><small>{d.rise.set === null ? 'does not set' : `down ${d.times[3][1]}`}</small></div>
    <div className="tile plans"><Planned d={d} onAdd={onAdd} onEdit={onEdit} /></div>
    {names.filter((n) => n.of !== 'yours').map((n) => <div key={n.name} className={`tile named ${n.of}`}><Shape of={n.of as 'hijri'} size={18} /><b>{n.name}</b></div>)}
  </>);
  const coming = ahead.length > 0 && <div className="tile coming-tile"><small>Coming up</small>{ahead.map((o) => (
    <button key={`${toISODateString(o.date)}${o.name}`} type="button" onClick={() => onDay(o.date)}><i style={{ color: o.event?.holiday ? 'var(--holiday)' : o.family === 'yours' || o.family === 'sky' ? 'var(--gold-primary)' : `var(--${o.family})` }}><Shape of={o.family === 'yours' || o.family === 'sky' ? 'star' : o.family} size={16} /></i><b>{o.name}</b><span>{isToday ? inDays(dayNumber(o.date) - dayNumber(date)) : `${dayNumber(o.date) - dayNumber(date)} days later`}</span></button>))}</div>;
  // What happens at the left, and what the calendars say of it in a column beside it.
  if (halves && blocks.length > 2) return <div className="tile-board halves"><div className="half">{happens}{coming}</div><div className="half pales">{blocks}</div></div>;
  return (
    <>
      <div className="head-top"><PlaceName onOpen={onPlace} />{!isToday && <button type="button" className="to-today" onClick={onToday}>Today</button>}<ThemeButton /></div>
      <div className="tile-board">
        {!side && <><div className={`tile date ${holiday ? 'red' : ''}`}>
          <p><i className={weekdayIn(settings)}>{weekdayOf(date, 'long', settings)}</i><span><button type="button" onClick={() => onStep(-1)} aria-label="Previous day"><Icon name="back" size={22} /></button><button type="button" onClick={() => onStep(1)} aria-label="Next day"><Icon name="next" size={22} /></button></span></p>
          <b key={toISODateString(date)} className={language}>{dayNumberOf(day, main, language)}</b>
          <p><i className={main === 'gregorian' ? undefined : language}>{monthOf(date, settings)}</i></p>
        </div>
        {mainOthers(settings).map((c, _, all) => {
          const s = settings[`${c}Settings`];
          return <div key={c} className={`tile ${c} ${all.length === 1 ? 'alone' : ''}`}><p><Shape of={c} size={17} />{{ gregorian: 'Gregorian', hijri: 'Hijri', panchang: 'Panchang' }[c]}</p>{all.length === 1 ? <div><b className={`figure ${s.language}`}>{dayNumberOf(day, c, s.language)}</b><b className={s.language}>{monthNameOf(day, c, s.language)}</b></div> : <b className={s.language}>{readsOn(day, c, settings)}</b>}<small>{c === 'hijri' ? 'until sunset' : c === 'panchang' ? tithi?.short : howFar(date, today)}</small></div>;
        })}</>}
        {happens}
        {blocks}
        {coming}
      </div>
    </>
  );
}

