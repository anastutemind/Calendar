# Only on the test branch: what each "hang" part changes before the app is built, to find what the phone is slow at.
import os, re
part = os.environ["PART"]
if part.startswith(("hang", "newest")):
    s = open("index.html").read(); k = s.index("    <script>\n      // The saved design"); open("index.html", "w").write(s[:k] + open("phone/trace.html").read() + s[k:])
if "nofonts" in part:
    for f in ("src/fonts.css", "src/choices.css"):
        s = open(f).read(); n = len(re.findall("@font-face", s)); open(f, "w").write(re.sub(r"@font-face\s*\{[^}]*\}", "", s)); print(f, n, "taken out")
if "plain" in part:
    # Everything but the system's own letters: no Urdu or Hindi, so no other letters have to be looked for.
    for f in ("src/index.css", "src/designs/tokens.css"):
        s = open(f).read(); open(f, "w").write(s.replace("system-ui, ", "").replace("'Noto Sans Arabic', ", ""))

FILES = ("src/fonts.css", "src/choices.css")
def faces(keep=lambda f: True, change=lambda f: f):
    for name in FILES:
        s = open(name).read(); n = [0, 0]
        def one(m):
            n[0] += 1
            if not keep(m.group(0)): n[1] += 1; return ""
            return change(m.group(0))
        open(name, "w").write(re.sub(r"@font-face\s*\{[^}]*\}", one, s)); print(part, name, n)
other = lambda f: re.search(r"U\+(06|09)", f) is not None
if part == "hang-latin": faces(lambda f: not other(f))
if part == "hang-other": faces(other)
if part == "hang-norange": faces(change=lambda f: f if other(f) else re.sub(r"unicode-range:[^;}]*;?", "", f))
if part == "hang-nosora": faces(lambda f: "'Sora'" not in f)
if part == "hang-block": faces(change=lambda f: f.replace("font-display: swap", "font-display: block"))
if part == "hang-auto": faces(change=lambda f: re.sub("font-display: (swap|block)", "font-display: optional", f))

if part == "hang-nonastaliq": faces(lambda f: "Nastaliq" not in f and "Gulzar" not in f)
if part == "hang-noarabic": faces(lambda f: "'Noto Sans Arabic'" not in f)
if part == "hang-nohindi": faces(lambda f: not re.search(r"U\+09", f))
if part == "hang-nochoice": faces(lambda f: "Choice-" not in f)

def urdu(name, hindi=None):
    for f in ("src/index.css", "src/designs/tokens.css"):
        t = open(f).read(); t = t.replace("var(--urdu, 'Nastaliq')", f"var(--urdu, '{name}')") if name else t
        if hindi: t = t.replace("var(--hindi, 'Mukta')", f"var(--hindi, '{hindi}')")
        open(f, "w").write(t); print(part, f, name in t if name else hindi in t)
if part == "hang-gulzar": urdu("Gulzar")
if part == "hang-baloo": urdu(None, "Baloo")

import shutil
if part == "hang-v4":
    for w in (500, 700): shutil.copy(f"phone/fonts/v4-{w}.woff2", f"public/fonts/Choice-Nastaliq-{w}.woff2")
if part == "hang-chain":
    for f in ("src/index.css", "src/designs/tokens.css"):
        t = open(f).read(); n = t.count("var(--urdu, 'Nastaliq')"); open(f, "w").write(t.replace("var(--urdu, 'Nastaliq')", "'Urdu Digits', 'Noto Nastaliq Urdu'")); print(part, f, n)

if "prof" in part:
    s = open("vite.config.ts").read(); open("vite.config.ts", "w").write(s.replace("defineConfig({", "defineConfig({ build: { minify: false },", 1) if "build:" not in s else s.replace("build: {", "build: { minify: false,", 1)); print("not made small")
