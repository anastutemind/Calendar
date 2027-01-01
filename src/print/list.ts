import type { LanguageOption } from '../types';
import { face, write, type GridStyle } from './draw';
import type { Mark, PrintMonth } from './pages';
import type { Box, Ctx } from './shapes';

/** How much of the dates' width the list beside them takes, and the air between the two. */
export const LIST = 286, BETWEEN = 28;
/** The one size of every list, in every month: about 7.5 points on A4 and 11 on the wall sheet. A name too long for its line is set narrower, never smaller. */
export const SIZE = 15, NARROWEST = 0.8;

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

interface Laid { size: number; days: number; tall: number; rows: { row: Row; day: string; script: LanguageOption; text: string; /** How narrow its letters are set. */ k: number; icon: boolean; tall: number }[] }
function lay(ctx: Ctx, rows: Row[], wide: number, size: number, gap: number): Laid {
  const day = (r: Row) => (r.to ? `${r.from}–${r.to}` : r.from), days = Math.max(size * 1.2, ...rows.map((r) => { ctx.font = face(r.language, size, 700); return ctx.measureText(day(r)).width; })) + size * 0.55;
  const out = rows.map((row) => {
    const s = script(row.mark.name), room = wide - days, name = row.mark.name.trim().replace(/\s+/g, ' ');
    ctx.font = face(s, size, 600); ctx.wordSpacing = s === 'urdu' ? `${size * 0.16}px` : '0px';
    const long = (t: string) => ctx.measureText(t).width, fits = (t: string) => long(t) * NARROWEST <= room;
    // First without what stands in brackets, and only then without its last words.
    let text = fits(name) ? name : name.replace(/ \(.*\)$/, '');
    if (!fits(text)) { const words = text.split(' '); while (words.length > 1 && !fits(`${words.join(' ')}…`)) words.pop(); text = `${words.join(' ').replace(/[,;:\-–]$/, '')}…`; while (!fits(text) && text.length > 2) text = `${text.slice(0, -2)}…`; }
    const w = long(text);
    // Its small picture stands at the edge, and steps aside for a name that needs the whole line.
    return { row, day: day(row), script: s, text, k: Math.min(1, room / w), icon: !!(row.mark.icon || row.mark.image) && w <= room - size * 2, tall: size * LEADING[s] + size * gap };
  });
  return { size, days, rows: out, tall: out.reduce((a, r) => a + r.tall, 0) - size * gap };
}

/** One line for every name. Only a month with more names than its page has lines for comes closer, and then gets smaller. */
export function fitted(ctx: Ctx, rows: Row[], wide: number, tall: number): Laid {
  let l = lay(ctx, rows, wide, SIZE, 0.66);
  for (let gap = 0.6; gap > 0.1 && l.tall > tall; gap -= 0.06) l = lay(ctx, rows, wide, SIZE, gap);
  while (l.size > 6 && l.tall > tall) l = lay(ctx, rows, wide, l.size - 0.5, 0.12);
  return l;
}

/** The names of the month down the side of its dates, all of them whole. */
export function list(ctx: Ctx, rows: Row[], pictures: Map<string, HTMLImageElement>, b: Box, s: GridStyle): void {
  const l = fitted(ctx, rows, b.w, b.h);
  let y = b.y;
  for (const r of l.rows) {
    const { mark, language } = r.row, mid = y + (l.size * LEADING[r.script]) / 2, color = mark.kind === 'holiday' ? s.holiday : mark.kind === 'event' ? s.event : s.ink;
    write(ctx, r.day, b.x + l.days - l.size * 0.55, mid, { size: l.size, color: mark.kind === 'holiday' ? s.holiday : s.ink, language, weight: 700, align: 'right' });
    ctx.save(); ctx.translate(b.x + l.days, 0); ctx.scale(r.k, 1); write(ctx, r.text, 0, mid, { size: l.size, color, language: r.script, weight: 600, align: 'left' }); ctx.restore();
    if (r.icon) {
      const z = l.size * 1.2, x = b.x + b.w - z / 2, img = mark.image && pictures.get(mark.image);
      if (img) { ctx.save(); ctx.beginPath(); ctx.arc(x, mid, z / 2, 0, 7); ctx.clip(); ctx.drawImage(img, x - z / 2, mid - z / 2, z, z); ctx.restore(); }
      else if (mark.icon) { ctx.font = `${z * 0.88}px 'Noto Color Emoji', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000'; ctx.direction = 'ltr'; ctx.fillText(mark.icon, x, mid + z * 0.05); }
    }
    y += r.tall;
  }
}
