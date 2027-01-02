import { Fragment } from 'react';
import type { CalendarType, DayData, Settings } from '../../types';
import { addDays } from '../../utils/hijriCalendar';
import { clock, dateAt, dayStart, riseSet } from '../../utils/astro';
import { hijriOf, monthNameOf, pakshaName, type Basis } from '../../utils/monthView';
import { convertNumber, numeralsOf } from '../../utils/numberSystems';
import { tithisBetween } from '../../utils/panchangCalculator';
import { CALENDAR_LABEL } from '../../utils/labels';
import { dayOfMoment } from '../../utils/ownDay';
import { Said } from '../../designs/DayWords';

interface Piece { from: number; to: number; number: string }

const WHY: Record<CalendarType, string> = {
  gregorian: 'Always at midnight.',
  hijri: 'The Islamic day starts at sunset, so this time follows the sun.',
  panchang: 'The Hindu date follows the moon. Every hour the moon moves a little further from the sun in the sky. Each time the gap grows by one thirtieth of a circle, a new date starts. That takes 19 to 26 hours, so the time is different every day.',
};

/**
 * One day of the main calendar, with a bar for each calendar and one line through all of them
 * wherever another calendar moves to its next date.
 */
export function DayTimeline({ day, settings, basis, calendars }: { day: DayData; settings: Settings; basis: Basis; calendars: CalendarType[] }) {
  const place = basis.userLocation, main = calendars.includes(settings.primaryCalendar) ? settings.primaryCalendar : calendars[0];
  const midnight = (n: number) => dayStart(addDays(day.date, n), place);
  const dusk = (n: number) => riseSet(addDays(day.date, n), place).sunset ?? midnight(n + 1);
  const dawn = (n: number) => riseSet(addDays(day.date, n), place).sunrise ?? midnight(n);
  const [from, to] = main === 'hijri' ? [dusk(-1), dusk(0)] : main === 'panchang' ? [dawn(0), dawn(1)] : [midnight(0), midnight(1)];
  const at = (ms: number) => Math.min(100, Math.max(0, ((ms - from) / (to - from)) * 100));
  const digits = (c: CalendarType, n: number) => convertNumber(n, numeralsOf(settings[`${c}Settings`].language));
  const dated = (ms: number) => <Said of={dayOfMoment(dateAt(ms, place), settings, { weekday: 'short', day: 'numeric', month: 'short' }, 'long')} />;

  const rows = [main, ...calendars.filter((c) => c !== main)].map((calendar) => {
    const every: Piece[] = calendar === 'panchang'
      ? tithisBetween(from, to + 1).map((t) => ({ from: t.from, to: t.to, number: digits(calendar, t.number) }))
      : [-1, 0, 1, 2].map((n) => (calendar === 'hijri'
        ? { from: dusk(n - 1), to: dusk(n), number: digits(calendar, hijriOf(addDays(day.date, n), basis).day) }
        : { from: midnight(n), to: midnight(n + 1), number: digits(calendar, addDays(day.date, n).getDate()) }));
    const pieces = every.filter((p) => p.to > from + 60_000 && p.from < to - 60_000);
    const turns = pieces.slice(1).map((p) => p.from), last = pieces[pieces.length - 1];
    const next = turns[0] ?? last.to, after = every.find((p) => Math.abs(p.from - next) < 60_000);
    return { calendar, pieces, turns, next, was: pieces[0].number, will: after?.number };
  });
  const lines = rows.flatMap((r) => r.turns.map((ms) => ({ ms, calendar: r.calendar }))).sort((a, b) => a.ms - b.ms);
  const ends = main === 'hijri' ? ['Sunset', 'Next sunset'] : main === 'panchang' ? ['Sunrise', 'Next sunrise'] : ['Midnight', 'Midnight'];

  return (
    <section className="details-card">
      <h4>When does the date change?</h4>
      <p className="quiet">The bars show one {CALENDAR_LABEL[main]} day. Each line marks the moment another calendar moves to its next date.</p>
      <div className="turns">
        <div className="turns-scale">
          <span>{ends[0]}<b>{clock(from, place)}</b><small>{dated(from)}</small></span>
          <span>{ends[1]}<b>{clock(to, place)}</b><small>{dated(to)}</small></span>
        </div>
        <div className="turns-stage" style={{ paddingTop: lines.length * 28 + 4 }}>
          {rows.map((row) => {
            const { language } = settings[`${row.calendar}Settings`];
            return (
              <Fragment key={row.calendar}>
              <span className={`turn-name ${row.calendar}`}>{CALENDAR_LABEL[row.calendar]}</span>
              <div className={`turn-bar ${row.calendar}`}>
                {row.pieces.map((p, i) => (
                  <span key={p.from} className={i % 2 ? 'next' : ''} style={{ left: `${at(p.from)}%`, width: `${at(p.to) - at(p.from)}%` }}>
                    {at(p.to) - at(p.from) > 7 && <b className={language}>{p.number}</b>}
                  </span>
                ))}
              </div>
              </Fragment>
            );
          })}
          {lines.map(({ ms, calendar }, i) => {
            const x = at(ms);
            return (
              <div key={`${calendar}${ms}`} className={`turn-line ${calendar}`} style={{ left: `${x}%`, top: i * 28 }}>
                <b style={{ transform: `translateX(-${x < 18 ? 8 : x > 82 ? 92 : 50}%)` }}>{clock(ms, place)}</b>
              </div>
            );
          })}
        </div>
        <ul className="turn-list">
          {rows.map((row) => {
            const { language } = settings[`${row.calendar}Settings`];
            return (
              <li key={row.calendar} className={row.calendar}>
                <p>
                  <b>{CALENDAR_LABEL[row.calendar]}</b> <span className={language}>{monthNameOf(day, row.calendar, language)}{row.calendar === 'panchang' && ` ${pakshaName(day.panchang.tithi.paksha, language)}`}</span>
                </p>
                <p className="turn-when"><span className={language}>{row.was}</span>{row.will &&  <> to <span className={language}>{row.will}</span></>} at {clock(row.next, place)}, {dated(row.next)}</p>
                {row.turns[1] !== undefined && <p className="turn-when">and again at {clock(row.turns[1], place)}, {dated(row.turns[1])}</p>}
                <small>{WHY[row.calendar]}</small>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
