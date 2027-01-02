import { useSettings } from '../context/SettingsContext';
import { kept } from './kept';
import { dateIn, everyday, languageOf, written, writtenIn, type Parts } from '../utils/written';

/**
 * A date on the page, in the main calendar and in its own letters. `beside` adds the everyday date after it, where the Gregorian
 * calendar is switched on beside the main one: "पौष शुक्ल ७ · Jan 15".
 */
export function Written({ date, parts, beside }: { date: Date; parts: Parts; beside?: boolean | Parts }) {
  const { settings } = useSettings(), also = beside ? everyday(date, settings, beside === true ? { day: 'numeric', month: 'short' } : beside) : null;
  if (settings.primaryCalendar === 'gregorian') return <>{written(date, settings, parts)}</>;
  // Next to other calendars the weekday is in the app's own language, and has a place of its own in the line.
  const split = parts.weekday && (parts.day || parts.month) && writtenIn(settings, { weekday: 'long' }) !== languageOf(settings);
  return (
    <>
      {split && `${written(date, settings, { weekday: parts.weekday })}, `}
      <span className={`written ${writtenIn(settings, parts)}`}>{kept(split ? dateIn(date, settings, settings.primaryCalendar, { ...parts, weekday: undefined }) : written(date, settings, parts))}</span>
      {also && ` · ${also}`}
    </>
  );
}
