import { useState } from 'react';
import type { CalendarType, Settings } from '../../types';
import type { Basis, MonthSpan } from '../../utils/monthView';
import { findMonth, hijriOf, panchangOf, spanTitle, yearOf } from '../../utils/monthView';
import { CALENDAR_LABEL } from '../../utils/labels';
import { Icon } from '../ui';
import { fontWeightMap, monthName } from '../../utils/numberSystems';

export function Chevron({ back = false }: { back?: boolean }) {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={back ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

/** Jump to any month and year of the leading calendar. */
export function MonthPicker({ settings, basis, span, onPick, onClose }: {
  settings: Settings; basis: Basis; span: MonthSpan; onPick: (d: Date) => void; onClose: () => void;
}) {
  const main = settings.primaryCalendar, language = settings[`${main}Settings`].language;
  const shown = yearOf(span.last, main, basis);
  const [year, setYear] = useState(shown);
  const now = main === 'gregorian' ? span.first.getMonth() + 1 : main === 'hijri' ? hijriOf(span.first, basis).month : panchangOf(span.last, basis).masa.month;
  return (
    <div className="modal-overlay" onClick={onClose} onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="month-picker" role="dialog" aria-label="Choose a month" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3 mb-4">
          <button className="nav-button" onClick={() => setYear(year - 1)} aria-label="Previous year"><Chevron back /></button>
          <label className="text-center">
            <span className="block text-xs text-[var(--text-muted)]">{main === 'panchang' ? 'Vikram Samvat' : `${CALENDAR_LABEL[main]} year`}</span>
            <input autoFocus type="number" value={year} aria-label="Year" onChange={(e) => setYear(Number(e.target.value))} className="year-input" />
          </label>
          <button className="nav-button" onClick={() => setYear(year + 1)} aria-label="Next year"><Chevron /></button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
            <button key={m} disabled={year < 1 || year > 9999}
              className={`month-choice ${language} ${m === now && year === shown ? 'on' : ''}`}
              onClick={() => { onPick(findMonth(main, year, m, basis)); onClose(); }}>
              {monthName(main, m, language)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

interface MonthHeaderProps {
  settings: Settings;
  basis: Basis;
  span: MonthSpan;
  hasToday: boolean;
  onGo: (by: 1 | -1) => void;
  onJump: (d: Date) => void;
  onToday: () => void;
  onLead: (c: CalendarType) => void;
  onCalendars: () => void;
}

export function MonthHeader({ settings, basis, span, hasToday, onGo, onJump, onToday, onLead, onCalendars }: MonthHeaderProps) {
  const [picking, setPicking] = useState(false);
  const main = settings.primaryCalendar, own = settings[`${main}Settings`];
  const title = spanTitle(span, main, own.language, own.headerFormat, basis);
  const others = settings.enabledCalendars.filter((c) => c !== main);
  return (
    <div className="month-header">
      <button onClick={() => onGo(-1)} className="nav-button" aria-label="Previous month"><Chevron back /></button>
      <div className="min-w-0 flex-1 text-center">
        <button className={`month-title ${own.language}`} onClick={() => setPicking(true)} title="Choose a month" style={{
          fontSize: settings.headerTypography.fontSize, fontWeight: fontWeightMap[settings.headerTypography.fontWeight],
        }}>
          {title.months} <span className="month-year">{title.year}</span>
        </button>
        <div className="flex flex-wrap justify-center gap-2 mt-2">
            {others.map((c) => {
              const s = settings[`${c}Settings`], t = spanTitle(span, c, s.language, s.headerFormat, basis);
              return (
                <button key={c} onClick={() => onLead(c)} className={`calendar-tag ${c}`} title={`Make ${CALENDAR_LABEL[c]} the main calendar`}>
                  <span className={s.language}>{t.months} {t.year}</span>
                  <svg className="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V5m0 0L3.5 8.5M7 5l3.5 3.5M17 8v11m0 0l3.5-3.5M17 19l-3.5-3.5" />
                  </svg>
                </button>
              );
            })}
          <button type="button" onClick={onCalendars} className="calendars-button no-print"><Icon name="calendars" size={16} />Calendars</button>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onToday} className={`today-button ${hasToday ? 'here' : ''}`}>Today</button>
        <button onClick={() => onGo(1)} className="nav-button" aria-label="Next month"><Chevron /></button>
      </div>
      {picking && <MonthPicker settings={settings} basis={basis} span={span} onPick={onJump} onClose={() => setPicking(false)} />}
    </div>
  );
}
