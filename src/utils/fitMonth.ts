/** The smallest a week can be with its moon, its date and one line of other dates still easy to read. */
export const LEAST_WEEK = 49;
const EASY_WEEK = 53, MOST_WEEK = 86, LEAST_ARC = 34, FULL_ARC = 108;

/**
 * Shares the height that is left on the first screen between the weeks and the sky above them,
 * so that the whole month is in view when the app opens. The weeks come first, until they are easy to read, then the sky.
 */
export function fitMonth(free: number, weeks: number, tall: boolean): { week: number; arc: number } {
  const most = tall ? Infinity : MOST_WEEK;
  const arc = Math.round(Math.min(FULL_ARC, Math.max(LEAST_ARC, free - EASY_WEEK * weeks)));
  return { arc, week: Math.max(LEAST_WEEK, Math.min(most, Math.floor((free - arc) / weeks))) };
}
