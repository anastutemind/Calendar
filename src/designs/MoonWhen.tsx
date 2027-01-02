import type { Settings } from '../types';
import { useSettings } from '../context/SettingsContext';
import { dateLines, dayAndMonth } from '../utils/ownDay';
import { languageOf } from '../utils/written';
import type { Moon } from './inner';
import { LATIN } from './DayWords';
import { useLettering } from './lettering';
import { inkWidth } from './words';

type When = Pick<Moon, 'date' | 'time' | 'sub'>;
const linesOf = (m: Pick<When, 'date' | 'time'>, s: Settings) => (m.time ? [dayAndMonth(m.date, s).text] : dateLines(m.date, s));
const TALL = 18, NASTALIQ = 24;

/** How much taller the words under a moon are where its date takes a line of its own, or two. */
export function moreUnder(moons: Pick<When, 'date' | 'time'>[], s: Settings): number {
  if (s.primaryCalendar === 'gregorian') return 0;
  // In English a date may be short or long, and the names over them stay in one row.
  const l = languageOf(s), line = l === 'urdu' ? NASTALIQ : TALL, least = l === 'english' ? 2 * TALL : 0;
  return Math.max(0, ...moons.map((m) => Math.max(least, linesOf(m, s).length * line + (m.time ? TALL : 0)) - TALL));
}
/** How wide its date is when nothing holds it. */
export const whenWidth = (m: When, s: Settings, px: number) => (s.primaryCalendar === 'gregorian' ? 0 : Math.max(...linesOf(m, s).map((t) => inkWidth(t, px, languageOf(s), 500, LATIN[s.design]))));

/** When a moon is, in the main calendar. Its date is long in some of them, so it has lines of its own there, as large as its place is wide. */
export function MoonWhen({ of: m, room, px = 13 }: { of: When; room: number; px?: number }) {
  const { settings: s } = useSettings(); useLettering();
  if (s.primaryCalendar === 'gregorian') return <>{m.sub}</>;
  const language = languageOf(s);
  return <span className="own-date">{linesOf(m, s).map((t) => <span key={t} className={`written ${language}`} style={{ fontSize: Math.min(language === 'urdu' ? px * 1.06 : px, room / Math.max(0.01, whenWidth(m, s, 1))) }}>{t}</span>)}{m.time && <span>{m.time}</span>}</span>;
}
