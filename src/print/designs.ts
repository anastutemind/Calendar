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

const clear = (color: string, a: number) => color + Math.round(Math.min(1, Math.max(0, a)) * 255).toString(16).padStart(2, '0');
/** The month in the middle with the year under it, or on the left with the other calendars beside it. */
const centred = (ctx: Ctx, page: Page, t: Tone, cut: number, hue: string) => {
  write(ctx, named(page), 600, cut + 98, { size: 124, color: mix(hue, t.dark ? '#ffffff' : '#141414', 0.2), language: page.month.language, serif: true, max: 1000 });
  beside(ctx, page, t, cut + 208); return cut + 231;
};
const leftward = (ctx: Ctx, page: Page, t: Tone, cut: number, hue: string) => {
  const wide = write(ctx, named(page), 60, cut + 102, { size: 116, color: hue, language: page.month.language, weight: 700, align: 'left', max: 760 });
  beside(ctx, page, t, cut + 112, 'right', wide); return cut + 176;
};
const tear = (at: (x: number) => number, seed: number, deep: number, bottom: number) => below((x) => at(x) + (rough(x / 95 + seed) - 0.5) * deep + (hash(Math.round(x / 3) + seed * 9) - 0.5) * 7, bottom, 3);
/** A sheet torn along a line: its rough pale core, then its face. */
function torn(ctx: Ctx, page: Page, t: Tone, at: (x: number) => number, face: string, seed: number): void {
  const end = page.height + 80;
  ctx.save(); shadow(ctx, 30, -8, 'rgb(0 0 0 / 0.5)'); ctx.fillStyle = t.dark ? '#5b6270' : '#ffffff'; ctx.fill(tear((x) => at(x) - 24, seed, 74, end)); ctx.restore();
  ctx.save(); shadow(ctx, 5, -2, 'rgb(0 0 0 / 0.28)'); ctx.fillStyle = face; ctx.fill(tear(at, seed + 0.35, 70, end)); ctx.restore();
}

/** Ways for a photograph to become a page. Each returns where the dates may begin. */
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
    id: 'soft', name: 'Soft wave', at: 0.57,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 60);
      // A wave with no edge: many thin veils, each a little lower, that add up to the paper.
      const veils = 44;
      for (let i = 0; i < veils; i++) {
        const k = i / (veils - 1), wave = below((x) => cut - 236 + k * 214 + (92 - 44 * k) * Math.sin((x / WIDE) * 4.6 + 0.5 + k * 0.5) + 14 * Math.sin((x / WIDE) * 10 + k), page.height + 80);
        ctx.fillStyle = i === veils - 1 ? t.paper : clear(t.paper, 0.02 + k * k * 0.36); ctx.fill(wave);
      }
      yearOn(ctx, page, cut - 330, 92);
      return centred(ctx, page, t, cut + 2, hue);
    },
  },
  {
    id: 'wash', name: 'Watercolour', at: 0.57,
    draw(ctx, page, t, cut, hue) {
      // The picture laid on wet paper: each wash dries a little further out than the last, and paler.
      const flow = (n: number) => (x: number) => cut - 112 + n * 30 + (drift(x / 210 + n * 1.3) - 0.5) * 150 + (drift(x / 74 + n * 9) - 0.5) * 58 + (drift(x / 23 + n * 5) - 0.5) * 13;
      [[4, 0.2], [3, 0.26], [2, 0.36], [1, 0.55], [0, 1]].forEach(([n, a]) => {
        const edge = flow(n), p = new Path2D(); p.moveTo(-40, -40); for (let x = -40; x <= RIGHT; x += 4) p.lineTo(x, edge(x)); p.lineTo(RIGHT, -40); p.closePath();
        ctx.save(); ctx.globalAlpha = a; picture(ctx, page, { x: -40, y: -40, w: WIDE + 80, h: cut + 150 }, p);
        // Pigment gathers where a wash stops.
        ctx.globalAlpha = 0.16; ctx.strokeStyle = hue; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); for (let x = -40; x <= RIGHT; x += 6) ctx.lineTo(x, edge(x)); ctx.stroke(); ctx.restore();
      });
      yearOn(ctx, page, cut - 288, 92);
      return centred(ctx, page, t, cut + 6, hue);
    },
  },
  {
    id: 'layers', name: 'Paper hills', at: 0.56,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 60);
      // Sheets cut in curves and stacked, each paler than the one behind.
      const tall = [70, 58, 52, 40, 30], turn = [0.2, 2.3, 4.2, 5.6, 1.5];
      tall.forEach((h, n) => {
        const k = n / 4, hill = below((x) => cut - 150 + n * 42 + h * Math.sin((x / WIDE) * (3.6 + n * 0.5) + turn[n]) + h * 0.34 * Math.sin((x / WIDE) * 7.4 + turn[n] * 1.7), page.height + 80);
        ctx.save(); shadow(ctx, 20, -6, 'rgb(0 0 0 / 0.3)'); ctx.fillStyle = n === 4 ? t.paper : mix(hue, t.paper, 0.06 + k * 0.88); ctx.fill(hill); ctx.restore();
      });
      yearOn(ctx, page, cut - 292, 92);
      return leftward(ctx, page, t, cut + 6, hue);
    },
  },
  {
    id: 'tide', name: 'Tide', at: 0.56,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 60);
      const shore = (up: number, seed: number) => (x: number) => cut + 10 - up + 34 * Math.sin((x / WIDE) * 5 + seed) + (rough(x / 120 + seed * 3) - 0.5) * 84;
      ctx.fillStyle = clear(t.paper, 0.3); ctx.fill(below(shore(128, 0.6), page.height + 80, 6)); ctx.fillStyle = clear(t.paper, 0.45); ctx.fill(below(shore(66, 1.4), page.height + 80, 6));
      // Foam: fine bubbles, thickest along each line of water and thinning above it.
      const foam = new Path2D(); [[128, 0.6, 420], [66, 1.4, 620], [0, 2.1, 900]].forEach(([up, seed, many], n) => {
        const line = shore(up, seed);
        for (let i = 0; i < many; i++) { const x = -20 + hash(i * 3.1 + n * 401) * (WIDE + 40), high = hash(i * 7.7 + n * 211) ** 2.6 * 58, r = 1.2 + hash(i * 1.9 + n * 97) ** 2 * (7 - high / 12), y = line(x) - high + 4; foam.moveTo(x + r, y); foam.arc(x, y, r, 0, 7); }
      });
      ctx.fillStyle = clear(t.paper, 0.86); ctx.fill(foam);
      ctx.fillStyle = t.paper; ctx.fill(below(shore(0, 2.1), page.height + 80, 6));
      yearOn(ctx, page, cut - 262, 92);
      return leftward(ctx, page, t, cut + 14, hue);
    },
  },
  {
    id: 'sheets', name: 'Two torn sheets', at: 0.565,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 60);
      torn(ctx, page, t, (x) => cut - 78 + 20 * Math.sin((x / WIDE) * 3.4 + 0.5), mix(hue, t.paper, t.dark ? 0.35 : 0.5), 11);
      torn(ctx, page, t, (x) => cut + 22 + 18 * Math.sin((x / WIDE) * 2.7 + 3), t.paper, 23);
      yearOn(ctx, page, cut - 196, 92);
      return centred(ctx, page, t, cut + 8, hue);
    },
  },
  {
    id: 'corner', name: 'Torn slope', at: 0.57,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 90);
      torn(ctx, page, t, (x) => cut - 208 + (x / WIDE) * 222, t.paper, 41);
      const wide = write(ctx, named(page), 60, cut - 22, { size: 128, color: hue, language: page.month.language, serif: true, align: 'left', max: 560 });
      write(ctx, page.month.year, 64, cut + 90, { size: 58, color: inks(t).ink, language: page.month.language, weight: 500, align: 'left' });
      beside(ctx, page, t, cut + 94, 'right', wide);
      return cut + 146;
    },
  },
  {
    id: 'haze', name: 'Drifting mist', at: 0.58,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 40);
      // Mist lying across the picture, deep on the left and clearing to the right.
      ctx.save(); ctx.beginPath(); ctx.rect(-40, 0, WIDE + 80, cut + 60); ctx.clip();
      const g = ctx.createLinearGradient(420, cut - 520, 600 - 420 * 0.34, cut + 40);
      for (let i = 0; i <= 12; i++) { const k = i / 12, a = k * k * (3 - 2 * k); g.addColorStop(0.16 + k * 0.72, clear(t.paper, a)); }
      ctx.fillStyle = g; ctx.fillRect(-40, 0, WIDE + 80, cut + 60);
      for (let i = 0; i < 26; i++) {
        const x = hash(i * 9 + 1) * WIDE * 1.1 - 60, y = cut - 60 - hash(i * 5 + 3) * 250 * (1 - x / WIDE * 0.7), r = 150 + hash(i * 3) * 190;
        ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.3); const m = ctx.createRadialGradient(0, 0, 0, 0, 0, r); m.addColorStop(0, clear(t.paper, 0.46)); m.addColorStop(0.5, clear(t.paper, 0.2)); m.addColorStop(1, clear(t.paper, 0)); ctx.fillStyle = m; ctx.fillRect(-r, -r, r * 2, r * 2); ctx.restore();
      }
      const foot = ctx.createLinearGradient(0, cut - 110, 0, cut + 26); foot.addColorStop(0, clear(t.paper, 0)); foot.addColorStop(0.6, clear(t.paper, 0.75)); foot.addColorStop(1, t.paper); ctx.fillStyle = foot; ctx.fillRect(-40, cut - 110, WIDE + 80, 180); ctx.restore();
      write(ctx, named(page), 56, cut - 58, { size: 168, color: t.dark ? '#fff' : mix(hue, '#141414', 0.35), language: page.month.language, serif: true, align: 'left', max: 880 });
      const wide = write(ctx, page.month.year, 64, cut + 66, { size: 62, color: hue, language: page.month.language, weight: 500, align: 'left' });
      beside(ctx, page, t, cut + 72, 'right', wide);
      return cut + 122;
    },
  },
  {
    id: 'silk', name: 'Silk', at: 0.56,
    draw(ctx, page, t, cut, hue) {
      photo(ctx, page, cut + 60);
      // Two edges of a ribbon and the fine threads that run between them, crossing as it twists.
      const a = (x: number) => cut - 118 + 74 * Math.sin((x / WIDE) * 4.1 + 0.2), b = (x: number) => cut + 4 + 46 * Math.sin((x / WIDE) * 3.2 + 2.5);
      const last = below((x) => Math.max(a(x), b(x)) - 2, page.height + 80, 6);
      ctx.save(); shadow(ctx, 22, -6, 'rgb(0 0 0 / 0.28)'); ctx.fillStyle = t.paper; ctx.fill(last); ctx.restore();
      const ribbon = new Path2D(); for (let x = -40; x <= RIGHT; x += 6) ribbon.lineTo(x, a(x)); for (let x = RIGHT; x >= -40; x -= 6) ribbon.lineTo(x, b(x)); ribbon.closePath();
      const g = ctx.createLinearGradient(0, 0, WIDE, 0); [0, 0.22, 0.45, 0.68, 0.86, 1].forEach((k, i) => g.addColorStop(k, clear(mix(hue, '#ffffff', i % 2 ? 0.42 : 0.04), 0.86)));
      ctx.fillStyle = g; ctx.fill(ribbon);
      ctx.lineWidth = 1.3;
      for (let i = 0; i <= 46; i++) { const k = i / 46; ctx.strokeStyle = clear('#ffffff', 0.12 + 0.3 * Math.abs(Math.sin(k * 9))); ctx.beginPath(); for (let x = -40; x <= RIGHT; x += 10) ctx.lineTo(x, a(x) * (1 - k) + b(x) * k); ctx.stroke(); }
      yearOn(ctx, page, cut - 262, 92);
      return leftward(ctx, page, t, cut + 22, hue);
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
const ORDER = ['mist', 'layers', 'haze', 'torn', 'waves', 'soft', 'corner', 'tide', 'wash', 'silk', 'sheets', 'slope'];
const mixed: Design = { id: 'mixed', name: 'All twelve', photo: true, draw: (ctx, page, t) => join(JOINS.find((j) => j.id === ORDER[page.month.index % 12])!, ctx, page, t) };

export const DESIGNS: Design[] = [mixed, ...JOINS.map((j): Design => ({ id: j.id, name: j.name, photo: true, draw: (ctx, page, t) => join(j, ctx, page, t) })), whole, mandalas];
