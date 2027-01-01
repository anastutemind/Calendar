/** The same function, which works each thing out once and then remembers it. */
export function once<K, V>(work: (of: K) => V): (of: K) => V {
  const known = new Map<K, V>();
  return (of) => { if (!known.has(of)) known.set(of, work(of)); return known.get(of)!; };
}
