"""Puts the widgets on a bare home screen of the checks' own, and on the phone's real one. Branch widgets-check only.
    widgets.py PART NEW_APK OLD_APK"""
import base64, io, re, subprocess, sys, time
from PIL import Image, ImageChops
PART, NEW, OLD = sys.argv[1:4]
APP = "com.anaskhan.celestialcalendar.debug"; HOST = f"{APP}/com.anaskhan.celestialcalendar.trial.WidgetHost"; PAGE = f"{APP}/com.anaskhan.celestialcalendar.WidgetDesignActivity"; MAIN = f"{APP}/com.anaskhan.celestialcalendar.MainActivity"
bad = []; t0 = time.time()
def adb(*a, raw=False):
    for _ in range(5):
        r = subprocess.run(["adb", *a], capture_output=True, timeout=240)
        if not r.returncode or not re.search(rb"closed|offline|no devices", r.stderr): break
        time.sleep(3); subprocess.run(["timeout", "60", "adb", "wait-for-device"])
    return r.stdout if raw else (r.stdout + r.stderr).decode(errors="replace")
sh = lambda s: adb("shell", s)
def say(*a): print(f"[{time.time()-t0:5.0f}]", *a, flush=True)
def check(name, ok, more=""):
    say("OK  " if ok else "BAD ", name, more)
    if not ok: bad.append(name)
def grab(): return Image.open(io.BytesIO(adb("exec-out", "screencap", "-p", raw=True))).convert("RGB")
def pic(name, im=None, wide=720, q=80):
    im = im or grab(); im = im.resize((wide, im.height * wide // im.width), Image.LANCZOS); b = io.BytesIO(); im.save(b, "JPEG", quality=q, optimize=True); s = base64.b64encode(b.getvalue()).decode()
    for i in range(0, len(s), 4000): print(f"PIC {name} {i//4000:04d} {s[i:i+4000]}", flush=True)
def seen():
    for _ in range(5):
        sh("uiautomator dump /sdcard/w.xml"); p = sh("cat /sdcard/w.xml")
        out = [(t or d, tuple(map(int, b))) for t, d, *b in re.findall(r'text="([^"]*)"[^>]*?content-desc="([^"]*)"[^>]*?bounds="\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]"', p) if t or d]
        if out: return out
        time.sleep(2)
    return []
def press(*texts, hold=False, wait=3):
    for _ in range(6):
        # The very words first, and only then what begins with them.
        for n, (a, b, c, d) in sorted(seen(), key=lambda q: q[0].lower() not in [t.lower() for t in texts]):
            if any(n.lower().startswith(t.lower()) for t in texts):
                x, y = (a+c)//2, (b+d)//2; sh(f"input swipe {x} {y} {x} {y} 1500" if hold else f"input tap {x} {y}"); time.sleep(wait); return True
        time.sleep(2)
    say("   not found", texts, [n for n, _ in seen()][:25]); return False
def board(s, wait=9): say(sh(f"am start -W -n {HOST} --es board '{s}'").strip().replace("\n", " ")[:160]); time.sleep(wait)
def trouble(where):
    log = adb("logcat", "-d", "-v", "brief"); hit = [l for l in log.splitlines() if re.search(r"FATAL EXCEPTION|maximum bitmap|RemoteViews.*(Exception|can't|Couldn)|REFUSED Comp|InflateException|Problem loading widget|OutOfMemory|AppWidgetHostView.*(rror|Ex)", l)]
    check(f"{where}: nothing went wrong in the log", not hit, "\n".join(hit[:12])); adb("logcat", "-c")
def night(on): sh(f"cmd uimode night {'yes' if on else 'no'}"); time.sleep(4)
def clock(hm): sh("settings put global auto_time 0"); sh("settings put global auto_time_zone 0"); sh(f"date 0102{hm[:2]}{hm[3:5]}2027.{hm[6:8]}"); time.sleep(3); say("clock", sh("date").strip())
def start():
    adb("root"); time.sleep(5); subprocess.run(["adb", "wait-for-device"])
    sh("cmd alarm set-timezone Asia/Kolkata; setprop persist.sys.timezone Asia/Kolkata"); sh("settings put system time_12_24 12"); sh("input keyevent 82"); sh("settings put secure immersive_mode_confirmations confirmed"); adb("logcat", "-c")
def grant(): say("grant", sh(f"appwidget grantbind --package {APP} --user 0").strip())
D = ["marble", "tide", "poster", "matter", "wall", "tiles"]
B1 = "FullWidget,34,20,344,500,{d},{l};DayWidget,34,536,166,166,{d},{l};HijriWidget,212,536,166,166,{d},{l}"
B2 = "MonthWidget,34,20,344,344,{d},{l};ComingWidget,34,380,344,166,{d},{l};WeekWidget,34,562,344,84,{d},{l};TimesWidget,34,662,344,84,{d},{l}"
B3 = "SkyWidget,34,20,344,166,{d},{l};MoonWidget,34,202,166,166,{d},{l};HolidayWidget,212,202,166,166,{d},{l};DatesWidget,34,384,166,166,{d},{l};WeekWidget,34,566,344,160,{d},{l}"
SMALL = "FullWidget,10,10,250,320,{d},{l};DayWidget,10,340,110,110,{d},{l};HijriWidget,130,340,110,110,{d},{l};WeekWidget,10,460,250,60,{d},{l};ComingWidget,10,530,250,110,{d},{l}"
fill = lambda b, d, l: b.replace("{d}", d).replace("{l}", l)
def clear(): sh(f"pm clear {APP}"); grant()
start(); grant(); clock("09:41:00")
if PART in ("one", "two"):
    for d in (D[:3] if PART == "one" else D[3:]):
        for n, b in (("full", B1), ("month", B2), ("rest", B3)):
            clear(); night(False); board(fill(b, d, "PHONE"), 14); day = grab(); pic(f"{d}-{n}-day", day); night(True); dark = grab(); pic(f"{d}-{n}-night", dark)
            dl, nl = (sum(i.crop((int(i.width*.09), int(i.height*.03), int(i.width*.91), int(i.height*.5))).resize((1, 1)).getpixel((0, 0))) for i in (day, dark)); check(f"{d} {n}: turns with the phone", dl - nl > (60 if n != "rest" else 8), f"{dl} {nl}")
        trouble(d)
if PART == "moves":
    clear(); night(False); board(fill(B1, "marble", "LIGHT")); words = lambda: (re.findall(r"WORDS (.*)", adb("logcat", "-d", "-v", "raw", "-s", "WidgetHost")) or [""])[-1].split(" | ")
    w = words(); say(w); check("today is read out", any("2 January" in x for x in w))
    for leave in ("default", "allow"):
        sh(f"appops set {APP} SCHEDULE_EXACT_ALARM {leave}"); clock("23:59:25"); time.sleep(8); before = words(); say(sh("dumpsys alarm | grep -A4 celestialcalendar.TURN | head -12")); time.sleep(50); after = words(); say(sh("date").strip(), before); say(after); check(f"the day turns at midnight ({leave})", "2 January" in " ".join(before) and "3 January" in " ".join(after) and "2 January" not in " ".join(after)); pic("after-midnight")
    clock("09:41:00"); time.sleep(6)
    say("-- design page"); wid = re.findall(r"PLACED FullWidget (\d+)", adb("logcat", "-d"))[-1:]; say(wid)
    if wid:
        sh(f"am start -W -n {PAGE} --ei appWidgetId {wid[0]}"); time.sleep(9); pic("design-page"); check("designs are offered", press("Tide")); press("Dark matter"); press("Tide"); time.sleep(3); press("Dark"); time.sleep(4); pic("design-page-tide"); check("it can be saved", press("Save", "Add widget")); time.sleep(4); board(B1.replace(",{d},{l}", "")); pic("after-choosing"); say(sh(f"run-as {APP} cat shared_prefs/widget_looks.xml"))
        check("the choice is kept", "tide DARK" in sh(f"run-as {APP} cat shared_prefs/widget_looks.xml"))
        sh(f"am start -W -n {PAGE} --ei appWidgetId {wid[0]}"); time.sleep(6); press("Same as the app"); time.sleep(3); pic("design-page-same"); sh("input keyevent 4"); time.sleep(3); check("leaving changes nothing", "tide DARK" in sh(f"run-as {APP} cat shared_prefs/widget_looks.xml"))
    sh(f"am start -W -n {PAGE} --ei appWidgetId 99999"); time.sleep(4); check("a stranger's widget is turned away", "WidgetDesignActivity" not in sh("dumpsys activity activities | grep -i ResumedActivity"))
    trouble("moves")
    say("-- restart"); adb("reboot"); time.sleep(20); subprocess.run(["adb", "wait-for-device"]); subprocess.run("timeout 300 bash -c 'until [ \"$(adb shell getprop sys.boot_completed | tr -d \"\\r\")\" = 1 ]; do sleep 3; done'", shell=True); time.sleep(30); adb("root"); time.sleep(5); subprocess.run(["adb", "wait-for-device"]); sh("input keyevent 82"); clock("09:41:00"); board(B1.replace(",{d},{l}", ""), 15); pic("after-restart"); w = words(); say(w); check("after a restart the widgets are right", any("2 January" in x for x in w)); trouble("restart")
if PART == "small":
    sh("wm size 720x1280; wm density 320"); time.sleep(4)
    for d in D:
        clear(); night(False); board(fill(SMALL, d, "PHONE"), 12); pic(f"small-{d}-day"); night(True); pic(f"small-{d}-night")
    night(False); wid = re.findall(r"PLACED FullWidget (\d+)", adb("logcat", "-d"))[-1:]
    if wid: sh(f"am start -W -n {PAGE} --ei appWidgetId {wid[0]}"); time.sleep(8); pic("small-design-page")
    sh("settings put system font_scale 1.5"); time.sleep(3); clear(); board(fill(SMALL, "marble", "LIGHT"), 12); pic("small-large-text"); wid = re.findall(r"PLACED FullWidget (\d+)", adb("logcat", "-d"))[-1:]
    if wid: sh(f"am start -W -n {PAGE} --ei appWidgetId {wid[0]}"); time.sleep(8); pic("large-design-page")
    trouble("small"); sh("settings put system font_scale 1.0")
if PART == "update":
    say(adb("uninstall", APP)); say(adb("install", "-r", "-g", OLD)); grant(); night(False)
    b = "MonthWidget,34,20,344,344;ComingWidget,34,380,344,166;WeekWidget,34,562,344,84;MoonWidget,34,662,120,120;DatesWidget,162,662,120,120"
    sh(f"am start -W -n {MAIN}"); time.sleep(45); pic("old-app"); board(b, 14); pic("old-widgets"); say(seen()[:8]); sh("input keyevent 3"); say(adb("install", "-r", "-g", NEW)); time.sleep(25); board(b, 12); pic("old-widgets-after-update"); w = seen(); say(w[:8]); check("all five are still there", len([1 for n, _ in w if len(n) > 12]) >= 5)
    sh(f"am start -W -n {MAIN}"); time.sleep(45); pic("new-app"); board(b, 12); pic("after-opening-the-app"); trouble("update")
if PART == "launcher":
    night(False); sh(f"am start -W -n {MAIN}"); time.sleep(50); pic("app"); press("Not now"); time.sleep(4); check("Settings opens", press("Settings", wait=6)); sh("input swipe 500 1900 500 500 300"); time.sleep(3); sh("input swipe 500 1900 500 500 300"); time.sleep(3); pic("settings"); check("Widgets is in Settings", press("Widgets A design for each", "Widgets", wait=6)); pic("widgets-none"); check("a widget can be added", press("Add a widget", wait=5)); pic("add-list"); press("The whole month"); time.sleep(4); pic("add-ask"); press("Add to home screen", "Add automatically", "Add"); time.sleep(10); pic("add-then")
    if any(n.startswith("Widget design") for n, _ in seen()): press("Wall"); press("Add widget", "Save")
    sh("input keyevent 3"); time.sleep(6); pic("home"); say([n for n, _ in seen()]); sh("input swipe 900 1200 150 1200 250"); time.sleep(3); pic("home-next-page")
    sh(f"am start -W -n {MAIN}"); time.sleep(8); pic("widgets-one"); press("The whole month", wait=8); pic("widgets-one-open"); trouble("launcher")
say("RESULT", "all right" if not bad else f"{len(bad)} BAD: {bad}"); sys.exit(1 if bad else 0)
