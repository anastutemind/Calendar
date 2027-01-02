import { useMemo } from 'react';
import type { CalendarEvent, CalendarType, DayData } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { comingPhases } from '../utils/moonPhase';
import { inMain, occasions, type Occasion } from '../utils/upcoming';
import { Ball } from './Ball';
import { lookOf } from './MarbleGrid';
import { MoonStone, StoneRun, type OnTrack } from './MarbleRuns';
import { asStone } from './stone';
import { useMonthWidth } from './room';
import { useBeside } from './beside';

const weekdayDate = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });

/** The four quarters to come, as moons that rest on the track. */
export function MoonRun({ phases, width, bleed, onPick, posts, clear }: { clear?: number; phases: { date: Date; name: string; angle: number; when?: string }[]; width: number; bleed: number; onPick: (d: Date) => void; posts?: boolean }) {
  const r = phases.length > 2 ? Math.round(31 * Math.min(1, width / 412)) : 34;
  const items = phases.map((p): OnTrack => { const sub = p.when ?? weekdayDate(p.date); return { key: `${p.date.getTime()}`, r, stone: <MoonStone angle={p.angle} size={2 * r} />, name: p.name, sub, say: `${p.name}, ${sub}`, onClick: () => onPick(p.date) }; });
  return <StoneRun items={items} per={Math.max(2, items.length)} width={width} bleed={bleed} posts={posts} clear={clear} />;
}

/** Under the month: the moons to come and what else the month has, each a stone on a track that goes on down the page. */
export function MarbleGlance({ today, date, days, onPick, onEdit }: { today: Date; date: Date; days: DayData[]; calendars: CalendarType[]; onPick: (d: Date) => void; onEdit: (e: CalendarEvent) => void }) {
  const { settings } = useSettings(), { events } = useEvents(), width = useMonthWidth(), main = settings.primaryCalendar;
  const phases = useMemo(() => comingPhases(date > today ? date : today, settings.userLocation).map((p) => ({ date: p.date, name: p.moon.name, angle: p.moon.angle })), [date, today, settings.userLocation]);
  const own = useMemo(() => days.filter((d) => d.isCurrentMonth), [days]);
  const ahead = useMemo(() => occasions(own[0].date, addDays(own[own.length - 1].date, 1), events, settings).filter((o) => inMain(o, main) && dayNumber(o.date) !== dayNumber(date)), [own, date, events, settings, main]);
  const items = useMemo(() => ahead.map((o: Occasion): OnTrack => {
    const day = own.find((d) => dayNumber(d.date) === dayNumber(o.date))!, off = !!o.event?.holiday, r = off ? 30 : 24, name = `${o.event?.emoji ? `${o.event.emoji} ` : ''}${o.name}`, sub = `${o.date.toLocaleDateString('en-US', main === 'gregorian' ? { weekday: 'long' } : { ...(off ? {} : { weekday: 'short' }), day: 'numeric', month: 'short' })}${off ? ', day off' : ''}`;
    return { key: `${o.date.getTime()}${o.family}${o.event?.id ?? o.name}`, r, off, name, sub, say: `${name}, ${weekdayDate(o.date)}`, stone: <Ball look={{ ...lookOf(day, settings, []), dots: [], over: undefined }} size={2 * r} shadow={false} />, onClick: () => (o.event && dayNumber(o.date) === dayNumber(date) ? onEdit(o.event) : onPick(o.date)) };
  }), [ahead, own, settings, main, date, onPick, onEdit]);
  return (
    <>
      <MoonRun phases={phases} width={width} bleed={22} onPick={onPick} posts />
      {items.length > 0 && <><h4 className="run-title">Also this month</h4><StoneRun items={items} per={3} width={width} bleed={22} posts lines={2} /></>}
    </>
  );
}

/** What is coming after a day, two stones to a row, and on a screen that lies on its side all of them on one track from edge to edge. */
export function MarbleComing({ list, away, onDay }: { list: Occasion[]; away: (o: Occasion) => string; onDay: (d: Date) => void }) {
  const month = useMonthWidth(), side = useBeside(), width = side?.page ?? month, per = side ? Math.max(2, Math.min(list.length, Math.floor(width / 150))) : 2;
  const items = list.map((o): OnTrack => {
    const off = !!o.event?.holiday, name = `${o.event?.emoji ? `${o.event.emoji} ` : ''}${o.name}`, r = off ? 32 : 28;
    return { key: `${o.date.getTime()}${o.name}`, r, off, name, sub: `${weekdayDate(o.date)}, ${away(o).toLowerCase()}`, say: `${name}, ${weekdayDate(o.date)}`, onClick: () => onDay(o.date), stone: <Ball size={2 * r} shadow={false} look={{ stone: off ? 'holiday' : o.family === 'yours' ? asStone(o.color || '#6b7480') : 'ahead', main: { text: `${o.date.getDate()}`, language: 'english' }, subs: [{ text: o.date.toLocaleDateString('en-US', { weekday: 'short' }), language: 'english' }], dots: [], seed: o.date.getDate() }} /> };
  });
  return <section className="on-wall"><h4>Coming up</h4><StoneRun items={items} per={per} width={width} bleed={side?.edge ?? 22} clear={side?.right} lines={2} /></section>;
}
