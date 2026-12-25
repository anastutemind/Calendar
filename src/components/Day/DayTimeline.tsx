import type { CalendarType, DayData, Settings } from '../../types';
import { addDays } from '../../utils/hijriCalendar';
import { clock, dayStart, riseSet } from '../../utils/astro';
import { dayNumberOf, hijriOf, monthNameOf, pakshaName, type Basis } from '../../utils/monthView';
import { convertNumber, numeralsOf } from '../../utils/numberSystems';
import { tithisBetween } from '../../utils/panchangCalculator';
import { CALENDAR_LABEL } from '../../utils/labels';

interface Piece { from: number; to: number; number: string }

/**
 * One day, drawn as one bar for each calendar. The bar changes shade where that calendar
 * moves to its next date: at midnight, at sunset, or when the moon has moved on far enough.
 */
export function DayTimeline({ day, settings, basis, calendars }: { day: DayData; settings: Settings; basis: Basis; calendars: CalendarType[] }) {
  const place = basis.userLocation;
  const from = dayStart(day.date, place), to = dayStart(addDays(day.date, 1), place);
  const { sunrise, sunset } = riseSet(day.date, place);
  const at = (ms: number) => Math.min(100, Math.max(0, ((ms - from) / (to - from)) * 100));

  const rows = calendars.map((calendar): { calendar: CalendarType; word: string; when: string; pieces: Piece[] } => {
    const { language } = settings[`${calendar}Settings`], word = monthNameOf(day, calendar, language);
    if (calendar === 'gregorian') return { calendar, word, when: 'New date at midnight', pieces: [{ from, to, number: dayNumberOf(day, calendar, language) }] };
    if (calendar === 'hijri') {
      const next = { ...day, hijri: hijriOf(addDays(day.date, 1), basis) }, turn = sunset ?? to;
      return { calendar, word, when: sunset ? `New date at sunset, ${clock(sunset, place)}` : 'The sun does not set here today, so it changes at midnight', pieces: [
        { from, to: turn, number: dayNumberOf(day, calendar, language) }, { from: turn, to, number: dayNumberOf(next, calendar, language) },
      ] };
    }
    const spans = tithisBetween(from, to).filter((t) => t.to > from && t.from < to), turns = spans.slice(1).map((t) => clock(t.from, place));
    return {
      calendar, word: `${word} ${pakshaName(day.panchang.tithi.paksha, language)}`,
      when: turns.length ? `New date when the moon moves on, ${turns.join(' and ')}` : 'No new date today: the moon is still on its way',
      pieces: spans.map((t) => ({ from: t.from, to: t.to, number: convertNumber(t.number, numeralsOf(language)) })),
    };
  });

  return (
    <section className="details-card">
      <h4>When does the date change?</h4>
      <p className="quiet">This is one day. Each calendar moves to its next date at a different time.</p>
      <div className="turns">
        <div className="turns-scale" aria-hidden>
          <span style={{ left: 0 }}>Midnight</span>
          {sunrise && <span style={{ left: `${at(sunrise)}%` }}>Sunrise</span>}
          {sunset && <span style={{ left: `${at(sunset)}%` }}>Sunset</span>}
          <span style={{ left: '100%' }}>Midnight</span>
        </div>
        <div className="turns-sky" aria-hidden style={{ background: sunrise && sunset ? `linear-gradient(90deg, var(--sky-night) ${at(sunrise) - 6}%, var(--sky-dawn) ${at(sunrise)}%, var(--sky-day) ${at(sunrise) + 8}%, var(--sky-day) ${at(sunset) - 8}%, var(--sky-dusk) ${at(sunset)}%, var(--sky-night) ${at(sunset) + 6}%)` : 'var(--sky-day)' }} />
        {rows.map((row) => {
          const { language } = settings[`${row.calendar}Settings`];
          return (
            <div key={row.calendar} className={`turn ${row.calendar}`}>
              <p><b>{CALENDAR_LABEL[row.calendar]}</b> <span className={language}>{row.word}</span></p>
              <div className="turn-bar">
                {row.pieces.map((p, i) => (
                  <span key={p.from} className={i % 2 ? 'next' : ''} style={{ left: `${at(p.from)}%`, width: `${at(p.to) - at(p.from)}%` }}>
                    {at(p.to) - at(p.from) > 7 && <b className={language}>{p.number}</b>}
                  </span>
                ))}
              </div>
              <small>{row.when}</small>
            </div>
          );
        })}
      </div>
    </section>
  );
}
