import { boot, install, start, use, shot, tap, drag, box, film, js, log, touch, rush, wait, settle, pixels, awake, reel, close, sh, send } from './phone.mjs';
import { two, three, events, trackers } from './samples.mjs';
const tab0 = (n) => tap('.dock button[aria-label="' + n + '"]', 0, 1200);
const where = `(()=>{const m=document.querySelector('.month-page'),t=document.querySelector('.big-title,.wall-title'),g=document.querySelector('.grid-days');return [t?.textContent.trim(),'left',m.scrollLeft,'too wide by',m.scrollWidth-m.clientWidth,'grid off by',+(g.getBoundingClientRect().x-(g.parentElement.clientWidth-g.clientWidth)/2).toFixed(2)].join(' ')})()`;
// The rounds below were written in December: what they expect moves on with the month it is now.
const NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], today = new Date(Date.now() + 19800000), gone = (today.getUTCFullYear() - 2026) * 12 + today.getUTCMonth() - 11;
const W = (n) => (NAMES.includes(n) ? NAMES[(NAMES.indexOf(n) + gone) % 12] : n);
if (/^first/.test(process.env.PART)) { await boot(); if (!/fresh/.test(process.env.PART)) install('before'); await import('./first.mjs'); }
if (process.env.PART === 'cards') { await boot(); await install(); await import('./cards.mjs'); }
if (process.env.PART === 'probe') { await boot(); await install(); await import('./probe.mjs'); }
if (/^allow/.test(process.env.PART)) { await boot(); await install(); await import('./allow.mjs'); }
if (/^scene/.test(process.env.PART)) { await boot(); await install(); await import('./scene.mjs'); }
if (/^stone/.test(process.env.PART)) { await boot(); await install(); await import('./stone.mjs'); }
if (/^(soft16-)?(names|slice)/.test(process.env.PART)) { await boot(); await install(); await import('./names.mjs'); }
if (/^(soft16-)?own-/.test(process.env.PART)) { await boot(); await install(); await import('./own.mjs'); }
if (/^(soft16-)?reach/.test(process.env.PART)) { await boot(); await install(); await import('./reach.mjs'); }
if (/^(soft16-)?wide/.test(process.env.PART)) { await boot(); await install(); await import('./wide.mjs'); }
if (/^odd/.test(process.env.PART)) { await boot(); await install(); await import('./odd.mjs'); }
if (/^(soft16-)?(side|board)/.test(process.env.PART)) { await boot(); await install(); await import('./side.mjs'); }
if (/^every/.test(process.env.PART)) { await boot(); await install(); await import('./every.mjs'); }
if (/^look/.test(process.env.PART)) { await boot(); await install(); await import('./look.mjs'); }
if (/design$/.test(process.env.PART)) { await boot(); await install(); await import('./design.mjs'); }
if (process.env.PART === 'faces') {
  // The Month page of every design, light and dark, as the page draws it: the pictures on the Design page.
  const { writeFileSync } = await import('node:fs'); await boot(); await install(); await start();
  await send('Page.addScriptToEvaluateOnNewDocument', { source: "(()=>{const D=Date,off=D.parse('2027-01-15T10:20:00+05:30')-D.now();class N extends D{constructor(...a){a.length?super(...a):super(D.now()+off)}static now(){return D.now()+off}}window.Date=N})()" });
  const place = { name: 'New Delhi', latitude: 28.6139, longitude: 77.209, timezone: 'Asia/Kolkata', timezoneOffset: 5.5 }, off = events.filter((e) => e.title === 'Republic Day');
  for (const design of ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles']) for (const theme of ['light', 'dark']) {
    await use(two({ design, theme, gridLines: true, moonRing: true, userLocation: place, hijriSettings: { language: 'urdu' }, sounds: { on: false } }), off, []); if (design === 'marble' && theme === 'light') await awake(); await tab0('Month'); await settle(1500);
    const r = await send('Page.captureScreenshot', { format: 'png' }); if (r.result?.data) writeFileSync(`out/face-${design}-${theme}.png`, Buffer.from(r.result.data, 'base64')); log('face', design, theme, String(r.result?.data?.length));
  }
  close(); process.exit(0);
}
if (/^glitch/.test(process.env.PART)) { await boot?.(); await install?.(); await import('./glitch.mjs'); }
const tab = (n, after = 300) => tap('.dock button[aria-label="' + n + '"]', 0, after);
const LOOK = { wall: 'light', matter: 'dark', tiles: 'light' };
await boot(); if (/dec/.test(process.env.PART)) { sh('settings put global auto_time 0; date 123118002026.00'); log('the date', sh('date')); } if (/still/.test(process.env.PART)) sh('settings put global animator_duration_scale 0; settings put global window_animation_scale 0; settings put global transition_animation_scale 0'); install(/^open.*after/.test(process.env.PART) ? 'after' : /^(control|.*update|speed.*|typing|open.*)$/.test(process.env.PART) ? 'before' : '.');
if (/update$/.test(process.env.PART)) {
  const kept = `(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}return JSON.stringify(o)})()`, bridge = 'JSON.stringify(Object.getOwnPropertyNames(window.AndroidBridge||{}))';
  const version = () => sh('dumpsys package com.anaskhan.celestialcalendar.debug | grep -E "versionName|versionCode|firstInstallTime|lastUpdateTime"').replace(/\s+/g, ' ');
  await start(); log('public version', version()); await wait(4000);
  const old = { theme: 'dark', cellShape: 'tall', primaryCalendar: 'hijri', enabledCalendars: ['gregorian', 'hijri', 'panchang'], firstDayOfWeek: 0, hijriRule: 'local', hijriAdjustment: 1, panchangAdjustment: -1, monthSystem: 'amanta', moonIconStyle: 'emoji', fadePast: true, gridLines: true, placeAsked: 'chosen', userLocation: { name: 'Panaji, Goa', latitude: 15.4909, longitude: 73.8278, timezone: 'Asia/Kolkata', timezoneOffset: 5.5 }, hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, weekdayColors: { default: '', friday: '#2e7d32', saturday: '', sunday: '#b0413e' } };
  const mine = [...events, { id: 'alarm', title: 'Doctor', date: '2027-01-03', time: '09:30', alerts: [10], ring: true, color: '#0f766e', recurring: 'weekly', calendarType: 'gregorian', description: 'Bring the reports' }];
  await js(`localStorage.setItem('calendar-settings-v4',${JSON.stringify(JSON.stringify(old))});localStorage.setItem('calendar-events',${JSON.stringify(JSON.stringify(mine))});localStorage.setItem('calendar-trackers',${JSON.stringify(JSON.stringify(trackers))});localStorage.setItem('calendar-holiday-list','"Goa holidays"');1`);
  await send('Page.reload'); await wait(9000); shot('update-1-public'); log('public page', (await js('document.body.innerText')).slice(0, 300).replace(/\n+/g, ' | '));
  const before = JSON.parse(await js(kept)), alarms = () => sh('dumpsys alarm | grep -c "celestialcalendar.debug" || true'); log('saved there', Object.keys(before), 'alarms', alarms()); log('kept by the shell', sh('run-as com.anaskhan.celestialcalendar.debug ls shared_prefs files 2>/dev/null || ls /data/data/com.anaskhan.celestialcalendar.debug/shared_prefs'));
  close(); sh('am force-stop com.anaskhan.celestialcalendar.debug'); await wait(3000); install('after'); await start(); log('after the update', version());
  for (let i = 0; i < 60 && !(await js('!!document.querySelector(".dock")')); i++) await wait(1000); await wait(4000); shot('update-2-month');
  const now = JSON.parse(await js(kept)), s = JSON.parse(now['calendar-settings-v4']);
  for (const k of Object.keys(before).filter((k) => k !== 'calendar-settings-v4')) log(now[k] === before[k] ? 'ok ' : 'BAD', k, 'the same to the letter', String(now[k]?.length));
  const was = JSON.parse(before['calendar-settings-v4']); for (const [k, v] of Object.entries(was)) { const n = s[k], same = typeof v === 'object' && !Array.isArray(v) && v ? Object.entries(v).every(([a, b]) => JSON.stringify(n?.[a]) === JSON.stringify(b)) : JSON.stringify(n) === JSON.stringify(v); log(same ? 'ok ' : 'BAD', 'setting', k, same ? '' : JSON.stringify([v, n])); }
  log('look', s.design, s.theme, 'page', await js('document.documentElement.dataset.design'), 'alarms', alarms(), 'bridge', await js(bridge));
  log('month', (await js('document.querySelector(".month-page")?.innerText ?? ""')).slice(0, 260).replace(/\n+/g, ' | '));
  await tab('Events', 2500); await settle(1500); const seen = await js('document.querySelector(".page-events")?.innerText ?? ""'); for (const e of mine) log(seen.includes(e.title.split(' (')[0]) ? 'ok ' : 'BAD', 'shown in Events', e.title); shot('update-3-events');
  await tab('Day', 2500); await settle(1000); shot('update-4-day'); await tab('Settings', 2000); shot('update-5-settings');
  for (const design of ['marble', 'tide', 'poster', 'wall', 'tiles']) { await js(`localStorage.setItem('calendar-settings-v4',JSON.stringify({...JSON.parse(localStorage.getItem('calendar-settings-v4')),design:'${design}'}));1`); await send('Page.reload'); await wait(2500); for (let i = 0; i < 40 && !(await js('!!document.querySelector(".dock")')); i++) await wait(500); log((await js('!!document.querySelector(".dock")')) ? 'ok ' : 'BAD', design, 'opens with these settings'); await settle(900); shot(`update-6-${design}`); }
  close(); process.exit(0);
}
if (/^prof/.test(process.env.PART)) {
  // Where Marbles' pages spend their time: the functions of the page's own code, and what they call.
  await start(); await wait(4000); await send('Profiler.enable'); await send('Profiler.setSamplingInterval', { interval: 500 });
  const top = (p, what) => { const ms = new Map(), all = new Map(), by = new Map(p.nodes.map((n) => [n.id, n])), up = new Map(); for (const n of p.nodes) for (const c of n.children ?? []) up.set(c, n.id);
    const name = (n) => `${n.callFrame.functionName || '?'}:${n.callFrame.lineNumber + 1}`; p.samples.forEach((id, i) => { const d = (p.timeDeltas[i] ?? 0) / 1000; let n = by.get(id); ms.set(name(n), (ms.get(name(n)) ?? 0) + d); const seen = new Set(); for (let k = id; k; k = up.get(k)) { const m = name(by.get(k)); if (!seen.has(m)) { seen.add(m); all.set(m, (all.get(m) ?? 0) + d); } } });
    const best = (m) => [...m].sort((a, b) => b[1] - a[1]).slice(0, 26).map(([k, v]) => `${k} ${Math.round(v)}`).join(', '); log('PROFILE', what, 'self', best(ms)); log('PROFILE', what, 'with calls', best(all)); };
  await send('Performance.enable'); const nums = async () => { const m = (await send('Performance.getMetrics')).result?.metrics ?? [], o = {}; for (const k of ['TaskDuration', 'ScriptDuration', 'LayoutDuration', 'RecalcStyleDuration', 'V8CompileDuration']) o[k] = Math.round(1000 * (m.find((x) => x.name === k)?.value ?? 0)); return o; };
  for (const round of [0, 1]) for (const design of ['marble']) {
    await send('Profiler.start'); await use(three({ design, theme: 'light', hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' } }), events, trackers); await wait(1500); top((await send('Profiler.stop')).result.profile, `${round} ${design} open`);
    for (const n of ['Day', 'Events', 'Settings']) { const was = await nums(); await send('Profiler.start'); await tab(n, 1500); await settle(1500); top((await send('Profiler.stop')).result.profile, `${round} ${design} ${n}`); const now = await nums(); log('PARTS', round, n, Object.fromEntries(Object.entries(now).map(([k, v]) => [k, v - was[k]])), 'canvases', await js('document.querySelectorAll("canvas").length'), 'images', await js('document.images.length')); }
  }
  close(); process.exit(0);
}
if (/^open/.test(process.env.PART)) {
  // Marbles drawn by this phone's own slow graphics, in one of the two versions: whether the phone gets through it.
  await start(); await wait(3000); log(sh('dumpsys package com.anaskhan.celestialcalendar.debug | grep versionName'));
  for (const design of ['matter', 'marble', 'tide', 'marble', 'poster', 'marble']) { const t = Date.now(); await use(three({ design, theme: 'light', hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' } }), events, trackers); log('ok ', design, 'open after', Date.now() - t);
    for (const n of ['Day', 'Events', 'Settings', 'Month']) { const at = Date.now(); await tab(n, 800); await settle(700); log('ok ', design, n, Date.now() - at); } }
  close(); process.exit(0);
}
if (/^fling/.test(process.env.PART)) {
  // Marbles draws only what is near the screen: flung fast down its long pages, no stone in view may stay undrawn.
  await start(); await wait(3000);
  const look = `(()=>{const H=innerHeight,c=[...document.querySelectorAll('canvas')].filter((e)=>{const r=e.getBoundingClientRect();return r.width>6&&r.bottom>60&&r.top<H-60&&r.left<innerWidth&&r.right>0&&!e.closest('[inert]')&&getComputedStyle(e).visibility!=='hidden'});let bad=0;for(const e of c){const g=e.width&&e.height?e.getContext('2d'):null;if(!g){bad++;continue}let any=false;const d=g.getImageData(0,0,e.width,e.height).data;for(let i=3;i<d.length;i+=4)if(d[i]){any=true;break}if(!any)bad++}return [c.length,bad]})()`;
  const place = "(()=>{const e=[...document.querySelectorAll('.phone-page, .month-page')].find((x)=>x.contains(document.elementFromPoint(200,400)));return e?[Math.round(e.scrollTop),e.scrollHeight-e.clientHeight]:null})()";
  for (const theme of ['light', 'dark']) {
    await use(three({ design: 'marble', theme, hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' } }), events, trackers);
    for (const n of ['Events', 'Day', 'Month']) {
      const t = Date.now(); await tab(n, 800); await settle(300); log('ok ', theme, n, 'stands after', Date.now() - t);
      for (let i = 0; i < 7; i++) {
        await rush([[200, 620, 200, 180, 70], [200, 620, 200, 180, 70]], 120); const soon = await js(look); await wait(900); const [all, bad] = await js(look);
        log(bad ? 'BAD' : 'ok ', theme, n, 'flung', i + 1, 'at', await js(place), 'pictures in view', all, 'not drawn', bad, 'and right after the fling', soon); if (i < 5) shot(`fling-${theme}-${n}-${i}`);
      }
      if (n === 'Month') continue;
      for (let i = 0; i < 5; i++) await rush([[200, 200, 200, 640, 70], [200, 200, 200, 640, 70]], 100); await wait(900); const [all, bad] = await js(look); log(bad ? 'BAD' : 'ok ', theme, n, 'back at the top', await js(place), all, bad);
    }
  }
  close(); process.exit(0);
}
if (/^typing/.test(process.env.PART)) {
  // Letters typed through the phone's own keys into the name of an event, in the public version and the new one.
  for (const dir of ['before', 'after']) {
    if (dir === 'after') { close(); install('after'); } await start(); await wait(5000); await send('Performance.enable'); log(dir, sh('dumpsys package com.anaskhan.celestialcalendar.debug | grep versionName'));
    const worked = async () => Math.round(1000 * ((await send('Performance.getMetrics')).result?.metrics ?? []).find((x) => x.name === 'TaskDuration').value);
    for (const design of ['tiles', 'matter', 'marble', 'tide', 'poster', 'wall', 'matter', 'marble']) {
      await use(three({ design, theme: 'light', hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' } }), events, trackers); await tab('Month', 1500);
      await js(`[...document.querySelectorAll('button')].find((e)=>/^(Add|New)( an)? event( on .*)?$/i.test(e.getAttribute('aria-label')||e.textContent.trim())&&e.getClientRects().length&&!e.closest('[inert]'))?.click()`); await settle(1500);
      await tap('.event-form input[type=text]', 0, 3500); const w = await worked(), title = `Typed in ${design}`; sh(`input text '${title.replace(/ /g, '%s')}'`); const read = []; let when = -1;
      for (let i = 0; i < 16; i++) { const v = await js("document.querySelector('.event-form input[type=text]').value"); if (v !== read.at(-1)) read.push(v); if (v === title) { when = i * 400; break; } await wait(400); }
      const done = await worked(); await tap('.event-form input[type=text]', 0, 10); const sub = Date.now(); await js("document.querySelector('.form-save, .event-form [type=submit]').click()"); let kept = false; for (let i = 0; i < 40 && !kept; i++) { kept = await js(`JSON.parse(localStorage.getItem('calendar-events')).some((e)=>e.title===${JSON.stringify(title)})`); if (!kept) await wait(150); }
      log(when >= 0 && kept ? 'ok ' : 'BAD', dir, design, 'typed after', when, 'ms, work', done - w, 'ms, saved after', kept ? Date.now() - sub : 'never', read.slice(-3));
    }
  }
  close(); process.exit(0);
}
if (/^speed/.test(process.env.PART)) {
  // The public version and the new one on the same phone, one after the other: how long each page takes from the tap until it stands.
  const only = process.env.PART.endsWith('m'), mine = only ? ['marble', 'tide'] : process.env.PART.endsWith('a') ? ['matter', 'marble', 'tide'] : ['poster', 'wall', 'tiles'], times = {}, mid = (l) => [...l].sort((a, b) => a - b)[l.length >> 1];
  // Beside the clock, how long the page itself worked, which does not count what else the phone was busy with.
  const worked = async () => { const m = (await send('Performance.getMetrics')).result?.metrics ?? []; return Math.round(1000 * (m.find((x) => x.name === 'TaskDuration')?.value ?? 0)); };
  const go = (find) => js(`(async()=>{const b=(${find})();if(!b)return null;const q=()=>new Promise((r)=>requestAnimationFrame(()=>setTimeout(r,0))),t=performance.now();b.click();await q();await q();await q();return Math.round(performance.now()-t)})()`);
  const dock = (n) => `()=>document.querySelector('.dock button[aria-label="${n}"]')`, button = (re) => `()=>[...document.querySelectorAll('button')].find((e)=>${re}.test(e.getAttribute('aria-label')||e.textContent.trim())&&e.getClientRects().length&&!e.closest('[inert]'))`;
  for (const dir of ['before', 'after']) {
    if (dir === 'after') { close(); install('after'); } await start(); await wait(5000); log(dir, sh('dumpsys package com.anaskhan.celestialcalendar.debug | grep versionName'));
    await send('Performance.enable'); for (const round of only ? [0, 1, 2, 3, 4] : [0, 1]) for (const design of mine) {
      await use(three({ design, theme: round % 2 ? 'dark' : 'light', hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' } }), events, trackers);
      const t = (times[`${design} ${dir}`] ??= {}), put = (k, v) => (t[k] ??= []).push(v);
      put('open', await js(`Math.round(Math.max(...performance.getEntriesByType('paint').map((e)=>e.startTime)))`));
      for (const [n, k] of [['Day', 'day'], ['Events', 'events'], ['Settings', 'settings']]) { const w = await worked(); put(k, await go(dock(n))); await settle(900); put(`${k} work`, (await worked()) - w); if (!round && dir === 'after') shot(`v-${design}-${k}`); }
      const w = await worked(); put('fonts', await go(button('/^(Fonts|FontsPanchang)/'))); await settle(900); put('fonts work', (await worked()) - w); if (!round && dir === 'after') shot(`v-${design}-fonts`);
      await go(button('/^Back to settings/')); await settle(500); const w2 = await worked(); put('month', await go(dock('Month'))); await settle(900); put('month work', (await worked()) - w2);
      const w3 = await worked(); put('new event', await go(button('/^(Add|New)( an)? event( on .*)?$/i'))); await settle(900); put('new event work', (await worked()) - w3); if (!round && dir === 'after') shot(`v-${design}-new`);
      await go(button('/^Close without saving/')); await settle(400);
      log(dir, design, round ? 'dark' : 'light', Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v[round]])));
    }
  }
  for (const d of mine) log('TIMES', d, Object.keys(times[`${d} after`]).map((k) => `${k} ${mid(times[`${d} before`]?.[k] ?? [0])} now ${mid(times[`${d} after`][k])}`).join(', '));
  close(); process.exit(0);
}
if (/^event/.test(process.env.PART)) {
  const some = { a: ['matter', 'marble'], b: ['tide', 'poster'], c: ['wall', 'tiles'] }[process.env.PART.split('-')[1]] ?? ['matter', 'marble', 'tide', 'poster', 'wall', 'tiles'];
  await start(); await wait(4000);
  const hit = (text) => js(`(()=>{const b=[...document.querySelectorAll('.event-form button')].find((e)=>e.textContent.trim()===${JSON.stringify(text)});b?.click();return !!b})()`);
  const type = (sel, v) => js(`(()=>{const e=document.querySelector('${sel}');const p=e.tagName==='TEXTAREA'?HTMLTextAreaElement:HTMLInputElement;Object.getOwnPropertyDescriptor(p.prototype,'value').set.call(e,${JSON.stringify(v)});e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return e.value})()`);
  const open = async () => { const was = await js(`(()=>{const b=[...document.querySelectorAll('button')].find((e)=>/^(Add|New)( an)? event( on .*)?$/i.test(e.getAttribute('aria-label')||e.textContent.trim())&&e.getClientRects().length&&!e.closest('[inert]'));b?.click();return !!b})()`); await settle(900); return was; };
  const saved = async (title) => JSON.parse((await js(`JSON.stringify(JSON.parse(localStorage.getItem('calendar-events')).filter((e)=>e.title===${JSON.stringify(title)}))`)) ?? '[]');
  const clock = () => js(`(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0')})()`);
  const inMinutes = (n) => js(`(()=>{const d=new Date(Date.now()+${n}*60000);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')})()`);
  const kept = () => sh("cat /data/data/com.anaskhan.celestialcalendar.debug/shared_prefs/alerts.xml | sed 's/&quot;/\"/g'"), due = {};
  const check = (ok, ...what) => log(ok ? 'ok ' : 'BAD', ...what);
  let all = [...events];
  for (const design of some) {
    await use(three({ design, theme: 'light', hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' } }), all, trackers); if (design === some[0]) await awake(); await tab('Month', 900);
    const title = `Made in ${design}`; check(await open(), design, 'the form opens');
    // The name through the phone's own keys, as a person would.
    await tap('.form-top input', 0, 1500); sh(`input text '${title.replace(/ /g, '%s')}'`); await wait(1200); sh('input keyevent 111'); await settle(900); let got = await js("document.querySelector('.form-top input').value"); check(got === title, design, 'name typed', got); if (got !== title) await type('.form-top input', title);
    const date = (await clock()).slice(0, 10); if (['matter', 'marble', 'tide'].includes(design)) { await js("document.querySelector('[role=slider]').scrollIntoView({block:'center'})"); await settle(500); await tap('[role=slider]', 0, 900); const t = await js("document.querySelector('.event-form input[type=time]').value"); check(/^1[12]:/.test(t), design, 'a tap in the middle of the day bar says noon', t); }
    await type('.event-form input[type=date]', date); await type('.event-form input[type=time]', '23:55'); await settle(400);
    for (const t of ['At the time', 'Weekly']) check(await hit(t), design, 'pressed', t); if (design === 'tiles') check(await hit('Alarm'), design, 'pressed Alarm'); await type('.event-form textarea', `Note of ${design}`); await settle(400);
    await js("document.querySelector('.save-button').scrollIntoView({block:'end'})"); await settle(500); await tap('.form-save', 0, 1500); await settle(600);
    let [e] = await saved(title); check(!(await js("!!document.querySelector('.event-form')")) && e?.date === date && e.time === '23:55' && e.recurring === 'weekly' && JSON.stringify(e.alerts) === '[0]' && e.description === `Note of ${design}` && !!e.ring === (design === 'tiles'), design, 'saved', e); check(kept().includes(title), design, 'its alert is with the phone');
    await tab('Events', 1500); await settle(900); await js(`[...document.querySelectorAll('.page-events button')].find((b)=>/^(All|Yours)$/.test(b.textContent.trim()))?.click()`); await settle(900); check(await js(`(document.querySelector('.page-events')?.innerText??'').includes(${JSON.stringify(title)})`), design, 'shown in Events'); shot(`e-${design}-events`);
    // Changed: opened again from Events.
    await js(`[...document.querySelectorAll('.page-events button')].find((b)=>b.textContent.includes(${JSON.stringify(title)}))?.click()`); await settle(1200);
    if (!(await js("!!document.querySelector('.event-form')"))) { await js(`[...document.querySelectorAll('button')].filter((b)=>b.getClientRects().length&&!b.closest('[inert]')).find((b)=>/^(Edit|Change)/i.test(b.getAttribute('aria-label')||b.textContent.trim())||b.textContent.includes(${JSON.stringify(title)}))?.click()`); await settle(1200); }
    const head = await js("document.querySelector('.event-form')?.getAttribute('aria-label')+' '+document.querySelector('.form-top input')?.value"); check(head === `Change event ${title}`, design, 'opens to change', head);
    if (head.startsWith('Change')) { await hit('Never'); due[title] = await inMinutes(design === 'tiles' ? 4 : 3); await type('.event-form input[type=time]', due[title]); await settle(400); await hit('Save changes'); await settle(900); [e] = await saved(title); check(e?.time === due[title] && e.recurring === 'none', design, 'changed', [e?.time, e?.recurring]); check((await saved(title)).length === 1, design, 'still one of it'); }
    all = JSON.parse(await js("localStorage.getItem('calendar-events')"));
    // What is due is waited for with the app put away, before the next design starts.
    sh('input keyevent 3'); let seen = ''; for (let i = 0; i < 70 && !seen; i++) { if (sh('dumpsys notification --noredact').includes(title)) seen = sh('date +%H:%M:%S'); else await wait(4000); }
    const late = seen ? (+seen.slice(0, 2) * 3600 + +seen.slice(3, 5) * 60 + +seen.slice(6)) - (+due[title].slice(0, 2) * 3600 + +due[title].slice(3) * 60) : null; check(late !== null && late >= 0 && late < 20, design, 'alert due', due[title], 'seen', seen, 'seconds after', late); shot(`e-${design}-alert`);
    if (design === 'tiles') log('rings on', sh("dumpsys notification --noredact | grep -a -m3 'event-alarms'").slice(0, 200)); sh('cmd statusbar collapse'); sh(`am start -n $(cmd package resolve-activity --brief com.anaskhan.celestialcalendar.debug | tail -1)`); await wait(3000);
  }
  // One is deleted again.
  await tab('Events', 1500); await js(`[...document.querySelectorAll('.page-events button')].find((b)=>/^(All|Yours)$/.test(b.textContent.trim()))?.click()`); await settle(900);
  const before = (await js("JSON.parse(localStorage.getItem('calendar-events')).length")); check(before === events.length + some.length, 'as many more events as were made', before);
  close(); process.exit(0);
}
if (/^(hang|newest|side)/.test(process.env.PART)) {
  await start(); log('ok  first page answers', await js('!!document.querySelector(".dock")'), await js('performance.now()'));
  for (const design of ['matter', 'tiles', 'wall', 'marble', 'tide', 'poster']) { const t = Date.now(); await use(three({ design, theme: 'light', hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' } }), events, trackers); log('ok ', design, 'opens', await js('performance.now()')); await tab('Day', 1200); log('ok ', design, 'day after', Date.now() - t); shot(`${design}-day`); }
  close(); process.exit(0);
}
if (/^pick/.test(process.env.PART)) {
  await start(); const kind = process.env.PART.split('-')[1];
  for (const f of [process.env.PART.split('-')[2]]) {
    const t = Date.now(); await use(three({ design: 'matter', theme: 'light', hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, fonts: { english: 'own', hindi: 'Mukta', urdu: 'Nastaliq', [kind]: f } }), events, trackers); log('ok ', f, 'opens', await js('performance.now()')); await tab('Day', 1200); log('ok ', f, 'day after', Date.now() - t); shot(`pick-${f}`);
  }
  close(); process.exit(0);
}
if (/^new-/.test(process.env.PART)) {
  await start(); const design = process.env.PART.split('-')[1], roll = (to) => js(`(()=>{const e=document.querySelector('.event-form');e.scrollTop=${to};return [Math.round(e.scrollTop),e.scrollHeight,e.clientHeight].join(' ')})()`);
  const look = (where) => js(`(()=>{const W=innerWidth,bad=[],root=document.querySelector('.event-form');for(const e of root.querySelectorAll('b, small, span, p, h2, h3, button, strong, label')){if(e.childElementCount&&![...e.childNodes].some((n)=>n.nodeType===3&&n.data.trim()))continue;const b=e.getBoundingClientRect();if(b.width<2||!b.height||!e.textContent.trim())continue;if(b.left<-0.5||b.right>W+0.5)bad.push('out '+e.textContent.slice(0,30)+' '+Math.round(b.left)+'-'+Math.round(b.right));if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'&&getComputedStyle(e).overflow!=='visible')bad.push('cut '+e.textContent.slice(0,40))}
    for(const row of root.querySelectorAll('.form-top, .week-pick, .time-part, .lead-choices, .repeat, .icon-row, .toggle')){const t=[...row.querySelectorAll('b, small, h2, h3, strong, input, .form-label, .form-hint, .when-field > span, .soft-button, .choices button, .lead-choices button, .form-save')].filter((e)=>{const b=e.getBoundingClientRect();return b.width>2&&b.height&&!e.closest('.when-field input')&&e.type!=='file'&&e.type!=='checkbox'&&e.type!=='time'&&e.type!=='date'});for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){if(t[i].contains(t[j])||t[j].contains(t[i]))continue;const a=t[i].getBoundingClientRect(),c=t[j].getBoundingClientRect(),x=Math.min(a.right,c.right)-Math.max(a.left,c.left),y=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);if(x>1&&y>3)bad.push('over '+(t[i].textContent||t[i].tagName).slice(0,20)+' / '+(t[j].textContent||t[j].tagName).slice(0,20)+' '+x.toFixed(0)+'x'+y.toFixed(0))}}return JSON.stringify([...new Set(bad)].slice(0,24))})()`).then((r) => log(r === '[]' ? 'ok ' : 'BAD', where, r));
  const type = (sel, v) => js(`(()=>{const e=document.querySelector('${sel}');const p=e.tagName==='TEXTAREA'?HTMLTextAreaElement:HTMLInputElement;Object.getOwnPropertyDescriptor(p.prototype,'value').set.call(e,${JSON.stringify(v)});e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return e.value})()`);
  const hit = (text) => js(`(()=>{const b=[...document.querySelectorAll('.event-form button')].find((e)=>e.textContent.trim()===${JSON.stringify(text)});b?.click();return !!b})()`);
  const open = async () => { log('opens', await js(`(()=>{const b=[...document.querySelectorAll('button')].find((e)=>/^(Add|New)( an)? event( on .*)?$/i.test(e.getAttribute('aria-label')||e.textContent.trim())&&e.getClientRects().length);b?.click();return !!b})()`)); await settle(1500); };
  const set = (theme) => three({ design, theme, hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' } });
  for (const theme of ['light', 'dark', 'small']) {
    const n = (x) => `n-${theme}-${x}`; if (theme === 'small') await pixels('1080x2000', 480); await use(set(theme === 'small' ? 'light' : theme), events, trackers); if (theme === 'light') await awake(); await open(); if (theme === 'light') { shot(n('empty')); await look('empty form'); }
    log('title', await type('.form-top input', 'Dad\u2019s birthday')); log('date', await type('.event-form input[type=date]', '2027-01-15')); log('time', await type('.event-form input[type=time]', '19:30')); await settle(600); for (const t of ['At the time', '1 day before', 'Yearly']) log(t, await hit(t)); await js(`[...document.querySelectorAll('.event-form button')].find((e)=>e.textContent.trim()==='Icon')?.click()`); await wait(400); await js(`document.querySelector('.emoji-grid button')?.click()`); await type('.event-form textarea', 'Call the cake shop on Tuesday'); await settle(1200);
    await roll(0); await settle(500); shot(n('top')); await look(`${theme} form`); log(theme, await roll(560)); await settle(600); shot(n('1')); log(theme, await roll(1120)); await settle(600); shot(n('2')); log(theme, await roll(9000)); await settle(600); shot(n('end'));
    if (theme !== 'small') { log('saves', await hit('Save event')); await settle(1200); log('saved', await js(`JSON.stringify(JSON.parse(localStorage.getItem('calendar-events')).filter((e)=>/Dad/.test(e.title)))`)); }
  }
  close(); process.exit(0);
}
if (/^set-/.test(process.env.PART)) {
  await start(); const design = process.env.PART.split('-')[1], page = `[...document.querySelectorAll('.phone-page')].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).pop()`, roll = (to) => js(`(()=>{const e=${page};e.scrollTop=${to};return [Math.round(e.scrollTop),e.scrollHeight,e.clientHeight].join(' ')})()`);
  const look = (where) => js(`(()=>{const W=innerWidth,bad=[];const all=[...document.querySelectorAll('.cal-stage, .hub, .letters, .glasses')];for(const root of all)for(const e of root.querySelectorAll('b, small, span, p, h3')){if(e.childElementCount&&![...e.childNodes].some((n)=>n.nodeType===3&&n.data.trim()))continue;const b=e.getBoundingClientRect();if(!b.width||!b.height||!e.textContent.trim())continue;if(b.left<-0.5||b.right>W+0.5)bad.push('out '+e.textContent.slice(0,30)+' '+Math.round(b.left)+'-'+Math.round(b.right));if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow!=='visible')bad.push('cut '+e.textContent.slice(0,40))}
    for(const row of document.querySelectorAll('.cal-floor, .hub-pages button, .letter-set, .glass')){const t=[...row.querySelectorAll('b, small, h3, .letter-word span, .letter-seat i, .form-label')].filter((e)=>{const b=e.getBoundingClientRect();return b.width&&b.height&&!e.querySelector('b')});for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){if(t[i].contains(t[j])||t[j].contains(t[i]))continue;const a=t[i].getBoundingClientRect(),c=t[j].getBoundingClientRect(),x=Math.min(a.right,c.right)-Math.max(a.left,c.left),y=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);if(x>1&&y>3)bad.push('over '+t[i].textContent.slice(0,20)+' / '+t[j].textContent.slice(0,20)+' '+x.toFixed(0)+'x'+y.toFixed(0))}}return JSON.stringify([...new Set(bad)].slice(0,24))})()`).then((r) => log(r === '[]' ? 'ok ' : 'BAD', where, r));
  const press = (text) => js(`(()=>{const b=[...${page}.querySelectorAll('button')].find((e)=>e.className.includes(${JSON.stringify(text)})||e.getAttribute('aria-label')===${JSON.stringify(text)});b?.click();return !!b})()`);
  const set = (theme, o = {}) => three({ design, theme, enabledCalendars: ['gregorian', 'hijri'], hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, sounds: { on: true, touch: true, roll: true, knock: true, water: true, drop: true, page: true, pin: false, light: true, glow: true, tear: true, press: false, tile: true }, ...o });
  for (const theme of ['light', 'dark']) {
    const n = (x) => `q-${theme}-${x}`; await use(set(theme), events, trackers); if (theme === 'light') await awake();
    await tab('Settings', 1800); await settle(1500); shot(n('top')); await look(`${theme} settings`); log(theme, 'settings', await roll(5000)); await settle(700); shot(n('end'));
    log('fonts', await press('to-fonts')); await settle(1800); shot(n('fonts')); await look(`${theme} fonts`); log(theme, 'fonts', await roll(5000)); await settle(700); shot(n('fonts-end'));
    log('back', await press('Back to settings')); await settle(600); log('sounds', await press('to-sounds')); await settle(1500); shot(n('sounds')); await look(`${theme} sounds`); log(theme, 'sounds', await roll(5000)); await settle(700); shot(n('sounds-end')); await press('Back to settings'); await settle(500);
  }
  await pixels('1080x2000', 480); await use(set('light', { enabledCalendars: ['gregorian', 'hijri', 'panchang'] }), events, trackers); await tab('Settings', 1800); await settle(1200); shot('q-small-top'); await look('small settings'); await press('to-fonts'); await settle(1200); shot('q-small-fonts'); await look('small fonts'); await press('Back to settings'); await settle(500); await press('to-sounds'); await settle(1200); shot('q-small-sounds'); await look('small sounds');
  close(); process.exit(0);
}
if (/^inner/.test(process.env.PART)) {
  await start(); const design = process.env.PART.split('-')[1], page = `[...document.querySelectorAll('.month-page, .phone-page')].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).pop()`, roll = (to) => js(`(()=>{const e=${page};e.scrollTop=${to};return [Math.round(e.scrollTop),e.scrollHeight,e.clientHeight].join(' ')})()`);
  // What is cut off, runs out of the page, or lies over something else it should not.
  const look = (where) => js(`(()=>{const W=innerWidth,bad=[],seen=(e)=>{const b=e.getBoundingClientRect();return b.width&&b.height?b:null};for(const root of document.querySelectorAll('.ahead, .tide-light, .poster-light, .matter-light, .wall-light, .tile-light, .tide-year, .poster-year, .matter-year, .wall-year, .tile-year, .on-wall, .family-picker')){if(root.closest('[inert]'))continue;for(const e of root.querySelectorAll('b, small, strong, em, h3, h4, .line-number, .leaf-day, .tile-day, .line-far, span')){if(e.closest('.in-ink, .disc, [aria-hidden]')||e.childElementCount&&![...e.childNodes].some((n)=>n.nodeType===3&&n.data.trim()))continue;const b=seen(e);if(!b)continue;if(b.left<-0.5||b.right>W+0.5)bad.push('out '+e.textContent.slice(0,30)+' '+Math.round(b.left)+'-'+Math.round(b.right));if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow!=='visible')bad.push('cut '+e.textContent.slice(0,30));const r=document.createRange();r.selectNodeContents(e);const t=r.getBoundingClientRect();e.__t=t;}
    for(const row of root.querySelectorAll('button')){const t=[...row.querySelectorAll('b, small, strong, em, .line-number, .leaf-day, .tile-day')].filter((e)=>!e.closest('.in-ink, .disc, [aria-hidden]')&&seen(e));for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){if(t[i].contains(t[j])||t[j].contains(t[i]))continue;const a=t[i].__t||t[i].getBoundingClientRect(),c=t[j].__t||t[j].getBoundingClientRect(),x=Math.min(a.right,c.right)-Math.max(a.left,c.left),y=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);if(x>1&&y>3)bad.push('over '+t[i].textContent.slice(0,20)+' / '+t[j].textContent.slice(0,20)+' '+x.toFixed(0)+'x'+y.toFixed(0))}}}return JSON.stringify([...new Set(bad)].slice(0,24))})()`).then((r) => log(r === '[]' ? 'ok ' : 'BAD', where, r));
  const set = (theme, o = {}) => three({ design, theme, hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, ...o });
  for (const theme of ['light', 'dark']) {
    await use(set(theme), events, trackers); if (theme === 'light') await awake(); const n = (x) => `i-${theme}-${x}`;
    await tab('Month', 1500); await settle(1500); log(theme, 'month', await roll(5000)); await settle(900); shot(n('month-3')); await look(`${theme} month`); log(theme, 'month', await roll(380)); await settle(900); shot(n('month-1'));
    await tab('Day', 1500); await settle(1200); shot(n('day')); log(theme, 'light', await js(`(()=>{const l=[...document.querySelectorAll('.${{ tide: 'tide', poster: 'poster', matter: 'matter', wall: 'wall', tiles: 'tile' }[design]}-light')].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).pop();if(!l)return 'none';const p=l.closest('.phone-page');p.scrollTop+=l.getBoundingClientRect().top-60;return Math.round(p.scrollTop)})()`)); await settle(3000); shot(n('light')); await look(`${theme} day`);
    for (const [i, by] of [[1, 640], [2, 640], [3, 5000]]) { log(theme, 'after light', i, await js(`(()=>{const e=${page};e.scrollTop+=${by};return [Math.round(e.scrollTop),e.scrollHeight].join(' ')})()`)); await settle(900); shot(n(`light-${i}`)); }
    await tab('Events', 1500); await settle(1500); shot(n('events')); await look(`${theme} events`); for (const [i, to] of [[1, 640], [2, 1300], [3, 5000]]) { log(theme, 'events', i, await roll(to)); await settle(900); shot(n(`events-${i}`)); }
  }
  await use(set('light', { primaryCalendar: 'hijri' }), events, trackers); await settle(1500); log('hijri month', await roll(5000)); await settle(900); shot('i-hijri-month'); await look('hijri month'); await tab('Events', 2500); await settle(1500); shot('i-hijri-events'); await look('hijri events');
  await pixels('1080x2000', 480); await use(set('light'), events, trackers); await settle(1500); await roll(5000); await settle(800); shot('i-small-month'); await look('small month'); await tab('Day', 2000); await settle(1000); await js(`(()=>{const l=document.querySelector('[class$="-light"]');const p=l.closest('.phone-page');p.scrollTop+=l.getBoundingClientRect().top-60})()`); await settle(900); shot('i-small-light'); await look('small day'); await tab('Events', 2000); await settle(1000); shot('i-small-events'); await look('small events');
  close(); process.exit(0);
}
if (/^stones/.test(process.env.PART)) {
  await start(); const roll = (to) => js(`(()=>{const e=[...document.querySelectorAll('.month-page, .phone-page')].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).pop();e.scrollTop=${to};return [Math.round(e.scrollTop),e.scrollHeight,e.clientHeight].join(' ')})()`);
  const set = (theme, o = {}) => three({ design: 'marble', theme, hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, ...o });
  for (const theme of process.env.PART.endsWith('dark') ? ['dark'] : ['light']) {
    await use(set(theme), events, trackers); await awake(); await tab('Month', 1500); shot(`s-${theme}-month`);
    for (const [i, to] of [[1, 420], [2, 840], [3, 5000]]) { log(theme, 'month', i, await roll(to)); await settle(900); shot(`s-${theme}-month-${i}`); }
    await tab('Day', 1500); await settle(1500); shot(`s-${theme}-day`); for (const [i, to] of [[1, 420], [2, 5000]]) { log(theme, 'day', i, await roll(to)); await settle(900); shot(`s-${theme}-day-${i}`); }
    await tab('Day', 1500); await settle(1200); log(theme, 'light', await js(`(()=>{const l=[...document.querySelectorAll('.marble-light')].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).pop();if(!l)return 'none';const p=l.closest('.phone-page');p.scrollTop+=l.getBoundingClientRect().top-70;return Math.round(p.scrollTop)})()`)); await settle(1500); shot(`s-${theme}-light`); log(theme, 'light 1', await js(`(()=>{const l=[...document.querySelectorAll('.marble-light')].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).pop();const p=l.closest('.phone-page');p.scrollTop+=560;return Math.round(p.scrollTop)})()`)); await settle(1000); shot(`s-${theme}-light-1`);
    await tab('Events', 1500); await settle(1500); shot(`s-${theme}-events`); for (const [i, to] of [[1, 640], [2, 1300], [3, 5000]]) { log(theme, 'events', i, await roll(to)); await settle(900); shot(`s-${theme}-events-${i}`); }
  }
  close(); process.exit(0);
}
if (process.env.PART === 'control') { await pixels('632x1390', 245); for (const design of ['wall']) { await use(two({ design, theme: 'light' }), events, trackers); log('the testers\' version opens', design, await js('document.querySelector(".big-title,.wall-title")?.textContent')); shot(`control-${design}`); } }
// What opening the phone's audio costs the page, with and without a sound device.
const audio = 'new Promise((r)=>{const t=performance.now(),c=new AudioContext(),a=performance.now()-t;c.resume().then(()=>r("made in "+Math.round(a)+" ms, running after "+Math.round(performance.now()-t)+" ms, "+c.state));setTimeout(()=>r("made in "+Math.round(a)+" ms, not running after 8 s, "+c.state),8000)})';
if (process.env.PART === 'sound') { await pixels('632x1390', 245); await use(two({ design: 'matter' }), events, trackers); await awake(); log('opens, and answers'); shot('sound-open'); log('audio', await js(audio)); }
if (/^swipes/.test(process.env.PART)) {
await pixels('632x1390', 245);
log('page', await js('navigator.userAgent+" "+innerWidth+"x"+innerHeight+" @"+devicePixelRatio+" bar "+getComputedStyle(document.documentElement).getPropertyValue("--status-bar")'));
await use(two({ design: 'wall', theme: 'light' }), events, trackers); await awake();
for (const design of ['wall', 'matter', 'tiles'].filter((d) => process.env.PART.endsWith(d))) {
  const n = design; await use(two({ design, theme: LOOK[design] }), events, trackers);
  // What reached the page: a swipe Android took back itself is told by a cancel, and one it never delivered by its absence.
  await js('window.__ev=[];for(const t of ["pointerdown","pointerup","pointercancel"])addEventListener(t,(e)=>__ev.push(t.slice(7)+Math.round(e.clientX)+"@"+Math.round(e.timeStamp)),true);1');
  await js('window.__long=[];new PerformanceObserver((l)=>{for(const e of l.getEntries())window.__long.push(Math.round(e.duration))}).observe({type:"longtask"});1');
  const say = async (what, wish) => { const want = W(wish), got = await js(where); const card = await js('!!document.querySelector(".day-card")'); if (card) { log(n, what, 'the finger was still for so long that the day opened'); await js('document.querySelector(".day-card button[aria-label=Close]")?.click()'); await settle(); } log(got.includes(want) && /left 0 too wide by 0 grid off by 0$/.test(got) ? 'ok ' : 'BAD', n, what, '|', got, '| slow', (await js('JSON.stringify(window.__long.splice(0))'))); };
  await say('start', 'December');
  await drag(330, 520, 80, 525, 250); await say('a swipe on', 'January');
  await drag(80, 520, 330, 525, 250); await say('a swipe back', 'December');
  await drag(300, 500, 262, 505, 700); await say('a small slow pull', 'December');
  await drag(320, 450, 120, 560, 300); await say('slanted', 'January');
  await drag(300, 420, 250, 700, 300); await say('mostly down', 'January');
  await js('document.querySelector(".month-page").scrollTo(0,0)');
  await drag(340, 500, 60, 500, 60); await say('a flick', 'February');
  await js('window.__ev.splice(0);1'); await rush([[330, 500, 80, 500, 90], [330, 500, 80, 500, 90], [80, 500, 330, 500, 90]], 2500); await settle(); const got = await js('window.__ev.splice(0).join(" ")'), kept = [...got.matchAll(/down(\d+)@\d+ up(\d+)@/g)].reduce((m, [, x, y]) => m + (+y < +x ? 1 : -1), 0), taken = (got.match(/cancel/g) ?? []).length;
  log(n, 'rush reached the page as', got, taken ? `; Android took back ${taken} itself` : ''); const M = ['December', 'January', 'February', 'March', 'April', 'May', 'June'], base = 2 + kept; await say('three in a rush', M[base]);
  await touch([['DOWN', 330, 500], ['MOVE', 280, 500], ['MOVE', 200, 500], ['MOVE', 150, 500], ['CANCEL', 150, 500]]); await say('cut short by the phone', M[base]);
  await touch([['DOWN', 330, 500], ['MOVE', 280, 500], ['MOVE', 200, 500]], 700); shot(`${n}-held`); await touch([['MOVE', 120, 500], ['UP', 120, 500]]); await settle(); await say('held, then let go', M[base + 1]);
  await touch([['DOWN', 330, 500], ['MOVE', 250, 500], ['MOVE', 180, 500], ['MOVE', 320, 500], ['UP', 325, 500]]); await settle(); await say('pulled back', M[base + 1]);
  await tab('Day', 900); log(n, 'tab', await js('document.querySelector(".dock [aria-current]").getAttribute("aria-label")+" "+getComputedStyle(document.querySelector(".dock [aria-current] svg")).color'));
  const day = () => js('document.querySelector(".page-day").textContent.replace(/\\s+/g," ").slice(0,60)'); const d1 = await day(); await drag(330, 780, 80, 785, 250); log(n, 'day', d1, '->', await day());
  await tab('Settings'); await js('[...document.querySelectorAll(".phone-page button")].find((b)=>/Print/.test(b.textContent)).click()'); await wait(2500);
  const page = () => js('document.querySelector(".sheet-head b").textContent'); const p1 = await page(); await js('document.querySelector(".print-sheet").scrollIntoView({block:"center"})'); await wait(500); await drag(330, 450, 80, 455, 250, 2500); log(n, 'print', p1, '->', await page()); shot(`${n}-print`);
  await use(two({ design, theme: LOOK[design] }), events, trackers);
}
// Every month at rest: nothing of the next one may show, and the head must be easy to read over its photograph.
await use(two({ design: 'wall', theme: 'light' }), events, trackers);
if (process.env.PART.endsWith('wall')) for (let i = 1; i <= 12; i++) { await drag(330, 520, 80, 525, 250); const got = await js(where); log(/left 0 too wide by 0 grid off by 0$/.test(got) ? 'ok ' : 'BAD', 'at rest', got); shot(`year-${String(i).padStart(2, '0')}`); }
}
if (/^days/.test(process.env.PART)) {
await pixels('632x1390', 245);
await use(two({ design: 'wall', theme: 'light' }), events, trackers); await awake();
for (const design of ['wall', 'matter', 'tiles'].filter((d) => process.env.PART.endsWith(d))) {
  const n = design; await use(two({ design, theme: LOOK[design] }), events, trackers); for (let i = 0; i < 6 && !(await js('!!document.querySelector(".day-track")')); i++) await tab('Day', 2500); await settle(900);
  await js('window.__ev=[];for(const t of ["pointerdown","pointerup","pointercancel"])addEventListener(t,(e)=>__ev.push(t.slice(7)+Math.round(e.clientX)+"@"+Math.round(e.timeStamp)),true);1');
  const at = `(()=>{const s=[...document.querySelectorAll('.day-side:not([inert])')],p=document.querySelector('.phone-page'),t=document.querySelector('.day-track').getBoundingClientRect().x;const d=new Date(2026,11,31);let day=null;for(let i=-20;i<40;i++){const e=new Date(2026,11,31+i);const h=s[0].querySelector('h2');if(h){if(h.textContent===e.toLocaleDateString('en-US',{weekday:'long'})+' '+e.getDate()+' '+e.toLocaleDateString('en-US',{month:'long'})){day=e.toDateString();break}continue}const name=e.toLocaleDateString('en-US',{weekday:'long'}),num=String(e.getDate()),txt=s[0].innerText.replace(/\\s+/g,' ').replace(/\\d+(:\\d+)? ?([AP]M)?/g,(m)=>/[:M]/.test(m)?'':m);if(txt.includes(name)&&new RegExp('(^|\\\\D)'+num+'(\\\\D|$)').test(txt.slice(0,160))&&txt.slice(0,260).includes(e.toLocaleDateString('en-US',{month:'long'}))){day=e.toDateString();break}}return [day,'pages on show',s.length,'left',p.scrollLeft,'too wide by',p.scrollWidth-p.clientWidth,'page off by',+(t.toFixed(2))].join(' ')})()`;
  const say = async (what, want) => { const got = await js(at); log(got.includes(want) && /pages on show 1 left 0 too wide by 0 page off by 0$/.test(got) ? 'ok ' : 'BAD', n, 'day', what, '|', got, '| want', want); };
  const Y = 700; await js('window.__long=[];new PerformanceObserver((l)=>{for(const e of l.getEntries())window.__long.push(Math.round(e.duration))}).observe({type:"longtask"});1');
  await say('start', 'Dec 31');
  await drag(330, Y, 80, Y + 5, 250); await say('a swipe on', 'Jan 01');
  await drag(80, Y, 330, Y + 5, 250); await say('a swipe back', 'Dec 31');
  await drag(80, Y, 330, Y + 5, 250); await say('another back', 'Dec 30');
  await drag(330, Y, 80, Y + 5, 250); await say('on again', 'Dec 31');
  await drag(300, Y, 262, Y + 5, 700); await say('a small slow pull', 'Dec 31');
  await drag(320, 450, 120, 560, 300); await say('slanted, over the middle', 'Jan 01');
  await drag(300, 620, 270, 400, 300); await say('mostly up', 'Jan 01'); await js('document.querySelector(".phone-page").scrollTo(0,0)'); await settle();
  await drag(340, 330, 60, 330, 60); await say('a flick across the top half', 'Jan 02');
  await js('window.__ev.splice(0);1'); await rush([[330, Y, 80, Y, 90], [330, Y, 80, Y, 90], [80, Y, 330, Y, 90]], 2500); await settle(); const got = await js('window.__ev.splice(0).join(" ")'), kept = [...got.matchAll(/down(\d+)@\d+ up(\d+)@/g)].reduce((m, [, x, y]) => m + (+y < +x ? 1 : -1), 0), taken = (got.match(/cancel/g) ?? []).length;
  log(n, 'rush reached the page as', got, taken ? `; Android took back ${taken} itself` : ''); const base = 2 + kept, J = (k) => `Jan ${String(k).padStart(2, '0')}`; await say('three in a rush', J(base));
  await touch([['DOWN', 330, Y], ['MOVE', 280, Y], ['MOVE', 200, Y], ['MOVE', 150, Y], ['CANCEL', 150, Y]]); await say('cut short by the phone', J(base));
  await touch([['DOWN', 330, Y], ['MOVE', 280, Y], ['MOVE', 200, Y]], 700); shot(`${n}-day-held`); await touch([['MOVE', 120, Y], ['UP', 120, Y]]); await settle(); await say('held, then let go', J(base + 1));
  await touch([['DOWN', 330, Y], ['MOVE', 250, Y], ['MOVE', 180, Y], ['MOVE', 320, Y], ['UP', 325, Y]]); await settle(); await say('pulled back', J(base + 1));
  await tap('.day-side:not([inert]) [aria-label="Next day"]'); await settle(900); await say('the arrow', J(base + 2)); shot(`${n}-day-after`);
  log(n, 'long tasks', await js('window.__long.join(" ")'));
  if (design === 'matter') { const read = () => js('document.querySelector(".day-side:not([inert]) .dial").getAttribute("aria-valuetext")'), r0 = await read(), k = await box('.day-side:not([inert]) .dial-knob'), d = await box('.day-side:not([inert]) .dial'); await drag(k.x + k.w / 2, k.y + k.h / 2, d.x + d.w / 2 + 10, d.y + 60 * d.w / 412, 500); log(n, 'the knob', r0, '->', await read()); await say('the knob leaves the day', J(base + 2)); }
}
}
// Hindi figures, and an event's icon clear of the number, whichever calendar leads.
if (process.env.PART === 'figures') {
await pixels('1264x2780', 490); await use(two({ design: 'wall', theme: 'light' }), events, trackers); await awake();
const plans = [...events, ...[4, 12, 20, 26].map((d, i) => ({ id: 'x' + d, title: ['Dentist', 'Book club', 'Site visit', 'Dinner with Asha'][i], date: `2027-01-${String(d).padStart(2, '0')}`, emoji: ['🦷', '📚', '💼', '🍽️'][i], color: '#8a6d3b', recurring: 'none', calendarType: 'gregorian' }))];
const clear = `(()=>{const g=document.querySelector('.grid-page:not([inert])');const out=[...g.querySelectorAll('.cell-icon')].map((e)=>{const c=e.closest('.cell'),m=c.querySelector('.cell-main').getBoundingClientRect(),i=e.getBoundingClientRect(),b=c.getBoundingClientRect();return {n:c.querySelector('.cell-main').textContent,under:+(i.top-m.bottom).toFixed(1),inside:i.left>=b.left-4&&i.right<=b.right+4&&i.bottom<=b.bottom}});return JSON.stringify(out)})()`;
const face = `(()=>{const e=document.querySelector('.grid-page:not([inert]) .cell-main');return e.textContent+' '+getComputedStyle(e).fontFamily.slice(0,60)+' loaded '+[...document.fonts].filter((f)=>f.status==='loaded'&&/Hindi/.test(f.family)).map((f)=>f.family).join('+')})()`;
for (const design of ['wall', 'matter', 'tiles']) for (const [name, main, cals] of [['panchang', 'panchang', ['panchang']], ['panchang-hijri', 'panchang', ['panchang', 'hijri']], ['hijri', 'hijri', ['hijri', 'gregorian']], ['english', 'gregorian', ['gregorian', 'hijri']], ['three', 'gregorian', ['gregorian', 'hijri', 'panchang']]]) {
  const n = `${design}-${name}`; await use(two({ design, theme: LOOK[design], primaryCalendar: main, enabledCalendars: cals }), plans, trackers);
  log(n, await js(face)); if (main === 'gregorian') await drag(330, 520, 80, 525);
  const got = JSON.parse(await js(clear)); log(got.every((x) => x.inside && x.under >= -7) || design === 'matter' ? 'ok ' : 'look', n, 'icons', JSON.stringify(got)); shot(`${n}-month`);
  if (/^panchang$|^hijri$/.test(name)) { await tab('Day', 2600); await wait(2500); log(n, 'opacity', await js('[...document.querySelectorAll(".phone-page, .turning.days, .day-track, .day-side")].map((e)=>getComputedStyle(e).opacity).join(" ")+" moving "+document.getAnimations().length')); shot(`${n}-day`); if (design === 'wall') { await wait(4000); shot(`${n}-day-later`); } }
  if (name === 'panchang' && design === 'wall') { await tab('Events'); await wait(800); shot(`${n}-events`); await use(two({ design, theme: LOOK[design], primaryCalendar: main, enabledCalendars: cals, monthView: 'week' }), plans, trackers); shot(`${n}-week`); }
}
}
if (process.env.PART === 'looks') {
await pixels('1264x2780', 490); await use(two({ design: 'wall', theme: 'light' }), events, trackers); await awake();
for (const design of ['wall', 'matter', 'tiles']) for (const theme of ['light', 'dark']) {
  const n = `${design}-${theme}`;
  await use(two({ design, theme }), events, trackers); shot(`${n}-month`);
  await drag(330, 520, 80, 525); shot(`${n}-january`);
  await drag(330, 520, 80, 525); await drag(330, 520, 80, 525); shot(`${n}-march`);
  await use(two({ design, theme }), events, trackers);
  await tab('Day', 2600); shot(`${n}-day`);
  await tab('Events'); await wait(800); shot(`${n}-events`);
  await js('[...document.querySelectorAll(".event-month")].find((e)=>/March/.test(e.textContent.slice(0,12))).scrollIntoView();document.querySelector(".phone-page").scrollBy(0,-110)'); await settle(); shot(`${n}-events-march`);
  await tab('Settings'); shot(`${n}-settings`);
  if (theme === LOOK[design]) {
    await tap('.phone-page button', 0, 100); await use(two({ design, theme, monthView: 'week' }), events, trackers); shot(`${n}-week`);
    await use(two({ design, theme }), events, trackers); await touch([['DOWN', 200, 520]], 900); shot(`${n}-card`); await touch([['UP', 200, 520]]);
    await use(two({ design, theme }), events, trackers); await tab('Settings'); await js('[...document.querySelectorAll(".phone-page button")].find((b)=>/^Design/.test(b.textContent)).click()'); await settle(2500); shot(`${n}-designs`);
  }
  await use(three({ design, theme }), events, trackers); await drag(330, 520, 80, 525); await drag(330, 520, 80, 525); await drag(330, 520, 80, 525); shot(`${n}-three`);
}
}
if (process.env.PART === 'clips') {
await pixels('948x2085', 367); await use(two({ design: 'wall', theme: 'light' }), events, trackers); await awake();
for (const design of ['matter', 'wall', 'tiles']) {
  await use(two({ design, theme: LOOK[design] }), events, trackers); await settle(2500);
  const r = await reel(design), dock = (n) => `.dock button[aria-label="${n}"]`;
  await r.hold(14); await r.swipe(345, 95, 560); await r.swipe(345, 95, 560); await r.swipe(75, 325, 560); await r.press('.grid-page:not([inert]) .grid-week:nth-of-type(3) .cell:nth-child(4)', 24);
  await r.press(dock('Day'), 46); await r.press(dock('Events'), 34); await r.press(dock('Settings'), 30); await r.press(dock('Month'), 26); await r.end();
}
}

// The three new designs: every screen as the phone draws it, months and days turned with real touches, and how long the page was busy.
if (/^new-/.test(process.env.PART)) {
const n = process.env.PART.slice(4), design = n;
await pixels('1264x2780', 490); await use(two({ design, theme: 'light', hijriSettings: { language: 'urdu' } }), events, trackers); await awake();
const S = (o) => two({ design, theme: 'light', hijriSettings: { language: 'urdu' }, ...o });
const month = `(()=>{const g=document.querySelector('.grid-page:not([inert])'),t=[...document.querySelectorAll('.big-title')].find((e)=>!e.closest('[inert]')),r=g?g.getBoundingClientRect():null,m=document.querySelector('.month-page');return [t?.textContent.trim(),'page at',r?+r.x.toFixed(1):'none','too wide by',m.scrollWidth-m.clientWidth,'too tall by',m.scrollHeight-m.clientHeight].join(' ')})()`;
const watch = 'window.__long=[];new PerformanceObserver((l)=>{for(const e of l.getEntries())window.__long.push(Math.round(e.duration))}).observe({type:"longtask"});1', slow = async () => 'busy ms ' + await js('JSON.stringify(window.__long.splice(0))');
await use(S(), events, trackers); await settle(1500); await js(watch); shot(`${n}-month`);
const say = async (what, want) => { const got = await js(month); log(got.includes(W(want)) ? 'ok ' : 'BAD', n, what, '|', got, '|', await slow()); };
await say('start', 'December');
await drag(330, 520, 80, 525, 250); await say('a swipe on', 'January'); shot(`${n}-january`);
await drag(80, 520, 330, 525, 250); await say('a swipe back', 'December');
await drag(300, 500, 262, 505, 700); await say('a small slow pull', 'December');
await drag(340, 500, 60, 500, 60); await say('a flick', 'January');
await touch([['DOWN', 330, 500], ['MOVE', 280, 500], ['MOVE', 200, 500]], 700); shot(`${n}-held`); await touch([['MOVE', 120, 500], ['UP', 120, 500]]); await settle(); await say('held, then let go', 'February');
await touch([['DOWN', 330, 500], ['MOVE', 250, 500], ['MOVE', 180, 500], ['MOVE', 320, 500], ['UP', 325, 500]]); await settle(); await say('pulled back', 'February');
await drag(330, 520, 80, 525, 250); await say('on to March', 'March'); shot(`${n}-march`);
// A date is tapped where it stands.
const find = (d) => `(()=>{const e=[...document.querySelectorAll('.grid-page:not([inert]) button[aria-label]')].find((b)=>b.getAttribute('aria-label').includes('${W('March')} ${d}'));if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`;
for (const d of [9, 25, 7]) { const b = await js(find(d)); if (!b) { log('BAD', n, 'no date', String(d)); continue; } await touch([['DOWN', b.x, b.y], ['UP', b.x, b.y]], 120); if (d === 7) shot(`${n}-tap-midway`); await settle(900); shot(`${n}-tap-${d}`); log(n, 'tapped', String(d), await slow()); }
await use(S(), events, trackers); await tab('Day', 2600); shot(`${n}-day`);
const day = () => js('document.querySelector(".day-side:not([inert])")?.textContent.replace(/\\s+/g," ").slice(0,70)');
const d0 = await day(); await js(watch); await drag(330, 700, 80, 705, 250); const d1 = await day(); log(d0 !== d1 ? 'ok ' : 'BAD', n, 'day on', d0, '->', d1, await slow()); shot(`${n}-day-next`);
await drag(80, 700, 330, 705, 250); log((await day()) === d0 ? 'ok ' : 'BAD', n, 'day back', await day(), await slow());
await touch([['DOWN', 330, 700], ['MOVE', 280, 700], ['MOVE', 200, 700]], 700); shot(`${n}-day-held`); await touch([['MOVE', 320, 700], ['UP', 325, 700]]); await settle();
await tab('Events'); await wait(800); shot(`${n}-events`);
await tab('Settings'); await wait(500); shot(`${n}-settings`);
await js('[...document.querySelectorAll(".phone-page button")].find((b)=>/^Design/.test(b.textContent)).click()'); await settle(2500); shot(`${n}-designs`);
await use(S(), events, trackers); await tap('.dock-add', 0, 1500); shot(`${n}-new-event`);
await use(S(), events, trackers); await js('(()=>{const t=[...document.querySelectorAll(".big-title")].find((e)=>!e.closest("[inert]"));t.click()})()'); await settle(900); shot(`${n}-pick`);
await use(S({ monthView: 'week' }), events, trackers); shot(`${n}-week`);
await use(S({ theme: 'dark' }), events, trackers); await settle(1500); shot(`${n}-dark-month`); await tab('Day', 2600); shot(`${n}-dark-day`);
await use(S({ primaryCalendar: 'hijri', enabledCalendars: ['hijri', 'gregorian'] }), events, trackers); await settle(900); shot(`${n}-hijri`);
await use(three({ design, theme: 'light', hijriSettings: { language: 'urdu' } }), events, trackers); await settle(900); shot(`${n}-three`);
log(n, 'pictures done');
}

// Play: a finger that rests and then pulls, what is heard, and the line at the top with the way back to today, in all six.
if (process.env.PART === 'play') {
const { send, sh } = await import('./phone.mjs');
await pixels('1264x2780', 490); const base = { hijriSettings: { language: 'urdu' } }, S = (design, o) => three({ design, theme: 'light', ...base, ...o });
await use(S('wall'), events, trackers); await awake();
const at = (type, x, y) => send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
const ears = `(()=>{const p=AudioBufferSourceNode.prototype,s=p.start;window.__snd=[];p.start=function(...a){window.__snd.push((this.loop?'loop ':'')+this.buffer.duration.toFixed(2)+' '+this.context.state);return s.apply(this,a)};return 1})()`;
const heard = () => js('JSON.stringify(window.__snd.splice(0))');
const title = () => js(`[...document.querySelectorAll('.big-title,.wall-title')].find((e)=>!e.closest('[inert]')).textContent.trim()`);
const left = `(()=>[...document.querySelectorAll('.cell, .grid-puck, .cell-moon')].filter((e)=>e.style.scale||e.style.rotate||e.style.filter).length+document.querySelectorAll('[data-led], .marble-note.led').length)()`;
const pull = async (x1, y, x2, name) => { await at('touchStart', x1, y); await wait(215); for (let i = 1; i <= 10; i++) { await at('touchMove', x1 + ((x2 - x1) * i) / 10, y + i); await wait(28); } if (name) shot(name); await at('touchEnd'); await wait(3200); await settle(400); };
const top = `(()=>{const w=innerWidth,bad=[];const l=[...document.querySelectorAll('.head-top > *, .tiles-place > *, .tiles-top > *, .matter-bar > *, .turns-bar > *')].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')&&!e.matches('.turns-bar'));const R=l.map((e)=>[e.className.toString().slice(0,18),e.getBoundingClientRect(),e]);for(const [n,r] of R)if(r.left<-1||r.right>w+1)bad.push(n+' off the page '+Math.round(r.left)+'-'+Math.round(r.right));for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i][1],b=R[j][1];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1.5&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>6)bad.push(R[i][0]+' over '+R[j][0])}for(const e of document.querySelectorAll('.big-title, .sky-place span, .dock b, .strip strong'))if(!e.closest('[inert]')&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow==='hidden')bad.push('cut: '+e.textContent.trim());return bad.join('; ')||'all clear'})()`;
const day = (d) => `(()=>{const e=[...document.querySelectorAll('.grid-page:not([inert]) button[aria-label]')].find((b)=>b.getAttribute('aria-label').split(/[ ,]+/).includes('${d}')&&b.offsetWidth<90);if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`;
for (const design of ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles']) {
  await use(S(design), events, trackers); await settle(1600); await js(ears);
  const t0 = await title(), b = await js(day(9)); if (!b) log('BAD', design, 'no 9th'); else { await at('touchStart', b.x, b.y); await wait(40); await at('touchEnd'); await wait(1500); await settle(600); }
  log(design, 'heard at a tap', await heard()); const line = await js(top); log(line === 'all clear' ? 'ok ' : 'BAD', design, 'top line', line); shot(`play-${design}-today`);
  const c = (await js(day(16))) ?? { x: 180, y: 520 }; await pull(c.x, c.y, c.x + (c.x < 200 ? 130 : -130), `play-${design}-pull`);
  const t1 = await title(), still = await js(left), card = await js('!!document.querySelector(".day-card")'); log(t1 === t0 && !still && !card ? 'ok ' : 'BAD', design, 'after a pull', t0, '->', t1, 'left over', still, card ? 'a day opened' : ''); log(design, 'heard at a pull', await heard()); shot(`play-${design}-after`);
  await drag(330, 520, 80, 525, 260, 1600); log((await title()) !== t0 ? 'ok ' : 'BAD', design, 'a swipe still turns', await title(), 'heard', await heard());
}
log('audio focus', sh('dumpsys audio | grep -A4 -i "focus stack" | head -8'));
// On silent, and with the switch off, nothing may sound.
await use(S('tiles'), events, trackers); await settle(900); await js(ears); const quiet = async (why) => { const b = await js(day(9)); await at('touchStart', b.x, b.y); await wait(40); await at('touchEnd'); await wait(1400); const h = await heard(); log(h === '[]' ? 'ok ' : 'BAD', why, h); };
sh('cmd audio set-ringer-mode SILENT || true'); log('ringer', sh('dumpsys audio | grep -i "ringer mode" | head -3 || true')); await wait(1200); await quiet('on silent'); sh('cmd audio set-ringer-mode NORMAL || true'); await wait(1200);
await use(S('tiles', { sounds: { on: false } }), events, trackers); await settle(900); await js(ears); await quiet('switched off');
await use(S('tiles'), events, trackers); await settle(900); await js(ears); { const b = await js(day(9)); await at('touchStart', b.x, b.y); await wait(40); await at('touchEnd'); await wait(1400); const h = await heard(); log(h !== '[]' ? 'ok ' : 'BAD', 'back on', h); }
await tab('Settings'); await js('[...document.querySelectorAll(".phone-page button")].find((b)=>/^Sound/.test(b.textContent)).click()'); await settle(1500); shot('play-sounds-page');
// A small phone, where the line at the top is at its tightest.
await pixels('1080x2220', 480);
for (const design of ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles']) { await use(S(design), events, trackers); await settle(900); const b = await js(day(9)); if (b) { await at('touchStart', b.x, b.y); await wait(40); await at('touchEnd'); await wait(1400); } const line = await js(top); log(line === 'all clear' ? 'ok ' : 'BAD', design, 'small phone', String(await js('innerWidth')), line); shot(`small-${design}`); }
}
close(); process.exit(0);
