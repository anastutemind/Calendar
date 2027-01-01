# Only on the test branch: what each "hang" part changes before the app is built, to find what the phone is slow at.
import os, re
part = os.environ["PART"]
if part.startswith("hang"):
    s = open("index.html").read(); k = s.index("    <script>\n      // The saved design"); open("index.html", "w").write(s[:k] + open("phone/trace.html").read() + s[k:])
if "nofonts" in part:
    for f in ("src/fonts.css", "src/choices.css"):
        s = open(f).read(); n = len(re.findall("@font-face", s)); open(f, "w").write(re.sub(r"@font-face\s*\{[^}]*\}", "", s)); print(f, n, "taken out")
if "plain" in part:
    # Everything but the system's own letters: no Urdu or Hindi, so no other letters have to be looked for.
    for f in ("src/index.css", "src/designs/tokens.css"):
        s = open(f).read(); open(f, "w").write(s.replace("system-ui, ", "").replace("'Noto Sans Arabic', ", ""))
