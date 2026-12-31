import { memo, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, type CSSProperties, type Ref } from 'react';
import type { CalendarType, DayData, Settings } from '../types';
import { clockText } from '../utils/alerts';
import { dayNumberOf, keyDays, pakshaName, toISODateString } from '../utils/monthView';
import { getMoonPhase } from '../utils/moonPhase';
import { weekdayNames } from '../utils/numberSystems';
import { softColor } from '../utils/softColor';
import { weekdayColor, weekOrder } from '../utils/weekdays';
import { TAIL } from './fit';
import { MAIN_PHASES, useHold, type MonthPage } from './MonthGrid';
import { clamp, prefersStill } from './motion';
import { asStone, columnX, drawFace, DROP, lift, LIGHT, PITCH_UNITS, pictures, R, R_OTHER, R_TODAY, radius, railAt, railHeight, railTop, type MarbleLook, type Pictures } from './stone';
import { usePager, type Follower } from './usePager';

const DOT: Record<CalendarType, string> = { hijri: '#7fa887', panchang: '#ab8fb8', gregorian: '#a9a494' };

/** What a day looks like as a stone. */
export function lookOf(day: DayData, settings: Settings, others: CalendarType[], plain = false): MarbleLook {
  const { primaryCalendar: main } = settings, own = settings[`${main}Settings`], holiday = day.events.some((e) => e.holiday), yours = day.events.filter((e) => !e.holiday);
  const seed = day.date.getDate() + day.date.getMonth() * 3, number = { text: dayNumberOf(day, main, own.language), language: own.language };
  if (plain) return { stone: 'other', main: number, subs: [], dots: [], seed };
  const stone = day.isToday ? 'today' : holiday ? 'holiday' : yours.length ? asStone(yours[0].color || '#6b7480') : day.isPast ? 'past' : 'ahead', painted = stone !== 'past' && stone !== 'ahead';
  const picked = !painted && (softColor(weekdayColor(day.dayOfWeek, settings.weekdayColors), stone === 'past' ? 'dark' : 'light') || '');
  const subs = others.map((c) => {
    const { language } = settings[`${c}Settings`];
    return { text: dayNumberOf(day, c, language), language, ink: c === 'panchang' && !painted ? (stone === 'past' ? '#d3bfdc' : '#5f4569') : c === 'hijri' && stone === 'ahead' ? '#33593f' : undefined };
  });
  // What the stone's own colour does not say: further events, and the days the calendars themselves mark.
  const dots = [...(day.isToday ? day.events : day.events.slice(holiday && yours.length ? 0 : 1)).filter((e) => !(e.holiday && stone === 'holiday')).map((e) => (e.holiday ? '#a6503f' : asStone(e.color || '#6b7480'))), ...keyDays(day, [main, ...others], settings).map((n) => DOT[n.calendar])];
  const phase = getMoonPhase(day.date, settings.userLocation).phase;
  return {
    stone, seed, subs, dots: dots.slice(0, 3), main: { ...number, ink: picked || undefined }, moon: MAIN_PHASES.has(phase) ? (phase as MarbleLook['moon']) : undefined,
    over: main === 'panchang' ? { text: pakshaName(day.panchang.tithi.paksha, own.language), language: own.language } : undefined,
  };
}

/** Room over the first week, for the end of the track. */
const ABOVE = 18;

interface Ball { x: number; week: number; r: number; look: MarbleLook; key: string; day: string; fade: number }
interface Sheet { key: string; weeks: number; row: number; scale: number; balls: Ball[]; chosen: string }

const sheetOf = (page: MonthPage, settings: Settings, others: CalendarType[], width: number): Sheet => ({
  key: page.key, weeks: page.days.length / 7, row: page.fit.row, scale: page.fit.scale, chosen: toISODateString(page.focus.date),
  balls: page.days.map((d, i) => {
    const look = lookOf(d, settings, others, !d.isCurrentMonth);
    return { x: columnX(i % 7, width), week: Math.floor(i / 7), r: d.isToday && d.isCurrentMonth ? R_TODAY : d.isCurrentMonth ? R : R_OTHER, look, key: JSON.stringify(look), day: toISODateString(d.date), fade: d.isCurrentMonth ? 1 : 0.85 };
  }),
});

/** A finished stone without its light, kept for as long as the page is open. */
const faces = new Map<string, HTMLCanvasElement>();
function faceOf(p: Pictures, ball: Ball, r: number, dpr: number): HTMLCanvasElement {
  const px = Math.round(2 * r * dpr), id = `${px}${ball.key}`, old = faces.get(id);
  if (old) return old;
  const c = document.createElement('canvas'); c.width = c.height = px;
  const ctx = c.getContext('2d');
  if (ctx) { ctx.scale(px / (2 * r), px / (2 * r)); drawFace(ctx, p, ball.look, r); }
  if (faces.size > 420) faces.clear();
  faces.set(id, c);
  return c;
}

const glide = (k: number) => 1 - (1 - k) ** 3.4;
/** A stone comes to rest a hair past its place and settles back against its neighbour. */
const rollOut = (k: number) => { const x = k - 1; return 1 + 1.7 * x ** 3 + 0.7 * x ** 2; };

interface Stage { follower: Follower; hop: () => void; roll: (from: number) => void }

/** The track and the stones on it, on one canvas. It draws only while something moves. */
function Stones({ sheet, before, after, width, theme, ref }: { sheet: Sheet; before: Sheet | null; after: Sheet | null; width: number; theme: string; ref: Ref<Stage> }) {
  const canvas = useRef<HTMLCanvasElement>(null), got = useRef<Pictures | null>(null), frame = useRef(0), first = useRef(true);
  const now = useRef({ sheet, before, after }), move = useRef<{ x: number; from: number; start: number; long: number; how: 'glide' | 'roll' | '' ; alone: boolean }>({ x: 0, from: 0, start: 0, long: 0, how: '', alone: false }), hopping = useRef(-1);
  const height = Math.max(...[sheet, before, after].filter((s) => !!s).map((s) => s.weeks * s.row)) + TAIL + 60 + ABOVE;

  const draw = useCallback(() => {
    const c = canvas.current, ctx = c?.getContext('2d'), p = got.current, m = move.current, { sheet: here, before: prior, after: later } = now.current;
    if (!c || !ctx || !p) return false;
    const dpr = Math.min(3, window.devicePixelRatio || 1), t = performance.now(), w = Math.round(width * dpr), h = Math.round(height * dpr);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const k = m.how ? clamp((t - m.start) / m.long) : 1;
    if (m.how) { m.x = m.from * (1 - (m.how === 'glide' ? glide(k) : rollOut(k))); if (k >= 1) { m.how = ''; m.x = 0; m.alone = false; } }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, h); ctx.setTransform(dpr, 0, 0, dpr, 0, ABOVE * dpr);

    // Between two months the track changes over with the stones, so that every stone is on it all the way.
    const other = m.x > 0 ? prior : later, share = m.alone || !other ? 0 : clamp(Math.abs(m.x) / width), row = here.row + ((other?.row ?? here.row) - here.row) * share, scale = here.scale + ((other?.scale ?? here.scale) - here.scale) * share;
    const track = (s: Sheet, alpha: number) => { const n = clamp(s.weeks, 4, 6), at = [0, railTop(row, width), width, (railHeight(s.weeks) / PITCH_UNITS) * row] as const; ctx.globalAlpha = alpha; ctx.drawImage(p[`soft${n}` as 'soft5'], ...at); ctx.drawImage(p[`rail${n}` as 'rail5'], ...at); ctx.globalAlpha = 1; };
    if (share > 0 && other && other.weeks !== here.weeks) { const [low, high, a] = here.weeks < other.weeks ? [here, other, share] : [other, here, 1 - share]; track(low, 1); track(high, a); } else track(here, 1);

    const lead = m.how === 'roll', laid: [Ball, number, number, number, number][] = [];
    const put = (s: Sheet, off: number) => {
      for (const b of s.balls) {
        // Rolled in by a button, the weeks follow one another down the track.
        const late = lead && k < 1 ? m.from * (1 - rollOut(clamp((t - m.start - b.week * 46) / (m.long - 5 * 46)))) - m.x : 0, dx = off + m.x + late, x = b.x + dx, r = radius(b.r, scale);
        if (x < -r * 3 || x > width + r * 3) continue;
        const hop = hopping.current > 0 && b.day === s.chosen && off === 0 ? Math.sin(Math.PI * clamp((t - hopping.current) / 300)) * 7 : 0;
        laid.push([b, x, railAt(x, b.week, { width, row, scale }) - radius(lift(b.r), scale) - hop, r, dx / r]);
      }
    };
    put(here, 0);
    if (m.x && !m.alone) { if (prior) put(prior, -width); if (later) put(later, width); }
    for (const [b, x, y, r] of laid) { const d = r * DROP; ctx.globalAlpha = b.fade; ctx.drawImage(p.drop, x - d / 2, y - d / 2, d, d); }
    for (const [b, x, y, r, turn] of laid) {
      const face = faceOf(p, b, r, dpr), l = r * LIGHT;
      ctx.globalAlpha = b.fade;
      ctx.save(); ctx.translate(x, y); if (turn) ctx.rotate(turn); ctx.drawImage(face, -r, -r, 2 * r, 2 * r); ctx.restore();
      ctx.drawImage(p.shade, x - l, y - l, 2 * l, 2 * l);
      if (b.day === here.chosen && !m.x && b.look.stone !== 'today' && b.look.stone !== 'other') {
        // The chosen day wears a ring of brass.
        ctx.globalAlpha = 1; ctx.lineWidth = 2.4; ctx.strokeStyle = theme === 'dark' ? '#d9ae66' : '#9a7233'; ctx.beginPath(); ctx.arc(x, y, r + 3, 0, 7); ctx.stroke();
        ctx.lineWidth = 0.7; ctx.strokeStyle = 'rgb(255 240 205 / 0.75)'; ctx.beginPath(); ctx.arc(x, y, r + 3.6, 3.4, 5.2); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    // What the colour of a stone does not say hangs under the rail as beads: further events, days the calendars mark, and the moon where it turns.
    const bead = Math.max(2.1, 2.7 * scale);
    for (const [b, x, y, r] of laid) {
      const { dots, moon } = b.look, all: string[] = [...dots, ...(moon ? [moon] : [])], by = y + r + 15 * scale;
      all.forEach((what, i) => {
        const bx = x + (i - (all.length - 1) / 2) * bead * 3.1;
        ctx.globalAlpha = b.fade; ctx.beginPath(); ctx.arc(bx, by, bead + 1.3, 0, 7); ctx.fillStyle = theme === 'dark' ? '#2b2926' : '#e6dfd2'; ctx.fill();
        ctx.beginPath(); ctx.arc(bx, by, bead, 0, 7);
        if (what !== moon) { ctx.fillStyle = what; ctx.fill(); return; }
        ctx.fillStyle = moon === 'new' ? '#33332e' : '#fffaf0'; ctx.fill();
        if (moon === 'first-quarter' || moon === 'last-quarter') { ctx.fillStyle = '#33332e'; ctx.beginPath(); ctx.arc(bx, by, bead, Math.PI / 2, -Math.PI / 2, moon === 'last-quarter'); ctx.fill(); }
        ctx.lineWidth = 0.8; ctx.strokeStyle = '#33332e'; ctx.beginPath(); ctx.arc(bx, by, bead, 0, 7); ctx.stroke();
      });
    }
    ctx.globalAlpha = 1;
    if (hopping.current > 0 && t - hopping.current > 300) hopping.current = -1;
    return !!m.how || hopping.current > 0;
  }, [width, height, theme]);

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const step = () => { if (draw()) frame.current = requestAnimationFrame(step); };
    step();
  }, [draw]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const go = useCallback((from: number, long: number, how: 'glide' | 'roll', alone = false) => { move.current = { x: from, from, start: performance.now(), long, how: Math.abs(from) < 0.5 ? '' : how, alone }; if (!move.current.how) move.current.x = 0; run(); }, [run]);

  useImperativeHandle(ref, () => ({
    follower: {
      at: () => move.current.x,
      move: (x) => { move.current = { x, from: x, start: 0, long: 0, how: '', alone: false }; cancelAnimationFrame(frame.current); frame.current = requestAnimationFrame(() => draw()); },
      settle: (from) => { go(from, 420 + Math.min(240, Math.abs(from) * 0.6), 'glide'); return true; },
    },
    hop: () => { if (!prefersStill()) { hopping.current = performance.now(); run(); } },
    roll: (from) => go(prefersStill() ? 0 : from, 1150, 'roll', true),
  }), [draw, go, run]);

  useLayoutEffect(() => { now.current = { sheet, before, after }; if (got.current && !move.current.how) draw(); }, [sheet, before, after, draw]);
  useEffect(() => {
    let on = true;
    pictures().then((p) => {
      if (!on) return;
      const opened = !!got.current; got.current = p; faces.clear();
      // The first time the month is seen, its stones roll in down the track.
      if (!opened && first.current && !prefersStill()) go(-width, 1300, 'roll', true); else run();
      first.current = false;
    }).catch(() => undefined);
    return () => { on = false; };
  }, [go, run, width]);
  // The stones of the months either side are made while nothing moves.
  useEffect(() => {
    const t = setTimeout(() => { const p = got.current, dpr = Math.min(3, window.devicePixelRatio || 1); if (p && !move.current.how) for (const s of [before, after]) s?.balls.forEach((b) => faceOf(p, b, radius(b.r, s.scale), dpr)); }, 120);
    return () => clearTimeout(t);
  }, [before, after]);
  return <canvas ref={canvas} className="marble-stones" style={{ height, top: -ABOVE }} aria-hidden />;
}

const Day = memo(function Day({ day, settings, others, chosen, style, onSelect, onHold }: { day: DayData; settings: Settings; others: CalendarType[]; chosen: boolean; style: CSSProperties; onSelect: (d: Date) => void; onHold: (d: Date) => void }) {
  const press = useHold(() => onSelect(day.date), () => onHold(day.date)), notes = keyDays(day, [settings.primaryCalendar, ...others], settings);
  return <button {...press} type="button" style={style} aria-current={day.isToday ? 'date' : undefined} className={`marble-day ${chosen ? 'chosen' : ''} ${day.isCurrentMonth ? '' : 'outside'}`}
    aria-label={[day.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }), ...day.events.map((e) => (e.time ? `${e.title}, ${clockText(e.time)}` : e.title)), ...notes.map((n) => n.name)].join(', ')} />;
});

/** Marbles: the month as stones on a steel track, a week to a turn of it. A finger rolls them along, and the next month follows. */
export function MarbleGrid({ page, before, after, settings, others, width, turned, onSelect, onHold, onTurn, onReach }: {
  page: MonthPage; before: MonthPage | null; after: MonthPage | null; settings: Settings; others: CalendarType[]; width: number;
  turned: 'from-left' | 'from-right' | ''; onSelect: (d: Date) => void; onHold: (d: Date) => void; onTurn: (by: 1 | -1) => void; onReach: () => void;
}) {
  const stage = useRef<Stage>(null), { days, focus, fit: { row, scale } } = page, weeks = days.length / 7;
  const sheet = useMemo(() => sheetOf(page, settings, others, width), [page, settings, others, width]), prior = useMemo(() => before && sheetOf(before, settings, others, width), [before, settings, others, width]), later = useMemo(() => after && sheetOf(after, settings, others, width), [after, settings, others, width]);
  const follow = useMemo<Follower>(() => ({ at: () => stage.current?.follower.at?.() ?? 0, move: (x) => stage.current?.follower.move(x), settle: (x, t) => stage.current?.follower.settle(x, t) ?? false }), []);
  const { track, fingers } = usePager({ page: page.key, onTurn, beside: true, onStart: onReach, follow });
  // A button sends the whole month down the track; a finger has already brought it.
  const shown = useRef(page.key);
  useLayoutEffect(() => { if (shown.current === page.key) return; shown.current = page.key; if (turned) stage.current?.roll(turned === 'from-left' ? -width : width); }, [page.key, turned, width]);
  const chosen = toISODateString(focus.date), was = useRef(chosen);
  useEffect(() => { if (was.current !== chosen) { was.current = chosen; if (shown.current === page.key) stage.current?.hop(); } }, [chosen, page.key]);
  const place = { width, row, scale };
  return (
    <div className="month-grid marble-grid" {...fingers}>
      <div className="grid-names">{weekOrder(settings.firstDayOfWeek).map((i, c) => <span key={i} className={i === 0 ? 'sunday' : ''} style={{ left: columnX(c, width), top: c * 0.7 }}>{weekdayNames.english.short[i].slice(0, 3)}</span>)}</div>
      <div className="grid-days" style={{ height: weeks * row + TAIL }}>
        <Stones ref={stage} sheet={sheet} before={prior} after={later} width={width} theme={settings.theme} />
        <div ref={track} className="marble-days">
          {days.map((d, i) => { const x = columnX(i % 7, width), y = railAt(x, Math.floor(i / 7), place) - radius(lift(R), scale); return <Day key={toISODateString(d.date)} day={d} settings={settings} others={others} chosen={d === focus} onSelect={onSelect} onHold={onHold} style={{ left: x, top: y, height: row }} />; })}
        </div>
      </div>
    </div>
  );
}
