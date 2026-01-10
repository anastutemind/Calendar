import { FirstDayOfWeek, DayData, CalendarEvent, CalendarType, HijriAdjustment, MonthSystem, UserLocation, PanchangAdjustment } from '../types';
import { hijriToGregorian, getDaysInHijriMonth, gregorianToHijri } from './hijriCalendar';
import { calculatePanchang, findTithiDate, getCurrentPanchangDate } from './panchangCalculator';
import { DEFAULT_LOCATION } from './locations';

/**
 * Get the number of days in a month
 */
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

/**
 * Get the first day of the month (0 = Sunday, 6 = Saturday)
 */
export function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

/**
 * Check if a date is today
 */
export function isToday(date: Date): boolean {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

/**
 * Format date to ISO string (YYYY-MM-DD)
 */
export function toISODateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parse ISO date string to Date object
 */
export function parseISODateString(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Get array of days for a month view (including previous/next month days)
 */
export function getMonthDays(
  year: number,
  month: number,
  firstDayOfWeek: FirstDayOfWeek,
  events: CalendarEvent[]
): DayData[] {
  const days: DayData[] = [];
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  // Calculate offset based on first day of week setting
  let startOffset = firstDay - firstDayOfWeek;
  if (startOffset < 0) startOffset += 7;

  // Previous month days
  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

  for (let i = startOffset - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const date = new Date(prevYear, prevMonth, day);
    days.push(createDayData(date, false, events));
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    days.push(createDayData(date, true, events));
  }

  // Next month days (fill to complete 6 weeks = 42 days)
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;
  const remainingDays = 42 - days.length;

  for (let day = 1; day <= remainingDays; day++) {
    const date = new Date(nextYear, nextMonth, day);
    days.push(createDayData(date, false, events));
  }

  return days;
}

/**
 * Create day data object
 */
function createDayData(date: Date, isCurrentMonth: boolean, events: CalendarEvent[]): DayData {
  const dateStr = toISODateString(date);
  const dayEvents = events.filter((event) => {
    if (event.date === dateStr) return true;
    if (event.recurring === 'yearly') {
      const eventDate = parseISODateString(event.date);
      return eventDate.getMonth() === date.getMonth() && eventDate.getDate() === date.getDate();
    }
    if (event.recurring === 'monthly') {
      const eventDate = parseISODateString(event.date);
      return eventDate.getDate() === date.getDate();
    }
    if (event.recurring === 'weekly') {
      const eventDate = parseISODateString(event.date);
      return eventDate.getDay() === date.getDay();
    }
    return false;
  });

  return {
    date,
    gregorian: {
      day: date.getDate(),
      month: date.getMonth(),
      year: date.getFullYear(),
    },
    events: dayEvents,
    isToday: isToday(date),
    isCurrentMonth,
    dayOfWeek: date.getDay(),
  };
}

/**
 * Reorder weekdays array based on first day of week
 */
export function reorderWeekdays<T>(weekdays: T[], firstDayOfWeek: FirstDayOfWeek): T[] {
  const result: T[] = [];
  for (let i = 0; i < 7; i++) {
    const index = (firstDayOfWeek + i) % 7;
    result.push(weekdays[index]);
  }
  return result;
}

/**
 * Get week rows from days array
 */
export function getWeekRows(days: DayData[]): DayData[][] {
  const weeks: DayData[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

/**
 * Navigate to previous month
 */
export function getPreviousMonth(year: number, month: number): { year: number; month: number } {
  if (month === 0) {
    return { year: year - 1, month: 11 };
  }
  return { year, month: month - 1 };
}

/**
 * Navigate to next month
 */
export function getNextMonth(year: number, month: number): { year: number; month: number } {
  if (month === 11) {
    return { year: year + 1, month: 0 };
  }
  return { year, month: month + 1 };
}

/**
 * Get array of days for a Hijri month view (for single calendar mode)
 * This generates a calendar grid based on the Hijri month, not Gregorian
 */
export function getHijriMonthDays(
  hijriYear: number,
  hijriMonth: number, // 1-12
  firstDayOfWeek: FirstDayOfWeek,
  events: CalendarEvent[]
): DayData[] {
  const days: DayData[] = [];
  const daysInMonth = getDaysInHijriMonth(hijriYear, hijriMonth);

  // Get the Gregorian date for the 1st of this Hijri month
  const firstDayGregorian = hijriToGregorian(hijriYear, hijriMonth, 1);
  const firstDayOfMonthWeekday = firstDayGregorian.getDay();

  // Calculate offset based on first day of week setting
  let startOffset = firstDayOfMonthWeekday - firstDayOfWeek;
  if (startOffset < 0) startOffset += 7;

  // Previous Hijri month days
  const prevHijriMonth = hijriMonth === 1 ? 12 : hijriMonth - 1;
  const prevHijriYear = hijriMonth === 1 ? hijriYear - 1 : hijriYear;
  const daysInPrevHijriMonth = getDaysInHijriMonth(prevHijriYear, prevHijriMonth);

  for (let i = startOffset - 1; i >= 0; i--) {
    const hijriDay = daysInPrevHijriMonth - i;
    const gregorianDate = hijriToGregorian(prevHijriYear, prevHijriMonth, hijriDay);
    days.push(createHijriDayData(gregorianDate, hijriDay, prevHijriMonth, prevHijriYear, false, events));
  }

  // Current Hijri month days
  for (let hijriDay = 1; hijriDay <= daysInMonth; hijriDay++) {
    const gregorianDate = hijriToGregorian(hijriYear, hijriMonth, hijriDay);
    days.push(createHijriDayData(gregorianDate, hijriDay, hijriMonth, hijriYear, true, events));
  }

  // Next Hijri month days (fill to complete 6 weeks = 42 days)
  const nextHijriMonth = hijriMonth === 12 ? 1 : hijriMonth + 1;
  const nextHijriYear = hijriMonth === 12 ? hijriYear + 1 : hijriYear;
  const remainingDays = 42 - days.length;

  for (let hijriDay = 1; hijriDay <= remainingDays; hijriDay++) {
    const gregorianDate = hijriToGregorian(nextHijriYear, nextHijriMonth, hijriDay);
    days.push(createHijriDayData(gregorianDate, hijriDay, nextHijriMonth, nextHijriYear, false, events));
  }

  return days;
}

/**
 * Create day data object for Hijri calendar
 */
function createHijriDayData(
  gregorianDate: Date,
  hijriDay: number,
  hijriMonth: number,
  hijriYear: number,
  isCurrentMonth: boolean,
  events: CalendarEvent[]
): DayData {
  const dateStr = toISODateString(gregorianDate);
  const dayEvents = events.filter((event) => {
    if (event.date === dateStr) return true;
    if (event.recurring === 'yearly') {
      const eventDate = parseISODateString(event.date);
      return eventDate.getMonth() === gregorianDate.getMonth() && eventDate.getDate() === gregorianDate.getDate();
    }
    return false;
  });

  return {
    date: gregorianDate,
    gregorian: {
      day: gregorianDate.getDate(),
      month: gregorianDate.getMonth(),
      year: gregorianDate.getFullYear(),
    },
    hijri: {
      year: hijriYear,
      month: hijriMonth,
      day: hijriDay,
      monthName: '',
      monthNameArabic: '',
    },
    events: dayEvents,
    isToday: isToday(gregorianDate),
    isCurrentMonth,
    dayOfWeek: gregorianDate.getDay(),
  };
}

/**
 * Navigate to previous Hijri month
 */
export function getPreviousHijriMonth(year: number, month: number): { year: number; month: number } {
  if (month === 1) {
    return { year: year - 1, month: 12 };
  }
  return { year, month: month - 1 };
}

/**
 * Navigate to next Hijri month
 */
export function getNextHijriMonth(year: number, month: number): { year: number; month: number } {
  if (month === 12) {
    return { year: year + 1, month: 1 };
  }
  return { year, month: month + 1 };
}

/**
 * Get current Hijri date
 */
export function getCurrentHijriDate(adjustment: HijriAdjustment = 0): { year: number; month: number; day: number } {
  const today = new Date();
  const hijri = gregorianToHijri(today, adjustment);
  return { year: hijri.year, month: hijri.month, day: hijri.day };
}

// ============================================
// PANCHANG MONTH GRID FUNCTIONS
// ============================================

/**
 * Get array of days for a Panchang month view
 * This generates a calendar grid based on the Hindu lunar month
 */
export function getPanchangMonthDays(
  masa: number, // 1-12
  samvat: number,
  firstDayOfWeek: FirstDayOfWeek,
  events: CalendarEvent[],
  monthSystem: MonthSystem = 'purnimanta',
  location: UserLocation = DEFAULT_LOCATION,
  adjustment: PanchangAdjustment = 0
): DayData[] {
  const days: DayData[] = [];

  // Approximate Gregorian date for this Panchang month
  // Samvat is ~57 years ahead of Gregorian
  // Masa 1 (Chaitra) is around March/April
  const gregorianYear = samvat - 57;
  // Map masa to approximate Gregorian month (Chaitra=1 → March=2)
  const monthMapping = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1]; // Chaitra to Phalguna
  const approximateMonth = monthMapping[masa - 1];
  const yearOffset = approximateMonth < 2 ? 1 : 0; // Jan/Feb belong to next year
  const approximateDate = new Date(gregorianYear + yearOffset, approximateMonth, 15);

  // Find the start of this Panchang month (Shukla Pratipada)
  // Pass location for sunrise-based calculation
  const monthStart = findTithiDate(approximateDate, 1, 'shukla', false, location);

  // Get the first day's weekday
  const firstDayWeekday = monthStart.getDay();

  // Calculate offset based on first day of week setting
  let startOffset = firstDayWeekday - firstDayOfWeek;
  if (startOffset < 0) startOffset += 7;

  // Find the previous month's start for filling the grid
  const prevMonthEnd = new Date(monthStart);
  prevMonthEnd.setDate(prevMonthEnd.getDate() - 1);

  // Add previous month days (gray out)
  for (let i = startOffset - 1; i >= 0; i--) {
    const date = new Date(monthStart);
    date.setDate(date.getDate() - i - 1);
    const panchang = calculatePanchang(date, monthSystem, location, adjustment);
    days.push(createPanchangDayData(date, panchang, false, events));
  }

  // Add current month days (approximately 29-30 days in a lunar month)
  // We iterate through days until we hit Shukla Pratipada again
  let currentDate = new Date(monthStart);
  let dayCount = 0;
  const maxDays = 32; // Safety limit

  while (dayCount < maxDays) {
    const panchang = calculatePanchang(currentDate, monthSystem, location, adjustment);

    // Check if we've completed the month (reached next Shukla Pratipada)
    if (dayCount > 0 && panchang.tithi.number === 1 && panchang.tithi.paksha === 'shukla') {
      break;
    }

    days.push(createPanchangDayData(currentDate, panchang, true, events));
    dayCount++;
    currentDate = new Date(currentDate);
    currentDate.setDate(currentDate.getDate() + 1);
  }

  // Fill remaining days to complete 42 slots (6 weeks)
  const remainingDays = 42 - days.length;
  for (let i = 0; i < remainingDays; i++) {
    const date = new Date(currentDate);
    date.setDate(date.getDate() + i);
    const panchang = calculatePanchang(date, monthSystem, location, adjustment);
    days.push(createPanchangDayData(date, panchang, false, events));
  }

  return days;
}

/**
 * Create day data object for Panchang calendar
 */
function createPanchangDayData(
  gregorianDate: Date,
  panchangData: ReturnType<typeof calculatePanchang>,
  isCurrentMonth: boolean,
  events: CalendarEvent[]
): DayData {
  const dateStr = toISODateString(gregorianDate);
  const dayEvents = events.filter((event) => {
    if (event.date === dateStr) return true;
    if (event.recurring === 'yearly') {
      const eventDate = parseISODateString(event.date);
      return eventDate.getMonth() === gregorianDate.getMonth() && eventDate.getDate() === gregorianDate.getDate();
    }
    return false;
  });

  return {
    date: gregorianDate,
    gregorian: {
      day: gregorianDate.getDate(),
      month: gregorianDate.getMonth(),
      year: gregorianDate.getFullYear(),
    },
    panchang: panchangData,
    events: dayEvents,
    isToday: isToday(gregorianDate),
    isCurrentMonth,
    dayOfWeek: gregorianDate.getDay(),
  };
}

/**
 * Navigate to previous Panchang month
 */
export function getPreviousPanchangMonth(masa: number, samvat: number): { masa: number; samvat: number } {
  if (masa === 1) {
    return { masa: 12, samvat: samvat - 1 };
  }
  return { masa: masa - 1, samvat };
}

/**
 * Navigate to next Panchang month
 */
export function getNextPanchangMonth(masa: number, samvat: number): { masa: number; samvat: number } {
  if (masa === 12) {
    return { masa: 1, samvat: samvat + 1 };
  }
  return { masa: masa + 1, samvat };
}

/**
 * Re-export getCurrentPanchangDate for convenience
 */
export { getCurrentPanchangDate };
