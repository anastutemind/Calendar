import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CalendarType, LanguageOption, Settings } from '../../types';
import { findMonth, hijriOf, panchangOf, yearOf, type Basis, type MonthSpan } from '../../utils/monthView';
import { convertNumber, monthName, numeralsOf } from '../../utils/numberSystems';
import { CALENDAR_LABEL } from '../../utils/labels';
import { Icon } from '../ui';

const ERA = { gregorian: 'CE', hijri: 'AH', panchang: 'Vikram Samvat' };

/** How far the list of years reaches either way from the one it opens at. Years further off can be typed. */
const REACH = 200;
const LAST = 9999;
/** The earliest year each calendar can be opened at here. */
const FIRST = { gregorian: 100, hijri: 1, panchang: 157 };
/** Urdu and Arabic run from the right: the first month, the earlier years and the way back all start there. */
const flow = (language: LanguageOption) => (language === 'urdu' || language === 'arabic' ? 'rtl' : 'ltr');
const within = (year: number, c: CalendarType) => Math.min(LAST, Math.max(FIRST[c], year));

/** Every year near the chosen one, four to a row, opened at that year. */
function YearList({ language, year, now, least, say, onPick }: { language: LanguageOption; year: number; now: number; least: number; say: (y: number) => string; onPick: (y: number) => void }) {
  const list = useRef<HTMLDivElement>(null), [middle] = useState(year), [typed, setTyped] = useState('');
  // Rows begin at round numbers, so the years keep their columns wherever the list opens.
  const first = Math.max(least, middle - REACH - ((middle - REACH) % 4)), last = Math.min(LAST, middle + REACH);
  const far = Number(typed), good = Number.isInteger(far) && far >= least && far <= LAST;
  useLayoutEffect(() => {
    const box = list.current, on = box?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (box && on) box.scrollTop = on.offsetTop - (box.clientHeight - on.offsetHeight) / 2;
  }, [year]);
  return (
    <>
      <div ref={list} className={`year-list ${language}`} dir={flow(language)} role="group" aria-label="Years">
        {Array.from({ length: last - first + 1 }, (_, i) => first + i).map((y) => (
          <button key={y} type="button" aria-pressed={y === year} aria-label={`${y}${y === now ? ', this year' : ''}`} className={`${y === year ? 'on' : ''} ${y === now ? 'now' : ''}`} onClick={() => onPick(y)}>{say(y)}</button>
        ))}
      </div>
      <form className="year-typed" onSubmit={(e) => { e.preventDefault(); if (good) onPick(far); }}>
        <input type="number" inputMode="numeric" value={typed} placeholder="Or type a year" aria-label="Type a year" onChange={(e) => setTyped(e.target.value)} className="field" />
        <button type="submit" className="today-button" disabled={!good}>Show</button>
      </form>
    </>
  );
}

/** Jump to any month and year of any calendar in use, opened at the one asked for. Months are numbered in the calendar's own order. */
export function MonthPicker({ settings, basis, span, start, onPick, onClose }: {
  settings: Settings; basis: Basis; span: MonthSpan; start?: CalendarType; onPick: (d: Date, calendar: CalendarType) => void; onClose: () => void;
}) {
  const [main, setMain] = useState<CalendarType>(start ?? settings.primaryCalendar), language = settings[`${main}Settings`].language;
  const choices = (['gregorian', 'hijri', 'panchang'] as const).filter((c) => c === settings.primaryCalendar || settings.enabledCalendars.includes(c));
  const monthOf = (d: Date) => (main === 'gregorian' ? d.getMonth() + 1 : main === 'hijri' ? hijriOf(d, basis).month : panchangOf(d, basis).masa.month);
  const shown = { year: yearOf(span.last, main, basis), month: monthOf(span.last) };
  const today = new Date(), now = { year: yearOf(today, main, basis), month: monthOf(today) };
  const [year, setYear] = useState(shown.year), [listing, setListing] = useState(false);
  const say = (y: number) => convertNumber(y, numeralsOf(language));
  /** The other calendar opens at the same time in history, not at the same number. */
  const turnTo = (c: CalendarType) => {
    if (c === main) return;
    setYear(within(yearOf(year === shown.year ? span.last : findMonth(main, year, shown.month, basis), c, basis), c));
    setMain(c);
  };
  const starts = useMemo(() => Array.from({ length: 12 }, (_, i) => findMonth(main, year, i + 1, basis)), [main, year, basis]);
  const pick = (d: Date) => { onPick(d, main); onClose(); };
  return (
    <div className="modal-overlay" onClick={onClose} onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="month-picker" role="dialog" aria-label="Choose a month" onClick={(e) => e.stopPropagation()}>
        <div className="picker-head">
          <h3>{listing ? 'Choose a year' : 'Choose a month'}</h3>
          <button type="button" className="round" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        </div>
        {choices.length > 1 && (
          <div className="picker-calendars" role="radiogroup" aria-label="Calendar">
            {choices.map((c) => <button key={c} type="button" role="radio" aria-checked={c === main} className={c} onClick={() => turnTo(c)}>{CALENDAR_LABEL[c]}</button>)}
          </div>
        )}
        <div className="picker-year" dir={flow(language)}>
          <button type="button" className="round" disabled={year <= FIRST[main]} onClick={() => setYear(year - 1)} aria-label="Previous year"><Icon name={flow(language) === 'rtl' ? 'next' : 'back'} /></button>
          <button type="button" className="year-open" aria-expanded={listing} aria-label={`Year ${year}, choose another`} onClick={() => setListing(!listing)}>
            <b><span className={language}>{say(year)}</span><Icon name="open" size={16} /></b>
            <small>{CALENDAR_LABEL[main]}, {ERA[main]}</small>
          </button>
          <button type="button" className="round" disabled={year >= LAST} onClick={() => setYear(year + 1)} aria-label="Next year"><Icon name={flow(language) === 'rtl' ? 'back' : 'next'} /></button>
        </div>
        {listing ? <YearList key={main} language={language} least={FIRST[main]} year={year} now={now.year} say={say} onPick={(y) => { setYear(y); setListing(false); }} /> : <div className="picker-grid" dir={flow(language)}>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => {
            const on = year === shown.year && m === shown.month, current = year === now.year && m === now.month;
            return (
              <button key={m} type="button" aria-pressed={on} className={`month-choice ${on ? 'on' : ''} ${current ? 'now' : ''}`} onClick={() => pick(starts[m - 1])}>
                <small><i className={language}>{convertNumber(m, numeralsOf(language))}</i>{current && <em>Now</em>}</small>
                <span className={language}>{monthName(main, m, language)}</span>
                {main !== 'gregorian' && <small>{starts[m - 1]?.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</small>}
              </button>
            );
          })}
        </div>}
        <button type="button" className="main-button w-full mt-3" onClick={() => pick(today)}>Go to this month</button>
      </div>
    </div>
  );
}
