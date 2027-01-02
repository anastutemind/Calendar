import { useMemo } from 'react';
import type { CalendarEvent, CalendarType, DayData } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useEvents } from '../context/EventsContext';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { comingPhases } from '../utils/moonPhase';
import { inMain, occasions, type Occasion } from '../utils/upcoming';
import { Ball } from './Ball';
import { lookOf } from './MarbleGrid';
import { MoonStone, roomOf, StoneRun, type OnTrack } from './MarbleRuns';
import { asStone } from './stone';
import { useMonthWidth } from './room';
import { useBeside } from './beside';
import { MoonWhen, moreUnder } from './MoonWhen';
import { LATIN, Said } from './DayWords';
import { inkWidth } from './words';
import { useLettering } from './lettering';
import { aloud, dated, dayAndMonth, weekdayIn, weekdayOf } from '../utils/ownDay';
import { dayIn, everyday, languageOf } from '../utils/written';

/** The four quarters to come, as moons that rest on the track. */
export function MoonRun({ phases, width, bleed, onPick, posts, clear }: { clear?: number; phases: { date: Date; name: string; angle: number; time?: string }[]; width: number; bleed: number; onPick: (d: Date) => void; posts?: boolean }) {
  const { settings } = useSettings(), main = settings.primaryCalendar, per = Math.max(2, phases.length);
  const r = phases.length > 2 ? Math.round(31 * Math.min(1, width / 412)) : 34;
  const items = phases.map((p): OnTrack => { const when = aloud(p.time || main !== 'gregorian' ? [dayAndMonth(p.date, settings)] : dated(p.date, settings)), sub = p.time ? `${when}, ${p.time}` : when; return { key: `${p.date.getTime()}`, r, stone: <MoonStone angle={p.angle} size={2 * r} />, name: p.name, sub: <MoonWhen of={{ ...p, sub }} room={Math.min(160, roomOf(width - (clear ?? 0), per, 1))} px={12.5} />, say: `${p.name}, ${sub}`, onClick: () => onPick(p.date) }; });
  return <StoneRun items={items} per={per} width={width} bleed={bleed} posts={posts} clear={clear} more={moreUnder(phases, settings)} />;
}

/** Under the month: the moons to come and what else the month has, each a stone on a track that goes on down the page. */
export function MarbleGlance({ today, date, days, onPick, onEdit }: { today: Date; date: Date; days: DayData[]; calendars: CalendarType[]; onPick: (d: Date) => void; onEdit: (e: CalendarEvent) => void }) {
  const { settings } = useSettings(), { events } = useEvents(), width = useMonthWidth(), main = settings.primaryCalendar;
  const phases = useMemo(() => comingPhases(date > today ? date : today, settings.userLocation).map((p) => ({ date: p.date, name: p.moon.name, angle: p.moon.angle })), [date, today, settings.userLocation]);
  const own = useMemo(() => days.filter((d) => d.isCurrentMonth), [days]);
  const ahead = useMemo(() => occasions(own[0].date, addDays(own[own.length - 1].date, 1), events, settings).filter((o) => inMain(o, main) && dayNumber(o.date) !== dayNumber(date)), [own, date, events, settings, main]);
  const items = useMemo(() => ahead.map((o: Occasion): OnTrack => {
    const day = own.find((d) => dayNumber(d.date) === dayNumber(o.date))!, off = !!o.event?.holiday, r = off ? 30 : 24, name = `${o.event?.emoji ? `${o.event.emoji} ` : ''}${o.name}`, beside = everyday(o.date, settings, { weekday: off ? undefined : 'short', day: 'numeric', month: 'short' }), look = lookOf(day, settings, []);
    // Where no everyday date stands under it, the stone itself tells the half of a lunar month.
    const sub = <>{beside ?? <Said of={[{ text: weekdayOf(o.date, 'long', settings), language: weekdayIn(settings) }]} />}{off && ', day off'}</>;
    return { key: `${o.date.getTime()}${o.family}${o.event?.id ?? o.name}`, r, off, name, sub, say: `${name}, ${aloud(dated(o.date, settings))}`, stone: <Ball look={{ ...look, dots: [], over: beside ? undefined : look.over }} size={2 * r} shadow={false} />, onClick: () => (o.event && dayNumber(o.date) === dayNumber(date) ? onEdit(o.event) : onPick(o.date)) };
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
  useLettering();
  // Beside how far away it is a long date has no room, and then each of them has a line of its own for that.
  const { settings } = useSettings(), main = settings.primaryCalendar, own = languageOf(settings), room = roomOf(width - (side?.right ?? 0), per, 2), px = own === 'urdu' ? 13.25 : 12.5, wide = (t: string) => inkWidth(t, 1, own, 500, LATIN.marble);
  const two = main !== 'gregorian' && list.some((o) => wide(dayAndMonth(o.date, settings).text) * px + inkWidth(`, ${away(o)}`, 12.5, 'english') > room);
  const when = (o: Occasion) => {
    if (main === 'gregorian') return `${aloud(dated(o.date, settings))}, ${away(o).toLowerCase()}`;
    const day = dayAndMonth(o.date, settings), date = <span className={`written ${day.language}`} style={{ fontSize: Math.min(px, room / wide(day.text)) }}>{day.text}</span>;
    return two ? <span className="own-date">{date}<span>{away(o).toLowerCase()}</span></span> : <>{date}, {away(o).toLowerCase()}</>;
  };
  const items = list.map((o): OnTrack => {
    const off = !!o.event?.holiday, name = `${o.event?.emoji ? `${o.event.emoji} ` : ''}${o.name}`, r = off ? 32 : 28;
    return { key: `${o.date.getTime()}${o.name}`, r, off, name, sub: when(o), say: `${name}, ${aloud(dated(o.date, settings))}`, onClick: () => onDay(o.date), stone: <Ball size={2 * r} shadow={false} look={{ stone: off ? 'holiday' : o.family === 'yours' ? asStone(o.color || '#6b7480') : 'ahead', type: Object.values(settings.fonts).join(), main: main === 'gregorian' ? { text: `${o.date.getDate()}`, language: 'english' } : { text: dayIn(o.date, settings), language: own }, subs: [{ text: weekdayOf(o.date, 'short', settings), language: weekdayIn(settings) }], dots: [], seed: o.date.getDate() }} /> };
  });
  return <section className="on-wall"><h4>Coming up</h4><StoneRun items={items} per={per} width={width} bleed={side?.edge ?? 22} clear={side?.right} lines={2} more={two ? (own === 'urdu' ? 24 : 18) : 0} /></section>;
}
