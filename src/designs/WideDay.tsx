import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { CalendarEvent, CalendarType, DayData, LanguageOption } from '../types';
import { useSettings } from '../context/SettingsContext';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { Icon } from '../components/ui';
import { clock } from '../utils/astro';
import { softColor } from '../utils/softColor';
import { clockText } from '../utils/alerts';
import { dayNumberOf, pakshaName, toISODateString } from '../utils/monthView';
import rod from '../assets/marble/rod.webp';
import { Ball } from './Ball';
import { BigNumber } from './Poster';
import { Halo } from './Halo';
import { useLed } from './led';
import { lookOf } from './MarbleGrid';
import { Shape } from './marks';
import { useLettering } from './lettering';
import type { Span } from './MonthHead';
import type { MarbleLook } from './stone';
import { inLine, weekdayLanguage, weekdayName } from '../utils/written';
import { inkUp, inkWidth, layOthers, mainOthers, namesOf, readsOn, skyOf, tileOf } from './words';

interface Props { day: DayData; own: Span; others: Span[]; /** Width of the words, and room left of them. */ width: number; edge: number; aside: number; /** What the phone lays over the foot of the page. */ foot: number; k: number; low: boolean; onPick: (c: CalendarType) => void; onOpen: (d: Date) => void; onEdit: (e: CalendarEvent) => void }

/** The left of the wide layout: the month's name, and the chosen day with all that it holds, down to the one thing its design is known by. */
export function WideDay({ day: chosen, own, others, width, edge, aside, foot, k, low, onPick, onOpen, onEdit }: Props) {
  useLettering();
  const led = useLed(), day = led ?? chosen, { settings } = useSettings(), { design, primaryCalendar: main } = settings, beside = mainOthers(settings), { sun, rise, moon } = skyOf(day.date, settings), place = settings.userLocation;
  const big = (low ? 27 : 27 * Math.min(1.5, k)) * (design === 'wall' ? 1.04 : 1), months = own.one && own.months.includes(' – ') && inkWidth(`${own.months} ${own.year}`, 1, own.language, 600) * big * 0.72 > width ? own.one : `${own.months} ${own.year}`, year = months.lastIndexOf(' ');
  // Its tallest letters stay under the phone's own bar.
  const face = design === 'wall' ? 'Rozha' : 'Geist', bar = low ? 42 * Math.min(1, k) : 56 * k, size = Math.min(big, width / inkWidth(months, 1, own.language, 600, face), own.language === 'urdu' ? (bar * 0.41 + 8) / (inkUp(months.slice(0, year), 'urdu', 600, face) - 0.355) : Infinity), small = 11.5 * (low ? 1 : Math.min(1.42, k)), laid = layOthers(others, small, width, { row: 10, least: 0.82 });
  const names = namesOf(day, [main, ...beside], settings).filter((n) => n.of !== 'yours'), events = [...day.events].sort((a, b) => (a.time ?? '').localeCompare(b.time ?? ''));
  const items: { key: string; name: string; when?: string; color?: string; act: () => void }[] = [...events.map((e) => ({ key: e.id, name: `${e.emoji ? `${e.emoji} ` : ''}${e.title}`, when: e.time ? clockText(e.time) : e.holiday ? 'Day off' : undefined, color: e.holiday ? 'var(--holiday)' : e.color, act: () => onEdit(e) })), ...names.map((n) => ({ key: n.name, name: n.name, color: n.color, act: () => onOpen(day.date) }))];
  const most = low ? 2 : 4, seen = items.length > most ? items.slice(0, most - 1) : items, time = (ms: number | null) => (ms === null ? '' : clock(ms, place).replace(/ [AP]M$/, ''));
  const tongue = weekdayLanguage(settings), when = weekdayName(day.date.getDay(), 'long', settings), sky = [['Sunrise', time(sun.sunrise)], ['Sunset', time(sun.sunset)], ...(low ? [] : [['Moonrise', time(rise.rise)], ['Moonset', time(rise.set)]])].filter((s) => s[1]);
  const open = () => onOpen(day.date), number = design === 'matter' ? dayNumberOf(day, main, settings[`${main}Settings`].language) : '', latin = { marble: 'Geist', tide: 'Familjen Grotesk', poster: 'Instrument Sans', matter: 'Sora', wall: 'Anek', tiles: 'Bricolage Grotesque' }[design];
  // The words on a line are set smaller where a wide typeface would break them.
  const dayPx = Math.min(tongue === 'urdu' ? big * 0.84 : big, (width - big * 0.7) / (inkWidth(number ? `${when} ` : when, 1, tongue, 700, latin) + (number ? inkWidth(number, 1, settings[`${main}Settings`].language, 700, latin) : 0))), skyPx = Math.min(small, (width - small * 1.05) / inkWidth('Sunrise 12:00 Sunset 12:00', 1, 'english', 600, latin)), shade = (c?: string) => (c?.startsWith('#') ? softColor(c, design === 'tide' || design === 'wall' ? 'dark' : settings.theme) : c);
  return (
    <section className={`wide-day ${led ? 'led' : ''}`} style={{ '--big': `${big}px`, '--small': `${small}px`, '--edge-in': `${edge}px`, paddingLeft: edge } as CSSProperties} aria-label="Chosen day">
      <button type="button" className={`wide-title ${own.language}`} style={{ fontSize: size }} onClick={() => onPick(own.calendar)} aria-label={`${months}, choose a month`}>{months.slice(0, year)} <em>{months.slice(year + 1)}</em></button>
      {others.length > 0 && <p className="wide-others" style={{ fontSize: laid.px }}>{others.map((o, i) => <button key={o.calendar} type="button" className={`${o.calendar} ${o.language}`} onClick={() => onPick(o.calendar)} aria-label={`${o.months} ${o.year}, choose a month`}>{laid.lines[i].join(' ')}</button>)}</p>}
      <div key={toISODateString(day.date)} className="wide-said" style={{ width }}>
        {design !== 'wall' && <button type="button" className="wide-when" style={{ fontSize: dayPx }} onClick={open} aria-label="Open the day"><span className={tongue === 'english' ? undefined : tongue}>{when}{number && ' '}{number && <span className={settings[`${main}Settings`].language}>{number}</span>}</span><Icon name="next" size={Math.round(dayPx * 0.66)} /></button>}
        {design !== 'wall' && (beside.length > 0 || main === 'panchang') && <p className="wide-reads">{main === 'panchang' && <i className={`panchang ${settings.panchangSettings.language}`}>{pakshaName(day.panchang.tithi.paksha, settings.panchangSettings.language)}</i>}{beside.map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(day, c, settings)}</i>)}</p>}
        <div className="wide-items">{seen.map((l) => <button key={l.key} type="button" style={{ '--own': shade(l.color) } as CSSProperties} onClick={l.act}><b>{l.name}</b>{l.when && <span> {l.when}</span>}</button>)}
          {items.length > seen.length && <button type="button" className="more" onClick={open}>{items.length - seen.length} more</button>}
          {items.length === 0 && <button type="button" className="quiet" onClick={open}><b>{moon.name}</b><span> {moon.illumination}% lit</span></button>}</div>
        <p className="wide-sky" style={{ fontSize: skyPx }}>{sky.map(([n, t]) => <span key={n}>{n} <b>{t}</b></span>)}</p>
      </div>
      <Seat foot={design === 'marble' || design === 'matter' ? 0 : Math.max(foot, low ? 6 : 14)}>{(height) => <Thing day={day} width={width} edge={edge} aside={aside} height={height} low={low} k={k} when={when} tongue={tongue} onOpen={open} />}</Seat>
    </section>
  );
}

/** What is left of the height, for the one large thing. */
function Seat({ foot, children }: { foot: number; children: (height: number) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null), [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const e = box.current; if (!e) return;
    const measure = () => setHeight(Math.floor(e.clientHeight));
    measure(); const watch = new ResizeObserver(measure); watch.observe(e);
    return () => watch.disconnect();
  }, []);
  return <div ref={box} className="wide-seat" style={{ marginBottom: foot }}>{height > 40 && children(height)}</div>;
}

/** Each design's own way to show a day: a stone, a number, a moon, a leaf or a tile. */
function Thing({ day, width, edge, aside, height, low, k, when, tongue, onOpen }: { day: DayData; width: number; edge: number; aside: number; height: number; low: boolean; k: number; when: string; /** The language the weekday is in. */ tongue: LanguageOption; onOpen: () => void }) {
  const { settings } = useSettings(), { design, primaryCalendar: main } = settings, others = mainOthers(settings), { language } = settings[`${main}Settings`], number = dayNumberOf(day, main, language), key = toISODateString(day.date), off = day.events.some((e) => e.holiday);
  const look = useMemo<MarbleLook>(() => ({ ...lookOf(day, settings, others), dots: [], big: true }), [day, settings, others]);
  const label = `${inLine(`${when} ${number}`, tongue)}, open the day`;
  if (design === 'marble') {
    // The stone stands on a rod that comes in from the edge of the screen. Its own shadow and that of the rod need room below.
    const r = Math.round(Math.min((height - (low ? 20 : 34)) / 2, width * 0.42, 168)), s = r / 78, left = edge + width * 0.48 - r, top = height - 2 * r - (low ? 18 : 30), stand = top + 2 * r;
    return <>
      <i className="wide-rod" style={{ top: stand - 50 * s + r * 0.012, height: 170 * s, left: -240 * s, width: aside + 240 * s + 96 * s, borderImageSource: `url(${rod})`, borderImageWidth: `0 ${240 * s}px 0 0`, '--past': `${96 * s}px` } as CSSProperties} aria-hidden />
      <button key={key} type="button" className="wide-stone" style={{ left, top, width: 2 * r, height: 2 * r }} onClick={onOpen} aria-label={label}><Ball look={look} size={2 * r} /></button>
    </>;
  }
  if (design === 'matter') {
    const { moon } = skyOf(day.date, settings), r = Math.round(Math.min(height * 0.36, width * 0.34, 150)), y = Math.round(height * 0.5), x = edge + width * 0.46;
    return <Halo className="wide-halo" x={x / aside} y={y} r={r} height={height} floor={height} stir={key}><button type="button" className="halo-body" style={{ left: x - r, top: y - r, width: 2 * r, height: 2 * r, margin: 0 }} onClick={onOpen} aria-label={label}><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle === 'emoji' ? 'emoji' : 'realistic'} size={2 * r} south={settings.userLocation.latitude < 0} /></button></Halo>;
  }
  if (design === 'wall') {
    const w = Math.min(width, height * 0.92), h = Math.min(height - 10, w * 1.16), strip = Math.round(15 * Math.min(1.4, k)), foot = Math.round((others.length ? 30 : 12) * Math.min(1.4, k)), head = Math.round(28 * Math.min(1.4, k));
    return <button key={key} type="button" className="wide-leaf" style={{ left: edge, top: 8, width, height: h, '--strip': `${strip}px` } as CSSProperties} onClick={onOpen} aria-label={label}>
      <i className="under two" /><i className="under" /><span className="paper"><i className="strip" aria-hidden>{Array.from({ length: Math.floor(width / 20) }, (_, i) => <em key={i} />)}</i><strong style={{ height: head, lineHeight: `${head}px` }}><span className={tongue === 'english' ? undefined : tongue}>{when}</span></strong>
        <b className={language} style={{ height: h - strip - head - foot, lineHeight: `${h - strip - head - foot}px`, fontSize: Math.min((h - strip - head - foot) * 1.12, (width * 0.8) / inkWidth(number, 1, language, 400, 'Rozha')) }}>{number}</b>
        <small style={{ height: foot }}>{others.slice(0, 2).map((c) => <i key={c} className={`${c} ${settings[`${c}Settings`].language}`}>{readsOn(day, c, settings)}</i>)}</small></span></button>;
  }
  if (design === 'tiles') {
    const h = Math.min(height, width * 0.9), gap = low ? 6 : 9, two = others.length > 0, main2 = two ? Math.round((width - gap) * 0.62) : width, tone = tileOf(day, namesOf(day, [main, ...others], settings)[0]);
    return <div key={key} className="wide-tiles" style={{ left: edge, width, height: h, top: Math.max(0, height - h - 4), gap, gridTemplateColumns: two ? `${main2}px 1fr` : '1fr' }}>
      <button type="button" className={`first ${off ? 'holiday' : tone}`} onClick={onOpen} aria-label={label}><b className={language} style={{ fontSize: Math.min(h * 0.74, (main2 * 0.74) / inkWidth(number, 1, language, 800, 'Bricolage Grotesque')) }}>{number}</b></button>
      {two && <span style={{ gap }}>{others.slice(0, 2).map((c) => { const { language: l } = settings[`${c}Settings`]; return <button key={c} type="button" className={c} onClick={onOpen} tabIndex={-1} aria-label={readsOn(day, c, settings)}><Shape of={c} size={Math.round(h * 0.1)} /><b className={l} style={{ fontSize: h * (others.length > 1 ? 0.2 : 0.26) }}>{dayNumberOf(day, c, l)}</b></button>; })}</span>}
    </div>;
  }
  return <button key={key} type="button" className={`wide-number ${day.isToday ? 'now' : off ? 'off' : ''}`} style={{ left: edge, width, height }} onClick={onOpen} aria-label={label}>{design === 'poster' ? <BigNumber text={number} language={language} width={width} height={height - 4} /> : <svg width={width} height={height} aria-hidden><text className={language} x={0} y={height - (language === 'urdu' ? height * 0.12 : 2)} fontSize={Math.min((height - 6) / 0.7, width / inkWidth(number, 1, language, 700, 'Familjen Grotesk'))}>{number}</text></svg>}</button>;
}
