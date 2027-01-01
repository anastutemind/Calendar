// The Allow buttons of Event alerts: each is pressed by a finger, the phone's own page opens, and the app is come back to after a no and after a yes.
import { log, start, js, settle, awake, use, shot, tap, sh, wait, close } from './phone.mjs';
import { two, events } from './samples.mjs';
const APP = 'com.anaskhan.celestialcalendar.debug', OLD = process.env.API === '32';
const set = two({ design: 'marble', theme: process.env.PART.endsWith('light') ? 'light' : 'dark', enabledCalendars: ['gregorian', 'hijri', 'panchang'], sounds: { on: false } });
const open = async () => { await tap('.dock button[aria-label="Settings"]', 0, 900); await js(`document.querySelector('.to-alerts').click()`); await settle(1500); };
const front = () => sh("dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity|ResumedActivity:' || true").replace(/.*u0 (\S+).*/, '$1');
const tree = () => { for (let i = 0; i < 4; i++) { try { sh('uiautomator dump /sdcard/u.xml'); return sh('cat /sdcard/u.xml'); } catch { /* once more */ } } return ''; };
const nodes = () => [...tree().matchAll(/<node [^>]*>/g)].map(([n]) => { const g = (k) => n.match(new RegExp(` ${k}="([^"]*)"`))?.[1] ?? '', b = g('bounds').match(/\d+/g)?.map(Number) ?? [0, 0, 0, 0]; return { text: g('text'), id: g('resource-id'), cls: g('class'), on: g('checked'), able: g('checkable'), x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2 }; });
const press = async (n, after = 1500) => { sh(`input tap ${Math.round(n.x)} ${Math.round(n.y)}`); await wait(after); };
const leave = async (sel, n = 0) => { const q = await js(`(()=>{const e=document.querySelectorAll(${JSON.stringify(sel)})[${n}];if(!e)return null;e.scrollIntoView({block:'center'});const b=e.getBoundingClientRect();return JSON.stringify([b.x+b.width/2,b.y+b.height/2].map((v)=>Math.round(v*devicePixelRatio)))})()`); if (!q) { log('BAD', 'nothing to press', sel, n); return; } await wait(400); sh(`input tap ${JSON.parse(q).join(' ')}`); await wait(3200); };
const state = () => js(`JSON.stringify({page:!!document.querySelector('.big-stone-page'),phone:JSON.parse(window.AndroidBridge.alertStatus()),shown:[...document.querySelectorAll('.allow-stones li')].map(l=>l.innerText.replace(/\\n/g,' ')),stone:document.querySelector('.bell')?.innerText,words:[...document.querySelectorAll('.big-stone-page p')].map(p=>p.innerText)})`).then(JSON.parse);
const check = async (n, key, want) => { await settle(900); const s = await state(), i = ['notify', 'exact', 'full'].indexOf(key), shown = / On$/.test(s.shown[i] ?? ''); log(s.page && s.phone[key] === want && shown === want ? 'ok ' : 'BAD', n, JSON.stringify(s)); shot(n); };
const back = async () => { for (let i = 0; i < 4 && !front().startsWith(APP); i++) { sh('input keyevent 4'); await wait(1500); } log('in front', front()); };
const KEY = ['notify', 'exact', 'full'];
/** One permission that has a page in the phone's settings: looked at and left, then allowed, then taken away again. */
async function page(key, op) {
  await check(`${key}-off`, key, false);
  const press1 = async () => { const n = await js(`[...document.querySelectorAll('.allow-stones li')].slice(0,${KEY.indexOf(key)}).filter(l=>l.querySelector('.allow')).length`); await leave('.allow-stones .allow', n); const f = front(); log(/settings/i.test(f) ? 'ok ' : 'BAD', key, 'opens', f); return f; };
  await press1(); shot(`${key}-settings`); log('words there', JSON.stringify(nodes().filter((n) => n.text).map((n) => n.text))); await back(); await check(`${key}-came-back-no`, key, false);
  await press1(); let sw = nodes().find((n) => n.able === 'true'); log('the switch', JSON.stringify(sw ?? null)); if (!sw) { log('BAD', 'no switch found'); return; }
  await press(sw); sw = nodes().find((n) => n.able === 'true'); log('the switch now', sw?.on); shot(`${key}-settings-on`); await back(); await check(`${key}-came-back-yes`, key, true);
  log('the phone says', sh(`appops get ${APP} ${op} || true`));
}
sh(`pm grant ${APP} android.permission.POST_NOTIFICATIONS || true`);
if (OLD) { sh(`appops set --uid ${APP} SCHEDULE_EXACT_ALARM deny || true`); await wait(1500); } else sh(`appops set --uid ${APP} USE_FULL_SCREEN_INTENT deny || true`);
await start(); await use(set, events, []);
await js(`window.__e=[];window.addEventListener('error',(e)=>window.__e.push(e.message));window.addEventListener('unhandledrejection',(e)=>window.__e.push(String(e.reason)));const c=console.error;console.error=(...a)=>{window.__e.push(a.map(String).join(' ').slice(0,300));c(...a)}`); log(await js('navigator.userAgent'));
if (OLD) {
  await js(`window.__t=[];for(const k of ['touchstart','touchend','touchcancel','pointerdown','pointerup','pointercancel','click'])window.addEventListener(k,(e)=>window.__t.push(k+' '+(e.target?.className?.baseVal??e.target?.className??'').toString().slice(0,30)+' '+Math.round(performance.now())),true)`);
  const seen = async (n) => log('touch', n, await js('JSON.stringify(window.__t.splice(0))'));
  sh('input tap 387 2634'); await wait(2500); await seen('a tap');
  sh('input touchscreen swipe 387 2634 387 2634 90'); await wait(2500); await seen('a short press');
  sh('input touchscreen swipe 900 1500 300 1500 200'); await wait(2500); await seen('a swipe');
  log('windows', sh("dumpsys window windows | grep -E 'Window #|mCurrentFocus|touchable region' | head -40 || true")); log('input', sh("dumpsys input | grep -iE 'FocusedWindow|focusedDisplay|touchableRegion|name=|TouchStates|Dispatch' | cut -c1-260 | head -60 || true"));
  log('said', sh("logcat -d | grep -iE 'InputDispatcher|untrusted|dropping' | tail -12 | cut -c1-260 || true")); shot('old-touch');
  await tap('.dock button[aria-label="Day"]', 0, 2500); log('after Day', await js('JSON.stringify([window.__e,document.querySelector(".phone-app")?.className,!!document.querySelector(".page-day"),document.querySelector(".dock [aria-current]")?.innerText])')); shot('old-day'); await js(`document.querySelector('.dock button[aria-label="Settings"]').click()`); await wait(2500); log('after Settings', await js('JSON.stringify([window.__e,!!document.querySelector(".to-alerts")])')); } else await awake();
await open(); log('the phone says', JSON.stringify(await state()));
if (OLD) await page('exact', 'SCHEDULE_EXACT_ALARM');
else {
  await page('full', 'USE_FULL_SCREEN_INTENT');
  // Notifications: Android asks in a box of its own, twice at most, and after that only its settings page can allow them.
  close(); sh(`pm revoke ${APP} android.permission.POST_NOTIFICATIONS || true`); sh(`pm clear-permission-flags ${APP} android.permission.POST_NOTIFICATIONS user-set user-fixed || true`); await wait(900);
  await start(); await use(set, events, []); await open(); await check('notify-off', 'notify', false);
  for (const turn of ['first', 'second']) {
    await leave(turn === 'first' ? '.bell' : '.allow-stones .allow'); log(turn, 'asks', front()); shot(`notify-${turn}-box`);
    const no = nodes().find((n) => /deny/.test(n.id)); if (!no) { log('BAD', turn, 'no box', JSON.stringify(nodes().filter((n) => n.text).map((n) => n.text))); break; } await press(no, 1800); await back(); await check(`notify-${turn}-no`, 'notify', false);
  }
  await leave('.bell'); log(/settings/i.test(front()) ? 'ok ' : 'BAD', 'after two nos it opens', front()); shot('notify-settings');
  const sw = nodes().find((n) => n.able === 'true'); if (sw) { await press(sw); await back(); await check('notify-came-back-yes', 'notify', true); } else log('BAD', 'no switch', JSON.stringify(nodes().filter((n) => n.text).map((n) => n.text)));
}
close(); process.exit(0);
