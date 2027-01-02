// Regenerates src/fonts.css + public/fonts/*.woff2 from the Noto fonts installed on
// this computer (the noto-fonts package) and scripts/fonts, so the app looks the same with no network access. Needs pyftsubset (fonttools) and woff2_compress (woff2).
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..');
const FROM = process.env.NOTO_DIR ?? '/usr/share/fonts/noto';
const OUT = resolve(ROOT, 'public/fonts');

// Sans serif for English and Arabic, and the classic book styles for Urdu and Hindi.
const SANS = { Light: 300, Regular: 400, Medium: 500, Bold: '600 700' };
// The two thin spaces are put into the files by scripts/urdu-spaces.py.
const ARABIC = 'U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+2009-200A';
const FAMILIES = [
  { file: 'SchibstedGrotesk', family: 'Schibsted Grotesk', weights: { Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 }, from: resolve(ROOT, 'scripts/fonts'), range: 'U+0020-024F,U+02B0-02FF,U+2000-206F,U+20A0-20BF,U+2122,U+2190-2193' },
  { file: 'NotoSansArabic', family: 'Noto Sans Arabic', weights: SANS, range: ARABIC },
  // Bold strokes close the small gaps of Nastaliq, so its words are always the regular weight. Only digits get bolder.
  { file: 'NotoNastaliqUrdu', family: 'Noto Nastaliq Urdu', weights: { Regular: '400 700' }, range: 'U+0600-065F,U+066A-06EF,U+06FA-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+2009-200A' },
  // Under a name of its own: Android's WebView takes one weight of a family and never looks in the others for a missing digit.
  { file: 'NotoNastaliqUrdu', as: 'UrduDigits', family: 'Urdu Digits', weights: { Regular: 400, Bold: '600 700' }, range: 'U+0660-0669,U+06F0-06F9' },
  // Digits only: Tiro's old-style 9 is easily taken for a 6.
  { file: 'NotoSerifDevanagari', family: 'Noto Serif Devanagari', weights: { Regular: 400, Medium: 500, Bold: '600 700' }, range: 'U+0966-096F' },
  // From Google Fonts, in one weight; kept in scripts/fonts because Linux packages rarely carry it.
  { file: 'TiroDevanagariHindi', family: 'Tiro Devanagari Hindi', weights: { Regular: 400 }, from: resolve(ROOT, 'scripts/fonts'), range: 'U+0900-0965,U+0970-097F,U+A8E0-A8FF,U+1CD0-1CFF,U+200C-200D,U+25CC' },
  // The same typeface's Latin letters, for the titles of printed calendars.
  { file: 'TiroDevanagariHindi', as: 'TiroLatin', family: 'Print Serif', weights: { Regular: 400 }, from: resolve(ROOT, 'scripts/fonts'), range: 'U+0020-007E,U+00A0-024F,U+2010-2026' },
];

// The typefaces of the designs. Already cut to size and packed by Fontsource, so they are copied as they are.
const LATIN = 'U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215';
const DEVANAGARI = 'U+0900-097F,U+200C-200D,U+25CC,U+A8FB';
const READY = [
  { file: 'Sora', family: 'Sora', weights: { 200: 200, 300: 300, 400: 400, 500: 500, 600: 600, 700: '700 800' }, range: LATIN },
  { file: 'Bricolage', family: 'Bricolage Grotesque', weights: { 500: '400 500', 600: 600, 700: 700, 800: 800 }, range: LATIN },
  { file: 'Geist', family: 'Geist', weights: { 400: 400, 500: 500, 600: '600 700' }, range: LATIN },
  { file: 'Familjen', family: 'Familjen Grotesk', weights: { 400: 400, 500: 500, 600: 600, 700: '700 800' }, range: LATIN },
  { file: 'Instrument', family: 'Instrument Sans', weights: { 400: 400, 500: 500, 600: 600, 700: '700 800' }, range: LATIN },
  { file: 'Bodoni', family: 'Bodoni Moda', weights: { 500: '400 700' }, range: LATIN },
  { file: 'AnekLatin', family: 'Anek', weights: { 500: '400 500', 600: 600, 700: '700 800' }, range: LATIN },
  { file: 'AnekDevanagari', family: 'Anek Hindi', weights: { 600: '400 600', 700: '700 800' }, range: DEVANAGARI },
  { file: 'RozhaLatin', family: 'Rozha', weights: { 400: '400 800' }, range: LATIN },
  // Rozha draws English figures in the places of the Hindi ones, so those are left out and come from Vesper Libre.
  { file: 'RozhaDevanagari', family: 'Rozha Hindi', weights: { 400: '400 800' }, range: 'U+0900-0965,U+0970-097F,U+200C-200D,U+25CC,U+A8FB' },
  { file: 'VesperDigits', family: 'Hindi Digits', weights: { 900: '400 800' }, range: 'U+0966-096F' },
];

/** Figures in their Urdu shapes, made out of the ones above by scripts/urdu-digits.py. */
const URDU = { Regular: 400, Medium: 500, Bold: '600 700' };

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const faces = [];
for (const { file, as = file, family, weights, range, from = FROM } of FAMILIES) {
  for (const [style, weight] of Object.entries(weights)) {
    const ttf = resolve(OUT, `${as}-${style}.ttf`);
    execFileSync('pyftsubset', [`${from}/${file}-${style}.ttf`, `--unicodes=${range}`, '--layout-features=*', `--output-file=${ttf}`]);
    execFileSync('woff2_compress', [ttf], { stdio: 'ignore' });
    rmSync(ttf);
    faces.push(`@font-face {\n  font-family: '${family}';\n  font-weight: ${weight};\n  font-display: swap;\n  src: url(/fonts/${as}-${style}.woff2) format('woff2');\n  unicode-range: ${range};\n}`);
  }
}
execFileSync('python3', [resolve(ROOT, 'scripts/urdu-digits.py')]);
for (const [style, weight] of Object.entries(URDU)) faces.push(`@font-face {\n  font-family: 'Urdu Sans';\n  font-weight: ${weight};\n  font-display: swap;\n  src: url(/fonts/UrduSans-${style}.woff2) format('woff2');\n  unicode-range: U+06F0-06F9;\n}`);
for (const { file, family, weights, range } of READY) {
  for (const [name, weight] of Object.entries(weights)) {
    copyFileSync(resolve(ROOT, 'scripts/fonts/web', `${file}-${name}.woff2`), resolve(OUT, `${file}-${name}.woff2`));
    faces.push(`@font-face {\n  font-family: '${family}';\n  font-weight: ${weight};\n  font-display: swap;\n  src: url(/fonts/${file}-${name}.woff2) format('woff2');\n  unicode-range: ${range};\n}`);
  }
}
for (const f of ['OFL-noto.txt', 'OFL-tiro.txt', 'OFL-schibsted.txt', 'OFL-sora.txt', 'OFL-bricolage-grotesque.txt', 'OFL-geist.txt', 'OFL-familjen-grotesk.txt', 'OFL-instrument-sans.txt', 'OFL-bodoni-moda.txt', 'OFL-anek-latin.txt', 'OFL-anek-devanagari.txt', 'OFL-rozha-one.txt', 'OFL-vesper-libre.txt']) copyFileSync(resolve(ROOT, 'scripts/fonts', f), resolve(OUT, f));
writeFileSync(resolve(ROOT, 'src/fonts.css'), `/* GENERATED by scripts/bundle-fonts.mjs - do not edit. */\n\n${faces.join('\n\n')}\n`);
const bytes = readdirSync(OUT).reduce((n, f) => n + statSync(resolve(OUT, f)).size, 0);
console.log(`${faces.length} faces, ${(bytes / 1024).toFixed(0)} KB`);
