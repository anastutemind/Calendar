export type Ctx = CanvasRenderingContext2D;
export interface Box { x: number; y: number; w: number; h: number }

export function circle(x: number, y: number, r: number): Path2D { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); return p; }

export function round(b: Box, r: number): Path2D { const p = new Path2D(); p.roundRect(b.x, b.y, b.w, b.h, r); return p; }

export function heart(b: Box): Path2D {
  const at = (u: number, v: number): [number, number] => [b.x + u * b.w, b.y + v * b.h], p = new Path2D();
  p.moveTo(...at(0.5, 0.24));
  p.bezierCurveTo(...at(0.43, 0.04), ...at(0.2, -0.06), ...at(0.07, 0.1));
  p.bezierCurveTo(...at(-0.08, 0.3), ...at(0.03, 0.55), ...at(0.5, 1));
  p.bezierCurveTo(...at(0.97, 0.55), ...at(1.08, 0.3), ...at(0.93, 0.1));
  p.bezierCurveTo(...at(0.8, -0.06), ...at(0.57, 0.04), ...at(0.5, 0.24));
  p.closePath();
  return p;
}

/** A pointed arch, as over a mosque's niche. */
export function arch(b: Box): Path2D {
  const at = (u: number, v: number): [number, number] => [b.x + u * b.w, b.y + v * b.h], p = new Path2D();
  p.moveTo(...at(0, 1)); p.lineTo(...at(0, 0.42));
  p.bezierCurveTo(...at(0, 0.22), ...at(0.3, 0.16), ...at(0.5, 0));
  p.bezierCurveTo(...at(0.7, 0.16), ...at(1, 0.22), ...at(1, 0.42));
  p.lineTo(...at(1, 1)); p.closePath();
  return p;
}

/** The scalloped arch of a jharokha window. */
export function scalloped(b: Box): Path2D {
  const p = new Path2D(), n = 9, cx = b.x + b.w / 2, top = b.y + b.h * 0.42, rx = b.w / 2, ry = b.h * 0.42;
  const on = (i: number): [number, number] => { const a = Math.PI - (i / n) * Math.PI; return [cx + Math.cos(a) * rx, top - Math.sin(a) * ry]; };
  p.moveTo(b.x, b.y + b.h); p.lineTo(b.x, top);
  for (let i = 0; i < n; i++) {
    const [x0, y0] = on(i), [x1, y1] = on(i + 1), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, k = 0.62;
    const out = Math.hypot(mx - cx, my - top) || 1, d = Math.hypot(x1 - x0, y1 - y0) * k;
    p.quadraticCurveTo(mx + ((mx - cx) / out) * d, my + ((my - top) / out) * d, x1, y1);
  }
  p.lineTo(b.x + b.w, b.y + b.h); p.closePath();
  return p;
}

/** An eight-pointed star, the unit of the lattice. */
export function star(x: number, y: number, r: number): Path2D {
  const p = new Path2D();
  for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8 - Math.PI / 8, q = i % 2 ? r * 0.74 : r; p[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); }
  p.closePath();
  return p;
}
