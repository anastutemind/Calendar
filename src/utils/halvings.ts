/**
 * The widths a picture goes through on its way to `size`: halves until it is near, then the size itself.
 * None for a size below one pixel, which a page asks for when it has no width yet and which halving never reaches.
 */
export function halvings(from: number, size: number): number[] {
  const out: number[] = [];
  if (!(size >= 1)) return out;
  for (let at = from; at / 2 > size && at > 1; ) { at = Math.round(at / 2); out.push(at); }
  if (out[out.length - 1] !== size) out.push(size);
  return out;
}
