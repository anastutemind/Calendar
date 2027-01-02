import { clockText } from '../../utils/alerts';
import { memo, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import type { CalendarEvent, Settings } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useEvents } from '../../context/EventsContext';
import { addDays, dayNumber } from '../../utils/hijriCalendar';
import { hijriOf, monthAround, panchangOf, parseISODateString, spanTitle, toISODateString, type MonthSpan } from '../../utils/monthView';
import { onceEach } from '../../utils/google';
import { convertNumber, numeralsOf } from '../../utils/numberSystems';
import { getMoonPhase } from '../../utils/moonPhase';
import { Icon, ThemeButton } from '../ui';
import type { IconName } from '../ui/Icon';
import { MoonIcon } from '../Calendar/MoonIcon';
import { Trackers } from '../Trackers';
import { halfAlone, inLetters, itemOf, strung, under } from '../../designs/inner';
import { Written } from '../../designs/Written';
import { Year } from '../../designs/InnerPages';
import { MarbleYear } from '../../designs/MarbleYear';
import { once } from '../../utils/once';
import { MONTH_INK } from '../../designs/palettes';
import { holidaysLeft, lastOfYear } from '../../utils/holidays';
import { inMain, occasions, type Family, type Occasion } from '../../utils/upcoming';
import { dateIn, languageOf, weekdayLanguage, weekdayName, yearIn } from '../../utils/written';

const MONTHS = 12;
const REPEATS = { none: 'Once', weekly: 'Every week', monthly: 'Every month', yearly: 'Every year' };
const SHORT: Record<Family | 'all', string> = { all: 'All', yours: 'Yours', hijri: 'Islamic', panchang: 'Hindu', gregorian: 'General', sky: 'Moon' };
const GLYPH: Record<Family | 'all', IconName> = { all: 'all', yours: 'star', hijri: 'crescent', panchang: 'lamp', gregorian: 'month', sky: 'moon' };
const colorOf = (o: Occasion) => o.color || (o.family === 'yours' ? 'var(--gold-primary)' : `var(--${o.family})`);

/** What gives a card its colour: a day off, or the calendar it comes from. */
const kindOf = (o: Occasion) => `fam-${o.event?.holiday ? 'holiday' : o.family}`;
/** Cards of one kind that follow each other are each in a shade of their own, so that no two run together. */
const toneAt = (list: Occasion[], i: number): number => (i > 0 && kindOf(list[i - 1]) === kindOf(list[i]) ? (toneAt(list, i - 1) + 1) % 3 : 0);

interface EventsProps { today: Date; onDay: (d: Date) => void; onAdd: () => void; onEdit: (e: CalendarEvent) => void; onHolidays: () => void; phone?: boolean }

/** Twelve months of the main calendar: the big days in full, the ones that come round every month in small. */
export function EventsView(props: EventsProps) {
  const { settings } = useSettings();
  return <EventsList key={settings.primaryCalendar} {...props} />;
}

function EventsList({ today, onDay, onAdd, onEdit, onHolidays, phone = false }: EventsProps) {
  const { settings } = useSettings();
  const { events } = useEvents();
  const main = settings.primaryCalendar, { language } = settings[`${main}Settings`];
  const [family, setFamily] = useState<Family | 'all' | 'main'>('main');
  // The first months appear at once; the rest of the year is worked out just after.
  const [ready, setReady] = useState(2);
  useEffect(() => {
    if (ready >= MONTHS) return;
    const t = setTimeout(() => setReady(ready + 1), 30);
    return () => clearTimeout(t);
  }, [ready]);
  const spans = useMemo(() => {
    const out: MonthSpan[] = [monthAround(today, main, settings)];
    while (out.length < MONTHS) out.push(monthAround(addDays(out[out.length - 1].last, 1), main, settings));
    return out;
  }, [today, main, settings]);
  // Each month is worked out once, however often the list grows.
  const monthOf = useMemo(() => once((i: number) => occasions(spans[i].first, addDays(spans[i].last, 1), events, settings)), [spans, events, settings]);

  const away = (d: Date) => {
    const n = dayNumber(d) - dayNumber(today);
    if (n < 0) return n === -1 ? 'Yesterday' : `${-n} days ago`;
    return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n < 366 ? `In ${n} days` : `In ${Math.round(n / 30.4)} months`;
  };
  const digits = (n: number) => convertNumber(n, numeralsOf(language));
  const number = (d: Date) => digits(main === 'gregorian' ? d.getDate() : main === 'hijri' ? hijriOf(d, settings).day : panchangOf(d, settings).tithi.number);
  const small = (d: Date) => { const u = under(d, settings); return inLetters(u.text, u.language); };
  /** The main calendar's own number large, with its weekday or the everyday date under it. */
  const block = (d: Date) => <><b className={language}>{number(d)}</b>{small(d)}</>;
  /** The day in the calendar it comes from, or the weekday where that is the main one and the line does not say it yet. */
  const other = (o: Occasion): ReactNode => {
    if (main !== 'gregorian') {
      const from = o.family === 'hijri' || o.family === 'panchang' ? o.family : null, own = from && from !== main && settings.enabledCalendars.includes(from);
      return strung([own && inLetters(dateIn(o.date, settings, from, { day: 'numeric', month: 'long', year: from === 'hijri' ? 'numeric' : undefined }), languageOf(settings, from)),
        o.family === main && settings.enabledCalendars.includes('gregorian') && inLetters(weekdayName(o.date.getDay(), 'long', settings), weekdayLanguage(settings)), halfAlone(o.date, settings)], ' · ');
    }
    if (o.family === 'hijri') { const h = hijriOf(o.date, settings); return `${h.day} ${h.monthName} ${h.year}`; }
    if (o.family !== 'panchang') return null;
    const p = panchangOf(o.date, settings);
    return `${p.masa.name} ${p.tithi.paksha === 'shukla' ? 'Shukla' : 'Krishna'} ${p.tithi.name}`;
  };
  const families: Family[] = ['yours', ...settings.enabledCalendars.filter((c) => c !== main), ...(settings.enabledCalendars.includes('gregorian') ? [] : ['gregorian' as const]), 'sky'];
  const picked = family === 'all' || family === 'main' || families.includes(family) ? family : 'main';
  const choices = ['main', 'all', ...families] as const;
  const belongs = (o: Occasion) => {
    // Full and new moons already stand for these two in the mixed list.
    if (picked === 'all') return o.name !== 'Purnima' && o.name !== 'Amavasya';
    if (picked === 'main') return inMain(o, main);
    return o.family === picked || o.also === picked;
  };
  const year = useMemo(() => Array.from({ length: ready }, (_, i) => i).map(monthOf), [ready, monthOf]);
  const shown = year.map((all, i) => ({ span: spans[i], list: all.filter(belongs) }));
  const coming = shown.flatMap((m) => m.list).filter((o) => !o.regular && dayNumber(o.date) >= dayNumber(today)), next = coming[0];

  const told = (o: Occasion) => { const [, name, aside] = /^(.+?) \((.+)\)$/.exec(o.name) ?? [null, o.name, null]; return { name: name!, detail: strung([aside, o.note, other(o)].map((t) => (typeof t === 'string' ? t.replace(/ (?=[AP]M\b)/g, '\u00a0') : t)), ' · ') }; };
  const stones = phone && settings.design === 'marble', first = coming.find((o) => dayNumber(o.date) > dayNumber(today)) ?? next;
  const lineOf = (o: Occasion) => { const t = told(o); return { ...itemOf(o, settings, today, () => onDay(o.date), { away: away(o.date), detail: t.detail }), name: t.name, moon: o.regular ? undefined : getMoonPhase(o.date, settings.userLocation).angle }; };
  // What a line says hangs on these and on nothing else.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const all = useMemo(() => onceEach(events, toISODateString(today)), [events, today]);
  const line = useMemo(() => once(lineOf), [settings, today, onDay]);
  const left = useMemo(() => { const h = holidaysLeft(events, toISODateString(today), toISODateString(lastOfYear(today, settings))); return { days: h.left, sundays: h.sundays, year: main === 'gregorian' ? today.getFullYear() : inLetters(yearIn(today, settings), language) }; }, [events, today, settings, main, language]);
  return (
    <div className="events">
      <div className="page-head"><h2>Events</h2>{(!phone || settings.design === 'wall') && <button type="button" className="main-button" onClick={onAdd}>Add event</button>}{phone && <ThemeButton />}</div>
      <div className="family-picker" role="radiogroup" aria-label="Show" style={{ '--of': choices.length, '--at': choices.indexOf(picked) } as CSSProperties}>
        {choices.map((f) => {
          const kind = f === 'main' ? main : f;
          return (
            <button key={f} type="button" role="radio" aria-checked={picked === f} aria-label={f === 'all' ? 'All events' : kind === 'sky' ? 'Moon and sky' : SHORT[kind]} className={kind} onClick={() => setFamily(f)}>
              <Icon name={GLYPH[kind]} size={22} /><span>{SHORT[kind]}</span>
            </button>
          );
        })}
      </div>

      {!phone && next && (
        <button type="button" className="next-up" style={{ '--own': colorOf(next) } as CSSProperties} onClick={() => onDay(next.date)}>
          <span className="min-w-0 flex-1">
            <small>Next up</small>
            <strong>{next.event?.emoji} {next.name}</strong>
            <span><Written date={next.date} parts={{ weekday: 'long', day: 'numeric', month: 'long' }} beside />{next.event?.time && ` at ${clockText(next.event.time)}`}</span>
          </span>
          <span className="next-moon"><Night date={next.date} settings={settings} size={60} /><b>{away(next.date)}</b></span>
        </button>
      )}

      {stones && <MarbleYear months={shown.filter((m) => m.list.length).map(({ span, list }) => ({ key: `${span.first.getTime()}`, title: <MonthTitle span={span} settings={settings} />, list }))} next={first} today={today} settings={settings} onDay={onDay}
        tell={(o) => ({ ...told(o), number: number(o.date), language, under: under(o.date, settings), away: away(o.date) })} />}
      {phone && !stones && <Year months={shown.map(({ span, list }) => ({ key: `${span.first.getTime()}`, title: <MonthTitle span={span} settings={settings} />, items: list.filter((o) => o !== first).map(line) })).filter((m) => m.items.length)} left={left}
        next={first && { ...line(first), detail: strung([main === 'gregorian' ? first.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }) : <Written key="date" date={first.date} parts={{ weekday: 'long', day: 'numeric', month: 'long' }} beside />, first.event?.time && clockText(first.event.time), first.event?.holiday && 'day off'], ', ') }} />}
      {!phone && shown.map(({ span, list }) => {
        const big = list.filter((o) => !o.regular), regular = list.filter((o) => o.regular);
        if (!list.length) return null;
        return (
          <section key={span.first.getTime()} className="event-month" style={{ '--hue': MONTH_INK[span.last.getMonth()] } as CSSProperties}>
            <MonthTitle span={span} settings={settings} />
            {big.length > 0 && (
              <div className="settings-list">
                {big.map((o, i) => {
                  // A long name's second one, in brackets, goes to the line under it.
                  const { name, detail } = told(o), past = dayNumber(o.date) < dayNumber(today);
                  return (
                    <button key={`${toISODateString(o.date)}${o.family}${o.event?.id ?? o.name}`} type="button" className={`occasion ${kindOf(o)} tone-${toneAt(big, i)} ${past ? 'past' : ''}`} style={{ '--own': colorOf(o) } as CSSProperties} onClick={() => onDay(o.date)}>
                      <span className="date-block">{block(o.date)}</span>
                      {<Night date={o.date} settings={settings} size={30} />}
                      <span className="min-w-0 flex-1"><span>{o.event?.emoji && <><i className="emoji">{o.event.emoji}</i> </>}{name}</span>{detail && <small>{detail}</small>}</span>
                      <small className="away">{away(o.date)}</small>
                    </button>
                  );
                })}
              </div>
            )}
            {regular.length > 0 && (
              <div className="lesser-days">
                {big.length > 0 && <h4>Also this month</h4>}
                <ul>
                  {regular.map((o) => {
                    const n = dayNumber(o.date) - dayNumber(today);
                    return (
                      <li key={`${toISODateString(o.date)}${o.event?.id ?? o.name}`}>
                        <button type="button" className={n < 0 ? 'past' : ''} style={{ '--own': colorOf(o) } as CSSProperties} onClick={() => onDay(o.date)}>
                          <b>{main === 'gregorian' ? o.date.getDate() : <>{inLetters(number(o.date), language)} · {small(o.date)}</>}</b>
                          <span>{o.name.replace('–', '\u2060–\u2060')}{n === 0 && <em>Today</em>}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </section>
        );
      })}
      {picked === 'yours' && ready >= MONTHS && !next && <p className="quiet p-1">Nothing of yours in the next 12 months.</p>}
      <p className="quiet px-1 mt-4">Islamic dates are calculated for {settings.userLocation.name}; your local announcement decides. Festival dates can differ by a day between regions.</p>

      <section>
        <h3>My trackers</h3>
        <div className="settings-card"><Trackers today={today} /></div>
      </section>

      <section>
        <div className="card-head"><h3>All your events</h3><button type="button" className="add-event" onClick={onHolidays}>My holidays</button></div>
        {all.length === 0 ? <p className="quiet px-1">You have not added any yet</p> : (
          <div className="settings-list">
            {[...all].sort((a, b) => a.date.localeCompare(b.date)).map((e) => (
              <button key={e.id} type="button" onClick={() => onEdit(e)}>
                <i className="mark" style={{ background: e.color || 'var(--gold-primary)' }} />
                <span className="min-w-0 flex-1"><span>{e.emoji} {e.title}</span><small>{e.holiday && 'Holiday. '}{e.google ? `${e.google.again === 'other' ? 'Repeats' : REPEATS[e.google.again ?? 'none']}, ${e.google.name}, ${e.google.again ? 'next' : 'on'} ` : `${REPEATS[e.recurring]}, from `}<Written date={parseISODateString(e.date)} parts={{ day: 'numeric', month: 'short', year: 'numeric' }} beside /></small></span>
                <small>Edit</small>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/** The moon on the evening of a date. */
const Night = memo(function Night({ date, settings, size }: { date: Date; settings: Settings; size: number }) {
  const moon = getMoonPhase(date, settings.userLocation);
  return <span title={`${moon.name}, ${moon.illumination}% lit`}><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={size} south={settings.userLocation.latitude < 0} /></span>;
});

function MonthTitle({ span, settings }: { span: MonthSpan; settings: Settings }) {
  const main = settings.primaryCalendar, { language } = settings[`${main}Settings`], title = spanTitle(span, main, language, 'full', settings);
  const day = (d: Date) => d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
  return <h3><b className={language}>{title.months}</b> <span className={language}>{title.year}</span>{main !== 'gregorian' && settings.enabledCalendars.includes('gregorian') && <small>{day(span.first)} to {day(span.last)}</small>}</h3>;
}
