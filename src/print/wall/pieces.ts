import type { Design } from '../../types';
import { loadAll } from './load';
import cast from '../../assets/wall/cast.webp';
import shade from '../../assets/wall/shade.webp';
import track from '../../assets/wall/track.webp';
import hook from '../../assets/wall/hook.webp';
import gold from '../../assets/wall/gold.webp';
import green from '../../assets/wall/green.webp';
import violet from '../../assets/wall/violet.webp';
import grey from '../../assets/wall/grey.webp';
import red from '../../assets/wall/red.webp';
import roll from '../../assets/wall/roll.webp';
import rollshade from '../../assets/wall/rollshade.webp';
import peg from '../../assets/wall/peg.webp';
import bulldogDark from '../../assets/wall/bulldog-d.webp';
import bulldog from '../../assets/wall/bulldog-l.webp';
import squeegee from '../../assets/wall/squeegee.webp';
import moon from '../../assets/wall/moon.webp';
import barDark from '../../assets/wall/bar-d.webp';
import bar from '../../assets/wall/bar-l.webp';
import tiles from '../../assets/wall/tiles.webp';
import tileshade from '../../assets/wall/tileshade.webp';

/** What hangs on the wall with the sheet, photographed a piece at a time: three pixels to a unit, and the sheet is 260 units wide. */
const OF: Record<Design, Record<string, string>> = {
  marble: { track, hook, gold, green, violet, grey, red, roll, rollshade }, tide: { peg }, poster: { bulldog, bulldogDark, squeegee },
  matter: { moon }, wall: { bar, barDark }, tiles: { tiles, tileshade },
};
export type Pieces = Record<string, HTMLImageElement>;
export const piecesOf = (design: Design): Promise<Pieces> => loadAll({ cast, shade, ...OF[design] });
