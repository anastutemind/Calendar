import type { MarbleLook, Stone } from './stone';

/** A stone with nothing printed on it. */
export const stillBall = (stone: Stone, seed: number): MarbleLook => ({ type: '', stone, main: { text: '', language: 'english' }, subs: [], dots: [], seed });
