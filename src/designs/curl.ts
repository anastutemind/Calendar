/**
 * A sheet of paper turned over: it rolls round a cylinder that lies on the page at a slight slant, and what has gone round
 * lies on its back above the rest. Seen from straight above, that is exact and needs no picture of the page: the part that still
 * lies flat is the page itself, cut along the roll, and all that shows of the rest is the back of the paper.
 */
export interface Sheet { /** The room the sheet has, in the coordinates it is drawn in. */ width: number; top: number; bottom: number }
export interface Roll { /** How far it has been turned: 0 lies flat, 1 is gone. */ p: number; /** The slant, in radians. The lower corner leads when it is above nothing. */ slant: number }
type Point = [x: number, y: number];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export function shapeOf({ width, top, bottom }: Sheet, { p, slant }: Roll) {
  const height = bottom - top, lean = slant * (1 - 0.45 * p), sin = Math.sin(lean), cos = Math.cos(lean), r = width * (0.035 + 0.085 * Math.sin(Math.PI * clamp(p * 0.8 + 0.12)));
  // The roll begins just off the corner that is lifted first, and ends when all of it has left on the other side.
  const reach = Math.abs(sin) * height / 2, from = width * cos + reach, to = -(r + reach + 4), a = from + (to - from) * p, cy = top + height / 2;
  /** Across the roll, and along it. */
  const into = ([x, y]: Point): Point => [x * cos + (y - cy) * sin - a, -x * sin + (y - cy) * cos], back = ([d, v]: Point): Point => [(d + a) * cos - v * sin, (d + a) * sin + v * cos + cy];
  const edge: Point[] = [], side = (x0: number, y0: number, x1: number, y1: number) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 9); for (let i = 0; i < n; i++) edge.push([x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n]); };
  side(0, top, width, top); side(width, top, width, bottom); side(width, bottom, 0, bottom); side(0, bottom, 0, top);
  const quarter = (Math.PI / 2) * r, rolled = edge.map(into), far = Math.max(...rolled.map(([d]) => d));
  const flat = rolled.map(([d, v]): Point => back([d <= 0 ? d : r * Math.sin(Math.min(d, quarter) / r), v]));
  const over = far > quarter ? rolled.map(([d, v]): Point => back([d <= quarter ? r : d < 2 * quarter ? r * Math.sin(d / r) : 2 * quarter - d, v])) : [];
  return { flat, over, r, back, far, /** Turns a picture of the page over, onto the back of the sheet. */ mirror: () => { const k = 2 * a + 2 * quarter; return [-Math.cos(2 * lean), -Math.sin(2 * lean), -Math.sin(2 * lean), Math.cos(2 * lean), k * cos + cy * Math.sin(2 * lean), k * sin + cy - cy * Math.cos(2 * lean)] as const; } };
}
export type Shape = ReturnType<typeof shapeOf>;
export const cut = (points: Point[]) => `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;

export interface Paper { /** The back of the sheet. */ back: [number, number, number]; /** How dark shadows are on it. */ shade: number; /** The edge of the paper, where light catches it. */ edge: string }
export const PAPER: Record<'light' | 'dark', Paper> = { light: { back: [240, 237, 230], shade: 1, edge: 'rgba(255,255,255,0.9)' }, dark: { back: [46, 45, 43], shade: 1.7, edge: 'rgba(255,255,255,0.16)' } };

let grain: HTMLCanvasElement | null = null;
/** The tooth of the paper: matt, and only just there. */
function toothOf(make: (w: number, h: number) => HTMLCanvasElement) {
  if (grain) return grain;
  const c = make(160, 160), g = c.getContext('2d')!, d = g.createImageData(160, 160);
  let s = 7; const next = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < d.data.length; i += 4) { const v = next() + next() < 1 ? 0 : 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = next() * 13; }
  g.putImageData(d, 0, 0); return (grain = c);
}

/** Draws everything about the turned sheet that is not the page itself: its back, the light on it, and the shadows it throws. */
export function drawCurl(c: CanvasRenderingContext2D, sheet: Sheet, s: Shape, paper: Paper, print?: (c: CanvasRenderingContext2D) => void, make: (w: number, h: number) => HTMLCanvasElement = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h })) {
  const { r, back, far } = s, long = sheet.bottom - sheet.top + sheet.width, path = (points: Point[]) => { c.beginPath(); points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
  const across = (d0: number, d1: number, stops: [number, string][]) => { const [x0, y0] = back([d0, 0]), [x1, y1] = back([d1, 0]), g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([at, color]) => g.addColorStop(at, color)); return g; };
  const band = (d0: number, d1: number) => path([back([d0, -long]), back([d1, -long]), back([d1, long]), back([d0, long])]);
  const lift = clamp(far / (Math.PI * r)), dark = (a: number) => `rgba(12,10,8,${(a * paper.shade * lift).toFixed(3)})`;
  c.save();
  c.save(); c.beginPath(); c.rect(0, sheet.top, sheet.width, sheet.bottom - sheet.top); c.clip();
  // The sheet stands off the next page, so its shadow there is deep at the roll and long.
  const rim = far < (Math.PI / 2) * r ? r * Math.sin(Math.max(0, far) / r) : r;
  c.fillStyle = across(rim - 1, rim + r * 2.1 + 26, [[0, dark(0.3)], [0.12, dark(0.2)], [0.4, dark(0.08)], [1, dark(0)]]); band(rim - 1, rim + r * 2.1 + 26); c.fill();
  c.restore();
  if (!s.over.length) {
    // Only just lifted: the edge bends up and turns a little away from the light.
    c.save(); path(s.flat); c.clip(); c.fillStyle = across(0, rim, [[0, dark(0)], [1, dark(0.2)]]); band(0, rim + 2); c.fill(); c.restore(); c.restore(); return;
  }
  const [R, G, B] = paper.back, tone = (k: number) => `rgb(${[R, G, B].map((v) => Math.round(v * k)).join(',')})`, flap = Math.max(1, far - Math.PI * r);
  // Its shadow on the part that still lies flat.
  c.save(); c.shadowColor = dark(0.34); c.shadowBlur = 0.55 * r + 14; c.shadowOffsetX = -0.12 * r; c.shadowOffsetY = 0.2 * r; path(s.over); c.fillStyle = tone(1); c.fill(); c.restore();
  // The back: dark where it comes round the roll, then flat, falling off a little towards its edge.
  path(s.over); c.fillStyle = across(r, -flap, [[0, tone(0.66)], [(0.05 * r) / (r + flap), tone(0.74)], [(0.25 * r) / (r + flap), tone(0.87)], [(0.6 * r) / (r + flap), tone(0.965)], [r / (r + flap), tone(1)], [Math.min(0.999, (2.2 * r) / (r + flap)), tone(0.985)], [1, tone(0.95)]]); c.fill();
  c.save(); path(s.over); c.clip();
  if (print) { c.save(); c.transform(...s.mirror()); c.globalAlpha = 0.07; print(c); c.restore(); }
  const tooth = c.createPattern(toothOf(make), 'repeat'); if (tooth) { c.fillStyle = tooth; c.fillRect(-sheet.width, sheet.top - sheet.width, 3 * sheet.width, sheet.bottom - sheet.top + 2 * sheet.width); }
  c.restore();
  path(s.over); c.lineWidth = 0.8; c.strokeStyle = paper.edge; c.stroke();
  c.restore();
}
