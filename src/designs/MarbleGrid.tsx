import { memo, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, type CSSProperties, type Ref } from 'react';
import type { CalendarType, DayData, Settings } from '../types';
import { clockText } from '../utils/alerts';
import { dayNumberOf, keyDays, pakshaName, toISODateString } from '../utils/monthView';
import { weekdayNames } from '../utils/numberSystems';
import { softColor } from '../utils/softColor';
import { weekdayColor, weekOrder } from '../utils/weekdays';
import { TAIL } from './fit';
import { useHold, type MonthPage } from './MonthGrid';
import { clamp, prefersStill } from './motion';
import { fonts } from './fonts';
import { asStone, CAST, columnX, drawFace, drawWire, DROP, lift, LIGHT, PITCH_UNITS, pictures, R, R_OTHER, R_TODAY, radius, railAt, railHeight, railTop, type MarbleLook, type Pictures } from './stone';
import { reaches, rests, roll, type Stone } from './rack';
import { feel, knock, rolling } from './sound';
import { usePager, type Follower, type Grab } from './usePager';

/** The marks let into a stone: on a pale one in the calendar's own colour, on a dark one lighter, on a painted one all alike. */
const DOT: Record<CalendarType, [pale: string, dark: string]> = { hijri: ['#2f7048', '#8fd0a4'], panchang: ['#76508a', '#cfa9e2'], gregorian: ['#4a4a44', '#d8d4c8'] };

/** What a day looks like as a stone. */
export function lookOf(day: DayData, settings: Settings, others: CalendarType[], plain = false): MarbleLook {
  const { primaryCalendar: main } = settings, own = settings[`${main}Settings`], holiday = day.events.some((e) => e.holiday), yours = day.events.filter((e) => !e.holiday);
  const type = Object.values(settings.fonts).join(), seed = day.date.getDate() + day.date.getMonth() * 3, number = { text: dayNumberOf(day, main, own.language), language: own.language };
  if (plain) return { stone: 'other', type, main: number, subs: [], dots: [], seed };
  const over = settings.fadePast && day.isPast, deep = over || day.isPast && !holiday && !yours.length;
  const stone = day.isToday ? 'today' : over ? 'gone' : holiday ? 'holiday' : yours.length ? asStone(yours[0].color || '#6b7480') : day.isPast ? 'past' : 'ahead', painted = !deep && stone !== 'ahead';
  const cream = stone === 'today' ? '#3a230b' : '#f8f1e6';
  const picked = !painted && !over && (softColor(weekdayColor(day.dayOfWeek, settings.weekdayColors), deep ? 'dark' : 'light') || '');
  const subs = others.map((c) => {
    const { language } = settings[`${c}Settings`];
    return { text: dayNumberOf(day, c, language), language, ink: over ? undefined : c === 'panchang' && !painted ? (deep ? '#ead9f2' : '#553466') : c === 'hijri' && stone === 'ahead' ? '#1f5233' : undefined };
  });
  // What the stone's own colour does not say: further events, and the days the calendars themselves mark.
  const dots = [...(day.isToday ? day.events : day.events.slice(over || holiday && yours.length ? 0 : 1)).filter((e) => !(e.holiday && stone === 'holiday')).map((e) => (painted ? cream : softColor(e.color || '#6b7480', deep ? 'dark' : 'light') || '#6b7480')), ...keyDays(day, [main, ...others], settings).map((n) => (painted ? cream : DOT[n.calendar][deep ? 1 : 0]))];
  return {
    stone, type, seed, subs, dots: dots.slice(0, 3), main: { ...number, ink: picked || undefined },
    over: main === 'panchang' ? { text: pakshaName(day.panchang.tithi.paksha, own.language), language: own.language } : undefined,
  };
}

/** How far in the poles reach that hold the track up. */
const POLE = 7;
/** Room over the first week, for the end of the track. */
const ABOVE = 18;

export interface Ball { x: number; week: number; r: number; look: MarbleLook; key: string; day: string; fade: number }
/** The month on its side: every week has a straight rail of its own. */
export interface Flat { /** How far below the top of a week the stones stand. */ rail: number; /** Where the rails begin and end. */ from: number; to: number }
export interface Sheet { key: string; weeks: number; row: number; scale: number; balls: Ball[]; chosen: string; flat?: Flat }

/** Where a stone is, and how large. On the winding track the scale is that of the drawing; on straight rails it is the radius itself. */
const sizeOf = (s: Sheet, b: Ball, scale: number) => (s.flat ? b.r * scale : radius(b.r, scale));
const heightAt = (s: Sheet, b: Ball, x: number, { width, row, scale, rail }: { width: number; row: number; scale: number; rail: number }) => (s.flat ? b.week * row + rail - b.r * scale * 0.985 : railAt(x, b.week, { width, row, scale }) - radius(lift(b.r), scale));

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

export interface Stage { follower: Follower; hop: (/** Where the finger came down. */ x: number) => void; roll: (from: number) => void; /** Takes hold of the stone at a place, if there is one. */ take: (x: number, y: number) => boolean; pull: (dx: number) => void; free: () => void }

/** The track and the stones on it, on one canvas. It draws only while something moves. */
export function Stones({ sheet, before, after, width, theme, ref }: { sheet: Sheet; before: Sheet | null; after: Sheet | null; width: number; theme: string; ref: Ref<Stage> }) {
  const type = Object.values(fonts()).join(), canvas = useRef<HTMLCanvasElement>(null), got = useRef<Pictures | null>(null), frame = useRef(0), first = useRef(true);
  const now = useRef({ sheet, before, after }), move = useRef<{ x: number; from: number; start: number; long: number; how: 'glide' | 'roll' | '' ; alone: boolean }>({ x: 0, from: 0, start: 0, long: 0, how: '', alone: false }), hopping = useRef(-1), swept = useRef(0), since = useRef(-1e4);
  // The stones as things that can be pushed, week by week, made when the first one is touched and gone when all are at rest.
  const rack = useRef<{ rows: Stone[][]; key: string; t: number; hand: { week: number; column: number; x: number; to: number } | null } | null>(null);
  const racked = useCallback(() => {
    const { sheet: s } = now.current;
    if (rack.current?.key !== s.key || rack.current.rows.length !== s.weeks) rack.current = { key: s.key, t: performance.now(), hand: null, rows: Array.from({ length: s.weeks }, (_, w) => s.balls.filter((b) => b.week === w).map((b) => ({ x: b.x, r: sizeOf(s, b, s.scale), o: 0, v: 0 }))) };
    return rack.current;
  }, []);
  const height = Math.max(...[sheet, before, after].filter((s) => !!s).map((s) => s.weeks * s.row)) + TAIL + 60 + ABOVE;

  const draw = useCallback(() => {
    const c = canvas.current, ctx = c?.getContext('2d'), p = got.current, m = move.current, { sheet: here, before: prior, after: later } = now.current;
    if (!c || !ctx || !p) return false;
    const dpr = Math.min(3, window.devicePixelRatio || 1), t = performance.now(), w = Math.round(width * dpr), h = Math.round(height * dpr);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const k = m.how ? clamp((t - m.start) / m.long) : 1;
    if (m.how) { m.x = m.from * (1 - (m.how === 'glide' ? glide(k) : rollOut(k))); if (k >= 1) { const rush = Math.sign(-m.from) * Math.min(260, 90 + Math.abs(m.from) * 0.5); m.how = ''; m.x = 0; m.alone = false; if (!prefersStill() && m.long < 1300) racked().rows.forEach((r, w) => r.forEach((s, i) => { s.v = rush * (0.35 + 0.65 * Math.abs(Math.sin(w * 7.3 + i * 4.1))); })); } }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, h); ctx.setTransform(dpr, 0, 0, dpr, 0, ABOVE * dpr);

    // Stones that were pushed, and those they ran into.
    const pushed = rack.current;
    if (pushed) {
      const dt = clamp((t - pushed.t) / 1000, 0, 0.034), { hand } = pushed;
      pushed.t = t;
      if (pushed.key !== here.key) rack.current = null;
      else {
        let hard = 0, quick = 0;
        if (hand && dt > 0) { const s = pushed.rows[hand.week][hand.column], to = s.o + (hand.to - s.o) * Math.min(1, dt * 28); s.v = (to - s.o) / dt; s.o = to; }
        pushed.rows.forEach((r, w) => { if (dt > 0) hard = Math.max(hard, roll(r, dt, hand?.week === w ? hand.column : -1, here.flat ? [here.flat.from + 4, here.flat.to - 4] : [POLE, width - POLE])); quick = Math.max(quick, ...r.map((s) => Math.abs(s.v))); });
        if (hard > 0) { knock(hard); if (hard > 0.12) feel(); }
        if (!m.how) rolling(clamp(quick / 900));
        // Every week is looked at, since resting puts its stones in place.
        if (!hand && pushed.rows.map(rests).every(Boolean)) rack.current = null;
      }
    }

    // Between two months the track changes over with the stones, so that every stone is on it all the way.
    const other = m.x > 0 ? prior : later, share = m.alone || !other ? 0 : clamp(Math.abs(m.x) / width), row = here.row + ((other?.row ?? here.row) - here.row) * share, scale = here.scale + ((other?.scale ?? here.scale) - here.scale) * share, rail = here.flat ? here.flat.rail + ((other?.flat?.rail ?? here.flat.rail) - here.flat.rail) * share : 0;
    // The shadow of the track fades out on the wall below the month; the steel and the stones of a longer month beside it end with this one.
    // The month's own box grows and shrinks slowly. What is drawn goes along with it, and always ends at its full height.
    const box = c.parentElement!.clientHeight, full = here.flat ? box : here.weeks * here.row + TAIL, { h: field, still } = reaches(box, full, t - since.current), within = (paint: () => void) => { ctx.save(); ctx.beginPath(); ctx.rect(-20, -ABOVE, width + 40, field + ABOVE); ctx.clip(); paint(); ctx.restore(); };
    const track = (s: Sheet, alpha: number) => { const n = clamp(s.weeks, 4, 6), at = [0, railTop(row, width), width, (railHeight(s.weeks) / PITCH_UNITS) * row] as const, soft = () => ctx.drawImage(p[`soft${n}` as 'soft5'], ...at); ctx.globalAlpha = alpha; if (s.weeks > here.weeks) within(soft); else soft(); within(() => ctx.drawImage(p[`rail${n}` as 'rail5'], ...at)); ctx.globalAlpha = 1; };
    if (here.flat) for (let i = 0; i < Math.max(here.weeks, other?.weeks ?? 0); i++) { const seen = (i < here.weeks ? 1 - share : 0) + (i < (other?.weeks ?? here.weeks) ? share : 0); if (seen > 0.01) { ctx.globalAlpha = Math.min(1, seen); drawWire(ctx, p, here.flat.from, here.flat.to, i * row + rail, scale); } ctx.globalAlpha = 1; }
    else if (share > 0 && other && other.weeks !== here.weeks) { const [low, high, a] = here.weeks < other.weeks ? [here, other, share] : [other, here, 1 - share]; track(low, 1); track(high, a); } else track(here, 1);

    const lead = m.how === 'roll', laid: [Ball, number, number, number, number][] = [];
    const put = (s: Sheet, off: number) => {
      for (const b of s.balls) {
        // Rolled in by a button, the weeks follow one another down the track.
        const late = lead && k < 1 ? m.from * (1 - rollOut(clamp((t - m.start - b.week * 46) / (m.long - 5 * 46)))) - m.x : 0, own = off === 0 ? rack.current?.rows[b.week]?.[s.balls.indexOf(b) % 7] : undefined, dx = off + m.x + late + (own?.o ?? 0), x = b.x + dx, r = sizeOf(s, b, scale);
        if (x < -r * 3 || x > width + r * 3) continue;
        const hop = hopping.current > 0 && b.day === s.chosen && off === 0 ? Math.sin(Math.PI * clamp((t - hopping.current) / 300)) * 7 : 0;
        laid.push([b, x, heightAt(s, b, x, { width, row, scale, rail }) - hop, r, dx / r]);
      }
    };
    put(here, 0);
    if (m.x && !m.alone) { if (prior) put(prior, -width); if (later) put(later, width); }
    ctx.save(); ctx.beginPath(); ctx.rect(-20, -ABOVE, width + 40, field + ABOVE); ctx.clip();
    for (const [b, x, y, r] of laid) { ctx.globalAlpha = b.fade * (here.flat ? 0.5 : 1); if (here.flat) ctx.drawImage(p.cast, x - r * CAST.x, y - r * CAST.y, r * CAST.wide, r * CAST.wide); else { const d = r * DROP; ctx.drawImage(p.drop, x - d / 2, y - d / 2, d, d); } }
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
    ctx.restore();
    ctx.globalAlpha = 1;
    if (hopping.current > 0 && t - hopping.current > 300) hopping.current = -1;
    return !!m.how || hopping.current > 0 || !!rack.current || !still;
  }, [width, height, theme, racked]);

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
      move: (x) => { const t = performance.now(), quick = Math.abs(x - move.current.x) / Math.max(8, t - swept.current); swept.current = t; rolling(clamp(quick / 1.4)); rack.current = null; move.current = { x, from: x, start: 0, long: 0, how: '', alone: false }; cancelAnimationFrame(frame.current); frame.current = requestAnimationFrame(() => draw()); },
      // On straight rails the names go with the stones, each in its own way but for the same time.
      settle: (from, { duration }) => { const { flat } = now.current.sheet; go(from, flat ? duration : 420 + Math.min(240, Math.abs(from) * 0.6), 'glide'); return !flat; },
    },
    hop: (from) => {
      if (prefersStill()) return;
      // A tap at one side sends the stone the other way, into its neighbours.
      const { sheet: s } = now.current, i = s.balls.findIndex((b) => b.day === s.chosen), b = s.balls[i];
      if (b && Math.abs(from - b.x) < 40) racked().rows[b.week][i % 7].v = (from <= b.x ? 1 : -1) * 330;
      hopping.current = performance.now(); run();
    },
    take: (x, y) => {
      const { sheet: s } = now.current;
      if (prefersStill() || move.current.how) return false;
      const i = s.balls.findIndex((b) => Math.abs(b.x - x) < (s.flat ? s.scale * 1.16 : radius(R_TODAY, s.scale)) + 3 && Math.abs(heightAt(s, b, b.x, { width, row: s.row, scale: s.scale, rail: s.flat?.rail ?? 0 }) - y) < s.row / 2);
      if (i < 0) return false;
      const { week } = s.balls[i]; racked().hand = { week, column: i % 7, x, to: 0 }; feel(); hopping.current = -1; run();
      return true;
    },
    pull: (dx) => { const h = rack.current?.hand; if (h) h.to = dx; },
    free: () => { const r = rack.current; if (r) { r.hand = null; run(); } },
    roll: (from) => go(prefersStill() ? 0 : from, 1150, 'roll', true),
  }), [draw, go, run, racked, width]);

  useLayoutEffect(() => {
    const { sheet: old } = now.current; now.current = { sheet, before, after };
    if (old.weeks * old.row !== sheet.weeks * sheet.row) since.current = performance.now();
    if (got.current && !move.current.how) run();
  }, [sheet, before, after, run]);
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
  }, [go, run, width, type]);
  // The stones of the months either side are made while nothing moves.
  useEffect(() => {
    const t = setTimeout(() => { const p = got.current, dpr = Math.min(3, window.devicePixelRatio || 1); if (p && !move.current.how) for (const s of [before, after]) s?.balls.forEach((b) => faceOf(p, b, sizeOf(s, b, s.scale), dpr)); }, 120);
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
  const down = useRef(-1), field = useRef<HTMLDivElement>(null);
  const grab = useMemo<Grab>(() => ({ take: (x, y) => { const b = field.current?.getBoundingClientRect(); return !!b && !!stage.current?.take(x - b.left, y - b.top); }, pull: (dx) => stage.current?.pull(dx), free: () => stage.current?.free() }), []);
  const { track, fingers } = usePager({ page: page.key, onTurn, beside: true, onStart: onReach, follow, grab });
  // A button sends the whole month down the track; a finger has already brought it.
  const shown = useRef(page.key);
  useLayoutEffect(() => { if (shown.current === page.key) return; shown.current = page.key; if (turned) stage.current?.roll(turned === 'from-left' ? -width : width); }, [page.key, turned, width]);
  const chosen = toISODateString(focus.date), was = useRef(chosen);
  useEffect(() => { if (was.current !== chosen) { was.current = chosen; if (shown.current === page.key) stage.current?.hop(down.current); } }, [chosen, page.key]);
  const place = { width, row, scale };
  return (
    <div className="month-grid marble-grid" {...fingers} onPointerDownCapture={(e) => { down.current = e.clientX - (field.current?.getBoundingClientRect().left ?? 0); }}>
      <div className="grid-names">{weekOrder(settings.firstDayOfWeek).map((i, c) => <span key={i} className={i === 0 ? 'sunday' : ''} style={{ left: columnX(c, width) }}>{weekdayNames.english.short[i].slice(0, 3)}</span>)}</div>
      <div ref={field} className="grid-days" style={{ height: weeks * row + TAIL }}>
        <Stones ref={stage} sheet={sheet} before={prior} after={later} width={width} theme={settings.theme} />
        <div ref={track} className="marble-days">
          {days.map((d, i) => { const x = columnX(i % 7, width), y = railAt(x, Math.floor(i / 7), place) - radius(lift(R), scale); return <Day key={toISODateString(d.date)} day={d} settings={settings} others={others} chosen={d === focus} onSelect={onSelect} onHold={onHold} style={{ left: x, top: y, height: row }} />; })}
        </div>
      </div>
    </div>
  );
}
