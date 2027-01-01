const open = new Map<string, Promise<HTMLImageElement>>();
const one = (src: string) => {
  let p = open.get(src);
  if (!p) { p = new Promise<HTMLImageElement>((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = () => fail(new Error('a picture could not be read')); i.src = src; }).then(async (i) => { await i.decode().catch(() => undefined); return i; }); p.catch(() => open.delete(src)); open.set(src, p); }
  return p;
};
/** Several pictures at once, each read only the first time it is wanted. */
export const loadAll = async (from: Record<string, string>) => Object.fromEntries(await Promise.all(Object.entries(from).map(async ([name, src]) => [name, await one(src)] as const)));
