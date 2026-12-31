"""Makes public/fonts/UrduSans-*.woff2: the figures of Noto Sans Arabic with the Urdu shapes of 4, 6 and 7 in their own places.
The font has them, but only shows them for text marked as Urdu, which a canvas cannot do. Needs fonttools and brotli."""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools import subset
root = Path(__file__).resolve().parent.parent / 'public/fonts'
for name in ('Regular', 'Medium', 'Bold'):
    font = TTFont(root / f'NotoSansArabic-{name}.woff2'); gsub, cmap, changed = font['GSUB'].table, font.getBestCmap(), {}
    for script in gsub.ScriptList.ScriptRecord:
        for lang in script.Script.LangSysRecord:
            if lang.LangSysTag.strip() != 'URD': continue
            for i in lang.LangSys.FeatureIndex:
                feature = gsub.FeatureList.FeatureRecord[i]
                if feature.FeatureTag != 'locl': continue
                for n in feature.Feature.LookupListIndex:
                    for t in gsub.LookupList.Lookup[n].SubTable: changed.update(getattr(getattr(t, 'ExtSubTable', t), 'mapping', {}))
    moved = [f'{c:X}' for c in range(0x6F0, 0x6FA) if cmap[c] in changed]
    if len(moved) < 3: sys.exit(f'{name}: no Urdu shapes found, {moved}')
    for table in font['cmap'].tables:
        for c in range(0x6F0, 0x6FA):
            if c in table.cmap: table.cmap[c] = changed.get(table.cmap[c], table.cmap[c])
    o = subset.Options(); o.layout_features = []; o.flavor = 'woff2'; s = subset.Subsetter(o); s.populate(unicodes=range(0x6F0, 0x6FA)); s.subset(font)
    font.flavor = 'woff2'; font.save(root / f'UrduSans-{name}.woff2'); print(name, moved, (root / f'UrduSans-{name}.woff2').stat().st_size)
