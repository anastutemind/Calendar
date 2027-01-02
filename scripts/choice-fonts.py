"""Writes the typefaces people can choose between: public/fonts/Choice-*.woff2 and src/choices.css.
Every choice is brought to one height, so that swapping one for another moves nothing on the page: its letters are scaled as a
whole, and its figures are drawn in anew, all as tall as each other and standing on the same line.
The Urdu shapes of 4, 6 and 7 are put in their own places, because a canvas cannot ask a font for them.
Run: python3 scripts/choice-fonts.py <folder with the @fontsource packages>. Needs uharfbuzz, skia-pathops, fonttools and brotli."""
import statistics, sys
from io import BytesIO
from pathlib import Path
import uharfbuzz as hb
from fontTools import subset
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.removeOverlaps import removeOverlaps
root, src = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
FIGURES = {'hindi': 0x966, 'urdu': 0x6F0}
PART = {'hindi': 'devanagari', 'urdu': 'arabic', 'english': 'latin'}
# name shown to the page, package, weights for plain and strong text, and the letter whose height is matched
CHOICES = {
    'hindi': [('Mukta', 'mukta', 500, 700), ('Baloo', 'baloo-2', 500, 700), ('Laila', 'laila', 500, 700), ('Martel', 'martel', 600, 800), ('Tiro', 'tiro-devanagari-hindi', 400, 400)],
    'urdu': [('Nastaliq', 'noto-nastaliq-urdu', 500, 700), ('Gulzar', 'gulzar', 400, 400), ('Naskh', 'noto-naskh-arabic', 500, 700), ('Kitab', 'scheherazade-new', 500, 700), ('Jadeed', 'vazirmatn', 500, 700)],
    'english': [('Figtree', 'figtree', 500, 600), ('Barlow', 'barlow-semi-condensed', 500, 700), ('Literata', 'literata', 400, 600), ('Fraunces', 'fraunces', 400, 600)],
}
LETTER = {'hindi': ('क', 0.655), 'urdu': ('ا', 0.70), 'english': ('H', 0.70)}
OWN = {'Nastaliq': 1.0, 'Gulzar': 1.12}  # the sloping hands have no upright letter to measure
WORDS = {'hindi': [*range(0x900, 0x966), *range(0x970, 0x980), 0x200C, 0x200D], 'english': [*range(0x20, 0x7F), *range(0xA0, 0x180), 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2212],
         'urdu': [*range(0x600, 0x660), *range(0x66A, 0x6F0), *range(0x6FA, 0x700), 0x200C, 0x200D, 0x200E, 0x200F]}

def urdu_shapes(file):
    """The glyph that the font itself shows for each figure in Urdu text."""
    font = TTFont(file); font.flavor = None; out = BytesIO(); font.save(out); order, cmap = font.getGlyphOrder(), font.getBestCmap(); hb_font = hb.Font(hb.Face(out.getvalue())); moved = {}
    for n in range(10):
        b = hb.Buffer(); b.add_str(chr(0x6F0 + n)); b.guess_segment_properties(); b.language = 'ur'; hb.shape(hb_font, b); moved[cmap[0x6F0 + n]] = order[b.glyph_infos[0].codepoint]
    return moved

def named(font, name):
    for r in list(font['name'].names):
        if r.nameID in (1, 3, 4, 6, 16, 18, 21, 25): font['name'].setName(('Calendar ' + name).replace(' ', '' if r.nameID == 6 else ' '), r.nameID, r.platformID, r.platEncID, r.langID)

def words(file, kind, name, out, figures=None):
    """The letters scaled as a whole, and the ten figures drawn in anew."""
    font, drawn, other = TTFont(file), [], TTFont(figures or file)
    if kind in FIGURES:
        glyphs, cmap, moved = other.getGlyphSet(), other.getBestCmap(), urdu_shapes(figures or file) if kind == 'urdu' else {}
        for n in range(10):
            g = cmap[FIGURES[kind] + n]; g = moved.get(g, g); b = BoundsPen(glyphs); glyphs[g].draw(b); rec = DecomposingRecordingPen(glyphs); glyphs[g].draw(rec); drawn.append((rec, b.bounds, glyphs[g].width))
    o = subset.Options(); o.layout_features = ['*']; o.name_IDs = ['*']; o.notdef_outline = True; s = subset.Subsetter(o); s.populate(unicodes=WORDS[kind]); s.subset(font)
    letter, height = LETTER[kind]; k = OWN.get(name)
    if not k: b = BoundsPen(font.getGlyphSet()); font.getGlyphSet()[font.getBestCmap()[ord(letter)]].draw(b); k = height / ((b.bounds[3] if kind != 'urdu' else b.bounds[3] - b.bounds[1]) / font['head'].unitsPerEm)
    u = font['head'].unitsPerEm = round(font['head'].unitsPerEm / k)
    if drawn:
        tall = statistics.median(b[3] - b[1] for _, b, _ in drawn[1:]); middle = statistics.median((b[3] + b[1]) / 2 for _, b, _ in drawn[1:]); s = 0.68 * u / tall; up = 0.34 * u - middle * s
        for n, (rec, b, wide) in enumerate(drawn):
            pen = TTGlyphPen(None); rec.replay(TransformPen(Cu2QuPen(pen, 0.5), (s, 0, 0, s, 0, up))); g = f'figure{n}'; font['glyf'][g] = pen.glyph(); font['hmtx'][g] = (round(wide * s), round(b[0] * s))
            for t in font['cmap'].tables:
                if t.isUnicode(): t.cmap[FIGURES[kind] + n] = g
    # One line height for all of them, so that the line a word stands on does not depend on whose letters are in it.
    h, o2, up, down = font['hhea'], font['OS/2'], round(0.95 * u), round(0.25 * u); h.ascent = o2.sTypoAscender = o2.usWinAscent = up; h.descent = o2.sTypoDescender = -down; o2.usWinDescent = down; h.lineGap = o2.sTypoLineGap = 0
    if drawn: removeOverlaps(font, [f'figure{n}' for n in range(10)])  # strokes that cross leave a seam on their edges
    named(font, name); font.flavor = 'woff2'; font.save(out); return round(k, 2)

# Nastaliq's letters are the ones the app has always had. Android 16 needs seconds to measure a word in the newer release, and in the one of
# 2020 too. They come in one weight, as bold strokes would close their small gaps. The figures are drawn from the release that has them.
OWN_LETTERS = {'Nastaliq': (root / 'public/fonts/NotoNastaliqUrdu-Regular.woff2', {500: root / 'scripts/fonts/NotoNastaliqUrdu-Regular.ttf', 700: root / 'scripts/fonts/NotoNastaliqUrdu-Bold.ttf'})}

RANGE = {'hindi': 'U+0900-097F, U+200C-200D', 'urdu': 'U+0600-065F, U+066A-06FF, U+2009-200A, U+200C-200F', 'english': 'U+0020-007E, U+00A0-017F, U+2013-2014, U+2018-2019, U+201C-201D, U+2022, U+2026, U+2212'}
css = '/* GENERATED by scripts/choice-fonts.py - do not edit. The typefaces people can choose between, all brought to one height. */\n'
face = lambda name, file, weight, r: f"@font-face {{ font-family: '{name}'; font-style: normal; font-weight: {weight}; font-display: block; src: url('/fonts/{file}') format('woff2'); unicode-range: {r}; }}\n"
for old in (root / 'public/fonts').glob('Choice-*'): old.unlink()
total = 0
for kind, list_ in CHOICES.items():
    for name, pkg, *weights in list_:
        for i, w in enumerate(dict.fromkeys(weights)):
            span = '100 900' if weights[0] == weights[1] else '100 549' if i == 0 else '550 900'; f = src / pkg / 'files' / f'{pkg}-{PART[kind]}-{w}-normal.woff2'; tag = f'Choice-{name}-{w}'
            if name in OWN_LETTERS: f, figures = OWN_LETTERS[name][0], OWN_LETTERS[name][1][w]
            else: figures = None
            k = words(f, kind, name, root / 'public/fonts' / f'{tag}.woff2', figures); css += face(name, f'{tag}.woff2', span, RANGE[kind]); size = (root / 'public/fonts' / f'{tag}.woff2').stat().st_size; total += size
            print(name, w, 'letters x', k, size // 1024, 'KB')
        lic = (src / pkg / 'LICENSE').read_text(encoding='utf-8-sig'); (root / 'scripts/fonts' / f'OFL-Choice-{name}.txt').write_text(lic); (root / 'public/fonts' / f'OFL-Choice-{name}.txt').write_text(lic)
(root / 'src/choices.css').write_text(css); print(total // 1024, 'KB')
