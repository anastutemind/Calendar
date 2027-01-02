// Whether a finger reaches every control: on each page of one design, and on New event pressed for real, one after the other.
import { log, start, js, settle, pixels, awake, use, shot, tap, sh, wait, close, send, box } from './phone.mjs';
import { calendars, MAIL, iso } from './calendars.mjs';
import { two, events, trackers } from './samples.mjs';
import { readFileSync } from 'node:fs';
const [, design, kind] = process.env.PART.replace('soft16-', '').split('-'), LOOK = readFileSync(new URL('./reach.js', import.meta.url), 'utf8');
const check = (ok, ...w) => log(ok ? 'ok ' : 'BAD', ...w);
const reach = async (n) => { await settle(350); const r = JSON.parse((await js(`(${LOOK})()`)) ?? '{"n":0,"bad":["no answer"],"small":[]}'); check(r.n && !r.bad.length, n, String(r.n), 'controls'); for (const b of r.bad) log('    ', n, '-', b); for (const b of r.small) log('   small', n, '-', b); if (r.bad.length) shot(`bad-${n}`); return r; };
const press = (sel, text, last) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})]${last ? '.reverse()' : ''}.filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).find((e)=>${text ? `(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(text)})` : 'true'});b?.click();return !!b})()`);
const back = async () => { await js('window.__closeTopLayer?.()'); await settle(350); };
const tab = (n) => tap(`.dock button[aria-label="${n}"]`, 0, 900);
const google = { on: true, shown: [`${MAIL}|${MAIL}`, `${MAIL}|family@group.calendar.google.com`, 'yourname@company.com|work@group.calendar.google.com'], to: '' };
const set = (theme, o = {}) => two({ design, theme, gridLines: true, enabledCalendars: ['gregorian', 'hijri', 'panchang'], hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, sounds: { on: false }, ...o });
const mine = [...events, { id: 'w', title: 'Yoga', date: iso(0), time: '07:00', color: '#0f766e', recurring: 'weekly', calendarType: 'gregorian', alerts: [10] }];
const fresh = async (theme, o, sync) => { await js(sync ? `localStorage.setItem('g',${JSON.stringify(JSON.stringify(google))})` : '1'); await use(set(theme, o), mine, trackers); if (sync) { await js(`localStorage.setItem('calendar-google',${JSON.stringify(JSON.stringify(google))})`); await send('Page.reload'); await wait(2500); await settle(900); } };
const fill = (sel, v) => js(`(()=>{const i=document.querySelector(${JSON.stringify(sel)});if(!i)return 0;Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,${JSON.stringify(v)});i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));return 1})()`);
const open = async () => { await back(); await back(); if (design === 'wall') { await tab('Events'); await press('.page-events button', 'dd event'); } else await tap('.dock-add', 0, 900); await settle(500); if (!(await js('!!document.querySelector(".event-form")'))) { await press('button', 'Add'); await settle(700); } return js('!!document.querySelector(".event-form")'); };

/** A finger on the middle of the words of each choice, and whether the choice took it. */
async function fingers(n) {
  const list = `[...document.querySelectorAll('.event-form :is([role=radio], [aria-pressed], label.toggle, .face-step, .week-pick > button, [aria-expanded])')].filter((e)=>e.getClientRects().length)`;
  const names = JSON.parse(await js(`JSON.stringify(${list}.map((e)=>(e.getAttribute('aria-label')||e.innerText).trim().replace(/\\s+/g,' ')))`)); let bad = 0, done = 0;
  for (const name of names) {
    const one = `${list}.find((e)=>(e.getAttribute('aria-label')||e.innerText).trim().replace(/\\s+/g,' ')===${JSON.stringify(name)})`;
    const state = `(()=>{const e=${one};if(!e)return 'gone '+document.querySelector('.when-field input, input[type=date]')?.value;const r=e.closest('[role=radiogroup]');return [e.getAttribute('aria-checked'),e.getAttribute('aria-pressed'),e.getAttribute('aria-expanded'),e.control?.checked,document.querySelector('input[type=date]')?.value].join()})()`;
    const p = JSON.parse((await js(`(()=>{const e=${one};if(!e)return 'null';e.scrollIntoView({block:'center'});const w=document.createTreeWalker(e,4);let b=e.getBoundingClientRect();while(w.nextNode())if(w.currentNode.data.trim()){const q=document.createRange();q.selectNodeContents(w.currentNode);const c=q.getBoundingClientRect();if(c.width>3){b=c;break}}return JSON.stringify({x:b.left+b.width/2,y:b.top+b.height/2})})()`)) ?? 'null'); if (!p) continue;
    await settle(150); const a = await js(state), already = /^true/.test(a) && (await js(`${one}.getAttribute('role')==='radio'`)) || (/^,true/.test(a) && (await js(`!!${one}.closest('.week-pick')`)));
    const dpr = await js('devicePixelRatio'); sh(`input tap ${Math.round(p.x * dpr)} ${Math.round(p.y * dpr)}`); await wait(450); await settle(150); const b = await js(state); done++;
    if (!already && a === b) { bad++; log('BAD', n, 'nothing happened at', `"${name}"`, a); }
  }
  check(!bad, n, 'pressed with a finger', String(done), 'did nothing', String(bad));
}
/** An event that comes back, made by a finger alone, in each way. */
async function repeats(n) {
  for (const [label, kept] of [['Weekly', 'weekly'], ['Monthly', 'monthly'], ['Yearly', 'yearly']]) {
    await js("localStorage.setItem('calendar-events','[]')"); await send('Page.reload'); await wait(1800); await settle(700); if (!(await open())) { log('BAD', n, 'New event did not open'); return; }
    await fill('.event-form .form-top input', `Test ${label}`); const b = JSON.parse(await js(`(()=>{const e=[...document.querySelectorAll('.repeat [role=radio]')].find((x)=>x.textContent.trim()===${JSON.stringify(label)});e.scrollIntoView({block:'center'});const q=document.createRange();q.selectNodeContents(e);const c=q.getBoundingClientRect();return JSON.stringify({x:c.left+c.width/2,y:c.top+c.height/2})})()`));
    await settle(300); const dpr = await js('devicePixelRatio'); sh(`input tap ${Math.round(b.x * dpr)} ${Math.round(b.y * dpr)}`); await wait(500); await settle(300); if (label === 'Weekly') shot(`${n}-weekly`);
    await tap('.event-form .form-save', 0, 900); const got = await js("JSON.parse(localStorage.getItem('calendar-events')||'[]').map((e)=>e.title+' '+e.recurring).join()"); check(got === `Test ${label} ${kept}`, n, 'saved', got);
  }
}
async function form(theme) {
  await fresh(theme, {}, true); if (!(await open())) { log('BAD no form'); return; } await reach(`${theme}-new`); await js("[...document.querySelectorAll('.modal-overlay, .modal-overlay *')].forEach((e)=>{if(e.scrollTop)e.scrollTop=0})"); await settle(300); shot(`${theme}-new`);
  await press('.repeat [role=radio]', 'Yearly'); await fill('.event-form input[type=time]', '10:30'); await settle(300); await press('.lead-choices button'); await press('.icon-row button', 'Icon'); await press('.swatches button', 'Mix'); await settle(500); await reach(`${theme}-new-full`);
  await js("document.querySelector('.repeat')?.scrollIntoView({block:'center'})"); await settle(300); shot(`${theme}-new-repeat`);
  await open(); await fingers(`${theme}-new`); await open(); await press('.repeat [role=radio]', 'Yearly'); await fill('.event-form input[type=time]', '10:30'); await settle(300); await press('.lead-choices button'); await settle(300); await fingers(`${theme}-new-full`);
  await back(); await back(); await tab('Day'); const seen = await press('.page-day button', 'Yoga', true); await settle(700); if (await js('!!document.querySelector(".event-form")')) await reach(`${theme}-change`); else log('BAD', theme, 'Change event did not open', String(seen));
  await repeats(theme);
}
const PAGES = ['design', 'fonts', 'sounds', 'gregorian', 'hijri', 'panchang', 'look', 'picture', 'place', 'holidays', 'alerts', 'google', 'save', 'widgets'], TITLES = { picture: 'Picture above', gregorian: 'Gregorian', hijri: 'Hijri', panchang: 'Panchang', save: 'Print or save' };
async function pages(theme) {
  await fresh(theme, {}, true); await tab('Month'); await reach(`${theme}-month`);
  await press('.big-title, .wall-title, .spans button, .tide-title button, .poster-title button'); await settle(700); await reach(`${theme}-picker`); await press('.year-open'); await reach(`${theme}-years`); await back(); await back();
  const c = await box('.cell.today, .cell[aria-current], .tide-day[aria-current], .marble-day[aria-current], .grid-page:not([inert]) button[aria-current="date"]'); if (c) { const d = await js('devicePixelRatio'), at = [c.x + c.w / 2, c.y + c.h / 2].map((v) => Math.round(v * d)).join(' '); sh(`input swipe ${at} ${at} 900`); await settle(700); await reach(`${theme}-held`); await back(); }
  await press('button', 'My trackers'); await settle(400); await press('button', 'Add a tracker'); await settle(500); await reach(`${theme}-tracker`); await back(); await back();
  await tab('Day'); await reach(`${theme}-day`); await tab('Events'); await reach(`${theme}-events`); await tab('Settings'); await reach(`${theme}-settings`);
  for (const p of PAGES) {
    await back(); await back(); await tab('Month'); await tab('Settings');
    const ok = await js(`(()=>{const b=document.querySelector('.to-${p}')||[...document.querySelectorAll('.phone-page button')].find((e)=>(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(TITLES[p] ?? p)}));b?.click();return !!b})()`); await settle(900); if (!ok) { log('no page', p); continue; }
    await reach(`${theme}-${p}`); if (p === 'look' || p === 'gregorian') await reach(`${theme}-${p}-again`);
  }
  await back(); await fresh(theme, { monthView: 'week' }); await reach(`${theme}-week`); await fresh(theme, { primaryCalendar: 'hijri', cellShape: 'tall', dayTimes: true }); await reach(`${theme}-hijri-tall`);
}
try { calendars(); } catch (e) { log('no calendars', e.message.slice(0, 200)); }
if (kind === 'large') { sh('settings put system font_scale 1.3'); await wait(3000); }
await start(); await use(set('light'), mine, trackers); await awake();
if (kind === 'small') await pixels('1080x2000', 480); if (kind === 'tiny') await pixels('720x1280', 360);
await form('light'); await pages('light');
if (kind !== 'tiny') { await form('dark'); await pages('dark'); }
close(); process.exit(0);
