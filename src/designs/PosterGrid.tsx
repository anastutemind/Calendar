import { memo, useLayoutEffect, useRef, type CSSProperties } from 'react';
import type { CalendarType, Settings } from '../types';
import { weekdayNames } from '../utils/numberSystems';
import { weekOrder } from '../utils/weekdays';
import { NEXT, POSTER_NAMES, POSTER_TITLE, TIMES } from './fit';
import { Weeks, type MonthPage } from './MonthGrid';
import { useCurl } from './useCurl';
import { usePager } from './usePager';
import { feel, play } from './sound';
import { PosterTitle } from './MonthHead';

interface PageProps { page: MonthPage; at: -1 | 0 | 1; settings: Settings; others: CalendarType[]; onSelect: (d: Date) => void; onHold: (d: Date) => void; onPick: (c: CalendarType) => void }

/** One sheet: the month's name, the weekdays and the weeks, all on the same paper. */
const Page = memo(function Page({ page, at, settings, others, onSelect, onHold, onPick }: PageProps) {
  const [own, ...beside] = page.spans ?? [];
  return (
    <div className="poster-sheet" data-side={at} inert={at !== 0} aria-hidden={at !== 0} style={{ '--at': at } as CSSProperties}>
      <div className="poster-title" style={{ height: POSTER_TITLE }}>{own && <PosterTitle own={own} others={beside} onPick={onPick} />}</div>
      <div className="grid-names" style={{ height: POSTER_NAMES }}>{weekOrder(settings.firstDayOfWeek).map((i) => <span key={i} className={i === 0 ? 'sunday' : ''}>{weekdayNames.english.short[i].slice(0, 3)}</span>)}</div>
      <Weeks page={page} at={0} how="" settings={settings} others={others} onSelect={onSelect} onHold={onHold} />
      {page.foot}
    </div>
  );
});

/** Poster: a pad of printed sheets, one for each month, that are turned over like paper. */
export function PosterGrid({ page, before, after, settings, others, turned, onSelect, onHold, onTurn, onReach, onPick }: {
  page: MonthPage; before: MonthPage | null; after: MonthPage | null; settings: Settings; others: CalendarType[]; turned: 'from-left' | 'from-right' | '';
  onSelect: (d: Date) => void; onHold: (d: Date) => void; onTurn: (by: 1 | -1) => void; onReach: () => void; onPick: (c: CalendarType) => void;
}) {
  const pad = useRef<HTMLDivElement>(null), height = POSTER_TITLE + POSTER_NAMES + (page.days.length / 7) * (page.fit.row + (settings.dayTimes ? TIMES : 0)) + (page.opened ? page.fit.card : 0) + NEXT;
  const follow = useCurl({ pad, theme: settings.theme, sheetOf: (e) => ({ width: e.clientWidth || window.innerWidth, top: 0, bottom: e.clientHeight || height }) });
  const { track, fingers } = usePager({ page: page.key, onTurn, beside: true, onStart: onReach, follow });
  // A button turns the same sheet over.
  const was = useRef(page.key);
  useLayoutEffect(() => {
    if (was.current === page.key) return;
    was.current = page.key;
    if (turned) follow.settle((turned === 'from-right' ? 1 : -1) * (pad.current?.clientWidth || window.innerWidth), { duration: 0, easing: '' });
  }, [page.key, turned, follow]);
  const sheets = [before && { page: before, at: -1 as const }, { page, at: 0 as const }, after && { page: after, at: 1 as const }].filter((s) => !!s);
  return (
    <div ref={pad} className="month-grid poster-grid" {...fingers} onClick={(e) => { if ((e.target as Element).closest('.cell')) { feel(); play('pin', 'tile-1', 0.5, 0.8); } }}>
      <div ref={track} data-pad className={`grid-days ${settings.gridLines ? 'lined' : ''} ${settings.cellShape}`} style={{ height }}>
        {sheets.map((s) => <Page key={s.page.key} page={s.page} at={s.at} settings={settings} others={others} onSelect={onSelect} onHold={onHold} onPick={onPick} />)}
      </div>
    </div>
  );
}
