import type { CalendarEvent, CalendarType, DayData, LanguageOption, Settings } from '../types';
import { addDays } from '../utils/hijriCalendar';
import { clock, moonRiseSet, riseSet } from '../utils/astro';
import { getMoonPhase } from '../utils/moonPhase';
import { weekdayColor } from '../utils/weekdays';
import { dayNumberOf, describeDay, findMonth, keyDays, LUNAR_DAYS, monthGrid, monthNameOf, shiftMonth, spanTitle, startsMonth, yearOf, type Basis } from '../utils/monthView';
import { weekdayNames } from '../utils/numberSystems';

/** What a printed month may carry besides its dates. */
export interface Shown { mine: boolean; known: boolean; others: boolean; moon: boolean; /** Rising and setting times. */ sunTimes: boolean; moonTimes: boolean }

export interface Mark { name: string; icon?: string; image?: string; kind: 'holiday' | 'event' | 'known'; color?: string }
export interface PrintDay {
  inside: boolean; weekday: number; number: string; language: LanguageOption;
  others: { text: string; calendar: CalendarType; language: LanguageOption; /** The month that begins on this day. */ starts?: string; ends?: boolean }[];
  /** The colour chosen for this weekday in the app. */ tint: string; sun?: [string, string]; lunar?: [string, string];
  marks: Mark[]; holiday: boolean; angle: number;
}
export interface PrintMonth {
  title: string; year: string; language: LanguageOption; index: number;
  spans: { text: string; calendar: CalendarType; language: LanguageOption }[];
  weekdays: { name: string; day: number; tint: string }[]; /** Weekdays follow the colours chosen in the app. */ tinted: boolean; days: PrintDay[]; rows: number; south: boolean; key: string;
}

/** A small picture for the days most people know. The first that fits is used. */
const PICTURES: [RegExp, string][] = [
  [/new year/i, '🎉'], [/republic|independence|liberation|statehood/i, '🇮🇳'], [/diwali|deepavali|dhanteras/i, '🪔'], [/holi\b|holika/i, '🎨'], [/raksha/i, '🎀'],
  [/janmashtami/i, '🦚'], [/ganesh/i, '🐘'], [/navratri|durga|dussehra|vijaya/i, '🔱'], [/shivaratri/i, '🕉️'], [/ram navami/i, '🏹'], [/sankranti|pongal|lohri/i, '🪁'], [/onam/i, '🌼'],
  [/christmas/i, '🎄'], [/easter/i, '🐣'], [/good friday/i, '✝️'], [/ramadan|eid al-fitr|eid ul|laylat/i, '🌙'], [/adha/i, '🕋'], [/mawlid|milad|isra|islamic new year|ashura|muharram/i, '🕌'],
  [/buddha/i, '🪷'], [/guru nanak|gurpurab/i, '🪯'], [/mahavir/i, '🙏'], [/gandhi/i, '🕊️'], [/teachers/i, '📚'], [/children/i, '🎈'], [/valentine/i, '❤️'], [/mother/i, '💐'], [/father/i, '👔'],
  [/women/i, '🌷'], [/yoga/i, '🧘'], [/environment|earth/i, '🌍'], [/labour/i, '🛠️'], [/eclipse/i, '🌘'], [/karva/i, '🌕'], [/chhath/i, '🌅'], [/ambedkar/i, '📘'],
];
export const pictureFor = (name: string) => PICTURES.find(([r]) => r.test(name))?.[1];

/** One month, with everything on it already put into words. */
export function printMonth(anchor: Date, index: number, settings: Settings, events: CalendarEvent[], shown: Shown): PrintMonth {
  const main = settings.primaryCalendar, own = settings[`${main}Settings`], basis: Basis = settings;
  const others = shown.others ? settings.enabledCalendars.filter((c) => c !== main) : [];
  const { first, last, days } = monthGrid(anchor, main, settings.firstDayOfWeek, shown.mine ? events : [], basis);
  const title = spanTitle({ first, last }, main, own.language, 'full', basis);
  return {
    title: title.months, year: title.year, language: own.language, index,
    spans: others.map((calendar) => {
      const { language } = settings[`${calendar}Settings`], t = spanTitle({ first, last }, calendar, language, 'full', basis);
      return { text: `${t.months} ${t.year}`, calendar, language };
    }),
    weekdays: days.slice(0, 7).map((d) => ({ name: weekdayNames.english.short[d.dayOfWeek], day: d.dayOfWeek, tint: weekdayColor(d.dayOfWeek, settings.weekdayColors) })),
    tinted: [0, 1, 5, 6].some((n) => weekdayColor(n, settings.weekdayColors)),
    days: days.map((d) => printDay(d, settings, others, shown)),
    rows: days.length / 7, south: settings.userLocation.latitude < 0,
    key: `${first.getFullYear()}-${String(first.getMonth() + 1).padStart(2, '0')}`,
  };
}

function printDay(d: DayData, settings: Settings, others: CalendarType[], shown: Shown): PrintDay {
  const main = settings.primaryCalendar, { language } = settings[`${main}Settings`];
  const mine: Mark[] = d.events.map((e) => ({ name: e.title, icon: e.emoji ?? (e.imageUrl ? undefined : pictureFor(e.title)), image: e.imageUrl, kind: e.holiday ? 'holiday' : 'event', color: e.color }));
  const said = new Set(mine.map((m) => m.name.toLowerCase()));
  // The lunar days of every month would crowd out the festivals.
  const known: Mark[] = shown.known ? keyDays(d, [main, ...settings.enabledCalendars.filter((c) => c !== main)], settings)
    .filter((k) => !LUNAR_DAYS.has(k.name) && !said.has(k.name.toLowerCase())).map((k) => ({ name: k.name.replace(/ \(.*\)$/, ''), icon: pictureFor(k.name), kind: 'known' })) : [];
  known.sort((a, b) => Number(!a.icon) - Number(!b.icon));
  return {
    inside: d.isCurrentMonth, weekday: d.dayOfWeek, number: dayNumberOf(d, main, language), language,
    others: others.map((calendar) => { const s = settings[`${calendar}Settings`]; return { text: dayNumberOf(d, calendar, s.language), calendar, language: s.language, starts: startsMonth(d, calendar, settings) ? monthNameOf(d, calendar, s.language) : undefined, ends: startsMonth(describeDay(addDays(d.date, 1), [], settings), calendar, settings) }; }),
    tint: weekdayColor(d.dayOfWeek, settings.weekdayColors), ...times(d, settings, shown),
    marks: [...mine.sort((a, b) => Number(a.kind === 'event') - Number(b.kind === 'event')), ...known],
    holiday: mine.some((m) => m.kind === 'holiday'), angle: getMoonPhase(d.date, settings.userLocation).angle,
  };
}

function times(d: DayData, settings: Settings, shown: Shown): Pick<PrintDay, 'sun' | 'lunar'> {
  const place = settings.userLocation, out: Pick<PrintDay, 'sun' | 'lunar'> = {};
  if (!d.isCurrentMonth) return out;
  const { start, sunrise, sunset } = riseSet(d.date, place);
  if (shown.sunTimes) out.sun = [clock(sunrise, place, true), clock(sunset, place, true)];
  // The moon rises at any hour, so its times say which half of the day they are in.
  if (shown.moonTimes) { const m = moonRiseSet(start, place), say = (t: number | null) => clock(t, place).replace(' AM', 'a').replace(' PM', 'p'); out.lunar = [say(m.rise), say(m.set)]; }
  return out;
}

/** The first days of every month of a year of the main calendar. A Hindu year with an extra month has thirteen. */
export function monthsOfYear(settings: Settings, year: number): Date[] {
  const main = settings.primaryCalendar, out = [findMonth(main, year, 1, settings)];
  while (out.length < 13) {
    const next = shiftMonth(out[out.length - 1], main, 1, settings);
    if (out.length >= 12 && !(main === 'panchang' && yearOf(addDays(next, 20), main, settings) === year)) break;
    out.push(next);
  }
  return out;
}

/** Late in a year it is next year's calendar that people print. */
export function yearToPrint(settings: Settings, today: Date): number {
  return yearOf(addDays(today, 75), settings.primaryCalendar, settings);
}
