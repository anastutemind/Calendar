import type { LanguageOption } from '../types';
import type { PrintDay, PrintMonth } from './pages';
import { circle, round, type Box, type Ctx } from './shapes';

/** A picture for one page, with the part of it that shows. */
export interface Photo { image: CanvasImageSource & { width: number; height: number }; /** The same picture, only its light and colour. */ soft: HTMLCanvasElement; /** Its strongest colour, dark enough for type on white. */ accent: string; zoom: number; x: number; y: number }

/** Whose calendar it is, for pages given to customers or family. */
export interface Owner { name: string; phone: string; address: string; web: string; logo: ImageBitmap | null }

export interface Page { owner: Owner; month: PrintMonth; photo: Photo; /** The page is 1200 wide in its own units, whatever is printed. */ height: number; moonFace: HTMLImageElement; showMoon: boolean; pictures: Map<string, HTMLImageElement> }

export const WIDE = 1200;
const SANS = "'Schibsted Grotesk', 'Noto Color Emoji', sans-serif", SERIF = "'Print Serif', Georgia, serif";
export const face = (language: LanguageOption, size: number, weight = 600, serif = false) =>
  language === 'urdu' ? `${weight >= 600 ? 700 : 400} ${size * 0.86}px 'Noto Nastaliq Urdu', serif`
    : language === 'arabic' ? `${weight >= 600 ? 700 : 400} ${size}px 'Noto Sans Arabic', sans-serif`
      : language === 'hindi' ? `400 ${size}px 'Tiro Devanagari Hindi', 'Noto Serif Devanagari', serif`
        : serif ? `400 ${size}px ${SERIF}` : `${weight} ${size}px ${SANS}`;

interface Written { size: number; color: string; language?: LanguageOption; weight?: number; serif?: boolean; align?: CanvasTextAlign; max?: number }

/** Writes a line around its middle, smaller if it would not fit, and says how wide it came out. */
export function write(ctx: Ctx, text: string, x: number, y: number, { size, color, language = 'english', weight = 600, serif = false, align = 'center', max = Infinity }: Written): number {
  ctx.font = face(language, size, weight, serif);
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

/** Up to `most` lines; the last is cut with an ellipsis when there is more. */
function lines(ctx: Ctx, text: string, max: number, most: number): string[] {
  const out: string[] = [];
  for (const word of text.split(/\s+/)) {
    const now = out[out.length - 1];
    if (now !== undefined && ctx.measureText(`${now} ${word}`).width <= max) out[out.length - 1] = `${now} ${word}`; else out.push(word);
  }
  const cut = (s: string, dots: boolean) => { let t = s; while (t.length > 1 && ctx.measureText(t + (dots || t !== s ? '…' : '')).width > max) t = t.slice(0, -1); return t + (dots || t !== s ? '…' : ''); };
  return out.slice(0, most).map((l, i) => cut(l, i === most - 1 && out.length > most));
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

export interface GridStyle {
  ink: string; quiet: string; saturday: string; sunday: string; holiday: string; event: string; hijri: string; panchang: string; gregorian: string;
  /** Colour of the lines between days, for designs that have them. */ rule?: string; serif?: boolean; upper?: boolean; names?: string; /** The end of the week, on a coloured bar. */ rest?: string; band?: string; slant?: boolean;
  /** Room to write: the number goes to the corner. */ corner?: boolean;
}

const colorOf = (d: PrintDay, s: GridStyle) => (d.holiday ? s.holiday : d.weekday === 0 ? s.sunday : d.weekday === 6 ? s.saturday : s.ink);

/** The dates, with whatever falls on them written under each. */
export function grid(ctx: Ctx, page: Page, b: Box, s: GridStyle): void {
  const { month } = page, head = 54, cw = b.w / 7, rh = (b.h - head) / month.rows;
  if (s.band) {
    ctx.fillStyle = s.band;
    if (!s.slant) ctx.fill(round({ x: b.x, y: b.y, w: b.w, h: head - 8 }, 8));
    else { ctx.beginPath(); ctx.moveTo(b.x - 10, b.y - 4); ctx.lineTo(b.x + b.w + 2, b.y - 4); ctx.lineTo(b.x + b.w + 26, b.y + head - 4); ctx.lineTo(b.x - 10, b.y + head - 4); ctx.closePath(); ctx.fill(); }
  }
  month.weekdays.forEach((w, i) => write(ctx, s.upper === false ? w.name : w.name.toUpperCase(), b.x + cw * (i + 0.5), b.y + head / 2 - 4,
    { size: 27, weight: 700, color: (w.day === 0 ? s.rest : undefined) ?? s.names ?? (w.day === 0 ? s.sunday : w.day === 6 ? s.saturday : s.ink) }));
  if (s.rule) {
    ctx.strokeStyle = s.rule; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let r = 0; r <= month.rows; r++) { ctx.moveTo(b.x, b.y + head + r * rh); ctx.lineTo(b.x + b.w, b.y + head + r * rh); }
    if (s.corner) for (let c = 0; c <= 7; c++) { ctx.moveTo(b.x + c * cw, b.y + head); ctx.lineTo(b.x + c * cw, b.y + b.h); }
    ctx.stroke();
  }
  month.days.forEach((d, i) => {
    const cell = { x: b.x + (i % 7) * cw, y: b.y + head + Math.floor(i / 7) * rh, w: cw, h: rh };
    ctx.save();
    if (!d.inside) { if (!s.corner && !page.showMoon) { ctx.restore(); return; } ctx.globalAlpha = 0.3; }
    day(ctx, page, d.inside ? d : { ...d, marks: [], holiday: false }, cell, s);
    ctx.restore();
  });
}

function day(ctx: Ctx, page: Page, d: PrintDay, c: Box, s: GridStyle): void {
  const color = colorOf(d, s), names = d.marks.slice(0, s.corner ? 3 : 2), icon = d.marks.find((m) => m.icon || m.image);
  const named = names.length > 0, tall = c.h, big = Math.min(s.corner ? 58 : 74, tall * (named || d.others.length ? 0.44 : 0.52));
  const mid = c.x + c.w / 2;
  // Number first, then the other calendars, then names: each takes its height from what is there.
  const y = c.y + (s.corner ? big * 0.62 + 10 : named ? tall * 0.27 : d.others.length ? tall * 0.36 : tall * 0.48);
  ctx.font = face(d.language, big, 700, s.serif);
  const room0 = c.w - ctx.measureText(d.number).width - (s.corner ? 34 : 14), want = (icon ? big * 0.8 + 8 : 0) + (page.showMoon ? big * 0.62 + 8 : 0), fit = Math.min(1, room0 / Math.max(want, 1));
  const pic = big * 0.8 * fit, lune = big * 0.31 * fit, beside = want * fit, left = s.corner ? c.x + 16 : mid - beside / 2;
  const wide = write(ctx, d.number, left, y, { size: big, color, language: d.language, weight: 700, serif: s.serif, align: s.corner ? 'left' : 'center' });
  let x = (s.corner ? left + wide : left + wide / 2) + 8;
  if (s.corner) x = c.x + c.w - 12 - beside + 8;
  if (icon) {
    const img = icon.image && page.pictures.get(icon.image);
    if (img) { ctx.save(); ctx.clip(circle(x + pic / 2, y, pic / 2)); ctx.drawImage(img, x, y - pic / 2, pic, pic); ctx.restore(); }
    else if (icon.icon) { ctx.font = `${pic * 0.86}px 'Noto Color Emoji', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000'; ctx.direction = 'ltr'; ctx.fillText(icon.icon, x + pic / 2, y + pic * 0.05); }
    x += pic + 8;
  }
  if (page.showMoon) moon(ctx, page, x + lune, y, lune, d.angle);
  let down = y + big * 0.5 + 7;
  if (d.others.length) {
    const size = Math.min(30, tall * 0.19), gap = Math.min(52, c.w * 0.3), start = s.corner ? c.x + 16 + size * 0.5 : mid - ((d.others.length - 1) * gap) / 2;
    d.others.forEach((o, i) => write(ctx, o.text, start + i * gap, down + size * 0.45, { size, color: s[o.calendar], language: o.language, weight: 700 }));
    down += size + 8;
  }
  if (!named) return;
  const size = Math.min(21, tall * 0.135), room = c.y + tall - down - 3, most = Math.max(1, Math.floor(room / (size * 1.12)));
  ctx.font = face('english', size, 600);
  const each = names.length > 1 ? Math.max(1, Math.floor(most / names.length)) : Math.min(most, 3);
  names.slice(0, most).forEach((m) => {
    for (const l of lines(ctx, m.name, c.w - (s.corner ? 24 : 10), each)) {
      write(ctx, l, s.corner ? c.x + 14 : mid, down + size * 0.5, { size, color: m.kind === 'holiday' ? s.holiday : m.kind === 'event' ? s.event : s.quiet, align: s.corner ? 'left' : 'center' });
      down += size * 1.12;
      ctx.font = face('english', size, 600);
    }
  });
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
