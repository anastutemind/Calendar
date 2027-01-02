import type { CSSProperties } from 'react';
import { useSettings } from '../context/SettingsContext';
import { parseISODateString } from '../utils/monthView';
import { Ball } from './Ball';
import { Field } from './Field';
import { Punched, swell } from './PlaceScenes';
import { Bed, seatOn } from './MarbleRuns';
import { usePage, useRoom } from './settingParts';
import { useBeside } from './beside';
import { stillBall } from './still';
import type { Design, LanguageOption, Settings } from '../types';
import type { HolidayYear, YearMonth } from '../utils/holidayYear';
import { dayIn, everyday, inLine, languageOf, monthIn, weekdayLanguage, weekdayName } from '../utils/written';
import { heightFor } from './bigNumber';
import { Figure } from './InnerParts';
import { halfOf, inkWidth } from './words';
import { describeDay } from '../utils/monthView';
import { Written } from './Written';

/* My holidays on a phone: the next day off as large as it deserves, and how the year's days off lie over its months. */

export interface Ahead { next: { title: string; date: string; note?: string } | null; left: number; of: HolidayYear }
/** How high a number stands in each design that has figures in letters of its own, against the room the date has. */
const TALL: Record<Design, number> = { marble: 0.31, tide: 0.35, poster: 0.9, matter: 0.283, wall: 0.39, tiles: 0.64 }, MARK: Record<Design, number> = { marble: 14, tide: 14, poster: 21, matter: 14, wall: 17, tiles: 14 };
/** A number in its own figures, set by what is seen of it, so that it stands where a Latin one does. */
const Drawn = ({ text, language, size }: { text: string; language: string; size: number }) => <b className="drawn" role="img" aria-label={text}><Figure text={text} language={language} size={size} /></b>;

/** One column for each month, as many marks high as it has days off. */
function Months({ of: { months, language }, now }: { of: HolidayYear; now: number }) {
  const many = months.length > 12;
  return <ol className={`off-months ${many ? 'thirteen' : ''}`} aria-hidden>{months.map(({ off: n, narrow, short }, m) => <li key={m} className={`${n ? 'has' : ''} ${m === now ? 'now' : ''}`} style={{ '--n': n } as CSSProperties}><i>{Array.from({ length: Math.min(n, 9) }, (_, i) => <u key={i} />)}</i><span className={language}>{narrow}</span><b className={language} style={fitName(short, language, many ? 34 : 43)}>{short}</b><em>{n || ''}</em></li>)}</ol>;
}
/** A name of another calendar's month, as large as its small leaf allows. */
const fitName = (name: string, language: string, room: number): CSSProperties | undefined => (/^[A-Z][a-z]{2}$/.test(name) ? undefined : { fontSize: Math.min(13, room / inkWidth(name, 1, language, 600)) });
/** The months in Marbles: a stone for every day off, one on the other on the track. */
function StoneMonths({ of: { months: all, language }, now }: { of: HolidayYear; now: number }) {
  const months = all.map((m) => m.off);
  const { width } = usePage(), side = useBeside(), pad = side ? side.edge - 8 : 16, step = (width - 2 * pad) / months.length, r = Math.min(side && !side.low ? 15 : 11, step / 2 - 2), most = Math.max(1, ...months), top = Math.round(Math.min(most, 6) * r * 1.94 + 10), lift = (n: number) => (n > 6 ? (6 * 1.94) / n : 1.94) * r;
  return (
    <div className="stone-months" style={{ height: top + 58 }} aria-hidden>
      <Bed width={width} top={top} />
      {months.map((n, m) => { const x = pad + step * (m + 0.5), y = seatOn(width, top, 1, x, r); return <div key={m} className={m === now ? 'now' : ''}>{Array.from({ length: n }, (_, i) => <span key={i} style={{ left: x - r, top: y - r - i * lift(n) }}><Ball look={stillBall('holiday', m * 3 + i)} size={2 * r} shadow={i === 0} /></span>)}<b className={language} style={{ left: x }}>{all[m].narrow}</b></div>; })}
    </div>
  );
}
/** In Dark matter a month is heavier the more days off it has. */
function MatterMonths({ of: { months: all, language }, now }: { of: HolidayYear; now: number }) {
  const months = all.map((m) => m.off);
  const { width } = usePage(), side = useBeside(), pad = side ? side.edge - 8 : 12, step = (width - 2 * pad) / months.length, r = (n: number) => (n ? Math.min(step / 2 - 1.5, 8.5 + 1.5 * n) : 2.2), at = (m: number) => pad + step * (m + 0.5);
  return (
    <div className="matter-months" aria-hidden>
      <Field width={width} height={76} gap={5} strength={0.34} bodies={months.map((n, m) => ({ x: at(m), y: 38, r: n ? r(n) : 0.5 }))} />
      {months.map((n, m) => <div key={m} className={`${n ? 'has' : ''} ${m === now ? 'now' : ''}`} style={{ left: at(m) }}><i style={{ width: 2 * r(n), height: 2 * r(n), marginTop: 38 - r(n) }}>{n || ''}</i><b className={language}>{all[m].narrow}</b></div>)}
    </div>
  );
}

/** For a screen reader: each month that has days off, and how many. */
export const spread = (months: YearMonth[], language: string) => months.map((m) => (m.off ? `${inLine(m.long, language as LanguageOption)} ${m.off}` : '')).filter(Boolean).join(', ');
export const YearOf = ({ of: { year, language } }: { of: HolidayYear }) => (language === 'english' ? year : <span className={`written ${language}`}>{year}</span>);

/** The date as large as the design has it: its number, and its month under it or beside it. The panchang says which half of the month it is. */
function BigDate({ date: d, settings, size, room }: { date: Date; settings: Settings; size: number; /** How wide the page is there. */ room: number }) {
  const { design, primaryCalendar: main } = settings, language = languageOf(settings);
  if (main === 'gregorian') return <><b>{d.getDate()}</b><span>{d.toLocaleDateString('en-US', { month: 'long' })}</span></>;
  const number = dayIn(d, settings), month = [monthIn(d, settings), main === 'panchang' && halfOf(describeDay(d, [], settings), settings)].filter(Boolean).join(' '), one = inkWidth(month, 1, language, 600);
  // Beside each other the month takes what it needs, and the number what is left. In a circle the month keeps clear of its edge.
  const flat = design === 'poster' || design === 'tiles', base = design === 'marble' ? Math.max(16, size * 0.085) : design === 'matter' ? Math.min(16, Math.max(13, size * 0.09)) : flat ? 22 : 17, px = Math.min(base, (design === 'wall' ? 112 : flat ? room * 0.46 : size * 0.76) / one);
  const wide = design === 'wall' ? 104 : flat ? room - 96 - one * px : size * 0.62;
  return <>{language === 'english' ? <b>{number}</b> : <Drawn text={number} language={language} size={heightFor(number, language, wide, size * TALL[design])} />}<span className={`written ${language}`} style={{ fontSize: px }}>{month}</span></>;
}

export function HolidayScene({ next, left, of, part }: Ahead & { /** Only the next day off, or only the year, where a page that lies on its side has them apart. */ part?: 'day' | 'year' }) {
  const { settings } = useSettings(), { design } = settings, upright = useRoom(248, 0.27), { width, height } = usePage(), side = useBeside();
  // On its side the date stands beside its name, and the months go along under both.
  const size = side ? (side.low ? 116 : 220) : upright, strip = side ? Math.round(width * 0.4) : width;
  const { months } = of, total = months.reduce((a, m) => a + m.off, 0), d = next && parseISODateString(next.date), now = d ? of.at : -1, also = d && everyday(d, settings, { day: 'numeric', month: 'long' });
  const when = d && <><Written date={d} parts={{ weekday: 'long' }} />{also && `, ${also}`}{`, ${left === 0 ? 'today' : left === 1 ? 'tomorrow' : `in ${left} days`}`}</>;
  const words = next ? <div className="off-words"><h3>{next.title}</h3><p>{when}</p>{next.note && <small>{next.note}</small>}</div> : <div className="off-words"><h3>No holidays ahead</h3><p>Add the list for the coming year.</p></div>;
  const round = side && design === 'matter' ? (side.low ? 104 : 188) : design === 'tide' && side?.low ? 128 : Math.round(Math.min(188, height * 0.21)), band = side ? round + (side.low ? 44 : 88) : round + 88;
  const date = d && <BigDate date={d} settings={settings} size={design === 'marble' ? size : round} room={side ? strip : width} />;
  return (
    <section className={`off-scene off-${design}`} style={design === 'tide' && d ? { '--h': `${Math.round(round * (side ? 0.42 : 0.62))}px` } as CSSProperties : undefined}>
      {design === 'tide' && <svg className="off-swell" width={width} height="16" aria-hidden><path d={`M0 16${swell(width, 7, 5)}L${width} 16Z`} /></svg>}
      {design === 'marble' ? d && <div className="great-stone off-stone" style={{ width: size, height: size, '--s': `${size}px` } as CSSProperties}><Ball look={stillBall('holiday', 2)} size={size} /><p>{date}</p></div>
        : design === 'matter' ? d && <div className="scene-field" style={{ height: band }}><Field width={strip} height={band} bodies={[{ x: strip / 2, y: band / 2, r: round / 2 + 3 }]} /><p className="off-date" style={{ width: round, height: round, '--s': `${round}px` } as CSSProperties}>{date}</p></div>
          : d && part !== 'year' && <div className="off-date" style={{ '--s': `${round}px` } as CSSProperties}>{design === 'wall' && <Punched n={15} />}{date}{design === 'wall' && words}</div>}
      {part !== 'year' && (design !== 'wall' || !d) ? words : null}
      {part !== 'day' && <div className="off-year">
        <p><b><YearOf of={of} /></b><span>{total} day{total === 1 ? '' : 's'} off</span></p>
        <span className="sr-only">{spread(months, of.language) || 'No days off'}</span>
        {design === 'marble' ? <StoneMonths of={of} now={now} /> : design === 'matter' ? <MatterMonths of={of} now={now} /> : <Months of={of} now={now} />}
      </div>}
      {design === 'tide' && <svg className="off-shore" width={width} height="16" aria-hidden><path d={`M0 0${swell(width, 8, 5)}L${width} 0Z`} /></svg>}
    </section>
  );
}

/** The little that a small leaf says of a day: month and number, or, where the whole date is written beside it in another calendar, weekday and number. */
export function Leaf({ date: d, settings: s, size }: { date: Date; settings: Settings; size: number }) {
  if (s.primaryCalendar === 'gregorian') return <><small>{d.toLocaleDateString('en-US', { month: 'short' })}</small><b>{d.getDate()}</b></>;
  const l = languageOf(s), n = dayIn(d, s);
  return <><small className={weekdayLanguage(s)}>{weekdayName(d.getDay(), 'short', s)}</small>{l === 'english' ? <b>{n}</b> : <Drawn text={n} language={l} size={size} />}</>;
}
/** A date at the start of a line, in the shape days have in this design. */
export function DayMark({ date }: { date: string }) {
  const { settings } = useSettings(), { design } = settings, d = parseISODateString(date);
  return <span className={`day-mark mark-${design}`}>{design === 'marble' && <Ball look={stillBall('holiday', d.getDate())} size={46} later />}<Leaf date={d} settings={settings} size={MARK[design]} /></span>;
}
/** How many a list holds. */
export function CountMark({ n }: { n: number }) {
  const { settings: { design } } = useSettings();
  return <span className={`day-mark count mark-${design}`} aria-hidden>{design === 'marble' && <Ball look={stillBall('holiday', n + 4)} size={40} />}<b>{n}</b></span>;
}
