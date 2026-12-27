import { INKS, PROOF, STEPS, TYPE } from './inks';

const table = (text: string) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
let inks: Uint8Array | undefined, type: Uint8Array | undefined, proof: Uint8Array | undefined;

/** Looks every pixel up in a cube of known colours, between its eight nearest neighbours. */
function look(from: Uint8ClampedArray | Uint8Array, to: Uint8ClampedArray | Uint8Array, cube: Uint8Array, wide: number, step: number): void {
  const last = STEPS - 1, dr = STEPS * STEPS * wide, dg = STEPS * wide, db = wide;
  let was = -1;
  for (let i = 0, o = 0; i < from.length; i += 4, o += step) {
    const now = (from[i] << 16) | (from[i + 1] << 8) | from[i + 2];
    // Large parts of a page are one colour.
    if (now === was) { for (let c = 0; c < wide; c++) to[o + c] = to[o - step + c]; continue; }
    was = now;
    const r = (from[i] * last) / 255, g = (from[i + 1] * last) / 255, b = (from[i + 2] * last) / 255;
    const r0 = Math.min(last - 1, r | 0), g0 = Math.min(last - 1, g | 0), b0 = Math.min(last - 1, b | 0), fr = r - r0, fg = g - g0, fb = b - b0;
    const at = r0 * dr + g0 * dg + b0 * db;
    // Tetrahedra keep greys on the grey line, so they stay black ink alone.
    let first: number, second: number, x: number, y: number, z: number;
    if (fr >= fg) {
      if (fg >= fb) { first = dr; second = dr + dg; x = fr; y = fg; z = fb; } else if (fr >= fb) { first = dr; second = dr + db; x = fr; y = fb; z = fg; } else { first = db; second = dr + db; x = fb; y = fr; z = fg; }
    } else if (fb > fg) { first = db; second = dg + db; x = fb; y = fg; z = fr; } else if (fb > fr) { first = dg; second = dg + db; x = fg; y = fb; z = fr; } else { first = dg; second = dr + dg; x = fg; y = fr; z = fb; }
    const end = at + dr + dg + db;
    for (let c = 0; c < wide; c++) to[o + c] = cube[at + c] * (1 - x) + cube[at + first + c] * (x - y) + cube[at + second + c] * (y - z) + cube[end + c] * z + 0.5;
  }
}

/** Screen pixels to C, M, Y, K, where 255 is solid ink. From byte `dates` on, greys are black ink alone: small type
 *  prints sharp that way. Photographs keep the full mix, or their shadows would turn flat. */
export function toInk(pixels: Uint8ClampedArray, dates = Infinity): Uint8Array {
  const out = new Uint8Array(pixels.length);
  look(pixels, out, inks ??= table(INKS), 4, 4);
  type ??= table(TYPE);
  for (let i = Math.max(0, dates); i < pixels.length; i += 4) if (pixels[i] === pixels[i + 1] && pixels[i] === pixels[i + 2]) { out[i] = out[i + 1] = out[i + 2] = 0; out[i + 3] = type[pixels[i]]; }
  return out;
}

/** Shows pixels as their inks will look on coated paper. */
export function showAsPrinted(pixels: Uint8ClampedArray): void {
  look(Uint8Array.from(pixels), pixels, proof ??= table(PROOF), 3, 4);
}
