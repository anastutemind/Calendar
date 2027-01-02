import { fonts } from '../designs/fonts';
import type { LanguageOption } from '../types';
import type { Mark, PrintDay, PrintMonth } from './pages';
import { softColor } from '../utils/softColor';
import { circle, round, type Box, type Ctx } from './shapes';

/** A picture for one page, with the part of it that shows. */
export interface Photo { image: CanvasImageSource & { width: number; height: number }; /** The same picture, only its light and colour. */ soft: HTMLCanvasElement; /** Its strongest colour, dark enough for type on white. */ accent: string; zoom: number; x: number; y: number }

/** Whose calendar it is, for pages given to customers or family. */
export interface Owner { name: string; phone: string; address: string; web: string; logo: ImageBitmap | null }

export interface Page { owner: Owner; month: PrintMonth; photo: Photo; /** The page is 1200 wide in its own units, whatever is printed. */ height: number; moonFace: HTMLImageElement; showMoon: boolean; /** Where the dates begin, once drawn. */ dates?: number; pictures: Map<string, HTMLImageElement> }

export const WIDE = 1200;
const SANS = "'Schibsted Grotesk', 'Noto Color Emoji', sans-serif", SERIF = "'Print Serif', Georgia, serif";
export const face = (language: LanguageOption, size: number, weight = 600, serif = false) =>
  language === 'urdu' ? `${weight >= 600 ? 700 : 400} ${size * 0.92}px '${fonts().urdu}', 'Schibsted Grotesk', serif`
    : language === 'arabic' ? `${weight >= 600 ? 700 : 400} ${size}px 'Noto Sans Arabic', sans-serif`
      : language === 'hindi' ? `${weight >= 600 ? 700 : 400} ${size}px '${fonts().hindi}', serif`
        : fonts().english !== 'own' ? `${weight} ${size}px '${fonts().english}', 'Noto Color Emoji', serif` : serif ? `400 ${size}px ${SERIF}` : `${weight} ${size}px ${SANS}`;

interface Written { size: number; color: string; language?: LanguageOption; weight?: number; serif?: boolean; align?: CanvasTextAlign; max?: number }

/** Writes a line around its middle, smaller if it would not fit, and says how wide it came out. */
export function write(ctx: Ctx, text: string, x: number, y: number, { size, color, language = 'english', weight = 600, serif = false, align = 'center', max = Infinity }: Written): number {
  ctx.font = face(language, size, weight, serif); ctx.wordSpacing = language === 'urdu' ? `${size * 0.16}px` : '0px';
  ctx.direction = language === 'urdu' || language === 'arabic' ? 'rtl' : 'ltr';
  ctx.textAlign = align; ctx.fillStyle = color; 
  const wide = ctx.measureText(text).width, k = Math.min(1, max / wide);
  if (k < 1) ctx.font = face(language, size * k, weight, serif);
  ctx.textBaseline = 'alphabetic';
  // Every script sits on the middle of its digits or letters, not on the box of its font.
  const m = ctx.measureText(language === 'urdu' ? text : language === 'hindi' ? text : 'H0');
  ctx.fillText(text, x, y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  return wide * k;
}

/** A name broken between its words, never inside one. */
function lines(ctx: Ctx, text: string, max: number): string[] {
  const out: string[] = [];
  for (const word of text.split(/\s+/)) {
    const now = out[out.length - 1];
    if (now !== undefined && ctx.measureText(`${now} ${word}`).width <= max) out[out.length - 1] = `${now} ${word}`; else out.push(word);
  }
  return out;
}

/** How small a name may get, beside the size it has with room to spare. */
const LEAST = 0.62;
interface Named { size: number; /** How many of the day's names are there. */ count: number; rows: { text: string; mark: Mark }[] }

/** The names of a day, every one of them whole. With little room they get smaller together; only when that is not enough does the last one go. */
export function names(ctx: Ctx, marks: Mark[], max: number, tall: number, size: number): Named {
  for (let count = marks.length; count > 0; count--) for (let k = 1; k > LEAST - 0.01; k -= 0.04) {
    const z = size * k;
    ctx.font = face('english', z, 600); ctx.wordSpacing = '0px';
    const rows = marks.slice(0, count).flatMap((mark) => lines(ctx, mark.name, max).map((text) => ({ text, mark })));
    if (rows.length * z * 1.12 <= tall + z * 0.12 && rows.every((r) => ctx.measureText(r.text).width <= max)) return { size: z, count, rows };
  }
  return { size: size * LEAST, count: 0, rows: marks.slice(0, 1).map((mark) => ({ text: mark.name, mark })) };
}

const place = (ctx: Ctx, p: Photo, image: CanvasImageSource, b: Box) => {
  const k = Math.max(b.w / p.image.width, b.h / p.image.height) * p.zoom, w = p.image.width * k, h = p.image.height * k;
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, b.x - (w - b.w) * p.x, b.y - (h - b.h) * p.y, w, h);
};

/** The picture of the page, whole or inside a shape. */
export function picture(ctx: Ctx, page: Page, b: Box, shape?: Path2D, photo = page.photo): void {
  ctx.save();
  if (shape) ctx.clip(shape); else { ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); }
  place(ctx, photo, photo.image, b);
  ctx.restore();
}

/** Whatever is filled next casts a soft shadow. Shadows ignore the page's scale, so it is added here. */
export function shadow(ctx: Ctx, blur: number, down: number, color = 'rgb(0 0 0 / 0.45)'): void {
  const k = ctx.getTransform().a;
  ctx.shadowBlur = blur * k; ctx.shadowOffsetY = down * k; ctx.shadowColor = color;
}

/** The moon as photographed, lit the way it is that night. */
export function moon(ctx: Ctx, page: Page, x: number, y: number, r: number, angle: number): void {
  const a = ((angle % 360) + 360) % 360, waxing = a < 180, bulge = Math.abs(Math.cos((a * Math.PI) / 180)) * r, crescent = a < 90 || a > 270;
  ctx.save();
  ctx.translate(x, y);
  if (page.month.south) ctx.rotate(Math.PI);
  ctx.fillStyle = '#10151f'; ctx.fill(circle(0, 0, r));
  ctx.save(); ctx.clip(circle(0, 0, r)); ctx.globalAlpha = 0.25; ctx.drawImage(page.moonFace, -r * 1.04, -r * 1.04, r * 2.08, r * 2.08); ctx.restore();
  if (!waxing) ctx.scale(-1, 1);
  const lit = new Path2D(`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${bulge} ${r} 0 0 ${crescent ? 0 : 1} 0 ${-r}Z`);
  ctx.clip(lit);
  if (!waxing) ctx.scale(-1, 1);
  ctx.drawImage(page.moonFace, -r * 1.04, -r * 1.04, r * 2.08, r * 2.08);
  ctx.restore();
}

export interface GridStyle { ink: string; quiet: string; paper: string; saturday: string; sunday: string; holiday: string; event: string; hijri: string; panchang: string; gregorian: string }

/** A weekday in the colour chosen in the app, made to read on this paper. Without any chosen, Sunday is red. */
const dayColor = (month: PrintMonth, tint: string, weekday: number, s: GridStyle) =>
  month.tinted ? (tint ? softColor(tint, s.paper === '#ffffff' ? 'light' : 'dark') : s.ink) : weekday === 0 ? s.sunday : weekday === 6 ? s.saturday : s.ink;

/** What every day of a month keeps to, so its rows and columns stay straight whatever falls on a date. */
interface Plan { big: number; half: number; other: number; name: number; time: number; number: number; others: number; names: number; foot: number }

/** The largest dates that leave every name clear of the times below it. `least` is the row a six-week month would have,
 *  so that every month of a year is printed at one size. */
function planOf(ctx: Ctx, page: Page, w: number, h: number, least = h): Plan {
  // With the whole page to themselves and nothing at their sides, the dates may be larger.
  const { listed } = page.month;
  let most = least > 200 && !listed && !page.showMoon && !page.month.days.some((d) => d.marks.some((m) => m.icon || m.image)) ? 90 : 70;
  // Beside a list the days are narrower, so a moon at their side needs smaller numbers.
  if (listed) most = Math.min(most, page.showMoon ? (w / 2 - 15) / 0.92 : w * 0.56);
  if (least < h) most = Math.min(most, planOf(ctx, page, w, least).big);
  let plan = planAt(ctx, page, w, h, most);
  while (plan.names + plan.name * 1.14 > plan.foot && most > 26) plan = planAt(ctx, page, w, h, (most = Math.min(most, plan.big) - 1));
  // Where a day's names would not all go in, the numbers of this month make a little room for them.
  const busy = page.month.days.filter((d) => d.inside && d.marks.length && !listed).map((d) => d.marks.slice(0, mostNames(h))), floor = plan.big * 0.64;
  while (plan.big > floor && plan.big > 24 && busy.some((m) => names(ctx, m, w - 8, plan.foot - plan.names, plan.name).count < m.length)) plan = { ...planAt(ctx, page, w, h, (most = plan.big - 1.5)), name: plan.name };
  return plan;
}

const mostNames = (h: number) => (h > 200 ? 4 : 3);

function planAt(ctx: Ctx, page: Page, w: number, h: number, most: number): Plan {
  const { days } = page.month, inside = days.filter((d) => d.inside), others = inside.some((d) => d.others.length), names = page.month.named && !page.month.listed;
  const rows = Number(inside.some((d) => d.sun)) + Number(inside.some((d) => d.lunar)), room = h - 16;
  const big = Math.min(most, room / (0.8 + (others ? 0.52 : 0) + (names ? 0.42 : 0) + rows * 0.27));
  const other = Math.min(27, big * 0.42), tall = h > 200 ? 1.2 : 1, name = Math.min(19 * tall, Math.max(13.5, big * 0.29)), time = Math.min(17 * tall, Math.max(12, big * 0.25));
  ctx.font = face(days[0].language, big, 700);
  const half = Math.min(w * 0.36, Math.max(...inside.map((d) => ctx.measureText(d.number).width)) / 2);
  const free = Math.max(0, room - big * 0.8 - (others ? other * 1.24 : 0) - (names ? name * 1.15 : 0) - rows * time * 1.12), top = 4 + free * 0.16;
  const number = top + big * 0.4, below = top + big * 0.8;
  return { big, half, other, name, time, number, others: below + other * 0.66, names: below + (others ? other * 1.36 : 4), foot: rows ? h - 12 - rows * time * 1.12 : h - 7 };
}

/** The dates, with whatever falls on them written under each. */
export function grid(ctx: Ctx, page: Page, b: Box, s: GridStyle, least?: number): void {
  const { month } = page, head = 54, cw = b.w / 7, rh = (b.h - head) / month.rows;
  month.weekdays.forEach((w, i) => write(ctx, w.name.toUpperCase(), b.x + cw * (i + 0.5), b.y + head / 2 - 4, { size: 27, weight: 700, color: dayColor(month, w.tint, w.day, s), language: month.weekdaysIn, max: month.weekdaysIn === 'english' ? undefined : cw - 8 }));
  const plan = planOf(ctx, page, cw, rh, least);
  month.days.forEach((d, i) => {
    if (!d.inside && !page.showMoon) return;
    ctx.save();
    if (!d.inside) ctx.globalAlpha = 0.3;
    day(ctx, page, d.inside ? d : { ...d, marks: [], holiday: false, others: d.others.map((o) => ({ ...o, starts: undefined, ends: false })) }, { x: b.x + (i % 7) * cw, y: b.y + head + Math.floor(i / 7) * rh, w: cw, h: rh }, s, plan);
    ctx.restore();
  });
}

function day(ctx: Ctx, page: Page, d: PrintDay, c: Box, s: GridStyle, p: Plan): void {
  const mid = c.x + c.w / 2, y = c.y + p.number, { listed } = page.month, icon = listed ? undefined : d.marks.find((m) => m.icon || m.image), side = c.w / 2 - p.half - 15;
  write(ctx, d.number, mid, y, { size: p.big, color: d.holiday ? s.holiday : dayColor(page.month, d.tint, d.weekday, s), language: d.language, weight: 700 });
  // The picture stands to the right of the number and the moon to the left. The number itself never moves.
  if (icon) {
    const size = Math.min(p.big * 0.5, side), x = mid + p.half + 7 + size / 2, up = y - p.big * 0.1, img = icon.image && page.pictures.get(icon.image);
    if (img) { ctx.save(); ctx.clip(circle(x, up, size / 2)); ctx.drawImage(img, x - size / 2, up - size / 2, size, size); ctx.restore(); }
    else if (icon.icon) { ctx.font = `${size * 0.88}px 'Noto Color Emoji', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000'; ctx.direction = 'ltr'; ctx.fillText(icon.icon, x, up + size * 0.05); }
  }
  if (page.showMoon) { const r = Math.min(p.big * 0.16, side / 2); moon(ctx, page, mid - p.half - 7 - r, y - p.big * 0.1, r, d.angle); }
  if (d.others.length) otherDates(ctx, d, mid, c.y + p.others, c.w - 8, s, p.other);
  const rows = [d.sun, d.lunar].filter(Boolean).length;
  // With the names in a list beside them, a date only carries a dot in the colour of its name.
  if (listed && d.marks.length && !d.holiday) { ctx.font = face(d.language, p.big, 700); const wide = ctx.measureText(d.number).width; ctx.fillStyle = d.marks[0].kind === 'event' ? s.event : s.hijri; ctx.fill(circle(mid + wide / 2 + 8, y - p.big * 0.3, 4.2)); }
  if (d.marks.length && !listed) {
    const said = names(ctx, d.marks.slice(0, mostNames(c.h)), c.w - 8, p.foot - p.names, p.name);
    said.rows.forEach(({ text, mark }, i) => write(ctx, text, mid, c.y + p.names + p.name * 0.5 - (p.name - said.size) * 0.5 + i * said.size * 1.12, { size: said.size, color: mark.kind === 'holiday' ? s.holiday : mark.kind === 'event' ? s.event : s.quiet, max: c.w - 8 }));
  }
  if (!rows) return;
  let foot = c.y + p.foot + p.time * 0.56;
  if (d.sun) { times(ctx, d.sun, mid, foot, p.time, s, true, c.w - 6); foot += p.time * 1.12; }
  if (d.lunar) times(ctx, d.lunar, mid, foot, p.time, s, false, c.w - 6);
}

/** The same day in the other calendars. The day a month begins carries its name on a filled label; its last day is ringed. */
function otherDates(ctx: Ctx, d: PrintDay, mid: number, y: number, room: number, s: GridStyle, size: number): void {
  const parts = d.others.map((o) => {
    const text = o.starts ? `${o.text} ${o.starts}` : o.text, small = o.starts ? size * (o.language === 'urdu' ? 0.72 : 0.82) : size;
    ctx.font = face(o.language, small, 700);
    const wide = ctx.measureText(text).width;
    return { o, text, small, wide: o.starts ? wide + size * 0.7 : Math.max(wide, size * 1.1) };
  });
  const gap = parts.some((q) => q.o.starts) ? 8 : Math.min(26, room * 0.16), all = parts.reduce((a, q) => a + q.wide, 0) + gap * (parts.length - 1), k = Math.min(1, room / all);
  let x = mid - (all * k) / 2;
  for (const { o, text, small, wide } of parts) {
    const w = wide * k, at = x + w / 2, tall = size * 1.22;
    if (o.starts) { ctx.fillStyle = s[o.calendar]; ctx.fill(round({ x, y: y - tall / 2, w, h: tall }, tall / 2)); }
    else if (o.ends) { ctx.strokeStyle = s[o.calendar]; ctx.lineWidth = 1.6; const r = Math.max(w, tall); ctx.stroke(round({ x: at - r / 2, y: y - tall / 2, w: r, h: tall }, tall / 2)); }
    write(ctx, text, at, y, { size: small, color: o.starts ? s.paper : s[o.calendar], language: o.language, weight: 700, max: o.starts ? w - size * 0.6 * k : w });
    x += w + gap * k;
  }
}

/** A small sun or moon, then when it rises and sets. */
function times(ctx: Ctx, [rise, set]: [string, string], mid: number, y: number, size: number, s: GridStyle, sun: boolean, room: number): void {
  ctx.font = face('english', size, 600); ctx.direction = 'ltr';
  const mark = size * 0.95, arrow = size * 0.62, gap = size * 0.42, a = ctx.measureText(rise).width, b = ctx.measureText(set).width, all = mark + gap + arrow + a + gap + arrow + b, k = Math.min(1, room / all);
  ctx.save(); ctx.translate(mid - (all * k) / 2, y); ctx.scale(k, k);
  const r = size * 0.27, color = sun ? (s.paper === '#ffffff' ? '#a86a00' : '#ffce6b') : s.quiet;
  ctx.fillStyle = ctx.strokeStyle = color; ctx.lineWidth = size * 0.1; ctx.lineCap = 'round';
  if (sun) {
    ctx.fill(circle(mark / 2, 0, r)); ctx.beginPath();
    for (let i = 0; i < 8; i++) { const q = (i * Math.PI) / 4; ctx.moveTo(mark / 2 + Math.cos(q) * r * 1.45, Math.sin(q) * r * 1.45); ctx.lineTo(mark / 2 + Math.cos(q) * r * 1.85, Math.sin(q) * r * 1.85); }
    ctx.stroke();
  } else ctx.fill(new Path2D(`M${mark / 2 + r * 0.5} ${-r * 1.35}A${r * 1.45} ${r * 1.45} 0 1 0 ${mark / 2 + r * 0.5} ${r * 1.35}A${r * 1.15} ${r * 1.35} 0 0 1 ${mark / 2 + r * 0.5} ${-r * 1.35}Z`));
  let x = mark + gap;
  const one = (text: string, wide: number, up: boolean) => {
    const h = size * 0.27, m = x + arrow * 0.36, d = up ? -1 : 1;
    ctx.beginPath(); ctx.moveTo(m, -h * d); ctx.lineTo(m, h * d); ctx.moveTo(m - h * 0.7, h * 0.35 * d); ctx.lineTo(m, h * d); ctx.lineTo(m + h * 0.7, h * 0.35 * d); ctx.stroke();
    write(ctx, text, x + arrow, 0, { size, color: s.quiet, align: 'left' }); x += arrow + wide + gap;
  };
  one(rise, a, true); one(set, b, false);
  ctx.restore();
}

/** The months of the other calendars, side by side. */
export function spans(ctx: Ctx, month: PrintMonth, x: number, y: number, s: GridStyle, size = 27, align: 'left' | 'center' | 'right' = 'center', room = Infinity): void {
  if (!month.spans.length) return;
  const gap = 40, wide = month.spans.map((p) => { ctx.font = face(p.language, size); return ctx.measureText(p.text).width; });
  const all = wide.reduce((a, b) => a + b, 0) + gap * (wide.length - 1);
  // Too little room beside a long name: one under the other.
  if (all > room) { month.spans.forEach((p, i) => write(ctx, p.text, align === 'left' ? x + wide[i] / 2 : x - wide[i] / 2, y + (i - (month.spans.length - 1) / 2) * size * 1.7, { size, color: s[p.calendar], language: p.language })); return; }
  let at = align === 'center' ? x - all / 2 : align === 'left' ? x : x - all;
  month.spans.forEach((p, i) => { write(ctx, p.text, at + wide[i] / 2, y, { size, color: s[p.calendar], language: p.language }); at += wide[i] + gap; });
}
