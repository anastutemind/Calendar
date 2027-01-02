import type { Room } from './room';

/** What a page on its side keeps free at either edge. The same sum is --edge in sideways.css. */
export const edgeOf = ({ page, right }: Pick<Room, 'page' | 'right'>) => Math.max(24, right + 12, (page - 940) / 2);
/** There is room for two columns. In the styles this is a container of 500px. */
export const isBroad = (r: Pick<Room, 'side' | 'page' | 'right'>) => r.side && r.page - 2 * edgeOf(r) >= 500;
