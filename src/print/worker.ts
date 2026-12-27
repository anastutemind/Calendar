import { toInk } from './ink';
import { CmykJpeg } from './jpeg';

/** One part of a page: its pixels, and whether it holds a photograph or type. */
export interface Ask { pixels: ArrayBuffer; width: number; height: number; quality: number; photo: boolean }

self.onmessage = ({ data }: MessageEvent<Ask>) => {
  const { width, height, photo } = data, jpeg = new CmykJpeg(width, height, data.quality, photo), pixels = new Uint8ClampedArray(data.pixels);
  // A band at a time, so the inks of a whole wall calendar are never held at once.
  for (let y = 0; y < height; y += 128) { const rows = Math.min(128, height - y); jpeg.band(toInk(pixels.subarray(y * width * 4, (y + rows) * width * 4), photo ? Infinity : 0), rows); }
  const parts = jpeg.finish();
  (self as unknown as Worker).postMessage({ parts }, parts.map((p) => p.buffer));
};
