/*
 * A long page draws only what is near the screen. The rest is drawn on the way there, well before it is seen, so that a page
 * with a hundred stones opens as fast as one with ten.
 */

const waiting = new WeakMap<Element, () => void>(), watchers = new Map<Element | null, IntersectionObserver>();

function watcher(of: Element): IntersectionObserver {
  const page = of.closest('.phone-page, .month-page, .event-form'), old = watchers.get(page);
  if (old) return old;
  // Pages that are gone need no watching.
  for (const [p, w] of watchers) if (p && !p.isConnected) { w.disconnect(); watchers.delete(p); }
  const made = new IntersectionObserver((seen) => seen.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    made.unobserve(target); const draw = waiting.get(target); waiting.delete(target); draw?.();
  }), { root: page, rootMargin: '900px 0px' });
  watchers.set(page, made); return made;
}

/** Calls back once the element is within about a screen of being seen. Gives back what calls it off. */
export function whenNear(el: Element, draw: () => void): () => void {
  if (typeof IntersectionObserver === 'undefined') { draw(); return () => undefined; }
  const w = watcher(el); waiting.set(el, draw); w.observe(el);
  return () => { w.unobserve(el); waiting.delete(el); };
}
