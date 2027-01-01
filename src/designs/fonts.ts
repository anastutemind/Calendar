import type { FontChoices } from '../types';

interface FontChoice { value: string; name: string; about: string }
/** The typefaces for each script. All are cut to one height (scripts/choice-fonts.py), so any of them fits any design. */
export const FONTS: { [K in keyof FontChoices]: (FontChoice & { value: FontChoices[K] })[] } = {
  english: [
    { value: 'own', name: 'Made for the design', about: 'Each design in its own lettering' },
    { value: 'Figtree', name: 'Clean', about: 'Simple and friendly' }, { value: 'Barlow', name: 'Narrow', about: 'Tall and slim, like a timetable' },
    { value: 'Literata', name: 'Book', about: 'Like a printed page' }, { value: 'Fraunces', name: 'Classic', about: 'Soft, with thick and thin strokes' },
  ],
  hindi: [
    { value: 'Mukta', name: 'Clean', about: 'Clear at small sizes' }, { value: 'Baloo', name: 'Rounded', about: 'Soft and friendly' }, { value: 'Laila', name: 'Gentle', about: 'Round, with a little contrast' },
    { value: 'Martel', name: 'Book', about: 'Like a printed page' }, { value: 'Tiro', name: 'Traditional', about: 'Like an old panchang' },
  ],
  urdu: [
    { value: 'Nastaliq', name: 'Nastaliq', about: 'The flowing hand of Urdu books' }, { value: 'Gulzar', name: 'Calligraphy', about: 'Nastaliq with a broader pen' }, { value: 'Naskh', name: 'Naskh', about: 'Straight and easy to read' },
    { value: 'Kitab', name: 'Book', about: 'Naskh with open letters' }, { value: 'Jadeed', name: 'Modern', about: 'Plain and bold' },
  ],
};
export const SAMPLE: Record<keyof FontChoices, [text: string, figures: string]> = { english: ['January', '31'], hindi: ['पौष शुक्ल', '२४'], urdu: ['رجب', '۲۴'] };

let chosen: FontChoices = { english: 'own', hindi: 'Mukta', urdu: 'Nastaliq' };
export const fonts = () => chosen;
/** Tells what is drawn on a canvas, or cut as an outline, which lettering to use. The page itself reads it from the root. */
export function setLettering(f: FontChoices) {
  chosen = f;
  if (typeof document === 'undefined') return;
  const root = document.documentElement.style, at = (name: string, value: string) => { if (value === 'own') root.removeProperty(name); else root.setProperty(name, `'${value}'`); };
  at('--latin', f.english); at('--hindi', f.hindi); at('--urdu', f.urdu);
}
/** The lettering as a canvas asks for it, for a design whose own Latin is `latin`. */
export const canvasFont = (language: string, latin: string) => {
  const plain = `${chosen.english === 'own' ? '' : `'${chosen.english}', `}'${latin}'`;
  return language === 'urdu' ? `'${chosen.urdu}', ${plain}, sans-serif` : language === 'arabic' ? `'Noto Sans Arabic', ${plain}, sans-serif` : language === 'hindi' ? `'${chosen.hindi}', ${plain}, sans-serif` : `${plain}, 'Noto Sans Arabic', '${chosen.hindi}', sans-serif`;
};
