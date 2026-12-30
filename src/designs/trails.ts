/**
 * Dark matter's light: fine trails and dust going round a mass that is never seen, only noticed by the way it
 * bends the light behind it. The bend is the real lens equation, r' = (r + sqrt(r² + 4E)) / 2.
 * Everything here is worked out once from one seed, so the picture is the same on every phone.
 */
const TAU = Math.PI * 2;
const TILT = 0.42, LEAN = -20 / 57.2958, LENS = 0.5, FAR = 3.3;
const COS = Math.cos(LEAN), SIN = Math.sin(LEAN);

const random = (seed: number) => () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
interface Trail { q: number; a: number; len: number; h: number; w: number; f: number; far: number }
interface Speck { q: number; a: number; h: number; z: number; f: number; far: number }

const rnd = random(7919);
export const TRAILS: Trail[] = Array.from({ length: 1500 }, () => {
  const q = 1.16 + FAR * rnd() ** 1.25, band = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(q * 7.3 + Math.sin(q * 17) * 1.4));
  return { q, a: rnd() * TAU, len: (0.14 + 1.15 * rnd() ** 2.4) * (1.5 / q) ** 0.35, h: (rnd() - 0.5) * 0.1 * q, w: Math.floor(rnd() * 4), f: band * (0.25 + 0.75 * rnd() ** 1.6), far: 1.25 + 2.2 * rnd() };
});
export const DUST: Speck[] = Array.from({ length: 1800 }, () => {
  const q = 1.13 + 3.1 * rnd() ** 1.45, loose = rnd() < 0.3, arm = Math.floor(rnd() * 4);
  return { q, a: arm * 1.5708 + Math.log(q) * 2.6 + (rnd() + rnd() + rnd() - 1.5) * (loose ? 3 : 0.62), h: (rnd() + rnd() + rnd() - 1.5) * (loose ? 1.1 : 0.2) * q * 0.42, z: rnd(), f: (loose ? 0.5 : 1) * (0.35 + 0.65 * rnd()), far: 1.3 + 3 * rnd() };
});

export interface HaloFrame {
  x: number; y: number;
  /** Radius of the body in the middle. */
  r: number;
  /** 0 scattered, 1 gathered. */
  gather: number;
  /** How far everything has turned. */
  turn: number;
  /** 0 to 1: draws the trails in a little, as when a date is picked. */
  pull: number;
  /** The light has faded out by this height, so that words below stay clear. */
  floor: number;
  color: string; strength: number;
  /** 1 draws everything; a slow phone draws a share of it. */
  share: number;
}

const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const LEVELS = 8, WIDTHS = 4;

/** Draws one frame: what is behind the body on one canvas, what passes in front of it on the other. */
export function drawHalo(back: CanvasRenderingContext2D, front: CanvasRenderingContext2D, o: HaloFrame) {
  const { x, y, r } = o, e = clamp(o.gather), pull = 1 - o.pull * 0.22;
  let px = 0, py = 0, behind = false;
  const at = (q: number, a: number, h: number) => {
    const X = q * Math.cos(a), Z = q * Math.sin(a);
    let u = X, v = -(Z * TILT + h);
    behind = Z > 0;
    if (behind) { const b = Math.hypot(u, v) || 0.01, m = (b + Math.sqrt(b * b + (4 * LENS * Z) / q)) / 2 / b; u *= m; v *= m; }
    px = x + r * (u * COS - v * SIN); py = y + r * (u * SIN + v * COS);
  };
  const light = (q: number, a: number, h: number) => clamp(1.12 - (q - 1.16) / 3.1) * (0.42 + 0.58 * Math.cos(a - 0.55) ** 2) * clamp((o.floor - h) / (r * 0.95)) * clamp(e * 1.5) * o.strength;

  // Trails of the same width and brightness are drawn in one stroke, which is what keeps this quick.
  const lines: number[][] = Array.from({ length: LEVELS * WIDTHS * 2 }, () => []);
  const trails = Math.round(TRAILS.length * o.share), path: number[] = [];
  for (let i = 0; i < trails; i++) {
    const d = TRAILS[i], q = d.q * (d.far + (1 - d.far) * e) * pull, a = d.a + o.turn / d.q ** 0.9 + (1 - e) * 2;
    at(q, a - d.len / 2, d.h);
    const lum = d.f * light(d.q, a - d.len / 2, py);
    if (lum < 0.05) continue;
    const n = Math.max(2, Math.ceil(d.len / 0.15));
    let ends = false;
    path.length = 0;
    for (let k = 0; k <= n; k++) { at(q, a - (d.len * k) / n, d.h); if (k === 0 || k === n) ends = ends || behind; path.push(px, py); }
    lines[(ends ? 0 : LEVELS * WIDTHS) + d.w * LEVELS + Math.min(LEVELS - 1, Math.floor(lum * LEVELS))].push(n, ...path);
  }
  for (const [layer, c] of [[0, back], [1, front]] as const) {
    c.strokeStyle = o.color; c.lineCap = 'round'; c.lineJoin = 'round';
    for (let w = 0; w < WIDTHS; w++) for (let l = 0; l < LEVELS; l++) {
      const list = lines[layer * LEVELS * WIDTHS + w * LEVELS + l];
      if (!list.length) continue;
      c.globalAlpha = ((l + 1) / LEVELS) * 0.85; c.lineWidth = (0.4 + w * 0.22) * Math.sqrt(r / 66);
      c.beginPath();
      for (let i = 0; i < list.length;) {
        const n = list[i++];
        c.moveTo(list[i++], list[i++]);
        for (let k = 0; k < n; k++) c.lineTo(list[i++], list[i++]);
      }
      c.stroke();
    }
  }
  back.fillStyle = front.fillStyle = o.color;
  const dust = Math.round(DUST.length * o.share);
  for (let i = 0; i < dust; i++) {
    const d = DUST[i], a = d.a + o.turn / d.q ** 0.9 + (1 - e) * 2.4;
    at(d.q * (d.far + (1 - d.far) * e) * pull, a, d.h);
    const lum = d.f * light(d.q, a, py);
    if (lum < 0.06) continue;
    const c = behind ? back : front, s = (0.45 + d.z * d.z * 1.2) * (r / 66) ** 0.4;
    c.globalAlpha = Math.min(1, lum); c.fillRect(px - s / 2, py - s / 2, s, s);
  }
  back.globalAlpha = front.globalAlpha = 1;
}
