export type Ctx = CanvasRenderingContext2D;
export interface Box { x: number; y: number; w: number; h: number }

export function circle(x: number, y: number, r: number): Path2D { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); return p; }

export function round(b: Box, r: number): Path2D { const p = new Path2D(); p.roundRect(b.x, b.y, b.w, b.h, r); return p; }

