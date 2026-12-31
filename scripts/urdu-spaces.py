"""Gives every Urdu typeface its own thin and hair space, which set apart letters that do not join.

Without them each phone borrows the two from another typeface, wider in one design than in the next.
Run after scripts/choice-fonts.py: python3 scripts/urdu-spaces.py
"""
import glob
from fontTools.ttLib import TTFont

WIDTHS = {0x2009: ("thinurdu", 0.10), 0x200A: ("hairurdu", 0.06)}

for path in sorted(glob.glob("public/fonts/**/*.woff2", recursive=True)):
    font = TTFont(path)
    if 0x06D2 not in font.getBestCmap() or "glyf" not in font:
        continue
    em, order = font["head"].unitsPerEm, font.getGlyphOrder()
    for code, (name, wide) in WIDTHS.items():
        if name not in order:
            from fontTools.ttLib.tables._g_l_y_f import Glyph
            font["glyf"][name] = Glyph()
        font["hmtx"][name] = (round(em * wide), 0)
        for table in font["cmap"].tables:
            if table.isUnicode():
                table.cmap[code] = name
    font["maxp"].numGlyphs = len(font.getGlyphOrder())
    font.flavor = "woff2"
    font.save(path)
    print(path, round(em * 0.06))
