import type { FirstDayOfWeek, WeekdayColors } from '../types';

/** The user's colour for a weekday, or '' to follow the theme. */
export function weekdayColor(dayIndex: number, colors: WeekdayColors): string {
  return (dayIndex === 5 && colors.friday) || (dayIndex === 6 && colors.saturday) || (dayIndex === 0 && colors.sunday) || colors.default;
}

export const weekOrder = (first: FirstDayOfWeek) => Array.from({ length: 7 }, (_, i) => (first + i) % 7);
