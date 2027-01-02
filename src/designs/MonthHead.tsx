import { fitHeading, HEADINGS, headingWidth, lineOf, POSTER_TITLE, type Heading } from './fit';
import type { MonthPage } from './MonthGrid';
import { useEffect, useState, type CSSProperties } from 'react';
import type { CalendarType, DayData, Design } from '../types';
import { useSettings } from '../context/SettingsContext';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { PlaceName } from '../components/PlaceChooser';
import { Icon, ThemeButton } from '../components/ui';
import { clock } from '../utils/astro';
import { dayNumberOf, toISODateString } from '../utils/monthView';
import { Halo } from './Halo';
import { MONTH_INK } from './palettes';
import { SCENES } from './scenes';
import { Shape } from './marks';
import { mainOthers, namesOf, readsOn, skyOf, inkUp, inkWidth, layOthers, type Beside, type Laid } from './words';
import { clockRoom, useMonthWidth } from './room';
import { Written } from './Written';
import { spoken } from '../utils/written';

export interface Span { calendar: CalendarType; language: string; months: string; year: string; one?: string }
interface HeadProps {
  focus: DayData; own: Span; /** The main calendar's month, also while the title is a week. */ month: Span; others: Span[]; height: number; week: boolean; here: boolean;
  onPick: (c: CalendarType) => void; onStep: (by: 1 | -1) => void; onToday: () => void; onWeek: () => void; onPlace: () => void; onOpen: () => void;
}

/** The heading of the month page. Each design has its own; all of them do the same things. */
export function MonthHead(props: HeadProps) {
  const { settings: { design } } = useSettings();
  return design === 'wall' ? <WallHead {...props} /> : design === 'tiles' ? <TilesHead {...props} /> : design === 'marble' ? <MarbleHead {...props} /> : design === 'tide' ? <TideHead {...props} /> : design === 'poster' ? <PosterHead {...props} /> : <MatterHead {...props} />;
}

/** Draws a heading again once its lettering has arrived, since what fits is measured with it. Gives how often some has. */
export function useLettering() {
  const [times, again] = useState(0);
  useEffect(() => {
    let on = true;
    const fonts = document.fonts, tell = () => { if (on) again((n) => n + 1); };
    fonts?.ready.then(tell); fonts?.addEventListener?.('loadingdone', tell);
    return () => { on = false; fonts?.removeEventListener?.('loadingdone', tell); };
  }, []);
  return times;
}

/**
 * The name of the month with its year, as large as the room allows, and the lines of the other calendars beside it where a design has them there.
 * Those give way until the heading is as large as `aim`; what is left after that is the heading's.
 */
export function layHeading(design: Design, own: Heading, across: number, { high, most, taken, beside = [], px = 13, split, aim = 28 }: { /** From the foot of its line to what stands over it. */ high?: number; most?: number; taken?: number; beside?: Beside[]; px?: number; split?: number; aim?: number } = {}): { title: ReturnType<typeof fitHeading>; laid: Laid } {
  const set = HEADINGS[design], ruler = { wide: (t: string, light: boolean) => inkWidth(t, 1, own.language, light ? set.light : set.weight, set.latin), up: (t: string) => inkUp(t, own.language, set.weight, set.latin) };
  const room = across - (taken ?? set.taken), fit = { most: Math.min(most ?? Infinity, set.most[own.language] ?? 40), high, line: lineOf(set, own.language), mid: set.mid, box: set.box };
  const laid = layOthers(beside, px, room - 14 - Math.min(room * 0.62, headingWidth(own, ruler) * aim), { split });
  return { laid, title: fitHeading(own, { ...fit, room: beside.length ? room - 14 - laid.width : room }, ruler) };
}
export function BigTitle({ own, title, onPick }: { own: Span | Name; title: ReturnType<typeof fitHeading>; onPick: (c: CalendarType) => void }) {
  return <button type="button" className={`big-title ${own.language}`} style={{ fontSize: title.px }} onClick={() => onPick(own.calendar)} aria-label={`${own.months} ${own.year}, choose a month`}>{title.months}{title.year && <> <em>{title.year}</em></>}</button>;
}

/** The way back to today. It shows only when today is somewhere else. */
const ToToday = ({ here, onToday }: Pick<HeadProps, 'here' | 'onToday'>) => (here ? null : <button type="button" className="to-today" onClick={onToday}>Today</button>);

/** Week or month, and the pages either side. Where the name of the month is in the same line, `bare` leaves the way back to today to the line above. */
function Turns({ week, here, bare, onStep, onToday, onWeek }: Pick<HeadProps, 'week' | 'here' | 'onStep' | 'onToday' | 'onWeek'> & { bare?: boolean }) {
  const of = week ? 'week' : 'month';
  return (
    <div className="turns-bar">
      {!bare && <ToToday here={here} onToday={onToday} />}
      <button type="button" className="turn" onClick={onWeek} aria-label={week ? 'Show the whole month' : 'Show the week'}><Icon name={week ? 'month' : 'rows'} size={21} /></button>
      <button type="button" className="turn" onClick={() => onStep(-1)} aria-label={`Previous ${of}`}><Icon name="back" size={23} /></button>
      <button type="button" className="turn" onClick={() => onStep(1)} aria-label={`Next ${of}`}><Icon name="next" size={23} /></button>
    </div>
  );
}

const Spans = ({ others, onPick, px, edge }: Pick<HeadProps, 'others' | 'onPick'> & { px: number; edge: number }) => { useLettering(); const laid = layOthers(others, px, useMonthWidth() - 2 * edge, { row: 14 }); return others.length === 0 ? null : (
  <p className="spans" style={{ fontSize: laid.px }}>{others.map((o, i) => <button key={o.calendar} type="button" className={`${o.calendar} ${o.language}`} onClick={() => onPick(o.calendar)} aria-label={`${o.months} ${o.year}, choose a month`}>{laid.lines[i].join(' ')}</button>)}</p>
); };

function MatterHead(props: HeadProps) {
  const { focus, own, others, height, onPick, onPlace, onOpen } = props, { settings } = useSettings(), across = useMonthWidth();
  const { moon, rise } = skyOf(focus.date, settings), main = settings.primaryCalendar, { language } = settings[`${main}Settings`], place = settings.userLocation;
  const k = Math.min(1, height / 306), r = Math.round(76 * k), y = Math.round(Math.min(height * 0.477, height - 78 - r)), named = namesOf(focus, [main, ...mainOthers(settings)], settings)[0], key = toISODateString(focus.date);
  useLettering();
  // The week needs the room for its seven lines, each with its own moon. Its name has a line to itself, as the days it gives are long.
  if (props.week) return (
    <header className="matter-head in-week">
      <div className="head-top"><PlaceName onOpen={onPlace} /><Turns {...props} /><ThemeButton /></div>
      <div className="matter-bar"><BigTitle own={own} title={layHeading('matter', own, across, { taken: 44, high: 52 }).title} onPick={onPick} /></div>
      <Spans others={others} onPick={onPick} px={13} edge={22} />
    </header>
  );
  return (
    <header className="matter-head">
      <div className="matter-sky" style={{ height, '--k': k } as CSSProperties}>
        <Halo x={0.5} y={y} r={r} height={height} floor={Math.round(height * 0.86)} stir={key}>
          <span className="halo-body" style={{ top: y - r, width: 2 * r, height: 2 * r }}><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle === 'emoji' ? 'emoji' : 'realistic'} size={2 * r} south={place.latitude < 0} /></span>
        </Halo>
        <div className="head-top"><PlaceName onOpen={onPlace} /><ToToday {...props} /><ThemeButton /></div>
        <button key={key} type="button" className="matter-day" onClick={onOpen} aria-label={`${spoken(focus.date, settings, { weekday: 'long', day: 'numeric', month: 'long' })}, open the day`}>
          <b className={language}>{dayNumberOf(focus, main, language)}</b>
          <span className="matter-named">
            <small><Written date={focus.date} parts={{ weekday: 'long' }} />{focus.isToday && ', today'}</small>
            <strong style={named && { color: named.holiday || named.of !== 'yours' ? named.color : undefined }}>{named?.name ?? moon.name}</strong>
            <small>{rise.rise !== null ? `Moon rises ${clock(rise.rise, place)}` : rise.set !== null ? `Moon sets ${clock(rise.set, place)}` : `${moon.illumination}% lit`}</small>
          </span>
          <span className="matter-others">{mainOthers(settings).map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(focus, c, settings)}</i>)}</span>
        </button>
      </div>
      <div className="matter-bar">
        <BigTitle own={own} title={layHeading('matter', own, across, { high: 50 }).title} onPick={onPick} />
        <Turns {...props} bare />
      </div>
      <Spans others={others} onPick={onPick} px={13} edge={22} />
    </header>
  );
}

/** The photograph of the month across the top, as on a calendar from the printer, with the name of the month over it. */
function WallHead(props: HeadProps) {
  const { focus, own, others, height, onPick, onPlace } = props, month = focus.gregorian.month;
  useLettering();
  // Long names are set smaller, as a printer would, so that the name and its year always fill their line, clear of the buttons over them.
  const { title } = layHeading('wall', own, useMonthWidth(), { most: 84 * Math.min(1, (height - 62) / 134), high: height - clockRoom() - 40 - (others.length ? 36 : 5) });
  // The two beside it are fetched ahead, so that the picture is there when the month is.
  useEffect(() => { for (const by of [1, 11]) new Image().src = SCENES[(month + by) % 12]; }, [month]);
  return (
    <header className="wall-head" style={{ height, '--hue': MONTH_INK[month] } as CSSProperties}>
      <img key={month} className="wall-scene" src={SCENES[month]} alt="" />
      <div className="head-top"><PlaceName onOpen={onPlace} /><Turns {...props} /><ThemeButton /></div>
      <button type="button" className="wall-title" onClick={() => onPick(own.calendar)} aria-label={`${own.months} ${own.year}, choose a month`}>
        <b className={own.language} style={{ fontSize: title.px }}>{title.months}{title.year && <> <em>{title.year}</em></>}</b>
      </button>
      <Spans others={others} onPick={onPick} px={17.5} edge={18} />
    </header>
  );
}

/** Only the bar at the very top: the month's name lies on the page itself, and is turned with it. A week has its name here. */
function TideHead(props: HeadProps) {
  const { own, height, onPick, onPlace, week } = props, across = useMonthWidth();
  useLettering();
  return (
    <header className="tide-head" style={{ height: week ? height + 56 : height }}>
      <div className="head-top"><PlaceName onOpen={onPlace} /><Turns {...props} /><ThemeButton /></div>
      {week && <BigTitle own={own} title={layHeading('tide', own, across, { most: 32, high: 62 }).title} onPick={onPick} />}
    </header>
  );
}

/** The month's name, small and exact, since the number under it does the talking. It is printed on the sheet, and turned with it. */
type Name = NonNullable<MonthPage['spans']>[number];
export function PosterTitle({ own, others, onPick }: { own: Name; others: Name[]; onPick: (c: CalendarType) => void }) {
  useLettering();
  const { title, laid } = layHeading('poster', own, useMonthWidth(), { beside: others, px: 14, aim: 18, high: 52 });
  return (<>
  <BigTitle own={own} title={title} onPick={onPick} />
  {others.length > 0 && <span style={{ fontSize: laid.px }}>{others.map((s, i) => <button key={s.calendar} type="button" className={`${s.calendar} ${s.language}`} onClick={() => onPick(s.calendar)}>{laid.lines[i].join(' ')}</button>)}</span>}
  </>);
}

/** Only the bar at the very top. A week has its name here. */
function PosterHead(props: HeadProps) {
  const { own, others, height, onPick, onPlace, week } = props;
  return (
    <header className="poster-head" style={{ height: week ? height + POSTER_TITLE : height }}>
      <div className="head-top"><PlaceName onOpen={onPlace} /><Turns {...props} /><ThemeButton /></div>
      {week && <div className="poster-title" style={{ position: 'absolute', inset: 'auto 0 0', height: POSTER_TITLE }}><PosterTitle own={own} others={others} onPick={onPick} /></div>}
    </header>
  );
}

/** The name of the month and its year on the wall above the track, and beside them the other months. */
function MarbleHead(props: HeadProps) {
  const { own, others, height, onPick, onPlace } = props, several = others.length > 1;
  useLettering();
  const { title, laid } = layHeading('marble', own, useMonthWidth(), { beside: others, px: several ? 12 : 13, split: several ? 99 : 20, high: height - clockRoom() - 54 });
  return (
    <header className="marble-head" style={{ height }}>
      <div className="head-top"><PlaceName onOpen={onPlace} /><Turns {...props} /><ThemeButton /></div>
      <div className="marble-title">
        <BigTitle own={own} title={title} onPick={onPick} />
        {others.length > 0 && <p style={{ fontSize: laid.px }}>{others.map((o, i) => <button key={o.calendar} type="button" className={`${o.calendar} ${o.language}`} onClick={() => onPick(o.calendar)} aria-label={`${o.months} ${o.year}, choose a month`}>{laid.lines[i].map((l) => <span key={l}>{l}</span>)}</button>)}</p>}
      </div>
    </header>
  );
}

/** The month's name in full colour, and one small line for the other calendars. Tapping any of them chooses a month of that calendar. */
function TilesHead(props: HeadProps) {
  const { own, others, height, onPick, onPlace } = props, across = useMonthWidth();
  useLettering();
  // A long name is set smaller beside the buttons, and never cut.
  const { title } = layHeading('tiles', own, across, { high: 53 }), laid = layOthers(others, 14, across - 28 - 34 * others.length + 16, { row: 0 });
  return (
    <header className="tiles-head" style={{ height }}>
      <div className="tiles-place"><PlaceName onOpen={onPlace} /><ToToday {...props} /></div>
      <div className="tiles-top">
        <BigTitle own={own} title={title} onPick={onPick} />
        <Turns {...props} bare /><ThemeButton />
      </div>
      {others.length > 0 && <p className="tiles-others">{others.map((o, i) => <button key={o.calendar} type="button" className={o.calendar} style={{ fontSize: laid.px }} onClick={() => onPick(o.calendar)} aria-label={`${o.months} ${o.year}, choose a month`}><Shape of={o.calendar} size={11} /><span className={o.language}>{laid.lines[i].join(' ')}</span></button>)}</p>}
    </header>
  );
}
