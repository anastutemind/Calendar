import { useMemo, useState } from 'react';
import type { Settings } from '../../types';
import { findMonth, hijriOf, panchangOf, yearOf, type Basis, type MonthSpan } from '../../utils/monthView';
import { convertNumber, monthName, numeralsOf } from '../../utils/numberSystems';
import { CALENDAR_LABEL } from '../../utils/labels';
import { Icon } from '../ui';

const ERA = { gregorian: 'CE', hijri: 'AH', panchang: 'Vikram Samvat' };

/** Jump to any month and year of the leading calendar. Months are numbered in the calendar's own order. */
export function MonthPicker({ settings, basis, span, onPick, onClose }: {
  settings: Settings; basis: Basis; span: MonthSpan; onPick: (d: Date) => void; onClose: () => void;
}) {
  const main = settings.primaryCalendar, language = settings[`${main}Settings`].language;
  const monthOf = (d: Date) => (main === 'gregorian' ? d.getMonth() + 1 : main === 'hijri' ? hijriOf(d, basis).month : panchangOf(d, basis).masa.month);
  const shown = { year: yearOf(span.last, main, basis), month: monthOf(span.last) };
  const today = new Date(), now = { year: yearOf(today, main, basis), month: monthOf(today) };
  const [year, setYear] = useState(shown.year);
  const good = Number.isInteger(year) && year >= 1 && year <= 9999;
  const starts = useMemo(() => (good ? Array.from({ length: 12 }, (_, i) => findMonth(main, year, i + 1, basis)) : []), [good, main, year, basis]);
  const pick = (d: Date) => { onPick(d); onClose(); };
  return (
    <div className="modal-overlay" onClick={onClose} onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="month-picker" role="dialog" aria-label="Choose a month" onClick={(e) => e.stopPropagation()}>
        <div className="picker-head">
          <h3>Choose a month</h3>
          <button type="button" className="round" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        </div>
        <div className="picker-year">
          <button type="button" className="round" onClick={() => setYear(year - 1)} aria-label="Previous year"><Icon name="back" /></button>
          <label>
            <input type="number" inputMode="numeric" value={year} aria-label="Year" onChange={(e) => setYear(Number(e.target.value))} className="year-input" />
            <small>{CALENDAR_LABEL[main]}, {ERA[main]}</small>
          </label>
          <button type="button" className="round" onClick={() => setYear(year + 1)} aria-label="Next year"><Icon name="next" /></button>
        </div>
        <div className="picker-grid">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => {
            const on = year === shown.year && m === shown.month, current = year === now.year && m === now.month;
            return (
              <button key={m} type="button" disabled={!good} aria-pressed={on} className={`month-choice ${on ? 'on' : ''} ${current ? 'now' : ''}`} onClick={() => pick(starts[m - 1])}>
                <small>{convertNumber(m, numeralsOf(language))}{current && <em>Now</em>}</small>
                <span className={language}>{monthName(main, m, language)}</span>
                {main !== 'gregorian' && <small>{starts[m - 1]?.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: '2-digit' })}</small>}
              </button>
            );
          })}
        </div>
        <button type="button" className="main-button w-full mt-3" onClick={() => pick(today)}>Go to this month</button>
      </div>
    </div>
  );
}
