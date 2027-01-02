import { clamp } from './motion';

/*
 * Stones that can be pushed. Each has a place of its own on the track and always comes back to it; on the way it can run into the
 * stone beside it, which rolls on and knocks the next. Nothing here draws or sounds: it says where the stones are and how hard they met.
 */
export interface Stone { /** Its own place across, and its radius. */ x: number; r: number; /** How far it is from that place, and how fast it goes. */ o: number; v: number }
const PULL = 95, DRAG = 5.2, GIVE = 0.82, CREEP = 0.12, POLE = 0.45;

/** How far each stone can go either way, with the others packed against the pole. Its own place is always open to it. */
function ends(row: Stone[], [left, right]: [number, number]): [number[], number[]] {
  const least: number[] = [], most: number[] = [];
  let a = left, b = right;
  for (const s of row) { least.push(Math.min(s.x, a + s.r)); a += 2 * s.r; }
  for (const s of [...row].reverse()) { most.unshift(Math.max(s.x, b - s.r)); b -= 2 * s.r; }
  return [least, most];
}
/** One week of stones, a moment later. `held` is the stone under the finger, which goes where the finger goes. No stone goes past a pole, and none is
 * pushed so far that the ones beyond it have no room. Returns how hard the hardest two met, from 0 to 1. */
export function roll(row: Stone[], dt: number, held = -1, poles: [number, number] = [-Infinity, Infinity]): number {
  let hard = 0;
  const [least, most] = ends(row, poles);
  const steps = Math.max(1, Math.ceil(dt / 0.005)), h = dt / steps;
  for (let n = 0; n < steps; n++) {
    row.forEach((s, i) => { if (i === held) return; s.v += (-PULL * s.o - DRAG * s.v) * h; s.o += s.v * h; });
    // From the stone in the hand outwards, so that a push goes through the whole week at once.
    for (let pass = 0; pass < row.length; pass++) for (let i = 0; i + 1 < row.length; i++) {
      const a = row[i], b = row[i + 1], over = a.x + a.o + a.r + b.r - b.x - b.o;
      if (over <= 0) continue;
      const share = i === held ? 0 : i + 1 === held ? 1 : 0.5; a.o -= over * share; b.o += over * (1 - share);
      const meet = a.v - b.v;
      if (meet <= 0) continue;
      hard = Math.max(hard, clamp((meet - 25) / 850));
      if (i === held) b.v = a.v + GIVE * meet; else if (i + 1 === held) a.v = b.v - GIVE * meet;
      else { const mid = (a.v + b.v) / 2; a.v = mid - (GIVE * meet) / 2; b.v = mid + (GIVE * meet) / 2; }
    }
    row.forEach((s, i) => {
      const at = s.x + s.o, to = Math.min(most[i], Math.max(least[i], at));
      if (to === at) return;
      s.o = to - s.x;
      if ((at - to) * s.v > 0) { hard = Math.max(hard, clamp((Math.abs(s.v) - 25) / 850)); s.v *= -POLE; }
    });
  }
  return hard;
}
/** Whether a week has come to rest. Then every stone is put exactly in its place. */
export function rests(row: Stone[]): boolean {
  if (row.some((s) => Math.abs(s.o) > CREEP || Math.abs(s.v) > 4)) return false;
  row.forEach((s) => { s.o = 0; s.v = 0; });
  return true;
}

/** How long the box of a month takes to change its height (see .grid-days), with a little to spare. */
export const GROWS = 460;
/** How far down the month is drawn while its box goes from one height to another, and whether that is its last height. It never stays cut off where the box once was. */
export const reaches = (box: number, full: number, since: number) => (since < GROWS && Math.abs(box - full) >= 1 ? { h: box, still: false } : { h: full, still: true });
