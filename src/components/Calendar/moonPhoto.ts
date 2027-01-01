/**
 * The moon as it looks on one evening: NASA's photograph of the near side, lit by the sun from where it stands.
 * Every point of the ball is given its own light, so the edge of night is soft and the craters along it fade as they do in the sky.
 */
import { halvings } from '../../utils/halvings';
import face from '../../assets/moon-face.webp?inline';

let photo: HTMLImageElement | null = null;
const waiting = new Set<() => void>();
if (typeof Image !== 'undefined') {
  const i = new Image();
  i.onload = () => { photo = i; for (const tell of waiting) tell(); waiting.clear(); };
  i.src = face;
}
/** Calls back once the photograph can be drawn, unless it can be already. */
export function whenReady(tell: () => void): () => void { if (photo) return () => undefined; waiting.add(tell); return () => { waiting.delete(tell); }; }

/** The blue of the night side. */
const NIGHT = [0.045, 0.05, 0.065];
const faces = new Map<number, Uint8ClampedArray>(), drawn = new Map<string, ImageData>();

/** The photograph at one size. Halved until it is near, since a large step in one go leaves it grainy. */
function faceAt(size: number): Uint8ClampedArray | null {
  const kept = faces.get(size);
  if (kept) return kept;
  if (!photo) return null;
  let from: CanvasImageSource = photo;
  for (const to of halvings(photo.naturalWidth || 512, size)) {
    const c = document.createElement('canvas');
    c.width = to; c.height = to;
    const ctx = c.getContext('2d', { willReadFrequently: to === size });
    if (!ctx) return null;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(from, 0, 0, to, to);
    if (to === size) { const data = ctx.getImageData(0, 0, size, size).data; faces.set(size, data); return data; }
    from = c;
  }
  return null;
}

/** Draws the moon on a canvas of `size` by `size` real pixels. `angle` is 0 at new moon and 180 at full moon. */
export function drawMoon(canvas: HTMLCanvasElement, size: number, angle: number, south: boolean): boolean {
  const ctx = canvas.getContext('2d'), a = ((Math.round(angle) % 360) + 360) % 360, key = `${size}|${a}|${south}`;
  if (!ctx) return false;
  let picture = drawn.get(key);
  if (!picture) {
    const from = faceAt(size);
    if (!from) return false;
    picture = ctx.createImageData(size, size);
    const to = picture.data, middle = (size - 1) / 2, r = size / 2 - 0.75, small = size < 110, sx = Math.sin((a * Math.PI) / 180), sz = -Math.cos((a * Math.PI) / 180);
    // A small moon keeps more of its dark side, or a thin crescent would be lost.
    const night = small ? 0.24 : 0.13, soft = small ? 0.2 : 0.32, last = size * size * 4 - 4;
    for (let y = 0, i = 0; y < size; y++) for (let x = 0; x < size; x++, i += 4) {
      const u = (x - middle) / r, v = (y - middle) / r, d = Math.hypot(u, v), edge = Math.min(1, Math.max(0, (1 - d) * r + 0.5));
      if (edge === 0) continue;
      const z = Math.sqrt(Math.max(0, 1 - d * d)), sun = Math.min(1, Math.max(0, (u * sx + z * sz + 0.03) / soft)), lit = sun * sun * (3 - 2 * sun);
      const seen = night + (1.2 - night) * lit, j = south ? last - i : i;
      // The seas a little darker and the highlands a little brighter than the photograph has them, as the eye sees them.
      for (let c = 0; c < 3; c++) { const p = from[j + c] / 255, q = p + (p - 0.5) * 0.2; to[i + c] = 255 * Math.min(1, Math.max(0, q * seen + (1 - lit) * NIGHT[c])); }
      to[i + 3] = 255 * edge;
    }
    if (drawn.size > 400) drawn.clear();
    drawn.set(key, picture);
  }
  if (canvas.width !== size) { canvas.width = size; canvas.height = size; }
  ctx.putImageData(picture, 0, 0);
  return true;
}
