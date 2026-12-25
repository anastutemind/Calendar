import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CalendarType } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useEvents } from '../../context/EventsContext';
import { dayNumber } from '../../utils/hijriCalendar';
import { monthGrid, shiftMonth } from '../../utils/monthView';

/** Today's date, which changes at midnight even if the calendar stays open. */
export function useToday(): Date {
  const [today, setToday] = useState(() => new Date());
  useEffect(() => {
    const check = () => setToday((old) => (dayNumber(old) === dayNumber(new Date()) ? old : new Date()));
    const timer = setInterval(check, 30_000);
    document.addEventListener('visibilitychange', check);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', check); };
  }, []);
  return today;
}

/** The month on screen, for whichever calendar leads. Shared by the large and phone layouts. */
export function useMonth() {
  const { settings, updateSettings } = useSettings();
  const { events } = useEvents();
  const today = useToday();
  const [anchor, setAnchor] = useState(today);
  const [direction, setDirection] = useState<1 | -1>(1);
  const { primaryCalendar: main, firstDayOfWeek, hijriAdjustment, hijriRule, monthSystem, panchangAdjustment, userLocation } = settings;

  const basis = useMemo(
    () => ({ hijriAdjustment, hijriRule, monthSystem, panchangAdjustment, userLocation }),
    [hijriAdjustment, hijriRule, monthSystem, panchangAdjustment, userLocation],
  );
  // `today` is a dependency so the highlighted day moves on at midnight.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const grid = useMemo(() => monthGrid(anchor, main, firstDayOfWeek, events, basis), [anchor, main, firstDayOfWeek, events, basis, today]);

  const go = useCallback((by: 1 | -1) => {
    setDirection(by);
    setAnchor((a) => shiftMonth(a, main, by, basis));
  }, [main, basis]);
  const jump = useCallback((date: Date) => {
    setAnchor((a) => { setDirection(date < a ? -1 : 1); return date; });
  }, []);

  const hasToday = dayNumber(today) >= dayNumber(grid.first) && dayNumber(today) <= dayNumber(grid.last);
  const lead = useCallback((calendar: CalendarType) => {
    // Turning the page over to another calendar should not lose today.
    if (hasToday) setAnchor(new Date());
    updateSettings({ primaryCalendar: calendar });
  }, [hasToday, updateSettings]);

  return { ...grid, basis, today, hasToday, direction, go, jump, lead, anchor };
}
