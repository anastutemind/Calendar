// Works the app on the virtual phone: real touches through Android, and looks inside the page through its own debugger.
import { execFileSync, spawn } from 'node:child_process';
import { writeFileSync, appendFileSync } from 'node:fs';
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const adb = (...a) => execFileSync('adb', a, { maxBuffer: 1e9, timeout: 60000 });
export const sh = (c) => adb('shell', c).toString().trim();
const APP = 'com.anaskhan.celestialcalendar.debug';
let ws, id = 0; const waiting = new Map(), notes = [];
export const log = (...a) => { const t = a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '); console.log(t); appendFileSync('out/log.txt', t + '\n'); };

export async function boot() {
  for (let i = 0; i < 200; i++) { try { if (sh('getprop sys.boot_completed') === '1') break; } catch { /* not there yet */ } await wait(3000); }
  await wait(4000);
  for (let i = 0; i < 6; i++) { try { execFileSync('adb', ['root'], { timeout: 20000 }); await wait(4000); execFileSync('adb', ['wait-for-device'], { timeout: 60000 }); if (sh('id -u') === '0') { log('root'); break; } } catch (e) { log('not root yet', e.message.slice(0, 80)); await wait(3000); } }
  log('up', 'webview', sh('dumpsys webviewupdate | grep -m1 Current'));
  log('android', sh('getprop ro.build.version.release'), 'size', sh('wm size'), sh('wm density'));
  sh('settings put global window_animation_scale 1; settings put global stay_on_while_plugged_in 3; settings put global hide_error_dialogs 1; settings put secure show_ime_with_hard_keyboard 0; settings put system screen_off_timeout 1800000; svc power stayon true; input keyevent 82');
  log('settings done');
  try { sh('cmd overlay enable --user 0 com.android.internal.display.cutout.emulation.hole'); sh('cmd overlay enable --user 0 com.android.internal.systemui.navbar.gestural'); } catch (e) { log('overlay', e.message); }
  await wait(3000); log('bars done');
  // A phone that has just been set up starts its own programs over a few times, and the app with them: go on once it has been quiet for a while.
  if (process.env.API === '36' || /update|speed|event|typing|open|prof/.test(process.env.PART)) for (let i = 0, calm = 0; i < 40 && calm < 3; i++) {
    await wait(8000); let busy = 9, hurt = 0; try { busy = Number(sh('cat /proc/loadavg').split(' ')[0]); hurt = Number(sh("logcat -d -b events -t 400 | grep -cE 'am_anr|am_proc_died' || true")); } catch { /* still busy */ }
    try { sh('logcat -b events -c'); } catch { /* next time */ } calm = busy < 4 && hurt < 2 ? calm + 1 : 0; if (i % 5 === 4 || calm === 3) log('quiet?', String(busy), String(hurt), String(calm));
  }
}
export const install = (dir = '.') => adb('install', '-r', '-g', `${dir}/android/app/build/outputs/apk/debug/app-debug.apk`);
export async function start() {
  if (ws) ws.onclose = null;
  // The virtual phone's graphics driver repeats parts of a page it paints itself, so the page is painted in plain software there.
  if (/marble|stones|fresh/.test(process.env.PART)) { try { sh("echo '_ --disable-gpu-rasterization' > /data/local/tmp/webview-command-line; chmod 644 /data/local/tmp/webview-command-line"); } catch (e) { log('no flags', e.message.slice(0, 100)); } }
  sh(`am force-stop ${APP}`); sh(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1`);
  await wait(3500); log('app started');
  // A phone that has just started may start the app over once: watch a bare line to the page until it has stayed a while.
  for (let i = 0; i < 5; i++) { let gone = false; try { await connect(() => { gone = true; }); } catch { gone = true; } for (let k = 0; k < 12 && !gone; k++) await wait(1000); if (!gone) break; log('the page started over'); await wait(3000); }
  await connect();
  for (let i = 0; i < 60; i++) { const r = await send('Runtime.evaluate', { expression: "location.protocol.startsWith('http') && !!document.querySelector('.phone-app, #root > *')", returnByValue: true }); if (r.result?.result?.value) break; await wait(1500); if (i % 8 === 7) { log('no page in it yet'); ws.onclose = null; await connect(); } }
  log('page found'); dpr = (await js('devicePixelRatio')) || dpr;
}
/** What Android itself says about the end of a process: a crash, too little memory, or the system starting the app anew. */
function why() { for (const c of ["logcat -d -b crash | tail -40", "logcat -d -b events | grep -E 'am_crash|am_anr|am_kill|am_proc_died|wm_relaunch|wm_restart|wm_destroy|killinfo|am_low_memory' | tail -25", "logcat -d | grep -E 'lowmemorykiller|lmkd|FATAL|Fatal signal|has died|relaunch|installed|WebViewUpdate|configDiff' | cut -c1-240 | tail -30", "free -m; dumpsys meminfo com.anaskhan.celestialcalendar.debug | grep -E 'TOTAL|Graphics|Native Heap' | head"]) { try { log('WHY', sh(c)); } catch (e) { log('WHY failed', String(e.message).slice(0, 120)); } } }
async function connect(bare) {
  let pid = ''; for (let i = 0; i < 40 && !pid; i++) { try { pid = sh(`pidof ${APP}`).split(/\s+/)[0]; } catch { await wait(3000); if (i % 6 === 5) { try { sh(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1`); } catch { /* still busy */ } } } } adb('forward', 'tcp:9222', `localabstract:webview_devtools_remote_${pid}`);
  let page; for (let i = 0; i < 60 && !page; i++) { try { page = (await (await fetch('http://127.0.0.1:9222/json')).json()).find((p) => p.type === 'page'); } catch { /* not yet */ } if (!page) await wait(1000); }
  if (ws) { ws.onclose = null; ws.close(); } ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r, no) => { ws.onopen = r; ws.onerror = no; });
  if (bare) { ws.onclose = bare; return; }
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { waiting.get(d.id)?.(d); waiting.delete(d.id); } else if (d.method === 'Runtime.exceptionThrown') log('PAGE ERROR', d.params.exceptionDetails.exception?.description?.slice(0, 400) ?? d.params.exceptionDetails.text); else if (d.method === 'Debugger.paused') log('RUNNING', d.params.callFrames.map((f) => `${f.functionName || '(no name)'} ${f.url.split('/').pop()}:${f.location.lineNumber}:${f.location.columnNumber}`).join('\n   ')); else if (d.method === 'Page.loadEventFired') log('loaded'); else if (d.method === 'Runtime.consoleAPICalled') log('console', d.params.args.map((x) => x.value ?? x.description).join(' ').slice(0, 300)); else if (d.method === 'Tracing.dataCollected') notes.push(...d.params.value); };
  ws.onclose = () => { log('the page went away'); why(); process.exit(1); };
  await send('Runtime.enable'); await send('Page.enable'); await send('Debugger.enable');
}
/** Where the page is when it does not answer: its own script if that is running, and every thread of its process. */
async function stuck() {
  try { log('TRACE', sh("logcat -d -s chromium:V | grep TRACE | sed 's/.*TRACE/T/; s/., source.*//' | tail -260 | cut -c1-170")); } catch (e) { log('no trace', e.message.slice(0, 200)); }
  ws.send(JSON.stringify({ id: 999991, method: 'Debugger.pause' })); await wait(4000);
  try {
    const pid = sh("ps -A -o PID,NAME | grep sandboxed_process | grep webview").split(/\s+/)[0]; log('busy threads', sh(`top -H -b -n 1 -m 14 -p ${pid}`));
    for (let i = 0; i < 4; i++) { const all = sh(`debuggerd -b ${pid}`).split('\n'); const at = all.findIndex((l) => /CrRendererMain/.test(l)); log('main thread', i, '\n' + all.slice(at, at + 45).join('\n')); await wait(1500); }
  } catch (e) { log('no threads', e.message.slice(0, 300)); }
  try { log('page says', sh("logcat -d | grep -iE 'chromium|CONSOLE|Celestial|ANR|JavaBridge|crash|cr_' | tail -60 | cut -c1-300")); } catch (e) { log('no log', e.message.slice(0, 200)); }
}
/** Asks the page something. One that does not answer within a minute is stuck: what Android sees then is kept, and the test stops. */
export const send = (method, params = {}) => new Promise((r) => {
  const n = ++id, late = setTimeout(() => {
    log('NO ANSWER in a minute to', method, String(params.expression ?? '').slice(0, 160)); try { shot('stuck'); } catch (e) { log('no picture', e.message); }
    for (const c of ['dumpsys window | grep -E "mCurrentFocus|mAwake|isKeyguardShowing|mScreenOn"', 'dumpsys power | grep -E "mWakefulness=|Display Power"', 'top -b -n 1 -m 12', 'dumpsys activity activities | grep -E "ResumedActivity|topResumed"', 'logcat -d -t 400 | grep -iE "chromium|webview|celestial|anr|gpu|egl" | cut -c1-260 | tail -40']) { try { log(c, '\n' + sh(c)); } catch (e) { log(c, e.message.slice(0, 200)); } }
    stuck().finally(() => process.exit(1));
  }, Number(process.env.PATIENCE) || 45000);
  const t0 = Date.now(); waiting.set(n, (d) => { clearTimeout(late); if (Date.now() - t0 > 4000) log('SLOW', String(Date.now() - t0), method, String(params.expression ?? '').slice(0, 90)); r(d); }); ws.send(JSON.stringify({ id: n, method, params }));
});
export async function js(code) { let r; for (let i = 0; i < 4; i++) { r = await send('Runtime.evaluate', { expression: code, awaitPromise: true, returnByValue: true }); if (r.result) break; log('asked again', r.error?.message); await wait(1000); } if (r.result.exceptionDetails) { log('JS', code.slice(0, 80), r.result.exceptionDetails.exception?.description?.slice(0, 200)); return null; } return r.result.result.value; }
export let dpr = 3;
/** Waits until the page has been drawn and nothing on it moves. */
export const settle = async (more = 500) => { await js(`(async()=>{const q=()=>new Promise((r)=>requestAnimationFrame(()=>r()));for(let i=0;i<80;i++){await q();await q();if(!document.getAnimations().some((a)=>a.playState==='running'&&a.effect?.getTiming().iterations!==Infinity))break}return 1})()`); await wait(more); };
/** The same page at another number of pixels: fewer are quicker to draw for a phone without a graphics chip. */
export async function pixels(size, density) { sh(`wm size ${size}; wm density ${density}`); await wait(12000); sh('input keyevent 224; wm dismiss-keyguard; input keyevent 82; am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS > /dev/null'); await start(); }
/** A phone that has just been set up can be busy with itself: goes on once a tap is answered. */
export async function awake() { for (let i = 0; i < 25; i++) { await tap('.dock button[aria-label="Day"]', 0, 1500); if (await js('!!document.querySelector(".page-day")')) { log('answers after', String(i + 1)); return; } try { if (/Not Responding/.test(sh('dumpsys window | grep -m1 mCurrentFocus'))) { const x = sh('uiautomator dump /sdcard/u.xml > /dev/null; cat /sdcard/u.xml'), m = /text="Wait"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(x); if (m) { sh(`input tap ${(+m[1] + +m[3]) / 2} ${(+m[2] + +m[4]) / 2}`); log('closed a message of Android about its own launcher'); } } } catch { /* Android is still busy */ } await wait(2000); } shot('never-answered'); log('BAD never answered', sh('dumpsys window | grep -m3 -E "mCurrentFocus|mFocusedApp"')); }
/** Fills in sample settings and events, then opens the app afresh with them. */
export async function use(settings, events, trackers = []) {
  await js(`localStorage.clear();localStorage.setItem('calendar-settings-v4',${JSON.stringify(JSON.stringify(settings))});localStorage.setItem('calendar-events',${JSON.stringify(JSON.stringify(events))});localStorage.setItem('calendar-trackers',${JSON.stringify(JSON.stringify(trackers))});1`);
  await send('Page.reload'); await wait(1500); for (let i = 0; i < 40 && !(await js('!!document.querySelector(".dock")')); i++) await wait(300); await settle(900); dpr = await js('devicePixelRatio');
}
export function shot(name) { writeFileSync(`out/${name}.png`, adb('exec-out', 'screencap', '-p')); }
export async function box(sel, n = 0) { return js(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(sel)})].filter(e=>e.getClientRects().length)[${n}];if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}})()`); }
export async function tap(sel, n = 0, after = 900) { const b = await box(sel, n); if (!b) { log('nothing to tap:', sel, n); return false; } sh(`input tap ${Math.round((b.x + b.w / 2) * dpr)} ${Math.round((b.y + b.h / 2) * dpr)}`); await wait(after); await settle(200); return true; }
/** A finger from one point of the page to another, in page pixels. */
export async function drag(x1, y1, x2, y2, ms = 180, after = 1200) { sh(`input swipe ${[x1, y1, x2, y2].map((v) => Math.round(v * dpr)).join(' ')} ${ms}`); await wait(after); await settle(200); }
export async function film(name, seconds, act) {
  const p = spawn('adb', ['shell', 'screenrecord', '--size', '632x1390', '--bit-rate', '6000000', '--time-limit', String(seconds), `/sdcard/${name}.mp4`]); const over = new Promise((r) => p.on('close', r));
  await wait(900); await act(); await over; await wait(500); adb('pull', `/sdcard/${name}.mp4`, `out/${name}.mp4`);
}
export const close = () => { if (ws) { ws.onclose = null; ws.close(); } };

/** Touches sent one by one: ['DOWN', x, y], ['MOVE', x, y], ['UP', x, y] or ['CANCEL', x, y]. */
export async function touch(list, after = 1200) { sh(list.map(([k, x, y]) => `input motionevent ${k} ${Math.round(x * dpr)} ${Math.round(y * dpr)}`).join('; ')); await wait(after); }
/** Several swipes with nothing between them. */
export async function rush(list, after = 1500) { sh(list.map(([a, b, c, d, ms]) => `input swipe ${[a, b, c, d].map((v) => Math.round(v * dpr)).join(' ')} ${ms}`).join('; ')); await wait(after); }

/**
 * A clip that shows how it looks on a phone fast enough to draw every picture. This phone has no graphics chip and is too slow for that,
 * so the page's clock is held and moved on a thirtieth of a second at a time, with a picture of the app each time.
 */
export async function reel(name) {
  const { mkdirSync } = await import('node:fs'); mkdirSync(`out/reel-${name}`, { recursive: true }); let n = 0;
  await send('Animation.enable'); await send('Animation.setPlaybackRate', { playbackRate: 0 });
  await js(`(()=>{const P=performance,raf=requestAnimationFrame.bind(window),caf=cancelAnimationFrame.bind(window);let t=P.now(),q=new Map,n=1e6;P.now=()=>t;
    window.requestAnimationFrame=(f)=>{q.set(++n,f);return n};window.cancelAnimationFrame=(i)=>{q.delete(i)||caf(i)};
    const dot=document.createElement('div');dot.style.cssText='position:fixed;z-index:99999;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgb(128 128 128/.45);border:2px solid rgb(255 255 255/.85);box-shadow:0 0 0 1px rgb(0 0 0/.35);pointer-events:none;display:none';document.body.append(dot);
    window.__dot=(x,y)=>{dot.style.display=x==null?'none':'block';if(x!=null)dot.style.transform='translate('+x+'px,'+y+'px)'};
    window.__step=(ms)=>{t+=ms;const now=[...q.values()];q.clear();for(const f of now)f(t);
      for(const a of document.getAnimations()){const e=a.effect&&a.effect.getComputedTiming().endTime,c=(a.currentTime||0)+ms;if(e!==Infinity&&c>=e)a.finish();else a.currentTime=c}
      return new Promise((r)=>raf(()=>raf(()=>setTimeout(()=>r(1),0))))};return 1})()`);
  const step = async () => { await js('window.__step(33.4)'); writeFileSync(`out/reel-${name}/${String(n++).padStart(4, '0')}.png`, adb('exec-out', 'screencap', '-p')); };
  const at = (type, x, y) => send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const hold = async (k) => { for (let i = 0; i < k; i++) await step(); };
  const swipe = async (x1, x2, y) => { await at('touchStart', x1, y); await js(`window.__dot(${x1},${y})`); const k = 9; for (let i = 1; i <= k; i++) { const p = i / k, x = x1 + (x2 - x1) * p * (2 - p) ; await at('touchMove', x, y + i * 0.6); await js(`window.__dot(${x},${y + i * 0.6})`); await step(); } await at('touchEnd'); await js('window.__dot()'); await hold(20); };
  const press = async (sel, k = 26) => { const b = await box(sel); if (!b) { log('nothing to press', sel); return; } const x = b.x + b.w / 2, y = b.y + b.h / 2; await js(`window.__dot(${x},${y})`); await step(); await at('touchStart', x, y); await at('touchEnd'); await step(); await js('window.__dot()'); await wait(250); await hold(k); };
  return { hold, swipe, press, end: async () => { log('reel', name, String(n), 'pictures'); await send('Animation.setPlaybackRate', { playbackRate: 1 }); } };
}
