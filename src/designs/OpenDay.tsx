import type { CSSProperties, ReactNode } from 'react';
import type { CalendarEvent, DayData } from '../types';
import { useSettings } from '../context/SettingsContext';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { Icon } from '../components/ui';
import { clock } from '../utils/astro';
import { clockText, inDays, nextEvent } from '../utils/alerts';
import { addDays, dayNumber } from '../utils/hijriCalendar';
import { toISODateString } from '../utils/monthView';
import { aloud, called, dated, dayAlone, dayAndMonth, shortDay, weekdayIn, weekdayOf, type Word } from '../utils/ownDay';
import { Said } from './DayWords';
import { Shape } from './marks';
import { useLettering } from './lettering';
import { inkWidth, mainOthers, namesOf, readsOn, skyOf, tileOf } from './words';
import { useLed } from './led';
import { useMonthWidth } from './room';

interface Props { day: DayData; /** Height it has. A low one leaves out the other dates, which stand on the day itself. */ height?: number; onOpen: (d: Date) => void; onAdd: (d: Date) => void; onEdit: (d: Date, e: CalendarEvent) => void }

/** Colour tiles: the chosen day, opened in place under its own week. */
export function OpenDay({ day, height = 226, onOpen, onAdd, onEdit }: Props) {
  const { settings } = useSettings(), { moon, rise } = skyOf(day.date, settings), place = settings.userLocation, main = settings.primaryCalendar;
  const name = namesOf(day, [main, ...mainOthers(settings)], settings)[0], own = day.events.filter((e) => !e.holiday)[0], title = name?.name ?? moon.name;
  const when = <Said of={[{ text: weekdayOf(day.date, 'long', settings), language: weekdayIn(settings) }]} />;
  return (
    <section key={toISODateString(day.date)} className={`open-day ${tileOf(day, name)}`} style={{ '--long': Math.max(8, title.length) } as CSSProperties}>
      <button type="button" className="open-top" onClick={() => onOpen(day.date)} aria-label={`${title}, open the day`}>
        <span><strong>{title}</strong><small>{when}{name?.holiday ? ', day off' : day.isToday ? ', today' : ''}</small></span>
        <span className="open-moon"><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={62} south={place.latitude < 0} />
          <small>{rise.rise !== null ? `Up ${clock(rise.rise, place)}` : `${moon.illumination}% lit`}</small></span>
      </button>
      {height > 209 && <div className="open-dates">{mainOthers(settings).map((c) => <span key={c}><Shape of={c} size={15} /><i className={settings[`${c}Settings`].language}>{readsOn(day, c, settings)}</i></span>)}</div>}
      {own ? <button type="button" className="open-event" onClick={() => onEdit(day.date, own)}><b>{own.time ? clockText(own.time) : 'All day'}</b><span>{own.emoji} {own.title}</span><Icon name="next" size={18} /></button>
        : <button type="button" className="open-event" onClick={() => onAdd(day.date)}><b><Icon name="add" size={18} /></b><span>Add an event</span></button>}
    </section>
  );
}

/** Marbles and Tide: the chosen day in words, under the end of the track, with what comes next. */
export function MarbleNote({ day: chosen, today, events, onOpen, onEdit }: { day: DayData; today: Date; events: CalendarEvent[] } & Pick<Props, 'onOpen' | 'onEdit'>) {
  const led = useLed(), day = led ?? chosen;
  const { settings } = useSettings(), names = namesOf(day, [settings.primaryCalendar, ...mainOthers(settings)], settings), { moon, sun, rise } = skyOf(day.date, settings), place = settings.userLocation, n = dayNumber(day.date) - dayNumber(today);
  const lines: { key: string; name: string; when: ReactNode; strong?: boolean; color?: string; act: () => void }[] = [...day.events].sort((a, b) => (a.time ?? '').localeCompare(b.time ?? '')).map((e) => ({ key: e.id, name: e.title, when: e.time ? clockText(e.time) : e.holiday ? 'Day off' : 'All day', strong: true, color: e.holiday ? 'var(--holiday)' : undefined, act: () => onEdit(day.date, e) }));
  for (const k of names.filter((x) => x.of !== 'yours')) lines.push({ key: k.name, name: k.name, when: '', strong: true, color: k.color, act: () => onOpen(day.date) });
  const next = nextEvent(events, addDays(day.date > today ? day.date : today, 1), settings);
  if (settings.dayTimes) lines.splice(1, 0, { key: 'sky', name: `Sun ${clock(sun.sunrise, place)} to ${clock(sun.sunset, place)}`, when: rise.rise !== null ? `Moon up ${clock(rise.rise, place)}` : `Moon sets ${clock(rise.set, place)}`, act: () => onOpen(day.date) });
  if (lines.length < 2 && next) { const k = dayNumber(next.date) - dayNumber(today); lines.push({ key: 'next', name: `Next: ${next.event.title}${next.event.holiday ? ', day off' : ''}`, /* Under a day that is not today a count of days could be taken to begin at that day. */ when: n === 0 ? inDays(k).toLowerCase() : <Said of={shortDay(next.date, settings)} />, act: () => onOpen(next.date) }); }
  if (!lines.length) lines.push({ key: 'moon', name: moon.name, when: `${moon.illumination}% lit`, act: () => onOpen(day.date) });
  // The times of sun and moon need their whole line, so what else there is gets counted on the line above.
  const count = lines[1]?.key === 'sky' ? 0 : 1, more = (i: number) => (i === count && lines.length > 2 ? `+${lines.length - 2} more` : '');
  return (
    <section key={toISODateString(day.date)} className={`marble-note note-${settings.design} ${led ? 'led' : ''}`}>
      <button type="button" onClick={() => onOpen(day.date)} aria-label="Open the day"><strong><Said of={called(day.date, settings, false)} /></strong><span>{n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n === -1 ? 'Yesterday' : n > 0 ? `In ${n} days` : `${-n} days ago`}</span></button>
      {lines.slice(0, 2).map((l, i) => <button key={l.key} type="button" className={l.strong ? 'strong' : ''} onClick={l.act}><b style={{ color: l.color }}>{l.name}</b><span>{l.when}{l.when && more(i) && ', '}{more(i)}</span></button>)}
    </section>
  );
}

/** Wall calendar: the line printed under the month. The chosen day, and the next thing of yours. */
export function Strip({ day, today, events, onOpen, onAdd }: { day: DayData; today: Date; events: CalendarEvent[] } & Omit<Props, 'onEdit' | 'height'>) {
  const { settings } = useSettings(), name = namesOf(day, [settings.primaryCalendar, ...mainOthers(settings)], settings)[0], { moon } = skyOf(day.date, settings);
  const next = nextEvent(events.filter((e) => dayNumber(new Date(`${e.date}T12:00`)) !== dayNumber(day.date) || e.recurring !== 'none'), day.isToday ? addDays(today, 1) : today, settings);
  useLettering();
  const title = `: ${name?.name ?? moon.name}`, room = useMonthWidth() - 102, wide = (words: Word[]) => inkWidth(aloud(words), 1, words.find((w) => w.language !== 'english')?.language ?? 'english', 400, 'Rozha');
  // The month is written over the days already, so a long date gives it up before the name beside it is cut.
  const whole = dated(day.date, settings), when: Word[] = day.isToday ? [{ text: 'Today', language: 'english' }] : settings.primaryCalendar === 'gregorian' || (wide(whole) + inkWidth(title, 1, 'english', 400, 'Rozha')) * 16 <= room ? whole : dayAlone(day.date, settings);
  const size = Math.max(16, Math.min(22, room / (settings.primaryCalendar === 'gregorian' || day.isToday ? inkWidth(`${when[0].text}${title}`, 1, 'english', 400, 'Rozha') : wide(when) + inkWidth(title, 1, 'english', 400, 'Rozha'))));
  return (
    <div className="strip">
      <button type="button" onClick={() => onOpen(day.date)}>
        <strong style={{ color: name?.color, fontSize: size }}><Said of={when} />{title}</strong>
        <small>{next ? `${next.event.holiday ? 'Next day off' : 'Next'}: ${next.event.title}, ${inDays(dayNumber(next.date) - dayNumber(today)).toLowerCase()}` : 'Nothing of yours is planned yet'}</small>
      </button>
      <button type="button" className="strip-add" onClick={() => onAdd(day.date)} aria-label={`Add an event on ${settings.primaryCalendar === 'gregorian' ? day.date.toLocaleDateString('en-US', { day: 'numeric', month: 'long' }) : aloud([dayAndMonth(day.date, settings)])}`}><Icon name="add" size={26} /></button>
    </div>
  );
}
