import { clamp, prefersStill } from './motion';

/*
 * What a finger does to the days round it. In Dark matter it has weight, and the moons lean towards it. Colour tiles lie on something
 * soft, and tip where they are pressed. The wall calendar is paper, and gives a little. It all goes back when the finger lifts.
 */
interface Piece { e: HTMLElement; x: number; y: number }
const REACH = { matter: 118, tiles: 96, wall: 74 } as const;
export type Felt = keyof typeof REACH;
export const isFelt = (design: string): design is Felt => design in REACH;

/** Where a day goes to, for a finger that is dx and dy away. `much` runs from 0 to 1. */
export function lean(design: Felt, dx: number, dy: number, much = 1): { x: number; y: number; scale: number; tip: number } {
  const d = Math.hypot(dx, dy) || 1, near = Math.exp(-((d / REACH[design]) ** 2)) * much;
  if (design === 'matter') { const pull = Math.min(d * 0.32, 13 * near * clamp(d / 30)); return { x: (dx / d) * pull, y: (dy / d) * pull, scale: 1 + 0.1 * Math.exp(-((d / 34) ** 2)) * much, tip: 0 }; }
  if (design === 'tiles') return { x: 0, y: 0, scale: 1 - 0.07 * near, tip: 17 * near * clamp(d / 26) };
  return { x: 0, y: 2.2 * near, scale: 1 - 0.09 * near, tip: 0 };
}

const BACK = '520ms cubic-bezier(0.3, 1.7, 0.45, 1)', ON = '110ms ease-out';
/** The days on show as things that can be felt. They are looked up when a finger comes down, and let go of when it lifts. */
export function field(root: HTMLElement, design: Felt, /** Whether the mark on the chosen day goes along. After a tap it is already on its way to another. */ marked = true) {
  const pieces: Piece[] = [...root.querySelectorAll<HTMLElement>('.grid-page:not([inert]) .cell')].map((e) => { const b = e.getBoundingClientRect(); return { e, x: b.left + b.width / 2, y: b.top + b.height * (design === 'matter' ? 0.36 : 0.5) }; });
  const puck = root.querySelector<HTMLElement>('.grid-page:not([inert]) .grid-puck'), chosen = pieces.find((p) => p.e.classList.contains('chosen'));
  if (marked && puck && chosen) pieces.push({ ...chosen, e: puck });
  const pace = (how: string) => pieces.forEach(({ e }) => { e.style.transition = how && `translate ${how}, scale ${how}, rotate ${how}`; });
  let away = 0;
  return {
    at: (x: number, y: number, eased = false) => {
      if (prefersStill()) return;
      clearTimeout(away); pace(eased ? ON : '');
      for (const { e, x: px, y: py } of pieces) {
        const dx = x - px, dy = y - py, l = lean(design, dx, dy);
        e.style.translate = Math.abs(l.x) + Math.abs(l.y) > 0.05 ? `${l.x.toFixed(2)}px ${l.y.toFixed(2)}px` : '';
        e.style.scale = Math.abs(l.scale - 1) > 0.002 ? l.scale.toFixed(3) : '';
        const d = Math.hypot(dx, dy) || 1;
        // The side towards the finger goes down.
        e.style.rotate = l.tip > 0.1 ? `${(-dy / d).toFixed(3)} ${(dx / d).toFixed(3)} 0 ${l.tip.toFixed(1)}deg` : '';
      }
    },
    rest: () => {
      pace(BACK); pieces.forEach(({ e }) => { e.style.translate = ''; e.style.scale = ''; e.style.rotate = ''; });
      away = window.setTimeout(() => pace(''), 560);
    },
  };
}
