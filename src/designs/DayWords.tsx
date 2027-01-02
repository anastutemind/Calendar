import { Fragment } from 'react';
import type { Design } from '../types';
import type { Word } from '../utils/ownDay';
import { kept } from './kept';

/** Words of a date in a line, each in the letters of its language. */
export const Said = ({ of }: { of: Word[] }) => <>{of.map((w, i) => <Fragment key={i}>{i > 0 && ' '}{w.language === 'english' ? w.text : <span className={`written ${w.language}`}>{kept(w.text)}</span>}</Fragment>)}</>;

/** The Latin letters of each design, for measuring a line before it is set. */
export const LATIN: Record<Design, string> = { marble: 'Geist', tide: 'Familjen Grotesk', poster: 'Instrument Sans', matter: 'Sora', wall: 'Anek', tiles: 'Bricolage Grotesque' };
