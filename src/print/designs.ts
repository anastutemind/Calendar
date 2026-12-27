import { circle, type Box, type Ctx } from './shapes';
import { grid, moon, picture, shadow, spans, WIDE, write, type GridStyle, type Page } from './draw';

/** What everything but the photograph is printed on. */
export interface Tone { name: string; paper: string; dark: boolean }
export interface Design { id: string; name: string; photo: boolean; draw(ctx: Ctx, page: Page, tone: Tone): void }
export const TONES: Tone[] = [{ name: 'White', paper: '#ffffff', dark: false }, { name: 'Cream', paper: '#fbf6ea', dark: false }, { name: 'Night', paper: '#12161f', dark: true }];

const PRINT: GridStyle = { hijri: '#0b6b4f', panchang: '#7a3a9a', gregorian: '#1b5aa0', event: '#1f3f73', holiday: '#c21f2c', saturday: '#1a1a1a', sunday: '#c21f2c', ink: '#1a1a1a', quiet: '#555555' };
const ON_DARK: GridStyle = { hijri: '#7fd8b4', panchang: '#dcb0f2', gregorian: '#a9cdf5', event: '#ffe0a3', holiday: '#ff9c94', saturday: '#ffffff', sunday: '#ff9c94', ink: '#ffffff', quiet: '#c5cede' };
const inks = (t: Tone) => (t.dark ? ON_DARK : PRINT);

const mix = (a: string, b: string, k: number) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
/** The photograph's own strongest colour, made light enough or dark enough to read on the paper. */
const accent = (page: Page, t: Tone) => (t.dark ? mix(page.photo.accent, '#ffffff', 0.55) : page.photo.accent);

const hash = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
/** Smooth chance: the same every time, so a page printed in strips still meets. */
const drift = (x: number) => { const i = Math.floor(x), f = x - i, k = f * f * (3 - 2 * f); return hash(i) * (1 - k) + hash(i + 1) * k; };
const rough = (x: number) => drift(x) * 0.55 + drift(x * 2.7 + 40) * 0.28 + drift(x * 7.1 + 90) * 0.17;

const RIGHT = WIDE + 40;
/** Everything below an edge, given as its height at each x. */
function below(edge: (x: number) => number, bottom: number, step = 12): Path2D {
  const p = new Path2D(); p.moveTo(-40, bottom);
  for (let x = -40; x <= RIGHT; x += step) p.lineTo(x, edge(x));
  p.lineTo(RIGHT, edge(RIGHT)); p.lineTo(RIGHT, bottom); p.closePath();
  return p;
}

interface Join { id: string; name: string; /** Where the photograph gives way, as a part of the page. */ at: number; draw(ctx: Ctx, page: Page, t: Tone, cut: number, hue: string): number }
const named = (page: Page) => page.month.title, upper = (page: Page) => page.month.title.toUpperCase();
const photo = (ctx: Ctx, page: Page, to: number) => picture(ctx, page, { x: -40, y: -40, w: WIDE + 80, h: to + 40 });
/** The year in white on the photograph, with only as much shade behind it as it needs. */
const yearOn = (ctx: Ctx, page: Page, y: number, size = 88) => { ctx.save(); shadow(ctx, 22, 3, 'rgb(0 0 0 / 0.55)'); write(ctx, page.month.year, WIDE - 56, y, { size, color: '#ffffff', language: page.month.language, weight: 700, align: 'right', max: 340 }); ctx.restore(); };
const beside = (ctx: Ctx, page: Page, t: Tone, y: number, align: 'left' | 'center' | 'right' = 'center', name = 0) => spans(ctx, page.month, align === 'center' ? WIDE / 2 : align === 'left' ? 60 : WIDE - 60, y, inks(t), 28, align, name ? WIDE - 160 - name : Infinity);

/** Twelve ways for a photograph to become a page. Each returns where the dates may begin. */
const JOINS: Join[] = [
  {
    id: 'straight', name: 'Clean edge', at: 0.56,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut); yearOn(ctx, page, cut - 72, 96);
      write(ctx, upper(page), 600, cut + 82, { size: 100, color: t.dark ? '#fff' : mix(hue, '#1a1a1a', 0.55), language: page.month.language, weight: 500, max: 1000 });
      beside(ctx, page, t, cut + 158);
      return cut + 184;
    },
  },
  {
    id: 'mist', name: 'Mist', at: 0.58,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 30);
      const g = ctx.createLinearGradient(0, cut - 420, 0, cut + 10);
      // Eased, so there is no line where the mist begins.
      for (let i = 0; i <= 12; i++) { const k = i / 12, a = k * k * (3 - 2 * k); g.addColorStop(k, t.paper + Math.round(a * 255).toString(16).padStart(2, '0')); }
      ctx.fillStyle = g; ctx.fillRect(-40, cut - 420, WIDE + 80, 462);
      write(ctx, named(page), 600, cut - 62, { size: 188, color: t.dark ? '#fff' : mix(hue, '#141414', 0.35), language: page.month.language, serif: true, max: 1060 });
      write(ctx, page.month.year, 600, cut + 72, { size: 56, color: hue, language: page.month.language, weight: 500 });
      beside(ctx, page, t, cut + 134);
      return cut + 158;
    },
  },
  {
    id: 'waves', name: 'Waves', at: 0.56,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 60);
      const wave = (lift: number, tall: number, turn: number) => below((x) => cut + 28 - lift + tall * Math.sin((x / WIDE) * 4.4 + turn) + tall * 0.3 * Math.sin((x / WIDE) * 9 + turn * 2), page.height + 80);
      ctx.save(); ctx.beginPath(); ctx.rect(-40, 0, WIDE + 80, cut + 70); ctx.clip(); ctx.globalAlpha = 0.5; ctx.fillStyle = hue; ctx.fill(wave(96, 52, 0.4)); ctx.globalAlpha = 0.72; ctx.fill(wave(54, 46, 1.1)); ctx.restore();
      ctx.save(); shadow(ctx, 18, -5, 'rgb(0 0 0 / 0.25)'); ctx.fillStyle = t.paper; ctx.fill(wave(8, 40, 1.9)); ctx.restore();
      yearOn(ctx, page, cut - 190, 92);
      const wide = write(ctx, named(page), 60, cut + 102, { size: 116, color: hue, language: page.month.language, weight: 700, align: 'left', max: 760 });
      beside(ctx, page, t, cut + 112, 'right', wide);
      return cut + 176;
    },
  },
  {
    id: 'slope', name: 'Slope', at: 0.57,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 60);
      const slope = (lift: number) => below((x) => cut - 262 + (x / WIDE) * 290 - lift, page.height + 80, 400);
      ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = '#ffffff'; ctx.fill(slope(44)); ctx.restore();
      ctx.fillStyle = hue; ctx.fill(slope(30));
      ctx.save(); shadow(ctx, 26, -4, 'rgb(0 0 0 / 0.35)'); ctx.fillStyle = t.paper; ctx.fill(slope(0)); ctx.restore();
      const wide = write(ctx, upper(page), 60, cut - 30, { size: 122, color: hue, language: page.month.language, weight: 700, align: 'left', max: 600 });
      write(ctx, page.month.year, 62, cut + 68, { size: 64, color: inks(t).ink, language: page.month.language, weight: 500, align: 'left' });
      beside(ctx, page, t, cut + 74, 'right', wide);
      return cut + 126;
    },
  },
  {
    id: 'torn', name: 'Torn paper', at: 0.56,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 60);
      const tear = (seed: number, lift: number, deep: number) => below((x) => cut + 20 - lift + (rough(x / 95 + seed) - 0.5) * deep + (hash(Math.round(x / 3) + seed * 9) - 0.5) * 7, page.height + 80, 3);
      // The torn core of the sheet shows as a paler, rougher lip above its printed face.
      ctx.save(); shadow(ctx, 30, -8, 'rgb(0 0 0 / 0.5)'); ctx.fillStyle = t.dark ? '#5b6270' : '#ffffff'; ctx.fill(tear(3, 24, 74)); ctx.restore();
      ctx.save(); shadow(ctx, 5, -2, 'rgb(0 0 0 / 0.28)'); const lit = ctx.createLinearGradient(0, cut, 0, cut + 130); lit.addColorStop(0, t.dark ? t.paper : mix(t.paper, '#e9e3d6', 0.6)); lit.addColorStop(1, t.paper); ctx.fillStyle = lit; ctx.fill(tear(3.35, 2, 70)); ctx.restore();
      yearOn(ctx, page, cut - 118, 92);
      write(ctx, named(page), 600, cut + 98, { size: 124, color: mix(hue, t.dark ? '#ffffff' : '#141414', 0.2), language: page.month.language, serif: true, max: 1000 });
      beside(ctx, page, t, cut + 208);
      return cut + 231;
    },
  },
  {
    id: 'brush', name: 'Brush', at: 0.57,
    draw(ctx, page, t, cut, hue) {
      // Five sweeps of a wide brush, each starting and lifting somewhere else, with the bristles showing at both ends.
      const strokes = new Path2D(); strokes.rect(-40, -40, WIDE + 80, cut - 150);
      [[-60, 1260, 0], [-60, 1130, 46], [70, 1260, 92], [-60, 940, 138], [210, 1075, 180]].forEach(([from, to, down], n) => {
        for (let i = 0; i < 17; i++) {
          const y = cut - 192 + down + i * 4, out = (k: number) => (rough(i / 3.1 + n * 31 + k) - 0.35) * 150 + (hash(i * 3 + n * 17 + k) - 0.5) * 34;
          const a = from < 0 ? -40 : from + out(0), z = to > WIDE ? RIGHT : to + out(60);
          strokes.rect(a, y, z - a, 4.8);
          // Where the paint ran thin the bristle skips.
          if (to <= WIDE && hash(i + n * 40) > 0.45) strokes.rect(z + 8 + hash(i + n) * 26, y, 14 + hash(i * 5 + n) * 60, 2.6);
          if (from >= 0 && hash(i + n * 53) > 0.45) strokes.rect(a - 76 + hash(i + n * 3) * 20, y, 20 + hash(i * 7 + n) * 34, 2.6);
        }
      });
      picture(ctx, page, { x: -40, y: -40, w: WIDE + 80, h: cut + 130 }, strokes);
      yearOn(ctx, page, cut - 236, 92);
      const wide = write(ctx, named(page), 60, cut + 122, { size: 128, color: hue, language: page.month.language, weight: 700, align: 'left', max: 740 });
      beside(ctx, page, t, cut + 124, 'right', wide);
      return cut + 188;
    },
  },
  {
    id: 'hill', name: 'Rise', at: 0.6,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 60);
      const rise = (lift: number) => { const p = new Path2D(); p.ellipse(600, cut + 1010 - lift, 1420, 1190, 0, 0, Math.PI * 2); return p; };
      ctx.save(); ctx.beginPath(); ctx.rect(-40, -40, WIDE + 80, cut + 160); ctx.clip();
      ctx.save(); shadow(ctx, 34, -6, 'rgb(0 0 0 / 0.4)'); ctx.fillStyle = hue; ctx.fill(rise(20)); ctx.restore(); ctx.fillStyle = t.paper; ctx.fill(rise(0)); ctx.restore();
      write(ctx, named(page), 600, cut - 84, { size: 136, color: hue, language: page.month.language, serif: true, max: 860 });
      write(ctx, page.month.year, 600, cut + 38, { size: 54, color: inks(t).ink, language: page.month.language, weight: 500 });
      beside(ctx, page, t, cut + 94);
      return cut + 116;
    },
  },
  {
    id: 'glass', name: 'Glass', at: 0.585,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut);
      const b: Box = { x: -40, y: cut - 168, w: WIDE + 80, h: 168 };
      // Frosted: the same picture behind it, without its detail.
      ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); picture(ctx, page, { x: -40, y: -40, w: WIDE + 80, h: cut + 40 }, undefined, { ...page.photo, image: page.photo.soft });
      ctx.fillStyle = t.dark ? 'rgb(10 14 24 / 0.5)' : 'rgb(255 255 255 / 0.76)'; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.fillStyle = 'rgb(255 255 255 / 0.75)'; ctx.fillRect(b.x, b.y, b.w, 2.5); ctx.restore();
      const ink = t.dark ? '#ffffff' : mix(hue, '#101010', 0.5);
      write(ctx, named(page), 60, cut - 84, { size: 118, color: ink, language: page.month.language, weight: 700, align: 'left', max: 760 });
      write(ctx, page.month.year, WIDE - 60, cut - 84, { size: 84, color: ink, language: page.month.language, weight: 500, align: 'right', max: 300 });
      beside(ctx, page, t, cut + 44);
      return cut + (page.month.spans.length ? 74 : 40);
    },
  },
  {
    id: 'letters', name: 'Letters', at: 0.545,
    draw(ctx, page, t, cut) {
      photo(ctx, page, cut);
      const w = ctx.canvas.width, h = ctx.canvas.height, layer = document.createElement('canvas'); layer.width = w; layer.height = h;
      const on = layer.getContext('2d')!, latin = page.month.language === 'english';
      on.setTransform(ctx.getTransform());
      // The picture runs on into the month's own name.
      write(on, upper(page), 600, cut + (latin ? 98 : 110), { size: latin ? 330 : 200, color: '#000', language: page.month.language, weight: 700, max: 1112 });
      on.globalCompositeOperation = 'source-in'; picture(on, page, { x: -40, y: -40, w: WIDE + 80, h: cut + 270 }, undefined, { ...page.photo, y: 1 });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(layer, 0, 0); ctx.restore();
      yearOn(ctx, page, cut - 72, 96);
      beside(ctx, page, t, cut + 226);
      return cut + 250;
    },
  },
  {
    id: 'seal', name: 'Seal', at: 0.55,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut);
      ctx.fillStyle = hue; ctx.fillRect(-40, cut - 7, WIDE + 80, 7);
      ctx.save(); shadow(ctx, 36, 10, 'rgb(0 0 0 / 0.4)'); ctx.fillStyle = t.paper; ctx.fill(circle(600, cut, 186)); ctx.restore();
      ctx.strokeStyle = hue; ctx.lineWidth = 9; ctx.stroke(circle(600, cut, 172)); ctx.lineWidth = 2; ctx.stroke(circle(600, cut, 159));
      write(ctx, named(page), 600, cut - 24, { size: 84, color: hue, language: page.month.language, serif: true, max: 280 });
      write(ctx, page.month.year, 600, cut + 58, { size: 60, color: inks(t).ink, language: page.month.language, weight: 500 });
      const [one, two] = page.month.spans;
      if (one) spans(ctx, { ...page.month, spans: [one] }, 60, cut + 60, inks(t), 28, 'left');
      if (two) spans(ctx, { ...page.month, spans: [two] }, WIDE - 60, cut + 60, inks(t), 28, 'right');
      return cut + 200;
    },
  },
  {
    id: 'slats', name: 'Slats', at: 0.58,
    draw(ctx, page, t, cut, hue) {
      const shape = new Path2D(); let y = cut - 366; shape.rect(-40, -40, WIDE + 80, y + 40);
      // Each strip a little thinner and each gap a little wider, until only paper is left.
      for (let i = 0; i < 11; i++) { const gap = 3 + i * 2.2, tall = 34 - i * 3; y += gap; shape.rect(-40, y, WIDE + 80, tall); y += tall; }
      picture(ctx, page, { x: -40, y: -40, w: WIDE + 80, h: cut + 90 }, shape);
      yearOn(ctx, page, cut - 430, 96);
      write(ctx, upper(page), 600, cut + 96, { size: 112, color: hue, language: page.month.language, weight: 700, max: 1060 });
      beside(ctx, page, t, cut + 176);
      return cut + 200;
    },
  },
  {
    id: 'mosaic', name: 'Mosaic', at: 0.57,
    draw(ctx, page, t, cut, hue) {
      const shape = new Path2D(), s = 40, top = cut - 280; shape.rect(-40, -40, WIDE + 80, top + 40);
      for (let r = 0; r < 9; r++) for (let c = -1; c < 31; c++) {
        const k = r / 8, luck = hash(c * 13.7 + r * 71.3);
        if (luck > k * 1.08) { const small = k > 0.35 ? s * (1 - (k - 0.35) * 0.75) : s; shape.rect(c * s + (s - small) / 2, top + r * s + (s - small) / 2, small + 0.4, small + 0.4); }
      }
      picture(ctx, page, { x: -40, y: -40, w: WIDE + 80, h: cut + 130 }, shape);
      yearOn(ctx, page, cut - 344, 96);
      const wide = write(ctx, named(page), 60, cut + 142, { size: 122, color: hue, language: page.month.language, weight: 700, align: 'left', max: 760 });
      beside(ctx, page, t, cut + 150, 'right', wide);
      return cut + 210;
    },
  },
];

const contact = (page: Page) => [page.owner.phone, page.owner.address, page.owner.web].filter(Boolean);
const signed = (page: Page) => !!(page.owner.name || page.owner.logo || contact(page).length);
/** The logo, fitted to a height, and how wide it came out. */
function logo(ctx: Ctx, page: Page, x: number, mid: number, tall: number, wide: number): number {
  const { logo: l } = page.owner;
  if (!l) return 0;
  const k = Math.min(tall / l.height, wide / l.width);
  ctx.drawImage(l, x, mid - (l.height * k) / 2, l.width * k, l.height * k);
  return l.width * k;
}
/** One quiet line at the foot of the page. */
function signature(ctx: Ctx, page: Page, t: Tone, hue: string): number {
  if (!signed(page)) return 0;
  const y = page.height - 46, ink = inks(t);
  ctx.fillStyle = hue; ctx.fillRect(48, y - 34, WIDE - 96, 2);
  const w = logo(ctx, page, 48, y, 50, 160);
  if (page.owner.name) write(ctx, page.owner.name, 48 + (w ? w + 16 : 0), y, { size: 30, color: ink.ink, weight: 700, align: 'left', max: 420 });
  write(ctx, contact(page).join('   '), WIDE - 48, y, { size: 23, color: ink.quiet, weight: 500, align: 'right', max: 600 });
  return 64;
}

const join = (j: Join, ctx: Ctx, page: Page, t: Tone) => {
  ctx.fillStyle = t.paper; ctx.fillRect(-40, -40, WIDE + 80, page.height + 80);
  const hue = accent(page, t), from = j.draw(ctx, page, t, page.height * j.at, hue), foot = signature(ctx, page, t, hue);
  grid(ctx, page, { x: 48, y: from, w: WIDE - 96, h: page.height - from - 34 - foot }, inks(t));
};

/** Slanted bands and diamonds, with room for a business. */
const banner: Design = {
  id: 'banner', name: 'Banner', photo: true,
  draw(ctx, page, t) {
    const h = page.height, cut = h * 0.545, main = page.photo.accent, deep = mix(main, '#0d1024', 0.62), ink = inks(t), lang = page.month.language;
    ctx.fillStyle = t.paper; ctx.fillRect(-40, -40, WIDE + 80, h + 80);
    photo(ctx, page, cut); ctx.fillStyle = deep; ctx.fillRect(-40, cut - 6, WIDE + 80, 9);
    const slab = (x: number, y: number, w: number, tall: number, lean: number, color: string) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w + lean, y + tall); ctx.lineTo(x, y + tall); ctx.closePath(); ctx.fillStyle = color; ctx.fill(); };
    const diamond = (x: number, y: number, r: number, text: string) => {
      const p = new Path2D(); p.moveTo(x, y - r); p.quadraticCurveTo(x + r * 0.34, y - r * 0.34, x + r, y); p.quadraticCurveTo(x + r * 0.34, y + r * 0.34, x, y + r); p.quadraticCurveTo(x - r * 0.34, y + r * 0.34, x - r, y); p.quadraticCurveTo(x - r * 0.34, y - r * 0.34, x, y - r); p.closePath();
      const full = new Path2D(); full.moveTo(x, y - r); full.lineTo(x + r, y); full.lineTo(x, y + r); full.lineTo(x - r, y); full.closePath();
      ctx.save(); ctx.lineJoin = 'round'; shadow(ctx, 14, 4, 'rgb(0 0 0 / 0.35)'); ctx.fillStyle = deep; ctx.fill(full); ctx.restore(); ctx.strokeStyle = deep; ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.stroke(full);
      write(ctx, text, x, y, { size: r * 0.98, color: '#ffffff', language: lang, weight: 700, max: r * 1.3 });
    };
    slab(-40, cut + 34, 500, 60, 24, t.dark ? '#2a3040' : '#c9ccd3');
    ctx.save(); shadow(ctx, 16, 5, 'rgb(0 0 0 / 0.3)'); slab(-40, cut - 58, 580, 118, 46, main); ctx.restore();
    diamond(92, cut + 1, 62, String((page.month.index % 12) + 1));
    write(ctx, upper(page), 178, cut + 1, { size: 70, color: '#ffffff', language: lang, weight: 700, align: 'left', max: 370 });
    const digits = lang === 'english' && page.month.year.length === 4 ? [...page.month.year] : null;
    if (digits) digits.forEach((d, i) => diamond(WIDE - 74 - (3 - i) * 142, cut, 54, d)); else yearOn(ctx, page, cut - 72, 80);
    const y = cut + 130;
    let left = 48;
    left += logo(ctx, page, 48, y + 2, 64, 200); if (left > 48) left += 16;
    if (page.owner.name) write(ctx, page.owner.name, left, y, { size: 38, color: t.dark ? '#fff' : deep, weight: 700, align: 'left', max: 520 });
    spans(ctx, page.month, WIDE - 48, y, ink, 27, 'right');
    const foot = contact(page), bar = foot.length ? 84 : 0;
    grid(ctx, page, { x: 48, y: cut + 178, w: WIDE - 96, h: h - cut - 178 - 34 - bar }, { ...ink, names: '#ffffff', rest: '#ffd9d4', band: main, slant: true });
    if (bar) {
      const w = (WIDE + 80) / foot.length;
      foot.forEach((text, i) => { ctx.fillStyle = i % 2 ? deep : main; ctx.fillRect(-40 + w * i, h - bar + 8, w + 1, bar + 60); write(ctx, text, -40 + w * (i + 0.5), h - bar / 2 + 2, { size: 28, color: '#ffffff', weight: 600, max: w - 60 }); });
    }
  },
};

/** The dates on frosted glass, over a picture that fills the page. */
function panel(ctx: Ctx, page: Page, t: Tone, behind: () => void): void {
  const h = page.height, ink = inks(t), top = h * 0.585, glass = t.dark ? 'rgb(12 16 26 / 0.80)' : t.name === 'Cream' ? 'rgb(253 248 236 / 0.90)' : 'rgb(255 255 255 / 0.90)';
  behind();
  const box: Box = { x: 44, y: top, w: WIDE - 88, h: h - top - 44 }, tab: Box = { x: 240, y: -40, w: 720, h: 208 };
  for (const b of [box, tab]) { ctx.save(); shadow(ctx, 40, 8, 'rgb(0 0 0 / 0.28)'); ctx.beginPath(); ctx.rect(-40, -40, WIDE + 80, h + 80); ctx.rect(b.x + b.w, b.y, -b.w, b.h); ctx.clip('evenodd'); ctx.fillStyle = '#000'; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.restore(); ctx.fillStyle = glass; ctx.fillRect(b.x, b.y, b.w, b.h); }
  write(ctx, `${upper(page)}${page.month.language === 'english' ? '  ' : ' '}${page.month.year}`, 600, 78, { size: 84, color: ink.ink, language: page.month.language, weight: 700, max: 660 });
  spans(ctx, page.month, 600, 138, ink, 25);
  let foot = 0;
  if (signed(page)) { foot = 56; const w = logo(ctx, page, box.x + 28, h - 78, 44, 140); write(ctx, [page.owner.name, ...contact(page)].filter(Boolean).join('   '), w ? box.x + 44 + w : 600, h - 78, { size: 25, color: ink.ink, weight: 600, align: w ? 'left' : 'center', max: box.w - 60 - w }); }
  grid(ctx, page, { x: box.x + 18, y: box.y + 20, w: box.w - 36, h: box.h - 34 - foot }, ink);
}
const whole: Design = { id: 'whole', name: 'Full page', photo: true, draw: (ctx, page, t) => panel(ctx, page, t, () => picture(ctx, page, { x: -40, y: -40, w: WIDE + 80, h: page.height + 80 })) };

const PALETTES = [
  ['#1f3a5f', '#7fb2d9', '#f3efe4', '#d9735b', '#a9d2cf'], ['#5a2a4f', '#e79ab0', '#fbeee6', '#f2c14e', '#a3c6a4'], ['#3b5b3a', '#f2a7b5', '#fff6e8', '#8fc1a0', '#f5cf6b'], ['#7a3b1f', '#f0b35a', '#fdf1dc', '#5da39b', '#d9694a'],
  ['#0f5a66', '#59c3c3', '#fff3dd', '#f68e5f', '#f9d56e'], ['#2c3e66', '#6c8ed0', '#eaf2ee', '#58b09c', '#c7d36f'], ['#23523d', '#7dbb6e', '#f5f3dc', '#e8a94c', '#4f9d94'], ['#5b2b2b', '#e0694f', '#fdeedd', '#f3bf5a', '#6ba89a'],
  ['#4a3275', '#b18be0', '#f7eef7', '#f09bb0', '#8ed0c0'], ['#4b2e1b', '#6278c9', '#ecd9b0', '#e49b83', '#8bc0b8'], ['#4b3a63', '#a79ad8', '#ecdccb', '#c7de8a', '#cda293'], ['#7a1f2b', '#2f7a58', '#fbf0e0', '#d8a93f', '#c9485b'],
];
/** A mandala of its own for every month: rings of petals, leaves, beads and scallops, each ring a size smaller than the last. */
function mandala(ctx: Ctx, page: Page): void {
  const m = page.month.index % 12, [line, a, light, b, c] = PALETTES[m], h = page.height, cx = 600, cy = h * 0.35, folds = [24, 20, 28, 18, 24, 32, 20, 26, 22, 30, 24, 28][m];
  ctx.fillStyle = a; ctx.fillRect(-40, -40, WIDE + 80, h + 80);
  ctx.save(); ctx.translate(cx, cy); ctx.lineJoin = 'round'; ctx.strokeStyle = line;
  const around = (n: number, turn: number, draw: () => void) => { for (let i = 0; i < n; i++) { ctx.save(); ctx.rotate(((i + turn) / n) * Math.PI * 2); draw(); ctx.restore(); } };
  const shape = (color: string, w: number, make: (p: Path2D) => void) => { const p = new Path2D(); make(p); ctx.fillStyle = color; ctx.fill(p); ctx.lineWidth = w; ctx.stroke(p); };
  const petal = (r: number, tall: number, half: number, point: number) => (p: Path2D) => { p.moveTo(-half * 0.45, -r); p.bezierCurveTo(-half * 1.25, -r - tall * 0.45, -half * point, -r - tall * 0.8, 0, -r - tall); p.bezierCurveTo(half * point, -r - tall * 0.8, half * 1.25, -r - tall * 0.45, half * 0.45, -r); p.closePath(); };
  // From the corners inwards, so every ring lies over the feet of the one outside it.
  for (let ring = 0, r = 1240; r > 190; ring++, r *= 0.765) {
    const kind = (ring + m) % 4, w = Math.max(1.4, r / 260), tall = r * 0.3, half = (Math.PI * r) / folds, fill = [a, c, b, light][(ring + m) % 4], next = [b, light, c, a][(ring + m) % 4];
    ctx.fillStyle = next; ctx.lineWidth = w; const disc = circle(0, 0, r); ctx.fill(disc); ctx.stroke(disc);
    if (kind === 0) {
      around(folds, 0.5, () => shape(line, w, petal(r * 0.74, tall * 0.92, half * 0.7, 0.5)));
      around(folds, 0, () => { shape(fill, w, petal(r * 0.72, tall, half * 0.82, 0.55)); shape(light, w, petal(r * 0.75, tall * 0.66, half * 0.5, 0.5)); shape(b, w * 0.8, (p) => p.arc(0, -r * 0.83, half * 0.2, 0, 7)); });
    } else if (kind === 1) {
      around(folds, 0, () => {
        shape(fill, w, petal(r * 0.73, tall * 0.94, half * 0.72, 0.8));
        const p = new Path2D(); p.moveTo(0, -r * 0.75); p.lineTo(0, -r * 0.98);
        for (let k = 0; k < 5; k++) { const y = -r * (0.79 + k * 0.036), x = half * (0.52 - k * 0.075); p.moveTo(-x, y - half * 0.22); p.lineTo(0, y); p.lineTo(x, y - half * 0.22); }
        ctx.lineWidth = w * 0.8; ctx.stroke(p);
      });
      around(folds, 0.5, () => { shape(light, w, (p) => p.arc(0, -r * 0.93, half * 0.27, 0, 7)); shape(next, w, (p) => p.arc(0, -r * 0.93, half * 0.12, 0, 7)); });
    } else if (kind === 2) {
      around(folds, 0, () => { shape(fill, w, (p) => p.ellipse(0, -r * 0.88, half * 0.98, r * 0.1, 0, Math.PI, 0)); shape(light, w, (p) => p.ellipse(0, -r * 0.88, half * 0.66, r * 0.066, 0, Math.PI, 0)); shape(line, w, (p) => p.ellipse(0, -r * 0.88, half * 0.3, r * 0.03, 0, Math.PI, 0)); });
      ctx.lineWidth = w; ctx.fillStyle = c; const band = circle(0, 0, r * 0.88); ctx.fill(band); ctx.stroke(band);
      around(folds * 2, 0.5, () => shape(light, w * 0.8, (p) => p.arc(0, -r * 0.82, half * 0.3, 0, 7)));
    } else {
      around(folds, 0, () => shape(fill, w, (p) => { p.moveTo(-half * 0.8, -r * 0.74); p.lineTo(-half * 0.55, -r * 0.88); p.lineTo(-half * 0.2, -r * 0.90); p.lineTo(0, -r * 0.985); p.lineTo(half * 0.2, -r * 0.90); p.lineTo(half * 0.55, -r * 0.88); p.lineTo(half * 0.8, -r * 0.74); p.closePath(); }));
      around(folds, 0, () => shape(light, w, petal(r * 0.75, tall * 0.4, half * 0.34, 0.5)));
      around(folds, 0.5, () => shape(b, w, petal(r * 0.8, tall * 0.56, half * 0.3, 0.7)));
    }
  }
  ctx.lineWidth = 3; ctx.fillStyle = light; const heart = circle(0, 0, 176); ctx.fill(heart); ctx.stroke(heart);
  around(folds, 0, () => shape(b, 1.6, (p) => p.arc(0, -152, 7, 0, 7)));
  ctx.restore();
  moon(ctx, page, cx, cy, 124, 180);
}
const mandalas: Design = { id: 'mandala', name: 'Mandala', photo: false, draw: (ctx, page, t) => panel(ctx, page, t, () => mandala(ctx, page)) };

/** A different join every month, in an order where neighbours never look alike. */
const ORDER = ['straight', 'waves', 'letters', 'mist', 'slope', 'torn', 'glass', 'brush', 'seal', 'slats', 'hill', 'mosaic'];
const mixed: Design = { id: 'mixed', name: 'All twelve', photo: true, draw: (ctx, page, t) => join(JOINS.find((j) => j.id === ORDER[page.month.index % 12])!, ctx, page, t) };

/** Mostly boxes to write in. */
const planner: Design = {
  id: 'planner', name: 'Planner', photo: true,
  draw(ctx, page, tone) {
    const hue = accent(page, { ...tone, dark: false }), t = { main: hue, deep: tone.dark ? '#ffffff' : mix(hue, '#000000', 0.35), pale: tone.dark ? '#232a38' : mix(hue, '#ffffff', 0.88), extra: tone.dark ? '#4a5468' : mix(hue, '#ffffff', 0.6) }, ink = inks(tone);
    const h = page.height, top = h * 0.225;
    ctx.fillStyle = tone.paper; ctx.fillRect(-40, -40, WIDE + 80, h + 80);
    picture(ctx, page, { x: 560, y: -40, w: 680, h: top + 40 });
    ctx.fillStyle = t.main; ctx.fillRect(-40, -40, 600, top + 40);
    write(ctx, named(page), 60, top * 0.43, { size: 96, color: '#fff', language: page.month.language, weight: 700, align: 'left', max: 460 });
    write(ctx, page.month.year, 60, top * 0.72, { size: 60, color: '#fff', language: page.month.language, weight: 500, align: 'left' });
    spans(ctx, page.month, 48, top + 40, ink, 27, 'left');
    grid(ctx, page, { x: 48, y: top + 72, w: WIDE - 96, h: h - top - 260 }, { ...ink, rule: t.extra, band: t.pale, names: t.deep, corner: true });
    ctx.strokeStyle = t.extra; ctx.lineWidth = 1.5; ctx.beginPath();
    if (page.owner.name) write(ctx, [page.owner.name, ...contact(page)].join('   '), WIDE - 48, h - 154, { size: 22, color: ink.quiet, weight: 500, align: 'right', max: 900 });
    write(ctx, 'Notes', 48, h - 154, { size: 26, color: tone.dark ? '#ffffff' : t.main, align: 'left' });
    for (let y = h - 108; y < h - 30; y += 34) { ctx.moveTo(48, y); ctx.lineTo(WIDE - 48, y); }
    ctx.stroke();
  },
};

/** Only the month, as large as the paper allows. */
const plain: Design = {
  id: 'plain', name: 'Only dates', photo: false,
  draw(ctx, page, t) {
    const h = page.height, ink = inks(t);
    ctx.fillStyle = t.paper; ctx.fillRect(-40, -40, WIDE + 80, h + 80);
    write(ctx, named(page), 48, 170, { size: 150, color: ink.ink, language: page.month.language, weight: 700, align: 'left', max: 860 });
    write(ctx, page.month.year, WIDE - 48, 170, { size: 74, color: ink.ink, language: page.month.language, weight: 500, align: 'right', max: 220 });
    spans(ctx, page.month, 48, 290, ink, 32, 'left');
    grid(ctx, page, { x: 48, y: 350, w: WIDE - 96, h: h - 400 - signature(ctx, page, t, t.dark ? '#3b4456' : '#cfcfcf') }, { ...ink, rule: t.dark ? '#3b4456' : '#cfcfcf' });
  },
};

export const DESIGNS: Design[] = [mixed, ...JOINS.map((j): Design => ({ id: j.id, name: j.name, photo: true, draw: (ctx, page, t) => join(j, ctx, page, t) })), banner, whole, mandalas, planner, plain];
