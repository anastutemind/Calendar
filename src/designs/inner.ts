/** What the pages under the month, of a day's light and of the year's events tell, before any design gives it a shape. */
import { createElement, Fragment, useMemo, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import type { CalendarEvent, DayData, Settings, UserLocation } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { clock, sunAltitude, type SunDay } from '../utils/astro';
import { daylight, hoursAndMinutes } from '../utils/dayFacts';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { comingPhases } from '../utils/moonPhase';
import { hijriOf, pakshaName, panchangOf } from '../utils/monthView';
import { STAGES, stageAt, type StageName } from '../utils/skyColor';
import { inMain, occasions, type Occasion } from '../utils/upcoming';
import { aloud, dayAndMonth } from '../utils/ownDay';
import { everyday, languageOf, spoken, weekdayLanguage, weekdayName } from '../utils/written';
import { clamp } from './motion';
import { kept } from './kept';
import { feel } from './sound';
import { inDigits } from './words';

export interface Moon { key: string; name: string; date: Date; /** The clock time, where it is told. */ time?: string; /** When it is, in one line. */ sub: string; angle: number; onPick: () => void }
/** One line of a list: a day and what it is. */
export interface Item {
  key: string; /** The main calendar's own number. */ number: string; language: string; name: string; emoji?: string;
  /** A day off. */ off: boolean; /** One of your own events. */ own: boolean; /** Comes round every month, or is a small day. */ lesser: boolean; past: boolean;
  family: Occasion['family']; /** The weekday, or the everyday date where another calendar leads and that one is on as well. */ sub: ReactNode; /** What else there is to say of it. */ detail?: ReactNode; away?: string; /** The moon of its evening, as an angle, where that is told. */ moon?: number; say: string; onPick: () => void;
}

const inEnglish = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', o);
export const shortDay = (d: Date) => inEnglish(d, { weekday: 'short', day: 'numeric', month: 'short' });

/** A word in the letters of its own language, for the middle of an English line. */
export const inLetters = (text: string, language: string): ReactNode => (language === 'english' ? text : createElement('span', { className: `written ${language}` }, kept(text)));
/** What there is of these, with the same mark between them: one string, as long as all of them are. */
export function strung(parts: ReactNode[], by: string): ReactNode {
  const some = parts.filter((p) => p !== null && p !== undefined && p !== false && p !== '');
  return some.every((p) => typeof p === 'string') ? some.join(by) : createElement(Fragment, null, ...some.flatMap((p, i) => (i ? [by, p] : [p])));
}
/** What stands small beside the main calendar's number: the weekday, or the everyday date where the Gregorian calendar is on beside another. */
export function under(d: Date, s: Settings, long = false): { text: string; language: string } {
  if (s.primaryCalendar === 'gregorian') return { text: inEnglish(d, { weekday: long ? 'long' : 'short' }), language: 'english' };
  const also = everyday(d, s, { ...(long && { weekday: 'short' as const }), day: 'numeric', month: 'short' });
  return also !== null ? { text: also, language: languageOf(s, 'gregorian') } : { text: weekdayName(d.getDay(), long ? 'long' : 'short', s), language: weekdayLanguage(s) };
}
/** The half of the lunar month, where no everyday date beside the tithi says which of the two days with its number is meant. */
export function halfAlone(d: Date, s: Settings): ReactNode {
  if (s.primaryCalendar !== 'panchang' || s.enabledCalendars.includes('gregorian')) return null;
  const l = languageOf(s);
  return inLetters(`${pakshaName(panchangOf(d, s).tithi.paksha, l)} ${l === 'hindi' ? 'पक्ष' : 'Paksha'}`, l);
}

export function itemOf(o: Occasion, settings: Settings, today: Date, onPick: () => void, more: { long?: boolean; detail?: ReactNode; away?: string } = {}): Item {
  const main = settings.primaryCalendar, off = !!o.event?.holiday, n = main === 'gregorian' ? o.date.getDate() : main === 'hijri' ? hijriOf(o.date, settings).day : panchangOf(o.date, settings).tithi.number;
  const small = under(o.date, settings, more.long), whole = { weekday: 'long', day: 'numeric', month: 'long' } as const;
  return {
    key: `${o.date.getTime()}${o.family}${o.event?.id ?? o.name}`, number: inDigits(n, settings, main), language: settings[`${main}Settings`].language, name: o.name, emoji: o.event?.emoji, off, own: o.family === 'yours' && !off, lesser: o.regular, past: dayNumber(o.date) < dayNumber(today), family: o.family,
    sub: more.long && main !== 'gregorian' ? strung([halfAlone(o.date, settings), inLetters(small.text, small.language)], ', ') : inLetters(small.text, small.language), detail: more.detail, away: more.away,
    say: [o.name, spoken(o.date, settings, whole), everyday(o.date, settings, { day: 'numeric', month: 'long' }), off && 'day off', more.away].filter(Boolean).join(', '), onPick,
  };
}

/** The moons to come after a day, and what else the month on show has. */
export function useMonthAhead({ today, date, days, onPick }: { today: Date; date: Date; days: DayData[]; onPick: (d: Date) => void; onEdit: (e: CalendarEvent) => void }): { moons: Moon[]; items: Item[] } {
  const { settings } = useSettings(), { events } = useEvents();
  const moons = useMemo(() => comingPhases(date > today ? date : today, settings.userLocation).map((p) => ({ key: `${p.date.getTime()}`, name: p.moon.name, angle: p.moon.angle, date: p.date, sub: aloud([dayAndMonth(p.date, settings)]), onPick: () => onPick(p.date) })), [date, today, settings, onPick]);
  const items = useMemo(() => {
    const own = days.filter((d) => d.isCurrentMonth);
    return occasions(own[0].date, addDays(own[own.length - 1].date, 1), events, settings).filter((o) => inMain(o, settings.primaryCalendar) && dayNumber(o.date) !== dayNumber(date)).map((o) => itemOf(o, settings, today, () => onPick(o.date), { long: true }));
  }, [days, date, today, events, settings, onPick]);
  return { moons, items };
}

/* ---------- the light of a day ---------- */

/** From full day down to night. */
export const ORDER: StageName[] = ['day', 'golden', 'civil', 'nautical', 'astronomical', 'night'];
/** The moments at which the kind of light changes, from midnight to midnight, or null where the sun does not go that far down or up. */
export function changes(sun: SunDay): number[] | null {
  const all = [sun.start, sun.astronomical[0], sun.nautical[0], sun.civil[0], sun.sunrise, sun.golden[0], sun.golden[1], sun.sunset, sun.civil[1], sun.nautical[1], sun.astronomical[1], sun.start + 24 * 3_600_000];
  return all.every((t): t is number => t !== null) ? all : null;
}
export const hasEveryLight = (sun: SunDay) => changes(sun) !== null;

export interface Side { /** The time it begins. */ from: string; /** Until when, or a word. */ to: string }
export interface StageLine { id: StageName; name: string; looks: string; early: Side; late: Side }
export type DayLight = ReturnType<typeof useLight>;

/** A time of the day that can be moved, and everything that is so at that time. */
export function useLight({ date, sun, place, isToday }: { date: Date; sun: SunDay; place: UserLocation; isToday: boolean }) {
  const [opened] = useState(() => Date.now()), [picked, setPicked] = useState<number | null>(null), moments = changes(sun)!, end = moments[11];
  const at = picked ?? (isToday && opened >= sun.start && opened < end ? opened : sun.noon), alt = sunAltitude(at, place), stage = stageAt(alt), light = daylight(date, place), noonAlt = sunAltitude(sun.noon, place);
  const time = (ms: number, short = false) => clock(ms, place, short);
  const go = (t: number) => { const next = clamp(t, sun.start, end - 60_000); if (stageAt(sunAltitude(next, place)) !== stage) feel(); setPicked(next); };
  const stages = ORDER.map((id, i): StageLine => {
    const j = 5 - i, side = (a: number): Side => ({ from: time(moments[a], true), to: `to ${time(moments[a + 1], true)}` });
    return { id, name: STAGES[id].name, looks: STAGES[id].looks.replace(/still |all /, ''), early: id === 'night' ? { from: time(moments[1], true), to: 'until' } : side(j), late: id === 'night' ? { from: time(moments[10], true), to: 'from' } : side(10 - j) };
  });
  /** Goes to the middle of a kind of light, before or after noon. */
  const toStage = (id: StageName, late: boolean) => { const j = 5 - ORDER.indexOf(id), a = late ? 10 - j : j; go(id === 'day' ? sun.noon : (moments[a] + moments[a + 1]) / 2); };
  const keys = (e: KeyboardEvent) => { const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (by) { e.preventDefault(); go(at + by * 300_000); } };
  const day = at - sun.start;
  return {
    at, alt, stage, stages, moments, noonAlt, go, toStage, place, start: sun.start, isToday,
    /** Back to now, when the time has been moved. */ back: picked === null ? null : () => setPicked(null),
    /** When the low light of the morning ends, and that of the evening begins. */ golden: [time(moments[5]), time(moments[6])],
    sunrise: time(sun.sunrise!), sunset: time(sun.sunset!), noon: sun.noon, highest: `${time(sun.noon)}, ${Math.round(noonAlt)}° up`, length: light ? hoursAndMinutes(light.length) : '', change: light?.change ?? '',
    time: time(at), says: `sun is ${Math.abs(alt).toFixed(0)}° ${alt >= 0 ? 'up' : 'down'}`, name: STAGES[stage].name,
    slider: { role: 'slider' as const, tabIndex: 0, 'aria-label': 'Time of day', 'aria-valuemin': 0, 'aria-valuemax': 1440, 'aria-valuenow': Math.round(day / 60_000), 'aria-valuetext': `${time(at)}, ${STAGES[stage].name}`, onKeyDown: keys, 'data-own-drag': true },
  };
}
/** Which half of a line was touched: the morning's or the evening's. */
export const lateHalf = (e: MouseEvent) => { const b = e.currentTarget.getBoundingClientRect(); return e.clientX > b.left + b.width / 2; };

/* ---------- blocks that fill their rows ---------- */

/** How wide each of a run of blocks is, in sixths, so that every row is full: a day off or one of your own gets more room. */
export function bento(big: boolean[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < big.length;) {
    const [a, b, c] = [big[i], big[i + 1], big[i + 2]];
    if (b === undefined) { out.push(6); i += 1; }
    else if (a || b) { out.push(...(a === b ? [3, 3] : a ? [4, 2] : [2, 4])); i += 2; }
    else if (c === undefined || c) { out.push(3, 3); i += 2; }
    else { out.push(2, 2, 2); i += 3; }
  }
  return out;
}
