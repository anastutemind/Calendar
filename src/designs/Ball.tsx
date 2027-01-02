import { useEffect, useRef, type CSSProperties } from 'react';
import drop from '../assets/marble/drop.webp';
import shade from '../assets/marble/shade.webp';
import { whenNear } from './near';
import { drawFace, DROP, pictures, type MarbleLook } from './stone';

/** One stone on its own, with the light on it and the shadow it throws. What is printed on it can roll; the light stays. */
export function Ball({ look, size, className = '', shadow = true, later = false }: { look: MarbleLook; size: number; className?: string; shadow?: boolean; /** In a long list: drawn when it comes near the screen. */ later?: boolean }) {
  const face = useRef<HTMLCanvasElement>(null), key = JSON.stringify(look);
  useEffect(() => {
    let on = true; const el = face.current; if (!el) return;
    const draw = () => void pictures().then((p) => {
      const c = face.current, ctx = c?.getContext('2d');
      if (!on || !c || !ctx) return;
      const px = Math.round(size * Math.min(3, window.devicePixelRatio || 1)); c.width = c.height = px;
      ctx.setTransform(px / size, 0, 0, px / size, 0, 0); ctx.clearRect(0, 0, size, size); drawFace(ctx, p, JSON.parse(key) as MarbleLook, size / 2);
    }).catch(() => undefined), off = later ? whenNear(el, draw) : draw();
    return () => { on = false; off?.(); };
  }, [key, size, later]);
  const d = (size / 2) * DROP;
  return (
    <span className={`stone ${className}`} style={{ width: size, height: size } as CSSProperties} aria-hidden>
      {shadow && <img className="stone-drop" src={drop} alt="" style={{ width: d, height: d, left: (size - d) / 2, top: (size - d) / 2 }} />}
      <canvas ref={face} className="stone-face" />
      <img className="stone-light" src={shade} alt="" />
    </span>
  );
}
