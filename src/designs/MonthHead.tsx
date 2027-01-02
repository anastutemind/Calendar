import { POSTER_TITLE } from './fit';
import type { MonthPage } from './MonthGrid';
import { useEffect, useState, type CSSProperties } from 'react';
import type { CalendarType, DayData } from '../types';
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
import { mainOthers, namesOf, readsOn, skyOf, inkWidth, layOthers } from './words';
import { useMonthWidth, useShare } from './room';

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

/** Draws a heading again once its lettering has arrived, since what fits is measured with it. */
export function useLettering() {
  const [, again] = useState(0);
  useEffect(() => { let on = true; document.fonts?.ready.then(() => { if (on) again(1); }); return () => { on = false; }; }, []);
}

/** The way back to today. It shows only when today is somewhere else. */
const ToToday = ({ here, onToday }: Pick<HeadProps, 'here' | 'onToday'>) => (here ? null : <button type="button" className="to-today" onClick={onToday}>Today</button>);

/** What the buttons of a low heading take from the line that the month's name is in. */
export const TURNS = 126;
/** Week or month, and the pages either side. Where the name of the month is in the same line, `bare` leaves the way back to today to the line above. */
function Turns({ week, here, bare, onStep, onToday, onWeek }: Pick<HeadProps, 'week' | 'here' | 'onStep' | 'onToday' | 'onWeek'> & { bare?: boolean }) {
  const of = week ? 'week' : 'month', { low } = useShare();
  // A phone on its side has one line for all of this. Today takes the place of the week there while today is somewhere else.
  return low ? (
    <div className="turns-bar">
      {here ? <button type="button" className="turn" onClick={onWeek} aria-label={week ? 'Show the whole month' : 'Show the week'}><Icon name={week ? 'month' : 'rows'} size={20} /></button> : <button type="button" className="turn now" onClick={onToday}>Today</button>}
      <button type="button" className="turn" onClick={() => onStep(-1)} aria-label={`Previous ${of}`}><Icon name="back" size={22} /></button>
      <button type="button" className="turn" onClick={() => onStep(1)} aria-label={`Next ${of}`}><Icon name="next" size={22} /></button>
    </div>
  ) : (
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
  const { focus, own, others, height, onPick, onPlace, onOpen } = props, { settings } = useSettings(), { low, month: across } = useShare();
  const { moon, rise } = skyOf(focus.date, settings), main = settings.primaryCalendar, { language } = settings[`${main}Settings`], place = settings.userLocation;
  const k = Math.min(1, height / 306), r = Math.round(76 * k), y = Math.round(Math.min(height * 0.477, height - 78 - r)), named = namesOf(focus, [main, ...mainOthers(settings)], settings)[0], key = toISODateString(focus.date);
  useLettering();
  // A long name is set smaller beside the buttons, and never cut.
  const fits = (text: string, taken: number) => Math.min(own.language === 'english' ? 23 : 24, (across - taken) / inkWidth(text, 1, own.language, 600, 'Sora'));
  // The week needs the room for its seven lines, each with its own moon.
  if (props.week || low) return (
    <header className="matter-head in-week">
      <div className="matter-bar">
        <button type="button" className={`big-title ${own.language}`} style={{ fontSize: fits(own.months, low ? 26 + TURNS : props.here ? 202 : 272) }} onClick={() => onPick(own.calendar)} aria-label={`${own.months} ${own.year}, choose a month`}>{own.months}</button>
        <Turns {...props} /><ThemeButton />
      </div>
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
        <button key={key} type="button" className="matter-day" onClick={onOpen} aria-label={`${focus.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}, open the day`}>
          <b className={language}>{dayNumberOf(focus, main, language)}</b>
          <span className="matter-named">
            <small>{focus.date.toLocaleDateString('en-US', { weekday: 'long' })}{focus.isToday && ', today'}</small>
            <strong style={named && { color: named.holiday || named.of !== 'yours' ? named.color : undefined }}>{named?.name ?? moon.name}</strong>
            <small>{rise.rise !== null ? `Moon rises ${clock(rise.rise, place)}` : rise.set !== null ? `Moon sets ${clock(rise.set, place)}` : `${moon.illumination}% lit`}</small>
          </span>
          <span className="matter-others">{mainOthers(settings).map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(focus, c, settings)}</i>)}</span>
        </button>
      </div>
      <div className="matter-bar">
        <button type="button" className={`big-title ${own.language}`} onClick={() => onPick(own.calendar)} style={{ fontSize: fits(`${own.months} ${own.year}`, 160) }} aria-label={`${own.months} ${own.year}, choose a month`}>{own.months} <em>{own.year}</em></button>
        <Turns {...props} bare />
      </div>
      <Spans others={others} onPick={onPick} px={13} edge={22} />
    </header>
  );
}

/** The photograph of the month across the top, as on a calendar from the printer, with the name of the month over it. */
function WallHead(props: HeadProps) {
  const { focus, own, others, height, onPick, onPlace } = props, month = focus.gregorian.month;
  // Long names are set smaller, as a printer would, so that the name always fills its line.
  const { low } = useShare(), size = Math.min(84, Math.round(500 / Math.max(5, own.months.length))) * (low ? 0.42 : Math.min(1, (height - 62) / 134));
  // The two beside it are fetched ahead, so that the picture is there when the month is.
  useEffect(() => { for (const by of [1, 11]) new Image().src = SCENES[(month + by) % 12]; }, [month]);
  return (
    <header className="wall-head" style={{ height, '--hue': MONTH_INK[month], '--size': `${size.toFixed(1)}px`, '--head': `${height}px` } as CSSProperties}>
      <img key={month} className="wall-scene" src={SCENES[month]} alt="" />
      <div className="head-top"><PlaceName onOpen={onPlace} /><Turns {...props} /><ThemeButton /></div>
      <button type="button" className="wall-title" onClick={() => onPick(own.calendar)} aria-label={`${own.months} ${own.year}, choose a month`}>
        <b className={own.language}>{own.months}</b><em className={`${own.language} ${own.year.includes(' – ') ? 'two' : ''}`}>{own.year}</em>
      </button>
      <Spans others={others} onPick={onPick} px={17.5} edge={18} />
    </header>
  );
}

/** Only the bar at the very top: the month's name lies on the page itself, and is turned with it. A week has its name here. */
function TideHead(props: HeadProps) {
  const { own, height, onPick, onPlace, week } = props;
  return (
    <header className="tide-head" style={{ height: week ? height + 56 : height }}>
      <div className="head-top"><PlaceName onOpen={onPlace} /><Turns {...props} /><ThemeButton /></div>
      {week && <button type="button" className={`big-title ${own.language}`} onClick={() => onPick(own.calendar)} aria-label={`${own.months} ${own.year}, choose a month`}>{own.months}</button>}
    </header>
  );
}

/** The month's name, small and exact, since the number under it does the talking. It is printed on the sheet, and turned with it. */
type Name = NonNullable<MonthPage['spans']>[number];
export function PosterTitle({ own, others, onPick }: { own: Name; others: Name[]; onPick: (c: CalendarType) => void }) {
  useLettering();
  const { low, month: across } = useShare(), room = across - 54 - (low ? TURNS : 0), name = inkWidth(`${own.months} ${own.year}`, 1, own.language, 600), laid = layOthers(others, 14, room - name * 18);
  return (<>
  <button type="button" className={`big-title ${own.language}`} style={{ fontSize: Math.min(22, (room - laid.width) / name) }} onClick={() => onPick(own.calendar)} aria-label={`${own.months} ${own.year}, choose a month`}>{own.months} {own.year}</button>
  <span style={{ fontSize: laid.px }}>{others.map((s, i) => <button key={s.calendar} type="button" className={`${s.calendar} ${s.language}`} onClick={() => onPick(s.calendar)}>{laid.lines[i].join(' ')}</button>)}</span>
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

/** The name of the month on the wall above the track, and beside it the year and the other months. */
function MarbleHead(props: HeadProps) {
  const { own, others, height, onPick, onPlace } = props, several = others.length > 1;
  useLettering();
  const { low, month: across } = useShare(), room = across - 58 - (low ? TURNS : 0), name = inkWidth(own.months, 1, own.language), laid = layOthers(others, several ? 12 : 13, room - name * Math.min(30, (room * 0.66) / name), { split: several ? 99 : 20 });
  return (
    <header className="marble-head" style={{ height, '--size': `${Math.min(40, (room - Math.max(laid.width, inkWidth(own.year, 15, own.language))) / name).toFixed(1)}px` } as CSSProperties}>
      <div className="head-top"><PlaceName onOpen={onPlace} /><Turns {...props} /><ThemeButton /></div>
      <div className="marble-title">
        <button type="button" className={`big-title ${own.language}`} onClick={() => onPick(own.calendar)} aria-label={`${own.months} ${own.year}, choose a month`}>{own.months}</button>
        <p style={{ fontSize: laid.px }}><b className={own.language}>{own.year}</b>{others.map((o, i) => <button key={o.calendar} type="button" className={`${o.calendar} ${o.language}`} onClick={() => onPick(o.calendar)} aria-label={`${o.months} ${o.year}, choose a month`}>{laid.lines[i].map((l) => <span key={l}>{l}</span>)}</button>)}</p>
      </div>
    </header>
  );
}

/** The month's name in full colour, and one small line for the other calendars. Tapping any of them chooses a month of that calendar. */
function TilesHead(props: HeadProps) {
  const { own, others, height, week, onPick, onPlace } = props, name = week ? own.months : own.months.split(' – ')[0], { low, month: across } = useShare(), wide = across - 28;
  useLettering();
  // A long name is set smaller beside the buttons, and never cut.
  const size = Math.min(low ? 30 : 46, (wide - (low ? TURNS : 152)) / inkWidth(name, 1, own.language, 800, 'Bricolage Grotesque')), year = inkWidth(own.year, 15, own.language, 700);
  const laid = layOthers(others, 14, wide - year - 34 * others.length, { row: 0 });
  return (
    <header className="tiles-head" style={{ height, '--size': `${size}px` } as CSSProperties}>
      <div className="tiles-place"><PlaceName onOpen={onPlace} /><ToToday {...props} /></div>
      <div className="tiles-top">
        <button type="button" className={`big-title ${own.language}`} onClick={() => onPick(own.calendar)} aria-label={`${own.months} ${own.year}, choose a month`}>{week ? own.months : name}</button>
        <Turns {...props} bare /><ThemeButton />
      </div>
      <p className="tiles-others"><b className={own.language}>{own.year}</b>{others.map((o, i) => <button key={o.calendar} type="button" className={o.calendar} style={{ fontSize: laid.px }} onClick={() => onPick(o.calendar)} aria-label={`${o.months} ${o.year}, choose a month`}><Shape of={o.calendar} size={11} /><span className={o.language}>{laid.lines[i].join(' ')}</span></button>)}</p>
    </header>
  );
}
