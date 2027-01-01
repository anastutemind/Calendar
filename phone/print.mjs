// The Print page: the sheet hangs whole above whatever is changed, a print is seen and really saved, and stopping leaves nothing behind.
import { adb, sh, log, start, js, settle, pixels, awake, use, shot, tap, wait, close, drag, install, film } from './phone.mjs';
import { two, events } from './samples.mjs';
import { readFileSync } from 'node:fs';
const AUDIT = readFileSync(new URL('./audit.js', import.meta.url), 'utf8'), design = process.env.PART.split('-')[1], APP = 'com.anaskhan.celestialcalendar.debug';
const PLAN = { marble: ['mist', 0, 0], tide: ['straight', 7, 0], poster: ['silk', 9, 0], matter: ['mist', 11, 2], wall: ['torn', 5, 0], tiles: ['layers', 2, 0] }[design] ?? ['mist', 0, 0];
const look = async (where) => { const r = JSON.parse((await js(`(${AUDIT})()`)) ?? '{"bad":["no answer"]}'); log(r.bad.length ? 'BAD' : 'ok ', where, '| edges', r.edges ?? ''); for (const b of r.bad) log('    ', where, '-', b); };
const hung = async (where) => {
  const r = JSON.parse(await js(`(()=>{const room=document.querySelector('.print-room'),a=room.getBoundingClientRect(),[x,y,w,h]=(room.dataset.sheet??'0 0 0 0').split(' ').map(Number),p=document.querySelector('.print-panel').getBoundingClientRect(),t=document.querySelector('.page-head').getBoundingClientRect(),d=document.querySelector('.dock')?.getBoundingClientRect();return JSON.stringify({sheet:[x+a.left,y+a.top,x+a.left+w,y+a.top+h].map(Math.round),panel:[p.left,p.top,p.right,p.bottom].map(Math.round),head:[t.left,t.right,t.bottom].map(Math.round),dock:d&&d.height?Math.round(d.top):innerHeight,screen:[innerWidth,innerHeight]})})()`));
  const [l, t, rt, b] = r.sheet, beside = r.panel[0] >= rt, ok = b - t > 90 && t >= 0 && l >= 0 && rt <= r.screen[0] && (beside || b <= r.panel[1]) && (t >= r.head[2] - 14) && r.panel[3] <= r.dock + 1;
  log(ok ? 'ok ' : 'BAD', where, 'whole sheet in view', JSON.stringify(r));
};
const press = (sel, text) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e)=>e.getClientRects().length).find((e)=>((e.getAttribute('aria-label')||'')+' '+e.textContent).includes(${JSON.stringify(text)}));if(!b)return 'none';b.click();return 'pressed'})()`);
const text = () => js("document.querySelector('.print-panel')?.innerText.replace(/\\s+/g,' ').slice(0,90)"), files = () => sh('ls /sdcard/Download 2>/dev/null | wc -l');
const open = async () => { await js('window.__closeTopLayer?.()'); await settle(200); await tap('.dock button[aria-label="Settings"]', 0, 1000); log('print page', await js("(()=>{const b=document.querySelector('.to-save')??[...document.querySelectorAll('button')].find((e)=>/Print or save/.test(e.textContent));b?.click();return b?'open':'none'})()")); await wait(3500); await settle(500); };
const fresh = async (theme) => { await use(two({ design, theme, hijriSettings: { language: 'urdu' }, sounds: { on: false } }), events, []); await js(`localStorage.setItem('calendar-print-v2',JSON.stringify({style:'same',design:'${PLAN[0]}',tone:${PLAN[2]}}));1`); };
const both = async (n, audit = true) => { await settle(700); await hung(n); if (audit) await look(n); shot(`${design}-${n}`); };
const done = async (most) => { const t0 = Date.now(); let t = ''; while (Date.now() - t0 < most) { t = await text(); if (/^(Printed|Not printed)/.test(t ?? '')) break; await wait(700); } return [Math.round((Date.now() - t0) / 1000), t]; };

if (design === 'blank') {
  // One phone once stayed on an empty page as the app opened. Opened here in every way that could bring that about.
  const old = process.env.PART.endsWith('old'), dir = old ? 'before' : '.'; await start(); await awake(); close(); if (old) { sh(`pm uninstall ${APP}`); } install(dir); log('version', sh(`dumpsys package ${APP} | grep -m1 versionName`).trim());
  const pages = async (pid) => { adb('forward', 'tcp:9223', `localabstract:webview_devtools_remote_${pid}`); return (await (await fetch('http://127.0.0.1:9223/json', { signal: AbortSignal.timeout(4000) })).json()).find((p) => p.type === 'page'); };
  const open1 = async (kind, i, { attach = false, most = 45000 } = {}) => {
    sh('logcat -c; true'); const t0 = Date.now(); sh(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1`); let pid = '', url = '', first = 0, line;
    while (Date.now() - t0 < most) { try { pid = sh(`pidof ${APP}`).split(/\s+/)[0]; const p = await pages(pid); if (p) { first ||= Date.now() - t0; url = p.url; if (attach && !line) { line = new WebSocket(p.webSocketDebuggerUrl); line.onerror = () => {}; } if (url.startsWith('http')) break; } } catch { /* not yet */ } await wait(attach ? 30 : 200); }
    const took = Date.now() - t0, ok = url.startsWith('http'); log(ok ? 'ok ' : 'BAD', kind, String(i), `${took} ms`, attach ? `line at ${first} ms` : '', ok ? '' : `still ${url || 'nothing'}`);
    if (!ok) {
      shot(`blank-${kind}-${i}`); for (const c of [`logcat -d -v threadtime --pid=${pid} | cut -c1-240 | tail -90`, "logcat -d -v threadtime | grep -iE 'chromium|webview|cr_|am_|ActivityManager|lowmemory|lmkd|SurfaceFlinger|HWUI|EGL' | cut -c1-220 | tail -60", `debuggerd -j ${pid} | grep -vE '^$' | head -140 | cut -c1-170`, 'uptime; free -m', 'dumpsys window | grep -E "mCurrentFocus|mAwake"']) { try { log('##', c.slice(0, 50)); log(sh(c)); } catch (e) { log('no', e.message.slice(0, 200)); } }
      const t1 = Date.now(); let u = ''; while (Date.now() - t1 < 90000) { try { u = (await pages(pid))?.url ?? ''; if (u.startsWith('http')) break; } catch { /* no */ } await wait(1000); } log('left alone', `${Date.now() - t1} ms`, u);
      sh('input keyevent 3'); await wait(2000); sh(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1`); await wait(6000); try { u = (await pages(sh(`pidof ${APP}`).split(/\s+/)[0]))?.url ?? ''; } catch { u = 'none'; } log('after leaving and coming back', u);
    }
    try { line?.close(); } catch { /* closed */ } return ok ? 0 : 1;
  };
  const stop = async (ms = 1200) => { sh(`am force-stop ${APP}`); await wait(ms); }; const sums = {};
  const round = async (kind, n, before, opts) => { let bad = 0; for (let i = 0; i < n; i++) { await before(i); bad += await open1(kind, i, opts); } sums[kind] = `${bad} of ${n}`; log('SUM', kind, sums[kind]); };
  await round('after-update', 10, async () => { await stop(300); install(dir); });
  await round('line-early', 15, () => stop(), { attach: true });
  await round('left-and-back', 6, async () => { sh('input keyevent 3'); await wait(1200); });
  // Every core busy, as on a phone that has just been switched on.
  sh("for i in 1 2 3 4 5 6 7 8; do setsid sh -c 'while true; do :; done' > /dev/null 2>&1 < /dev/null & done; sleep 1"); await wait(5000); log(sh('uptime'));
  await round('busy', 12, () => stop(), { most: 60000 }); await round('busy-after-update', 5, async () => { await stop(300); install(dir); }, { most: 60000 }); await round('busy-line-early', 15, () => stop(), { attach: true, most: 60000 });
  log(sh('uptime')); try { sh("pkill -9 -f '[w]hile true'"); } catch { /* gone */ } await wait(4000); log('left running', sh("ps -A -o ARGS | grep -c '[w]hile true'; true"));
  // Little memory: most of what is free is taken up first.
  const free = Number(sh("grep MemAvailable /proc/meminfo | tr -dc 0-9")) / 1024, take = Math.max(0, Math.round(free - 260)); log('free', String(Math.round(free)), 'MB, taking', String(take)); try { sh(`mount -t tmpfs -o size=${take + 50}m tmpfs /mnt/media_rw 2>/dev/null; dd if=/dev/urandom of=/mnt/media_rw/fill bs=1048576 count=${take} 2>/dev/null; true`); } catch (e) { log('memory', e.message.slice(0, 120)); } log(sh('free -m | head -3'));
  await round('little-memory', 12, () => stop(), { most: 60000 });
  log('ALL', JSON.stringify(sums)); process.exit(Object.values(sums).every((x) => x.startsWith('0 ')) ? 0 : 1);
}
if (design === 'cold') {
  // Opened from nothing, over and over, only watched from outside: how long until the page is there, and whether it ever stays blank.
  await start(); await awake(); close();
  const watch = async (most) => { const t0 = Date.now(); let pid = '', url = ''; while (Date.now() - t0 < most) { try { pid = sh(`pidof ${APP}`).split(/\s+/)[0]; adb('forward', 'tcp:9223', `localabstract:webview_devtools_remote_${pid}`); url = (await (await fetch('http://127.0.0.1:9223/json')).json()).find((p) => p.type === 'page')?.url ?? ''; if (url.startsWith('http')) break; } catch { /* not yet */ } await wait(250); } return [Date.now() - t0, url, pid]; };
  let blank = 0;
  for (let i = 0; i < 24; i++) {
    sh(`am force-stop ${APP}`); if (i % 2) sh(`pm clear ${APP} > /dev/null`); await wait(1500); sh(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1`);
    const [took, url, pid] = await watch(45000), ok = url.startsWith('http'); log(ok ? 'ok ' : 'BAD', 'opened', String(i), i % 2 ? 'as new' : 'again', `${took} ms`, url);
    if (!ok) { blank++; shot(`cold-blank-${i}`); for (const c of [`logcat -d -v time --pid=${pid} | cut -c1-260 | tail -60`, `ps -A -o PID,STAT,NAME | grep -iE 'webview|celestial'`, `dumpsys gfxinfo ${APP} | head -30`]) { try { log(c, sh(c)); } catch (e) { log('no', e.message.slice(0, 120)); } } const [more, u2] = await watch(120000); log('after waiting longer', `${more} ms`, u2); }
    else if (i < 2) { await wait(5000); shot(`cold-${i}`); }
  }
  log(blank ? 'BAD' : 'ok ', 'blank starts', String(blank), 'of 24'); process.exit(blank ? 1 : 0);
}
if (design === 'list') {
  // The names beside the dates: off at first, switched on and off in Extras, seen in every design, printed, and still on after a restart.
  await start(); await awake();
  const month = { marble: 0, tide: 11, poster: 3, matter: 9, wall: 9, tiles: 7 }, flip = () => press('.print-parts button, .print-parts [role=switch], .print-parts label', 'List on the right');
  const state = () => js("(()=>{const e=[...document.querySelectorAll('.print-parts [role=switch], .print-parts input[type=checkbox]')].find((x)=>((x.getAttribute('aria-label')||'')+' '+(x.closest('label,.toggle-row,div')?.textContent||'')).includes('List on the right'));return e?(e.getAttribute('aria-checked')??String(e.checked)):'none'})()");
  for (const d of Object.keys(month)) for (const theme of d === 'marble' ? ['light', 'dark'] : [['tide', 'wall'].includes(d) ? 'dark' : 'light']) {
    await use(two({ design: d, theme, hijriSettings: { language: 'urdu' }, sounds: { on: false } }), events, []); await js("localStorage.removeItem('calendar-print-v2');1"); await js('location.reload()'); await wait(6000); await open();
    for (let i = 0; i < month[d]; i++) { await press('.print-room button', 'Next page'); await wait(900); }
    await press('.print-room .choices button', 'Extras'); await wait(2500); const was = await state(); if (d === 'marble') shot(`list-${d}-${theme}-off`);
    await flip(); await wait(2500); const now = await state(); log(was === 'false' && now === 'true' ? 'ok ' : 'BAD', d, 'switch', was, now); await hung(`${d} with the list`); shot(`list-${d}-${theme}`);
    log('kept', (await js("localStorage.getItem('calendar-print-v2')"))?.slice(0, 300));
  }
  const had = files(); await press('.print-what', ''); await settle(400); await press('.print-room .form-row .choices button', 'Only'); await settle(300); await press('.print-what', ''); await settle(400);
  await press('.print-go .main-button', 'Print as a PDF'); const [took, said] = await done(90000); log(/^Printed/.test(said) && Number(files()) === Number(had) + 1 ? 'ok ' : 'BAD', 'a page with the list printed', String(took), said); await both('printed', false); await press('.print-last button', 'Back to the page');
  close(); sh(`am force-stop ${APP}`); await start(); await open(); await press('.print-room .choices button', 'Extras'); await wait(1500); log((await state()) === 'true' ? 'ok ' : 'BAD', 'still on after the app was closed'); await flip(); await wait(2500); log((await state()) === 'false' ? 'ok ' : 'BAD', 'off again'); shot('list-off-again');
  close(); sh('settings put system font_scale 1.3'); await pixels('720x1280', 320); await start(); await awake(); await open(); await press('.print-room .choices button', 'Extras'); await wait(800); await flip(); await wait(2500); await hung('small phone, large letters'); shot('list-small');
  close(); process.exit(0);
}
if (design === 'side') {
  await start(); await awake(); await pixels('720x1280', 320); sh('settings put system accelerometer_rotation 0; settings put system user_rotation 1'); await wait(5000);
  for (const d of ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles']) {
    await use(two({ design: d, theme: d === 'tide' || d === 'wall' ? 'dark' : 'light', hijriSettings: { language: 'urdu' }, sounds: { on: false } }), events, []); await js('location.reload()'); await wait(6000); await open(); await settle(900);
    await hung(`${d} lying down`); const top = await js("(()=>{const p=document.querySelector('.print-panel').getBoundingClientRect().top,b=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--status-bar'))||0;return [Math.round(p),Math.round(b)]})()"); log(top && top[0] >= top[1] ? 'ok ' : 'BAD', d, 'panel below the clock', JSON.stringify(top)); shot(`${d}-side`);
  }
  close(); process.exit(0);
}
if (design === 'keep') {
  // The version testers have, with a person's own things in it, then this one over it.
  install('before'); await start(); await use(two({ design: 'tide', theme: 'dark', hijriSettings: { language: 'urdu' } }), events, []); await awake(); await js(`localStorage.setItem('calendar-print-v2',JSON.stringify({style:'same',design:'waves',paper:'a4',name:'Sample name',phone:'0000'}));1`); await wait(1500);
  const all = "JSON.stringify(Object.fromEntries(Object.keys(localStorage).sort().map((k)=>[k,localStorage.getItem(k)])))", was = JSON.parse(await js(all)), version = () => sh(`dumpsys package ${APP} | grep -m1 versionName`).trim(); log('before', version()); close();
  install('.'); await start(); await settle(1500); const now = JSON.parse(await js(all)); log('after', version());
  for (const k of ['calendar-settings-v4', 'calendar-events', 'calendar-print-v2']) log(was[k] && was[k] === now[k] ? 'ok ' : 'BAD', 'kept as it was:', k, was[k] === now[k] ? '' : `${was[k]?.slice(0, 200)} -> ${now[k]?.slice(0, 200)}`);
  await open(); await both('kept'); await press('.print-room button', 'Contact'); await settle(500); log((await js("document.querySelector('.owner .field')?.value")) === 'Sample name' ? 'ok ' : 'BAD', 'the name that was typed is still there'); close(); process.exit(0);
}

await start(); await fresh('light'); await awake(); await open();
for (let i = 0; i < PLAN[1]; i++) { await press('.print-room button', 'Next page'); await wait(900); }
await wait(3500); await both('light'); await wait(4000); shot(`${design}-light-later`);
for (const p of ['Picture', 'Dates', 'Extras', 'Contact']) { await press('.print-room .choices button', p); await both(`light-${p.toLowerCase()}`); if (p === 'Dates') { await wait(4000); shot(`${design}-light-dates-later`); } await js("document.querySelector('.print-parts').scrollTop=9999"); await settle(300); await hung(`${p} to its end`); }
await press('.print-room .choices button', 'Style'); await settle(300);
// Another style, and a page turned by a finger each way.
await js("document.querySelectorAll('.design-row button')[2].click()"); await wait(2000); await hung('another style'); await js(`[...document.querySelectorAll('.design-row button')].find((b)=>b.querySelector('canvas'))&&1`);
const t0 = await text(); const mid = await js("(()=>{const r=document.querySelector('.print-hang').getBoundingClientRect();return r.top+r.height*.7})()"); await drag(310, mid, 90, mid, 180, 2500); const t1 = await text(); shot(`${design}-light-turned`); await drag(90, mid, 310, mid, 180, 2500); const t2 = await text(); log(t0 !== t1 && t0 === t2 ? 'ok ' : 'BAD', 'a finger turns the page and turns it back', t0?.slice(0, 20), t1?.slice(0, 20), t2?.slice(0, 20));
await fresh('dark'); await js('location.reload()'); await wait(6000); await settle(800); await open();
for (let i = 0; i < PLAN[1]; i++) { await press('.print-room button', 'Next page'); await wait(900); }
await wait(3500); await both('dark');
await press('.print-what', ''); await both('dark-paper'); log('one month', await press('.print-room .form-row .choices button', 'Only')); await settle(300); await press('.print-what', ''); await settle(500);
// One month, printed while it is filmed.
let had = files(); sh(`dumpsys gfxinfo ${APP} reset > /dev/null`);
await film(`${design}-print`, 24, async () => { log('print', await press('.print-go .main-button', 'Print as a PDF')); for (let i = 0; i < 5; i++) { await wait(1300); shot(`${design}-dark-print-${i}`); } });
let [took, said] = await done(90000); log(/^Printed/.test(said) && Number(files()) === Number(had) + 1 ? 'ok ' : 'BAD', 'one month printed and saved', String(took), said, `${had} -> ${files()}`, sh('ls -la /sdcard/Download | tail -2'));
try { log('frames', sh(`dumpsys gfxinfo ${APP} | grep -E 'Total frames|Janky frames:|50th|90th'`)); } catch { /* none */ }
await both('dark-printed'); await press('.print-last button', 'Back to the page'); await settle(600);
// The year, stopped on its way.
await press('.print-what', ''); await settle(300); await press('.print-room .form-row .choices button', 'All'); await settle(300); await press('.print-what', ''); await settle(300); had = files();
await press('.print-go .main-button', 'Print as a PDF'); await wait(2500); shot(`${design}-dark-year`); log('year', await text()); await press('.print-now button', 'Stop'); await wait(6000); said = await text(); log(!/Printing|Stopping/.test(said) && files() === had ? 'ok ' : 'BAD', 'stopped, and nothing was left behind', said);
// A small phone with large letters, then the keyboard, then lying down.
close(); sh('settings put system font_scale 1.3'); await pixels('720x1280', 320); await fresh('light'); await js('location.reload()'); await wait(6000); await open(); await both('small'); await press('.print-room .choices button', 'Dates'); await both('small-dates');
await press('.print-room .choices button', 'Contact'); await settle(400); await tap('.owner .field', 0, 2500); await hung('typing'); shot(`${design}-small-typing`); close(); sh('input keyevent 4'); await wait(1500); sh('settings put system font_scale 1.0'); await wait(6000); await start(); await open();
sh('settings put system accelerometer_rotation 0; settings put system user_rotation 1'); await wait(6000); await settle(900); await hung('lying down'); shot(`${design}-side`); sh('settings put system user_rotation 0');
close(); process.exit(0);
