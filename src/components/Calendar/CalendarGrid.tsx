import { useCallback, useEffect, useRef, type KeyboardEvent } from 'react';
import type { DayData } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { addDays, dayNumber } from '../../utils/hijriCalendar';
import { toISODateString } from '../../utils/monthView';
import { MonthLines } from './MonthLines';
import { MonthHeader } from './MonthHeader';
import { WeekdayHeader } from './WeekdayHeader';
import { DayCell } from './DayCell';
import { PictureHeader } from './PictureHeader';
import { useMonth } from './useMonth';

interface CalendarGridProps {
  onDaySelect: (date: Date) => void;
  selectedDate: Date | null;
  onCalendars: () => void;
}

export function CalendarGrid({ onDaySelect, selectedDate, onCalendars }: CalendarGridProps) {
  const { settings } = useSettings();
  const month = useMonth();
  const { days, basis, first, last, go, jump } = month;
  const grid = useRef<HTMLDivElement>(null);
  const focusNext = useRef<number | null>(null);
  const vertical = settings.layout === 'vertical';
  const weeks = days.length / 7;

  const select = useCallback((day: DayData) => {
    onDaySelect(day.date);
    if (!day.isCurrentMonth) jump(day.date);
  }, [onDaySelect, jump]);

  // After a keyboard move into another month, focus follows to the same date.
  useEffect(() => {
    if (focusNext.current === null) return;
    grid.current?.querySelector<HTMLButtonElement>(`[data-day="${focusNext.current}"]`)?.focus();
    focusNext.current = null;
  }, [days]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const from = Number((e.target as HTMLElement).dataset.day);
    if (!from) return;
    const step = vertical ? { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 } : { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); go(e.key === 'PageUp' ? -1 : 1); return; }
    const by = step[e.key as keyof typeof step];
    if (!by) return;
    e.preventDefault();
    const to = addDays(new Date(from), by);
    const there = grid.current?.querySelector<HTMLButtonElement>(`[data-day="${to.getTime()}"]:not(.other-month)`);
    if (there) there.focus();
    else { focusNext.current = to.getTime(); jump(to); }
  };

  const chosen = selectedDate ? dayNumber(selectedDate) : null;
  const inMonth = days.filter((d) => d.isCurrentMonth);
  const stop = (inMonth.find((d) => dayNumber(d.date) === chosen) ?? inMonth.find((d) => d.isToday) ?? inMonth[0]).date;
  const others = settings.enabledCalendars.filter((c) => c !== settings.primaryCalendar);
  const cells = vertical ? Array.from({ length: days.length }, (_, i) => days[(i % weeks) * 7 + Math.floor(i / weeks)]) : days;

  return (
    <div className="calendar-container" data-export-name={exportName(first, last)}>
      <PictureHeader pictureHeader={settings.pictureHeader} />
      <MonthHeader settings={settings} basis={basis} span={{ first, last }} hasToday={month.hasToday} onGo={go} onJump={jump} onToday={() => { const now = new Date(); onDaySelect(now); jump(now); }} onLead={month.lead} onCalendars={onCalendars} />
      <div className={`month-well ${vertical ? 'flex gap-1' : ''}`}>
        <WeekdayHeader firstDayOfWeek={settings.firstDayOfWeek} vertical={vertical} weekdayHeader={settings.weekdayHeader} language={settings.enabledCalendars.length === 1 ? settings[`${settings.primaryCalendar}Settings`].language : 'english'} />
        <div ref={grid} key={first.getTime()} onKeyDown={onKeyDown} className={`day-grid ${settings.cellShape} ${month.direction > 0 ? 'from-right' : 'from-left'}`}
          style={{ gridTemplateColumns: `repeat(${vertical ? weeks : 7}, minmax(0, 1fr))` }}>
          <MonthLines days={days} others={others} basis={basis} vertical={vertical} firsts={(root) => {
            // Weeks that run down are laid out a column at a time, so their first days come first.
            const all = [...root.querySelectorAll<HTMLElement>(':scope > button')];
            return vertical ? all.slice(0, weeks) : all.filter((_, i) => i % 7 === 0);
          }} />
          {cells.map((day) => (
            <DayCell key={toISODateString(day.date)} day={day} settings={settings} first={day === days[0]}
              isSelected={dayNumber(day.date) === chosen} tabIndex={day.date === stop ? 0 : -1} onSelect={select} />
          ))}
        </div>
      </div>
    </div>
  );
}

function exportName(first: Date, last: Date): string {
  const whole = first.getDate() === 1 && last.getMonth() === first.getMonth();
  return whole ? toISODateString(first).slice(0, 7) : `${toISODateString(first)}-to-${toISODateString(last)}`;
}

