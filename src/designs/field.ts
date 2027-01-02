import { clamp, prefersStill } from './motion';

/*
 * What a finger does to the days round it. In Dark matter it is a light, and every moon near it turns its bright side that way. Colour
 * tiles lie on something soft, and tip where they are pressed. The wall calendar is paper, and gives a little. Nothing leaves its
 * place, so no day ever covers another, and it all goes back when the finger lifts.
 */
interface Piece { e: HTMLElement; x: number; y: number; /** Dark matter: which way the moon's bright side faces. */ lit?: number; /** How far it is turned now. */ turned: number }
const REACH = { matter: 150, tiles: 92, wall: 80 } as const;
export type Felt = keyof typeof REACH;
export const isFelt = (design: string): design is Felt => design in REACH;

/** What a finger that is dx and dy away does to a day: how much smaller it gets, how far it tips, and how near it is from 0 to 1. */
export function lean(design: Felt, dx: number, dy: number): { scale: number; tip: number; near: number } {
  const d = Math.hypot(dx, dy), near = Math.exp(-((d / REACH[design]) ** 2));
  if (design === 'matter') return { scale: 1, tip: 0, near };
  if (design === 'tiles') return { scale: 1 - 0.13 * near, tip: 24 * near * clamp(d / 30), near };
  return { scale: 1 - 0.15 * near, tip: 0, near };
}

/** How far a moon turns for its bright side, which faces `lit`, to look towards the finger. Near by, it goes on from where it is and not the whole way round. */
export function facing(dx: number, dy: number, lit: number, near: number, now = 0): number {
  const whole = (Math.atan2(dy, dx) * 180) / Math.PI - lit, short = (((whole + 180) % 360) + 360) % 360 - 180;
  const full = near > 0.35 ? short + 360 * Math.round((now - short) / 360) : short;
  return full * clamp(near * 1.5) * clamp(Math.hypot(dx, dy) / 12);
}

const BACK = '620ms cubic-bezier(0.3, 1.5, 0.45, 1)', ON = '130ms ease-out';
/** The days on show as things that can be felt. They are looked up when a finger comes down, and let go of when it lifts. */
export function field(root: HTMLElement, design: Felt, /** Whether the mark on the chosen day goes along. After a tap it is already on its way to another. */ marked = true) {
  const pieces: Piece[] = [];
  root.querySelectorAll<HTMLElement>('.grid-page:not([inert]) .cell, .wide-page:not([inert]) .wide-cell').forEach((e) => {
    const b = e.getBoundingClientRect(), x = b.left + b.width / 2;
    if (design !== 'matter') { pieces.push({ e, x, y: b.top + b.height / 2, turned: 0 }); return; }
    const moon = e.querySelector<HTMLElement>('.cell-moon, .wide-moon');
    if (moon) pieces.push({ e: moon, x, y: b.top + moon.offsetTop + moon.offsetHeight / 2, lit: Number(moon.dataset.lit), turned: 0 });
  });
  const puck = root.querySelector<HTMLElement>('.grid-page:not([inert]) .grid-puck'), chosen = pieces.find((p) => p.e.classList.contains('chosen'));
  if (marked && puck && chosen) pieces.push({ ...chosen, e: puck });
  const pace = (how: string) => pieces.forEach(({ e }) => { e.style.transition = how && `scale ${how}, rotate ${how}, filter ${how}`; });
  let away = 0;
  return {
    at: (x: number, y: number, eased = false) => {
      if (prefersStill()) return;
      clearTimeout(away); pace(eased ? ON : '');
      for (const p of pieces) {
        const { e } = p, dx = x - p.x, dy = y - p.y, l = lean(design, dx, dy), d = Math.hypot(dx, dy) || 1;
        if (p.lit !== undefined) {
          p.turned = facing(dx, dy, p.lit, l.near, p.turned);
          e.style.rotate = Math.abs(p.turned) > 0.5 ? `${p.turned.toFixed(1)}deg` : '';
          e.style.filter = l.near > 0.25 ? `brightness(${(1 + 0.45 * l.near).toFixed(2)})` : '';
          continue;
        }
        e.style.scale = l.scale < 0.998 ? l.scale.toFixed(3) : '';
        // The side towards the finger goes down.
        e.style.rotate = l.tip > 0.1 ? `${(-dy / d).toFixed(3)} ${(dx / d).toFixed(3)} 0 ${l.tip.toFixed(1)}deg` : '';
      }
    },
    rest: () => {
      pace(BACK);
      pieces.forEach((p) => { p.turned = 0; p.e.style.scale = ''; p.e.style.rotate = ''; p.e.style.filter = ''; });
      away = window.setTimeout(() => pace(''), 660);
    },
  };
}
