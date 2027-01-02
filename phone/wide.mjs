// The one wide scene of a phone or tablet on its side. wide-KIND: the month in all six designs. wide-KIND-DESIGN: every page of one.
import { log, start, js, settle, awake, use, shot, sh, wait, close, send, pixels } from './phone.mjs';
import { calendars, iso } from './calendars.mjs';
import { two, events, trackers } from './samples.mjs';
import { readFileSync } from 'node:fs';
const [, kind, only] = process.env.PART.replace('soft16-', '').split('-'), LOOK = readFileSync(new URL('./reach.js', import.meta.url), 'utf8'), ALL = ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles'];
const set = (design, theme, o = {}) => two({ design, theme, gridLines: true, moonRing: true, enabledCalendars: ['gregorian', 'hijri', 'panchang'], hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, weekdayColors: { default: '', friday: '#228b22', saturday: '', sunday: '#c0392b' }, sounds: { on: false }, ...o });
const mine = [...events, { id: 'w', title: 'Yoga', date: iso(0), time: '07:00', color: '#0f766e', recurring: 'weekly', calendarType: 'gregorian', alerts: [10] }, { id: 'd', title: 'Dentist', date: '2027-01-23', time: '16:30', color: '#5b3cc4', recurring: 'none', calendarType: 'gregorian' }, { id: 'i', title: 'Independence Day', date: '2027-08-15', holiday: true, color: '#c0392b', recurring: 'yearly', calendarType: 'gregorian' }, { id: 'p', title: 'Parent teacher meeting', date: '2027-01-21', time: '10:00', color: '#b45309', recurring: 'none', calendarType: 'gregorian' }, { id: 'q', title: 'Car service', date: '2027-01-20', time: '09:00', color: '#1d4ed8', recurring: 'none', calendarType: 'gregorian' }];
const turn = async (r) => { sh(`settings put system accelerometer_rotation 0; settings put system user_rotation ${r}`); await wait(2500); await settle(700); };
const press = (sel, text) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).find((e)=>${text ? `(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(text)})` : 'true'});b?.click();return !!b})()`);
const back = async () => { await js('window.__closeTopLayer?.()'); await settle(350); };
// Whether any two words of the month or of the day lie over one another, or run out of the screen or under what the phone lays over it.
const CLEAR = `(()=>{const s=document.querySelector('.vista');if(!s)return 'no scene';const W=innerWidth,H=innerHeight,css=getComputedStyle(document.documentElement),foot=parseFloat(css.getPropertyValue('--foot'))||0,cl=parseFloat(css.getPropertyValue('--cut-left'))||0,cr=parseFloat(css.getPropertyValue('--cut-right'))||0,out=[];
const ink=(e)=>{const r=document.createRange();r.selectNodeContents(e);const b=[...r.getClientRects()];if(!b.length)return null;return {l:Math.min(...b.map(x=>x.left)),r:Math.max(...b.map(x=>x.right)),t:Math.min(...b.map(x=>x.top)),b:Math.max(...b.map(x=>x.bottom)),n:e.textContent.slice(0,24)}};
const names=[...s.querySelectorAll('.wide-page:not([inert]) .wide-name')].map(ink).filter(Boolean);
let gap=99;for(const a of names)for(const b of names)if(a!==b&&a.l<=b.l&&Math.abs(a.t-b.t)<6)gap=Math.min(gap,b.l-a.r);if(gap<5)out.push('names '+gap.toFixed(1)+' apart');
for(const a of names){if(a.b>H-foot+1)out.push(a.n+' under the line at the foot '+(a.b-H+foot).toFixed(1));if(a.r>W-cr-2)out.push(a.n+' past the right '+(a.r-W+cr).toFixed(1))}
const subs=[...s.querySelectorAll('.wide-page:not([inert]) .wide-subs i, .wide-page:not([inert]) .wide-date b')].filter(e=>e.getClientRects().length).map(e=>{const b=e.getBoundingClientRect();return{l:b.left,r:b.right,t:b.top,b:b.bottom,n:e.textContent}});
for(const a of subs)for(const b of names)if(a.l<b.r&&b.l<a.r&&a.t+1.5<b.b&&b.t+1.5<a.b)out.push(a.n+' over '+b.n);
const day=[...s.querySelectorAll('.wide-title,.wide-others button,.wide-when,.wide-reads i,.wide-items button,.wide-sky span')].map(e=>{const b=e.getBoundingClientRect();return{l:b.left,r:b.right,t:b.top,b:b.bottom,n:e.textContent.slice(0,20)}}),aside=s.querySelector('.wide-day').getBoundingClientRect().right;
for(const a of day){if(a.r>aside+1)out.push(a.n+' out of the left side '+(a.r-aside).toFixed(1));if(a.l<cl)out.push(a.n+' under the camera')}
for(let i=0;i<day.length;i++)for(let j=i+1;j<day.length;j++){const a=day[i],b=day[j];if(a.l+1<b.r&&b.l+1<a.r&&a.t+4<b.b&&b.t+4<a.b)out.push(a.n+' over '+b.n)}
const seat=s.querySelector('.wide-seat'),thing=seat?.lastElementChild;if(thing){const a=seat.getBoundingClientRect(),b=thing.getBoundingClientRect();if(b.top<a.top-9||b.bottom>H+1||(b.bottom>H-Math.min(foot,10)&&!document.querySelector('.wide-halo')))out.push('the large thing '+[a.top,a.bottom,b.top,b.bottom].map(Math.round).join())}else out.push('no large thing');
return JSON.stringify([...new Set(out)].slice(0,14))+' least gap '+gap.toFixed(1)+' row '+s.querySelector('.wide-page').style.getPropertyValue('--row')+' seat '+Math.round(seat?.clientHeight)})()`;
const check = async (n) => { const r = String(await js(CLEAR)); log(r.startsWith('[]') ? 'ok ' : 'BAD', n, r); };
const reach = async (n) => { const r = JSON.parse((await js(`(${LOOK})()`)) ?? '{"n":0,"bad":["no answer"],"small":[]}'); log(r.n && !r.bad.length ? 'ok ' : 'BAD', n, String(r.n), 'controls'); for (const b of r.bad.slice(0, 12)) log('    ', n, '-', b); };
async function look(n, scroll = '', more = 0) {
  await settle(500); const over = String(await js(`[...document.querySelectorAll('.phone-page, .event-form, .modal-overlay > *, .wide-field')].filter((e)=>e.scrollWidth>e.clientWidth+1&&e.getClientRects().length).map((e)=>e.className+' '+e.scrollWidth+'>'+e.clientWidth).join()`)); if (over) log('BAD', n, 'runs over', over);
  await reach(n); shot(n);
  for (let i = 1; i <= more; i++) { const went = await js(`(()=>{let d=0;for(const e of document.querySelectorAll(${JSON.stringify(scroll)})){if(e.closest('[inert]')||e.scrollHeight<e.clientHeight+20)continue;const a=e.scrollTop;e.scrollTop+=e.clientHeight*.82;d+=e.scrollTop-a}return d})()`); if (!went) break; await settle(300); shot(`${n}-${i}`); }
}
const fresh = async (design, theme, o) => { await use(set(design, theme, o), mine, trackers); await send('Page.reload'); await wait(2200); await settle(900); };
try { calendars(); } catch (e) { log('no calendars', e.message.slice(0, 200)); }
await start(); await use(set('marble', 'light'), mine, trackers); await awake();
if (kind === 'small') await pixels('1080x1920', 480); if (kind === 'tab') await pixels('1600x2560', 320); if (kind === 'buttons') { sh('cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.threebutton'); await wait(2500); }
await turn(1);
if (!only) {
  for (const design of ALL) {
    await fresh(design, 'light'); await settle(900); await check(`${design}-light`); await look(`${design}-light`);
    await js(`document.querySelectorAll('.wide-page:not([inert]) .wide-cell')[25]?.click()`); await settle(900); await check(`${design}-chosen`); shot(`${design}-chosen`);
    for (let i = 0; i < 7; i++) { await press('.wide-bar .turn', 'Next month'); await settle(260); } await settle(6000); await check(`${design}-six`); shot(`${design}-six`);
    await fresh(design, 'dark'); await settle(900); shot(`${design}-dark`);
  }
  await turn(0); close(); process.exit(0);
}
const PAGES = { gregorian: 'Gregorian', look: 'look', design: 'design', fonts: 'fonts', place: 'place', holidays: 'holidays', alerts: 'alerts', sounds: 'sounds', google: 'google', save: 'Print or save', widgets: 'widgets' };
for (const theme of ['light', 'dark']) {
  const n = (x) => `${theme}-${x}`, scroll = '.phone-page, .event-form form, .event-form'; await fresh(only, theme); await look(n('month'), '.wide-field', 2); await js("document.querySelector('.wide-field').scrollTop=0");
  await press('.wide-title'); await settle(600); await look(n('picker')); await back();
  await press('.wide-when, .wide-leaf'); await settle(700); await look(n('day'), scroll, 2); await press('.wide-bar .word', 'Month'); await settle(400);
  await press('.wide-bar .word', 'Events'); await settle(700); await look(n('events'), scroll, 1); await press('.wide-bar .word', 'Settings'); await settle(700); await look(n('settings'), scroll, 2);
  for (const s of theme === 'light' ? Object.keys(PAGES) : ['look', 'place']) { await back(); await press('.wide-bar .word', 'Month'); await settle(300); await press('.wide-bar .word', 'Settings'); await settle(500); const ok = await js(`(()=>{const b=document.querySelector('.to-${s}')||[...document.querySelectorAll('.phone-page button')].find((e)=>(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(PAGES[s])}));b?.click();return !!b})()`); await settle(800); if (ok) await look(n(s), scroll, 0); else log('no page', s); }
  await back(); await back(); await press('.wide-bar .add'); await settle(800); await look(n('new'), scroll, 1);
  if (theme === 'light') {
    await js(`(()=>{const i=document.querySelector('.event-form .form-top input, .event-form input[type=text]');if(!i)return 0;Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,'Half written');i.dispatchEvent(new Event('input',{bubbles:true}));return 1})()`); await press('.repeat [role=radio]', 'Monthly');
    const kept = `[document.querySelector('.event-form .form-top input, .event-form input[type=text]')?.value,document.querySelector('.repeat [aria-checked=true]')?.textContent.trim()].join()`; await turn(0); let k = await js(kept); log(k === 'Half written,Monthly' ? 'ok ' : 'BAD', 'upright keeps', k); shot('upright-new'); await turn(1); k = await js(kept); log(k === 'Half written,Monthly' ? 'ok ' : 'BAD', 'sideways keeps', k); await back(); await back();
    await turn(0); await settle(600); shot('upright-month'); await turn(3); await settle(600); await check('other-way'); shot('other-way'); await turn(1);
  }
}
await turn(0); close(); process.exit(0);
