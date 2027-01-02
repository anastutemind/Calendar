import { startTransition, useCallback, useEffect, useMemo, useState } from 'react';
import type { CalendarType } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useEvents } from '../../context/EventsContext';
import { addDays, dayNumber } from '../../utils/hijriCalendar';
import { monthAround, monthGrid, shiftMonth } from '../../utils/monthView';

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
  const { settings, setMain } = useSettings();
  const { events, google: { reach } } = useEvents();
  const today = useToday();
  const [anchor, setAnchor] = useState(today);
  const [direction, setDirection] = useState<1 | -1>(1);
  const { primaryCalendar: main, firstDayOfWeek, hijriAdjustment, hijriRule, monthSystem, panchangAdjustment, userLocation } = settings;

  const basis = useMemo(
    () => ({ hijriAdjustment, hijriRule, monthSystem, panchangAdjustment, userLocation }),
    [hijriAdjustment, hijriRule, monthSystem, panchangAdjustment, userLocation],
  );
  // Months already worked out are kept, so that a page turned to is the very page that lay beside the last one.
  // `today` is a dependency so the highlighted day moves on at midnight.
  const book = useMemo(() => {
    const kept = new Map<number, ReturnType<typeof monthGrid>>();
    return (date: Date, /** Only if it is there already. */ ready = false) => {
      const key = dayNumber(monthAround(date, main, basis).first), old = kept.get(key);
      if (old || ready) return old ?? null;
      const made = monthGrid(date, main, firstDayOfWeek, events, basis);
      if (kept.size > 14) kept.clear();
      kept.set(key, made);
      return made;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [main, firstDayOfWeek, events, basis, today]);
  const grid = useMemo(() => book(anchor)!, [book, anchor]);

  useEffect(() => reach(grid.first), [reach, grid.first]);

  // The pages either side are drawn once this one has settled, or when a finger asks for them sooner.
  const [warm, setWarm] = useState<object | null>(null);
  useEffect(() => { const t = setTimeout(() => startTransition(() => setWarm(grid)), 420); return () => clearTimeout(t); }, [grid]);
  const beside = useMemo(() => ({ before: book(shiftMonth(grid.first, main, -1, basis), warm !== grid), after: book(addDays(grid.last, 1), warm !== grid) }), [warm, grid, book, main, basis]);
  const prepare = useCallback(() => setWarm(grid), [grid]);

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
    setMain(calendar);
  }, [hasToday, setMain]);

  return { ...grid, basis, today, hasToday, direction, go, jump, lead, anchor, beside, prepare };
}
