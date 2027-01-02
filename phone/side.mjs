// Every page of one design with the phone on its side, light and dark, on a phone, a small phone and a tablet.
import { log, start, js, settle, awake, use, shot, tap, sh, wait, close, send, pixels } from './phone.mjs';
import { calendars, MAIL, iso } from './calendars.mjs';
import { two, events, trackers } from './samples.mjs';
import { readFileSync } from 'node:fs';
const quick = /board/.test(process.env.PART), [, design, kind = 'phone'] = process.env.PART.replace('soft16-', '').split('-'), LOOK = readFileSync(new URL('./reach.js', import.meta.url), 'utf8');
const google = { on: true, shown: [`${MAIL}|${MAIL}`, `${MAIL}|family@group.calendar.google.com`, 'yourname@company.com|work@group.calendar.google.com'], to: '' };
const set = (theme, o = {}) => two({ design, theme, gridLines: true, enabledCalendars: ['gregorian', 'hijri', 'panchang'], hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, sounds: { on: false }, ...o });
const mine = [...events, { id: 'w', title: 'Yoga', date: iso(0), time: '07:00', color: '#0f766e', recurring: 'weekly', calendarType: 'gregorian', alerts: [10] }];
const turn = async (r) => { sh(`settings put system accelerometer_rotation 0; settings put system user_rotation ${r}`); await wait(2500); await settle(700); };
const press = (sel, text) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).find((e)=>${text ? `(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(text)})` : 'true'});b?.click();return !!b})()`);
const back = async () => { await js('window.__closeTopLayer?.()'); await settle(350); };
const reach = async (n) => { const r = JSON.parse((await js(`(${LOOK})()`)) ?? '{"n":0,"bad":["no answer"],"small":[]}'); log(r.n && !r.bad.length ? 'ok ' : 'BAD', n, String(r.n), 'controls'); for (const b of r.bad.slice(0, 12)) log('    ', n, '-', b); };
/** The page that is open: whether it runs over the side, a picture of its top and one further down. */
async function look(n, scroll = '.phone-page, .event-form, .modal-overlay > *, .side-panel', more = 1) {
  await settle(450); log('at', n, String(await js(`[innerWidth,innerHeight,document.documentElement.scrollWidth].join()`)), String(await js(`[...document.querySelectorAll('.phone-page, .month-page, .event-form, .modal-overlay > *')].filter((e)=>e.scrollWidth>e.clientWidth+1&&e.getClientRects().length).map((e)=>e.className+' '+e.scrollWidth+'>'+e.clientWidth).join()`)));
  await reach(n); shot(n);
  for (let i = 1; i <= more; i++) { const went = await js(`(()=>{let d=0;for(const e of document.querySelectorAll(${JSON.stringify(scroll)})){if(e.closest('[inert]')||e.scrollHeight<e.clientHeight+20)continue;const a=e.scrollTop;e.scrollTop+=e.clientHeight*.82;d+=e.scrollTop-a}return d})()`); if (!went) break; await settle(300); shot(`${n}-${i}`); }
}
const tab = (n) => js(`(()=>{const b=[...document.querySelectorAll('.dock button, .top-bar nav button')].find((e)=>(e.getAttribute('aria-label')||e.textContent).trim()===${JSON.stringify(n)});b?.click();return !!b})()`).then(async (r) => { await settle(700); return r; });
const PAGES = { gregorian: 'Gregorian', look: 'look', design: 'design', fonts: 'fonts', place: 'place', holidays: 'holidays', alerts: 'alerts', sounds: 'sounds', google: 'google', save: 'Print or save', widgets: 'widgets' };
const settingsPage = async (p) => { await back(); await back(); await tab('Month'); await tab('Settings'); const ok = await js(`(()=>{const b=document.querySelector('.to-${p}')||[...document.querySelectorAll('.phone-page button')].find((e)=>(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(PAGES[p])}));b?.click();return !!b})()`); await settle(800); return ok; };
const fresh = async (theme, o) => { await use(set(theme, o), mine, trackers); await js(`localStorage.setItem('calendar-google',${JSON.stringify(JSON.stringify(google))})`); await send('Page.reload'); await wait(2500); await settle(900); };
try { calendars(); } catch (e) { log('no calendars', e.message.slice(0, 200)); }
await start(); await use(set('light'), mine, trackers); await awake();
if (kind === 'small') await pixels('1080x1920', 480); if (kind === 'tab') await pixels('1600x2560', 320);
if (kind === 'buttons') { sh('cmd overlay disable --user 0 com.android.internal.systemui.navbar.gestural; cmd overlay enable --user 0 com.android.internal.systemui.navbar.threebutton'); await wait(2500); }
await turn(1);
if (quick) {
  // The pages that matter most, in the order he looks at them, for a first look.
  await fresh('light'); await look('month', '.month-page', 0); await tab('Events'); await look('events', '', 0); await tab('Settings'); await look('settings', '', 0); await settingsPage('look'); await look('look', '', 0); await settingsPage('place'); await look('place', '', 0);
  await back(); await back(); await tab('Month'); await js("[...document.querySelectorAll('.dock-add')][0]?.click()"); await settle(700); await look('new', '', 0); await turn(0); await look('upright-new', '', 0); await back(); await settle(300); await look('upright-month', '', 0); await turn(1); await turn(3); await look('other-month', '', 0); await tab('Events'); await look('other-events', '', 0); await turn(1); await fresh('dark'); await look('dark-month', '', 0); close(); process.exit(0);
}
for (const theme of ['light', 'dark']) {
  await fresh(theme); const all = theme === 'light', p = (n) => `${theme}-${n}`; await tab('Month'); await look(p('month'), '.month-page');
  if (all) { await js("document.querySelectorAll('.month-page').forEach((e)=>{e.scrollTop=0})"); await press('.big-title, .wall-title, .spans button, .tide-title button, .poster-title button, .marble-title button'); await look(p('picker'), '.sheet', 0); await back(); await back(); }
  await tab('Day'); await look(p('day'), '.phone-page', all ? 2 : 1); await tab('Events'); await look(p('events')); await tab('Settings'); await look(p('settings'));
  for (const s of all ? Object.keys(PAGES) : ['look', 'place', 'alerts']) { if (await settingsPage(s)) await look(p(s)); else log('no page', s); }
  await back(); await back(); await tab('Month'); if (!(await press('.dock-add'))) { await tab('Events'); await press('.page-events button', 'dd event'); } await settle(700); await look(p('new'), '.event-form, .event-form form, .event-form *', all ? 3 : 1);
  // Half filled in, and the phone is turned both ways: nothing may be lost.
  if (all) {
    await js(`(()=>{const i=document.querySelector('.event-form .form-top input, .event-form input[type=text]');if(!i)return 0;Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,'Half written');i.dispatchEvent(new Event('input',{bubbles:true}));return 1})()`); await press('.repeat [role=radio]', 'Monthly');
    const kept = `[document.querySelector('.event-form .form-top input, .event-form input[type=text]')?.value,document.querySelector('.repeat [aria-checked=true]')?.textContent.trim()].join()`; log('wrote', await js(kept)); await turn(0); let k = await js(kept); log(k === 'Half written,Monthly' ? 'ok ' : 'BAD', 'upright keeps', k); shot('upright-new'); await turn(1); k = await js(kept); log(k === 'Half written,Monthly' ? 'ok ' : 'BAD', 'sideways keeps', k);
    for (const s of ['Day', 'Events', 'Settings']) { await back(); await back(); await tab(s); await turn(0); const on = await js(`document.querySelector('.dock [aria-current], .top-bar [aria-pressed=true]')?.getAttribute('aria-label')||document.querySelector('.top-bar [aria-pressed=true]')?.textContent.trim()`); log(on === s ? 'ok ' : 'BAD', 'upright still on', s, String(on)); if (s === 'Day') shot('upright-day'); await turn(1); }
    await fresh(theme, { monthView: 'week' }); await look(p('week'), '.month-page', 0);
  }
}
await turn(0); close(); process.exit(0);
