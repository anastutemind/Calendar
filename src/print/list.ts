import type { LanguageOption } from '../types';
import { face, lines, write, type GridStyle } from './draw';
import type { Mark, PrintMonth } from './pages';
import type { Box, Ctx } from './shapes';

/** How much of the dates' width the list beside them takes, and the air between the two. */
export const LIST = 288, BETWEEN = 30;

export interface Row { from: string; /** The last of several days in a row with one name. */ to?: string; language: LanguageOption; mark: Mark }

/** A month's names in the order of their dates. A name on days that follow each other is written once. */
export function rowsOf(month: PrintMonth): Row[] {
  const out: (Row & { last: number })[] = [];
  month.days.forEach((d, i) => {
    if (d.inside) for (const mark of d.marks) {
      const before = out.find((r) => r.last === i - 1 && r.mark.name === mark.name && r.mark.kind === mark.kind);
      if (before) { before.to = d.number; before.last = i; } else out.push({ from: d.number, language: d.language, mark, last: i });
    }
  });
  return out;
}

/** The script a name is written in, whatever language the page is in. */
const script = (name: string): LanguageOption => (/[\u0600-\u06ff]/.test(name) ? 'urdu' : /[\u0900-\u097f]/.test(name) ? 'hindi' : 'english');
const LEADING: Record<string, number> = { english: 1.16, urdu: 1.75, hindi: 1.34 };

interface Laid { size: number; days: number; icon: number; tall: number; rows: { row: Row; day: string; script: LanguageOption; lines: string[]; tall: number }[] }
function lay(ctx: Ctx, rows: Row[], wide: number, size: number, gap = 0.5): Laid {
  const day = (r: Row) => (r.to ? `${r.from}–${r.to}` : r.from);
  const days = Math.max(...rows.map((r) => { ctx.font = face(r.language, size, 700); return ctx.measureText(day(r)).width; })) + size * 0.5, icon = rows.some((r) => r.mark.icon || r.mark.image) ? size * 1.45 : 0;
  const out = rows.map((row) => {
    const s = script(row.mark.name);
    ctx.font = face(s, size, 600); ctx.wordSpacing = s === 'urdu' ? `${size * 0.16}px` : '0px';
    const said = lines(ctx, row.mark.name, wide - days - icon);
    return { row, day: day(row), script: s, lines: said, tall: said.length * size * LEADING[s] + size * gap };
  });
  return { size, days, icon, rows: out, tall: out.reduce((a, r) => a + r.tall, 0) - size * gap };
}

/** With many names they come closer and get smaller together, until every one of them is there. One very long word is narrowed by itself. */
export function fitted(ctx: Ctx, rows: Row[], wide: number, tall: number): Laid {
  let l = lay(ctx, rows, wide, 27);
  const long = () => l.rows.some((r) => { ctx.font = face(r.script, l.size, 600); return r.lines.some((t) => ctx.measureText(t).width > wide - l.days - l.icon); });
  while (l.size > 7 && (l.tall > tall || (l.size > 22 && long()))) l = lay(ctx, rows, wide, l.size - 0.5, l.size > 20 ? 0.5 : l.size > 15 ? 0.36 : 0.22);
  return l;
}

/** The names of the month down the side of its dates, all of them whole. */
export function list(ctx: Ctx, rows: Row[], pictures: Map<string, HTMLImageElement>, b: Box, s: GridStyle): void {
  const l = fitted(ctx, rows, b.w, b.h);
  let y = b.y;
  for (const r of l.rows) {
    const { mark, language } = r.row, line = l.size * LEADING[r.script], mid = y + line / 2, color = mark.kind === 'holiday' ? s.holiday : mark.kind === 'event' ? s.event : s.ink;
    write(ctx, r.day, b.x + l.days - l.size * 0.5, mid, { size: l.size, color: mark.kind === 'holiday' ? s.holiday : s.ink, language, weight: 700, align: 'right' });
    r.lines.forEach((text, i) => write(ctx, text, b.x + l.days, mid + i * line, { size: l.size, color, language: r.script, weight: 600, align: 'left', max: b.w - l.days - l.icon }));
    const z = l.size * 1.15, x = b.x + b.w - z / 2, img = mark.image && pictures.get(mark.image);
    if (img) { ctx.save(); ctx.beginPath(); ctx.arc(x, mid, z / 2, 0, 7); ctx.clip(); ctx.drawImage(img, x - z / 2, mid - z / 2, z, z); ctx.restore(); }
    else if (mark.icon) { ctx.font = `${z * 0.88}px 'Noto Color Emoji', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000'; ctx.direction = 'ltr'; ctx.fillText(mark.icon, x, mid + z * 0.05); }
    y += r.tall;
  }
}
