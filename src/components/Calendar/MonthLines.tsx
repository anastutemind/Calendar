import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CalendarType, DayData } from '../../types';
import { gridOf, linesOf, rounded, shadeOf, type Label, type Rows } from '../../utils/monthLines';
import { startsMonth, type Basis } from '../../utils/monthView';

const RADIUS = 10;

/**
 * Where the other calendars' months begin: one unbroken, rounded line for each, drawn behind the days.
 * `firsts` finds each week, or the first day in it, which is all that has to be measured.
 */
export function MonthLines({ days, others, basis, firsts, vertical = false, roomy = false, grid = false }: {
  days: DayData[]; others: CalendarType[]; basis: Basis; firsts: (root: HTMLElement) => HTMLElement[]; vertical?: boolean; /** The weeks leave gutters for the lines. */ roomy?: boolean; /** Lines between all the days as well. */ grid?: boolean;
}) {
  const svg = useRef<SVGSVGElement>(null), find = useRef(firsts);
  const [rows, setRows] = useState<Rows | null>(null), [labels, setLabels] = useState<Label[]>([]);

  useLayoutEffect(() => {
    const root = svg.current?.parentElement;
    if (!root) return;
    const cells = find.current(root);
    const measure = () => {
      const box = root.getBoundingClientRect();
      const [width, height] = vertical ? [box.height, box.width] : [box.width, box.height];
      const tops: number[] = [], bottoms: number[] = [];
      for (const cell of cells) {
        // A whole week keeps room round its days for the line and the name of a month that begins in it.
        const c = cell.getBoundingClientRect(), style = getComputedStyle(cell), week = cell.tagName !== 'BUTTON';
        const room = week ? parseFloat(style.paddingTop) : 0, under = week ? parseFloat(style.paddingBottom) : 0;
        tops.push(vertical ? c.left - box.left : c.top - box.top + room);
        bottoms.push(vertical ? c.right - box.left : c.bottom - box.top - under);
      }
      const names = [...root.querySelectorAll('.opening')].map((e) => { const r = e.getBoundingClientRect(); return { left: r.left - box.left - 3, right: r.right - box.left + 3, top: r.top - box.top, bottom: r.bottom - box.top }; });
      setLabels((old) => (JSON.stringify(old) === JSON.stringify(names) ? old : names));
      setRows((old) => (old && old.width === width && old.height === height && old.tops.every((t, i) => t === tops[i]) && old.bottoms.every((t, i) => t === bottoms[i]) ? old : { width, height, tops, bottoms }));
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(root);
    cells.forEach((c) => watch.observe(c));
    return () => watch.disconnect();
  }, [days, vertical]);

  const starts = useMemo(() => others.map((c) => ({ calendar: c, at: days.flatMap((d, i) => (i > 0 && startsMonth(d, c, basis) ? [i] : [])) })), [days, others, basis]);
  const lines = rows && rows.tops.length * 7 === days.length ? linesOf(starts.map((s) => s.at), rows, roomy) : [];
  return (
    <svg ref={svg} className="month-lines" aria-hidden viewBox={rows ? (vertical ? `0 0 ${rows.height} ${rows.width}` : `0 0 ${rows.width} ${rows.height}`) : undefined} preserveAspectRatio="none">
      {rows && rows.tops.length * 7 === days.length && (
        <g transform={vertical ? 'matrix(0 1 1 0 0 0)' : undefined}>
          {starts.map(({ calendar }, n) => {
            const own = lines.filter((l) => l.calendar === n);
            return (
              <g key={calendar} className={calendar}>
                {n === 0 && <path className="shade" d={shadeOf(own.map((l) => l.points), rows, RADIUS)} />}
                {own.filter((l) => rows.bottoms[Math.floor(l.start / 7)] - rows.tops[Math.floor(l.start / 7)] > 8).map((l) => <path key={l.start} className="line" d={rounded(l.points, RADIUS)} />)}
              </g>
            );
          })}
          {grid && <path className="days" d={gridOf(lines, rows, vertical ? [] : labels)} />}
        </g>
      )}
    </svg>
  );
}
