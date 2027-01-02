import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useSettings } from '../context/SettingsContext';
import { Written } from '../designs/Written';
import { dayNumber } from '../utils/hijriCalendar';
import { monthGrid, pakshaName, parseISODateString, shiftMonth, spanTitle, toISODateString } from '../utils/monthView';
import { dayIn, languageOf, spoken, weekdayLanguage, weekdayName, yearIn } from '../utils/written';
import { MonthPicker } from './Calendar/MonthPicker';
import { Icon } from './ui';

const WHOLE = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' } as const;

/** A date field in the main calendar, where the Gregorian one is hidden: a tap opens a month of that calendar. */
export function OwnWhen({ value, words, label = 'Date', id, onValue }: { value: string; words?: ReactNode; label?: string; id?: string; onValue: (v: string) => void }) {
  const { settings } = useSettings(), [open, setOpen] = useState(false), button = useRef<HTMLButtonElement>(null), d = value ? parseISODateString(value) : null;
  // The year is told where it is not the one that runs now.
  const year = d && yearIn(d, settings) !== yearIn(new Date(), settings) ? 'numeric' as const : undefined;
  const close = () => { setOpen(false); button.current?.focus({ preventScroll: true }); };
  return (
    <>
      <button ref={button} id={id} type="button" className={`field when-field own-when ${d ? '' : 'empty'}`} aria-haspopup="dialog" aria-label={d ? `${label}: ${spoken(d, settings, WHOLE)}` : `${label}: choose a date`} onClick={() => setOpen(true)}>
        <span>{!d ? 'Choose a date' : words ?? <Written date={d} parts={{ weekday: 'short', day: 'numeric', month: 'long', year }} />}</span>
      </button>
      {open && <DatePicker value={value} onPick={(v) => { onValue(v); close(); }} onClose={close} />}
    </>
  );
}

/** One month of the main calendar to pick a day from. Every cell is one real day, so a tithi that lasts over two days stands on both. */
function DatePicker({ value, onPick, onClose }: { value: string; onPick: (v: string) => void; onClose: () => void }) {
  const { settings } = useSettings(), main = settings.primaryCalendar, language = languageOf(settings), today = new Date(), now = toISODateString(today);
  const [anchor, setAnchor] = useState(() => (value ? parseISODateString(value) : new Date())), [far, setFar] = useState(false), chosen = useRef<HTMLButtonElement>(null);
  const { first, last, days } = useMemo(() => monthGrid(anchor, main, settings.firstDayOfWeek, [], settings), [anchor, main, settings]);
  const title = useMemo(() => spanTitle({ first, last }, main, language, 'full', settings), [first, last, main, language, settings]);
  useEffect(() => { chosen.current?.focus({ preventScroll: true }); }, []);
  const turn = (by: 1 | -1) => setAnchor(shiftMonth(anchor, main, by, settings)), back = far ? () => setFar(false) : onClose;
  return createPortal(
    <>
      {/* The phone's Back presses this, and so closes what lies on top before the form under it. */}
      <button type="button" hidden data-ask-close className="over-form" onClick={back} />
      {far ? <MonthPicker settings={settings} basis={settings} span={{ first, last }} start={main} onPick={setAnchor} onClose={back} /> : (
        <div className="modal-overlay" onClick={onClose} onKeyDown={(e) => e.key === 'Escape' && onClose()}>
          <div className="month-picker date-picker" role="dialog" aria-modal="true" aria-label="Choose a date" onClick={(e) => e.stopPropagation()}>
            <div className="picker-head"><h3>Choose a date</h3><button type="button" className="round" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button></div>
            <div className="picker-year">
              <button type="button" className="round" onClick={() => turn(-1)} aria-label="Previous month"><Icon name="back" /></button>
              <button type="button" className="year-open" onClick={() => setFar(true)} aria-label={`${title.months} ${title.year}, choose another month or year`}>
                <b><span className={language}>{title.months}</span><Icon name="open" size={16} /></b><small className={language}>{title.year}</small>
              </button>
              <button type="button" className="round" onClick={() => turn(1)} aria-label="Next month"><Icon name="next" /></button>
            </div>
            <div className="date-grid">
              {Array.from({ length: 7 }, (_, i) => <small key={i} className={weekdayLanguage(settings)} aria-hidden>{weekdayName((settings.firstDayOfWeek + i) % 7, 'short', settings)}</small>)}
              {days.map((d, i) => {
                if (!d.isCurrentMonth) return <span key={i} />;
                const iso = toISODateString(d.date), on = iso === value, { paksha } = d.panchang.tithi;
                // The numbers of a lunar month begin again at its second half, so each half is named where it begins.
                const half = main === 'panchang' && (dayNumber(d.date) === dayNumber(first) || days[i - 1].panchang.tithi.paksha !== paksha);
                return (
                  <button key={i} ref={on ? chosen : undefined} type="button" className={`${on ? 'on' : ''} ${iso === now ? 'now' : ''}`} aria-pressed={on} aria-label={`${spoken(d.date, settings, WHOLE)}${iso === now ? ', today' : ''}`} onClick={() => onPick(iso)}>
                    <b className={language}>{dayIn(d.date, settings)}</b>{half && <small className={language}>{pakshaName(paksha, language)}</small>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>, document.querySelector('.phone-app') ?? document.body);
}
