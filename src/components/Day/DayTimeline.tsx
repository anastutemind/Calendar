import type { CalendarType, DayData } from '../../types';
import { addDays } from '../../utils/hijriCalendar';
import { clock, dayStart, riseSet } from '../../utils/astro';
import { hijriOf, monthNameOf, pakshaName, dayNumberOf, type Basis } from '../../utils/monthView';
import { convertNumber, numeralsOf } from '../../utils/numberSystems';
import { tithisBetween } from '../../utils/panchangCalculator';
import type { Settings } from '../../types';

interface Piece { from: number; to: number; label: string }

/**
 * The three calendars change date at different moments: midnight, sunset, and whenever
 * the moon has moved another twelve degrees. Drawn on one 24-hour line, it is plain why
 * their dates never quite match.
 */
export function DayTimeline({ day, settings, basis, calendars }: { day: DayData; settings: Settings; basis: Basis; calendars: CalendarType[] }) {
  const place = basis.userLocation;
  const from = dayStart(day.date, place), to = dayStart(addDays(day.date, 1), place);
  const { sunrise, sunset } = riseSet(day.date, place);
  const at = (ms: number) => Math.min(100, Math.max(0, ((ms - from) / (to - from)) * 100));

  const rows: { calendar: CalendarType; note: string; pieces: Piece[] }[] = [];
  if (calendars.includes('gregorian')) {
    const s = settings.gregorianSettings;
    rows.push({ calendar: 'gregorian', note: 'changes at midnight', pieces: [{ from, to, label: `${dayNumberOf(day, 'gregorian', s.language)} ${monthNameOf(day, 'gregorian', s.language)}` }] });
  }
  if (calendars.includes('hijri')) {
    const { language } = settings.hijriSettings, next = hijriOf(addDays(day.date, 1), basis), turn = sunset ?? to;
    const name = (d: DayData) => `${dayNumberOf(d, 'hijri', language)} ${monthNameOf(d, 'hijri', language)}`;
    rows.push({ calendar: 'hijri', note: 'changes at sunset', pieces: [
      { from, to: turn, label: name(day) }, { from: turn, to, label: name({ ...day, hijri: next }) },
    ] });
  }
  if (calendars.includes('panchang')) {
    const { language } = settings.panchangSettings;
    rows.push({ calendar: 'panchang', note: 'changes with the moon', pieces: tithisBetween(from, to).map((t) => ({
      from: t.from, to: t.to, label: `${pakshaName(t.paksha, language)} ${convertNumber(t.number, numeralsOf(language))}`,
    })) });
  }

  return (
    <section className="details-card">
      <h4>How the dates line up</h4>
      <div className="timeline">
        <div className="timeline-sky" aria-hidden style={{ background: sunrise && sunset ? `linear-gradient(90deg, var(--sky-night) ${at(sunrise) - 6}%, var(--sky-dawn) ${at(sunrise)}%, var(--sky-day) ${at(sunrise) + 7}%, var(--sky-day) ${at(sunset) - 7}%, var(--sky-dusk) ${at(sunset)}%, var(--sky-night) ${at(sunset) + 6}%)` : 'var(--sky-day)' }}>
          {sunrise && <span style={{ left: `${at(sunrise)}%` }}>{clock(sunrise, place, true)}</span>}
          {sunset && <span style={{ left: `${at(sunset)}%` }}>{clock(sunset, place, true)}</span>}
        </div>
        {rows.map((row) => (
          <div key={row.calendar}>
            <div className="timeline-row">
              {row.pieces.filter((p) => p.to > from && p.from < to).map((p) => (
                <span key={p.from} className={`timeline-piece ${row.calendar}`} title={`${p.label}: ${clock(p.from, place)} to ${clock(p.to, place)}`}
                  style={{ left: `${at(p.from)}%`, width: `calc(${at(p.to) - at(p.from)}% - 2px)` }}>
                  {at(p.to) - at(p.from) > 14 && <span className={settings[`${row.calendar}Settings`].language}>{p.label}</span>}
                </span>
              ))}
            </div>
            <p className={`timeline-note ${row.calendar}`}>{row.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
