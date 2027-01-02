import type { CalendarEvent, CalendarType, DayData, LanguageOption, Settings } from '../types';
import { addDays } from '../utils/hijriCalendar';
import { clock, moonRiseSet, riseSet } from '../utils/astro';
import { getMoonPhase } from '../utils/moonPhase';
import { weekdayColor } from '../utils/weekdays';
import { dayNumberOf, describeDay, findMonth, hijriOf, keyDays, LUNAR_DAYS, monthGrid, monthNameOf, panchangOf, shiftMonth, spanTitle, startsMonth, yearOf, type Basis } from '../utils/monthView';
import { weekdayNames } from '../utils/numberSystems';
import { weekdayLanguage } from '../utils/written';

/** What a printed month may carry besides its dates. */
export interface Shown {
  /** The calendar the pages follow, and those written small beside it. */ main: CalendarType; beside: CalendarType[];
  events: boolean; holidays: boolean; /** Whose festivals and public days are named. */ festivals: CalendarType[]; /** Small pictures beside the dates. */ icons: boolean;
  /** A label where another calendar's month begins. */ starts: boolean; /** The other calendars' months under the title. */ spans: boolean;
  colors: 'app' | 'sunday' | 'none'; /** English names and digits, whatever the app uses. */ english: boolean; moon: boolean; /** The names in a list down the right, instead of under their dates. */ list: boolean; /** Rising and setting times. */ sunTimes: boolean; moonTimes: boolean }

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
  weekdays: { name: string; day: number; tint: string }[]; /** The weekdays are in the calendar's own letters where it is printed alone. */ weekdaysIn: LanguageOption; /** Weekdays follow the colours chosen in the app. */ tinted: boolean; days: PrintDay[]; rows: number; /** Whether names may fall on dates, in this month or any other of the year. */ named: boolean; /** The names stand in a list beside the dates. */ listed: boolean; south: boolean; key: string;
}

/** The app's settings, as this print wants them. */
export function settingsFor(settings: Settings, p: Pick<Shown, 'main' | 'beside' | 'english'>): Settings {
  const out: Settings = { ...settings, primaryCalendar: p.main, enabledCalendars: [p.main, ...p.beside.filter((c) => c !== p.main)] };
  if (p.english) { out.gregorianSettings = { ...out.gregorianSettings, language: 'english' }; out.hijriSettings = { ...out.hijriSettings, language: 'english' }; out.panchangSettings = { ...out.panchangSettings, language: 'english' }; }
  return out;
}

/** A small picture for the days most people know. The first that fits is used. */
const PICTURES: [RegExp, string][] = [
  [/new year|padwa|ugadi/i, '🎉'], [/republic|independence|liberation|statehood/i, '🇮🇳'], [/diwali|deepavali|dhanteras|narak/i, '🪔'], [/holi\b|holika/i, '🎨'], [/raksha/i, '🎀'],
  [/janmashtami/i, '🦚'], [/ganesh|anant/i, '🐘'], [/navratri|durga|dussehra|vijaya/i, '🔱'], [/shivaratri/i, '🕉️'], [/ram navami/i, '🏹'], [/sankranti|pongal|lohri/i, '🪁'], [/onam/i, '🌼'], [/tulsi|vat purnima/i, '🌿'], [/nag panchami/i, '🐍'], [/kojagiri/i, '🌕'],
  [/christmas/i, '🎄'], [/easter/i, '🐣'], [/good friday/i, '✝️'], [/ramadan|eid al-fitr|eid ul|laylat/i, '🌙'], [/adha/i, '🕋'], [/mawlid|milad|isra|islamic new year|ashura|muharram/i, '🕌'],
  [/buddha/i, '🪷'], [/guru nanak|gurpurab/i, '🪯'], [/mahavir/i, '🙏'], [/gandhi/i, '🕊️'], [/teachers/i, '📚'], [/children/i, '🎈'], [/valentine/i, '❤️'], [/mother/i, '💐'], [/father/i, '👔'],
  [/women/i, '🌷'], [/yoga/i, '🧘'], [/environment|earth/i, '🌍'], [/labour/i, '🛠️'], [/eclipse/i, '🌘'], [/karva/i, '🌕'], [/chhath/i, '🌅'], [/ambedkar/i, '📘'],
];
export const pictureFor = (name: string) => PICTURES.find(([r]) => r.test(name))?.[1];

/** One month, with everything on it already put into words. */
export function printMonth(anchor: Date, index: number, app: Settings, events: CalendarEvent[], shown: Shown): PrintMonth {
  const settings = settingsFor(app, shown), main = shown.main, own = settings[`${main}Settings`], basis: Basis = settings;
  const others = settings.enabledCalendars.filter((c) => c !== main), tint = (day: number) => (shown.colors === 'app' ? weekdayColor(day, settings.weekdayColors) : '');
  const { first, last, days } = monthGrid(anchor, main, settings.firstDayOfWeek, events.filter((e) => (e.holiday ? shown.holidays : shown.events)), basis);
  const title = spanTitle({ first, last }, main, own.language, 'full', basis), printed = days.map((d) => printDay(d, settings, others, shown, tint(d.dayOfWeek)));
  return {
    title: title.months, year: title.year, language: own.language, index,
    spans: (shown.spans ? others : []).map((calendar) => {
      const { language } = settings[`${calendar}Settings`], t = spanTitle({ first, last }, calendar, language, 'full', basis);
      return { text: `${t.months} ${t.year}`, calendar, language };
    }),
    weekdays: days.slice(0, 7).map((d) => ({ name: weekdayNames[weekdayLanguage(settings)].short[d.dayOfWeek], day: d.dayOfWeek, tint: tint(d.dayOfWeek) })),
    weekdaysIn: weekdayLanguage(settings),
    // With no colours at all every day is plain ink; otherwise Sunday is red unless the app says more.
    tinted: shown.colors === 'none' || [0, 1, 5, 6].some((n) => tint(n)),
    days: printed,
    listed: !!shown.list && printed.some((d) => d.inside && d.marks.length > 0),
    rows: days.length / 7, named: shown.events || shown.holidays || shown.festivals.length > 0, south: settings.userLocation.latitude < 0,
    key: keyOf(first, main, settings),
  };
}

/** The month in the name of a file, by the year and the number it has in its own calendar. An extra month, and what comes after it of the month it stands in, have a letter with them. */
function keyOf(first: Date, main: CalendarType, b: Basis): string {
  const two = (n: number) => String(n).padStart(2, '0');
  if (main === 'gregorian') return `${first.getFullYear()}-${two(first.getMonth() + 1)}`;
  const mid = addDays(first, 12), { masa } = panchangOf(mid, b), before = panchangOf(addDays(first, -1), b).masa;
  return main === 'hijri' ? `${hijriOf(mid, b).year}-${two(hijriOf(mid, b).month)}` : `${yearOf(addDays(first, 20), main, b)}-${two(masa.month)}${masa.isAdhik ? 'a' : before.isAdhik && before.month === masa.month && b.monthSystem === 'purnimanta' ? 'b' : ''}`;
}

function printDay(d: DayData, settings: Settings, others: CalendarType[], shown: Shown, tint: string): PrintDay {
  const main = settings.primaryCalendar, { language } = settings[`${main}Settings`];
  const mine: Mark[] = d.events.map((e) => ({ name: e.title, icon: e.emoji ?? (e.imageUrl ? undefined : pictureFor(e.title)), image: e.imageUrl, kind: e.holiday ? 'holiday' : 'event', color: e.color }));
  // "New Year" and "New Year's Day" are one day, named once.
  const plain = (name: string) => name.toLowerCase().replace(/[’']s\b| day$/g, '').trim(), said = new Set(mine.map((m) => plain(m.name)));
  // The lunar days of every month would crowd out the festivals.
  const known: Mark[] = shown.festivals.length ? keyDays(d, shown.festivals, settings)
    .filter((k) => !LUNAR_DAYS.has(k.name) && !said.has(plain(k.name))).map((k) => ({ name: k.name.replace(/ \(.*\)$/, ''), icon: pictureFor(k.name), kind: 'known' })) : [];
  if (!shown.icons) for (const m of [...mine, ...known]) m.icon = m.image = undefined;
  known.sort((a, b) => Number(!a.icon) - Number(!b.icon));
  return {
    inside: d.isCurrentMonth, weekday: d.dayOfWeek, number: dayNumberOf(d, main, language), language,
    others: others.map((calendar) => { const s = settings[`${calendar}Settings`]; return { text: dayNumberOf(d, calendar, s.language), calendar, language: s.language, starts: shown.starts && startsMonth(d, calendar, settings) ? monthNameOf(d, calendar, s.language) : undefined, ends: startsMonth(describeDay(addDays(d.date, 1), [], settings), calendar, settings) }; }),
    tint, ...times(d, settings, shown),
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

/** The first days of every month of a year of the main calendar. A Hindu year with an extra month has thirteen, or fourteen where months begin with their dark half, as the extra one then stands inside its namesake. */
export function monthsOfYear(settings: Settings, year: number): Date[] {
  const main = settings.primaryCalendar, out = [findMonth(main, year, 1, settings)];
  while (out.length < 14) {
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
