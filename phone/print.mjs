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

if (design === 'early') {
  // Android starts the screen over while the page is still on its way, as it does for a new letter size or on a phone that was just switched on.
  const pages = async () => { const pid = sh(`pidof ${APP}`).split(/\s+/)[0]; adb('forward', 'tcp:9223', `localabstract:webview_devtools_remote_${pid}`); return (await (await fetch('http://127.0.0.1:9223/json', { signal: AbortSignal.timeout(4000) })).json()).filter((p) => p.type === 'page').map((p) => p.url); };
  await start(); await awake(); close(); let scale = 1; const sums = {};
  for (const [name, dir] of [['before', 'before'], ['fixed', '.']]) {
    sh(`pm uninstall ${APP}`); install(dir); log('version', name, sh(`dumpsys package ${APP} | grep -m1 versionName`).trim()); let blank = 0, over = 0;
    for (let i = 0; i < 26; i++) {
      sh(`am force-stop ${APP}`); await wait(900); sh('logcat -b events -c'); scale = scale === 1 ? 1.05 : 1; const late = (i * 0.08).toFixed(2);
      sh(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1; sleep ${late}; settings put system font_scale ${scale}`); await wait(5000);
      let u = []; for (let k = 0; k < 20; k++) { try { u = await pages(); if (u.some((x) => x.startsWith('http'))) break; } catch { /* not yet */ } await wait(500); }
      const again = Number(sh("logcat -d -b events | grep -cE 'wm_relaunch_(resume_)?activity.*celestial|wm_on_create_called.*celestial'; true")), ok = u.some((x) => x.startsWith('http')); if (!ok) { blank++; if (blank < 3) shot(`early-${name}-${i}`); } if (again > 1) over++;
      log(ok ? 'ok ' : 'BAD', name, `after ${late} s`, 'screen made', String(again), 'times', JSON.stringify(u));
    }
    sums[name] = `${blank} empty of 26, started over in ${over}`; log('SUM', name, sums[name]);
    for (let i = 0; i < 3; i++) { scale = scale === 1 ? 1.05 : 1; sh(`settings put system font_scale ${scale}`); await wait(5000); let u = []; try { u = await pages(); } catch { /* none */ } log(u.some((x) => x.startsWith('http')) ? 'ok ' : 'BAD', name, 'started over once it was open', JSON.stringify(u)); } shot(`early-${name}-end`);
  }
  log('ALL', JSON.stringify(sums)); sh('settings put system font_scale 1.0'); process.exit(sums.fixed.startsWith('0 ') ? 0 : 1);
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
