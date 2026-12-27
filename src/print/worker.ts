import { toInk } from './ink';
import { CmykJpeg } from './jpeg';

type Ask = { start: { width: number; height: number; quality: number } } | { band: ArrayBuffer; rows: number; dates: number } | { end: true };
let jpeg: CmykJpeg | null = null;

self.onmessage = ({ data }: MessageEvent<Ask>) => {
  if ('start' in data) jpeg = new CmykJpeg(data.start.width, data.start.height, data.start.quality);
  else if ('band' in data) { jpeg!.band(toInk(new Uint8ClampedArray(data.band), data.dates), data.rows); self.postMessage({ rows: data.rows }); }
  else {
    const parts = jpeg!.finish(); jpeg = null;
    (self as unknown as Worker).postMessage({ parts }, parts.map((p) => p.buffer));
  }
};
