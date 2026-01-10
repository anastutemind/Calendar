import { useState, useMemo, useEffect } from 'react';
import { DayData } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useEvents } from '../../context/EventsContext';
import {
  getMonthDays,
  getWeekRows,
  getPreviousMonth,
  getNextMonth,
  toISODateString,
  getHijriMonthDays,
  getPreviousHijriMonth,
  getNextHijriMonth,
  getCurrentHijriDate,
  getPanchangMonthDays,
  getPreviousPanchangMonth,
  getNextPanchangMonth,
  getCurrentPanchangDate,
} from '../../utils/dateUtils';
import { gregorianToHijri } from '../../utils/hijriCalendar';
import { MonthHeader } from './MonthHeader';
import { WeekdayHeader } from './WeekdayHeader';
import { DayCell } from './DayCell';
import { PictureHeader } from './PictureHeader';

interface CalendarGridProps {
  onDaySelect: (day: DayData) => void;
  selectedDate: Date | null;
}

export function CalendarGrid({ onDaySelect, selectedDate }: CalendarGridProps) {
  const { settings } = useSettings();
  const { events } = useEvents();

  const today = new Date();
  const todayHijri = getCurrentHijriDate();
  const todayPanchang = getCurrentPanchangDate(settings.monthSystem, settings.userLocation, settings.panchangAdjustment);

  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentHijriYear, setCurrentHijriYear] = useState(todayHijri.year);
  const [currentHijriMonth, setCurrentHijriMonth] = useState(todayHijri.month);
  const [currentPanchangMasa, setCurrentPanchangMasa] = useState(todayPanchang.masa);
  const [currentPanchangSamvat, setCurrentPanchangSamvat] = useState(todayPanchang.samvat);

  const {
    layout,
    firstDayOfWeek,
    primaryCalendar,
    displayMode,
    enabledCalendars,
    weekdayColors,
    headerStyle,
    pictureHeader,
    hijriAdjustment,
    headerTypography,
    weekdayHeader,
    monthSystem,
    gregorianSettings,
    hijriSettings,
    panchangSettings,
    userLocation,
    panchangAdjustment,
  } = settings;

  // Determine which calendar grid to use
  const isHijriPrimaryMode = primaryCalendar === 'hijri';
  const isPanchangPrimaryMode = primaryCalendar === 'panchang';

  const days = useMemo(() => {
    if (isHijriPrimaryMode) {
      return getHijriMonthDays(currentHijriYear, currentHijriMonth, firstDayOfWeek, events);
    } else if (isPanchangPrimaryMode) {
      return getPanchangMonthDays(
        currentPanchangMasa,
        currentPanchangSamvat,
        firstDayOfWeek,
        events,
        monthSystem,
        userLocation,
        panchangAdjustment
      );
    } else {
      return getMonthDays(currentYear, currentMonth, firstDayOfWeek, events);
    }
  }, [
    currentYear,
    currentMonth,
    currentHijriYear,
    currentHijriMonth,
    currentPanchangMasa,
    currentPanchangSamvat,
    firstDayOfWeek,
    events,
    isHijriPrimaryMode,
    isPanchangPrimaryMode,
    monthSystem,
    userLocation,
    panchangAdjustment,
  ]);

  const weeks = useMemo(() => getWeekRows(days), [days]);

  // Calculate minimum days needed (exclude trailing empty weeks)
  const minDaysNeeded = useMemo(() => {
    // Find the last day that belongs to current month
    let lastCurrentMonthIndex = days.length - 1;
    while (lastCurrentMonthIndex >= 0 && !days[lastCurrentMonthIndex].isCurrentMonth) {
      lastCurrentMonthIndex--;
    }
    // Round up to complete the week (next multiple of 7)
    return Math.ceil((lastCurrentMonthIndex + 1) / 7) * 7;
  }, [days]);

  // Number of weeks needed
  const weeksNeeded = minDaysNeeded / 7;

  const handlePrevMonth = () => {
    if (isHijriPrimaryMode) {
      const { year, month } = getPreviousHijriMonth(currentHijriYear, currentHijriMonth);
      setCurrentHijriYear(year);
      setCurrentHijriMonth(month);
    } else if (isPanchangPrimaryMode) {
      const { masa, samvat } = getPreviousPanchangMonth(currentPanchangMasa, currentPanchangSamvat);
      setCurrentPanchangMasa(masa);
      setCurrentPanchangSamvat(samvat);
    } else {
      const { year, month } = getPreviousMonth(currentYear, currentMonth);
      setCurrentYear(year);
      setCurrentMonth(month);
    }
  };

  const handleNextMonth = () => {
    if (isHijriPrimaryMode) {
      const { year, month } = getNextHijriMonth(currentHijriYear, currentHijriMonth);
      setCurrentHijriYear(year);
      setCurrentHijriMonth(month);
    } else if (isPanchangPrimaryMode) {
      const { masa, samvat } = getNextPanchangMonth(currentPanchangMasa, currentPanchangSamvat);
      setCurrentPanchangMasa(masa);
      setCurrentPanchangSamvat(samvat);
    } else {
      const { year, month } = getNextMonth(currentYear, currentMonth);
      setCurrentYear(year);
      setCurrentMonth(month);
    }
  };

  const handleMonthSelect = (month: number) => {
    if (isHijriPrimaryMode) {
      setCurrentHijriMonth(month + 1); // Hijri months are 1-indexed
    } else if (isPanchangPrimaryMode) {
      setCurrentPanchangMasa(month + 1); // Panchang months are 1-indexed
    } else {
      setCurrentMonth(month);
    }
  };

  const handleYearSelect = (year: number) => {
    if (isHijriPrimaryMode) {
      setCurrentHijriYear(year);
    } else if (isPanchangPrimaryMode) {
      setCurrentPanchangSamvat(year);
    } else {
      setCurrentYear(year);
    }
  };

  const handleGoToToday = () => {
    const now = new Date();
    setCurrentYear(now.getFullYear());
    setCurrentMonth(now.getMonth());
    const hijriToday = getCurrentHijriDate();
    setCurrentHijriYear(hijriToday.year);
    setCurrentHijriMonth(hijriToday.month);
    const panchangToday = getCurrentPanchangDate(monthSystem, userLocation, panchangAdjustment);
    setCurrentPanchangMasa(panchangToday.masa);
    setCurrentPanchangSamvat(panchangToday.samvat);
  };

  const isCurrentMonth = isHijriPrimaryMode
    ? currentHijriYear === todayHijri.year && currentHijriMonth === todayHijri.month
    : isPanchangPrimaryMode
    ? currentPanchangMasa === todayPanchang.masa && currentPanchangSamvat === todayPanchang.samvat
    : currentYear === today.getFullYear() && currentMonth === today.getMonth();

  useEffect(() => {
    if (isHijriPrimaryMode) {
      const hijri = gregorianToHijri(new Date(currentYear, currentMonth, 15), hijriAdjustment);
      setCurrentHijriYear(hijri.year);
      setCurrentHijriMonth(hijri.month);
    }
    if (isPanchangPrimaryMode) {
      const panchang = getCurrentPanchangDate(monthSystem, userLocation, panchangAdjustment);
      setCurrentPanchangMasa(panchang.masa);
      setCurrentPanchangSamvat(panchang.samvat);
    }
  }, [isHijriPrimaryMode, isPanchangPrimaryMode, hijriAdjustment, monthSystem, userLocation, panchangAdjustment]);

  const selectedDateStr = selectedDate ? toISODateString(selectedDate) : null;

  if (layout === 'vertical') {
    return (
      <div className="calendar-container">
        <PictureHeader pictureHeader={pictureHeader} />

        <MonthHeader
          year={currentYear}
          month={currentMonth}
          hijriYear={currentHijriYear}
          hijriMonth={currentHijriMonth}
          panchangMasa={currentPanchangMasa}
          panchangSamvat={currentPanchangSamvat}
          enabledCalendars={enabledCalendars}
          primaryCalendar={primaryCalendar}
          displayMode={displayMode}
          headerStyle={headerStyle}
          headerTypography={headerTypography}
          hijriAdjustment={hijriAdjustment}
          monthSystem={monthSystem}
          gregorianSettings={gregorianSettings}
          hijriSettings={hijriSettings}
          panchangSettings={panchangSettings}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onMonthSelect={handleMonthSelect}
          onYearSelect={handleYearSelect}
          onGoToToday={handleGoToToday}
          isCurrentMonth={isCurrentMonth}
          days={days}
          userLocation={userLocation}
          panchangAdjustment={panchangAdjustment}
        />

        <div className="flex">
          <WeekdayHeader
            firstDayOfWeek={firstDayOfWeek}
            layout={layout}
            weekdayHeader={weekdayHeader}
            weekdayColors={weekdayColors}
            primaryCalendar={primaryCalendar}
            displayMode={displayMode}
          />

          <div className={`flex-1 grid auto-rows-fr`} style={{ gridTemplateColumns: `repeat(${weeksNeeded}, 1fr)` }}>
            {weeks.slice(0, weeksNeeded).map((_, weekIndex) => (
              <div
                key={`week-header-${weekIndex}`}
                className="h-8 border border-[var(--border-subtle)] flex items-center justify-center text-xs font-semibold bg-[var(--bg-elevated)] text-[var(--text-muted)]"
              >
                W{weekIndex + 1}
              </div>
            ))}

            {Array.from({ length: 7 }).map((_, dayOfWeekIndex) =>
              weeks.slice(0, weeksNeeded).map((week, weekIndex) => {
                const day = week[dayOfWeekIndex];
                if (!day) return null;
                return (
                  <DayCell
                    key={`${weekIndex}-${dayOfWeekIndex}`}
                    day={day}
                    settings={settings}
                    isSelected={toISODateString(day.date) === selectedDateStr}
                    onClick={() => (day.isCurrentMonth ? onDaySelect(day) : undefined)}
                  />
                );
              })
            )}
          </div>
        </div>
      </div>
    );
  }

  // Horizontal layout (default)
  return (
    <div className="calendar-container">
      <PictureHeader pictureHeader={pictureHeader} />

      <MonthHeader
        year={currentYear}
        month={currentMonth}
        hijriYear={currentHijriYear}
        hijriMonth={currentHijriMonth}
        panchangMasa={currentPanchangMasa}
        panchangSamvat={currentPanchangSamvat}
        enabledCalendars={enabledCalendars}
        primaryCalendar={primaryCalendar}
        displayMode={displayMode}
        headerStyle={headerStyle}
        headerTypography={headerTypography}
        hijriAdjustment={hijriAdjustment}
        monthSystem={monthSystem}
        gregorianSettings={gregorianSettings}
        hijriSettings={hijriSettings}
        panchangSettings={panchangSettings}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        onMonthSelect={handleMonthSelect}
        onYearSelect={handleYearSelect}
        onGoToToday={handleGoToToday}
        isCurrentMonth={isCurrentMonth}
        days={days}
        userLocation={userLocation}
        panchangAdjustment={panchangAdjustment}
      />

      <div className="p-3">
        <WeekdayHeader
          firstDayOfWeek={firstDayOfWeek}
          layout={layout}
          weekdayHeader={weekdayHeader}
          weekdayColors={weekdayColors}
          primaryCalendar={primaryCalendar}
          displayMode={displayMode}
        />

        <div className="grid grid-cols-7 gap-1">
          {days.slice(0, minDaysNeeded).map((day, index) => (
            <DayCell
              key={index}
              day={day}
              settings={settings}
              isSelected={toISODateString(day.date) === selectedDateStr}
              onClick={() => (day.isCurrentMonth ? onDaySelect(day) : undefined)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
