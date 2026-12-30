// Works the app on the virtual phone: real touches through Android, and looks inside the page through its own debugger.
import { execFileSync, spawn } from 'node:child_process';
import { writeFileSync, appendFileSync } from 'node:fs';
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const adb = (...a) => execFileSync('adb', a, { maxBuffer: 1e9, timeout: 120000 });
export const sh = (c) => adb('shell', c).toString().trim();
const APP = 'com.anaskhan.celestialcalendar.debug';
let ws, id = 0; const waiting = new Map(), notes = [];
export const log = (...a) => { const t = a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '); console.log(t); appendFileSync('out/log.txt', t + '\n'); };

export async function boot() {
  for (let i = 0; i < 200; i++) { try { if (sh('getprop sys.boot_completed') === '1') break; } catch { /* not there yet */ } await wait(3000); }
  await wait(4000);
  log('up', 'webview', sh('dumpsys webviewupdate | grep -m1 Current'));
  log('android', sh('getprop ro.build.version.release'), 'size', sh('wm size'), sh('wm density'));
  sh('settings put global window_animation_scale 1; settings put global stay_on_while_plugged_in 3; settings put secure show_ime_with_hard_keyboard 0; settings put system screen_off_timeout 1800000; svc power stayon true; input keyevent 82');
  log('settings done');
  try { sh('cmd overlay enable --user 0 com.android.internal.display.cutout.emulation.hole'); sh('cmd overlay enable --user 0 com.android.internal.systemui.navbar.gestural'); } catch (e) { log('overlay', e.message); }
  await wait(3000); log('bars done');
}
export const install = (dir = '.') => adb('install', '-r', '-g', `${dir}/android/app/build/outputs/apk/debug/app-debug.apk`);
export async function start() {
  if (ws) ws.onclose = null;
  sh(`am force-stop ${APP}`); sh(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1`);
  await wait(3500); log('app started'); await connect(); log('page found');
}
async function connect() {
  const pid = sh(`pidof ${APP}`).split(/\s+/)[0]; adb('forward', 'tcp:9222', `localabstract:webview_devtools_remote_${pid}`);
  let page; for (let i = 0; i < 30 && !page; i++) { try { page = (await (await fetch('http://127.0.0.1:9222/json')).json()).find((p) => p.type === 'page'); } catch { await wait(700); } }
  if (ws) { ws.onclose = null; ws.close(); } ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r, no) => { ws.onopen = r; ws.onerror = no; });
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { waiting.get(d.id)?.(d); waiting.delete(d.id); } else if (d.method === 'Runtime.exceptionThrown') log('PAGE ERROR', d.params.exceptionDetails.exception?.description?.slice(0, 400) ?? d.params.exceptionDetails.text); else if (d.method === 'Tracing.dataCollected') notes.push(...d.params.value); };
  ws.onclose = () => { log('the page went away'); process.exit(1); };
  await send('Runtime.enable'); await send('Page.enable');
}
export const send = (method, params = {}) => new Promise((r) => { const n = ++id; waiting.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
export async function js(code) { const r = await send('Runtime.evaluate', { expression: code, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) { log('JS', code.slice(0, 80), r.result.exceptionDetails.exception?.description?.slice(0, 200)); return null; } return r.result.result.value; }
export let dpr = 3;
/** Waits until the page has been drawn and nothing on it moves. */
export const settle = async (more = 500) => { await js(`(async()=>{const q=()=>new Promise((r)=>requestAnimationFrame(()=>r()));for(let i=0;i<80;i++){await q();await q();if(!document.getAnimations().some((a)=>a.playState==='running'&&a.effect?.getTiming().iterations!==Infinity))break}return 1})()`); await wait(more); };
/** The same page at another number of pixels: fewer are quicker to draw for a phone without a graphics chip. */
export async function pixels(size, density) { sh(`wm size ${size}; wm density ${density}`); await wait(4000); sh('input keyevent 224; wm dismiss-keyguard; input keyevent 82'); await start(); }
/** A phone that has just been set up can be busy with itself: goes on once a tap is answered. */
export async function awake() { for (let i = 0; i < 25; i++) { await tap('.dock button[aria-label="Day"]', 0, 1500); if (await js('!!document.querySelector(".page-day")')) { log('answers after', String(i + 1)); return; } await wait(2000); } log('BAD never answered'); }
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
