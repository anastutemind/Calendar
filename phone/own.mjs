// own-DESIGN: with one calendar on, everything a person reads is that calendar's. No Gregorian month, year or weekday, and no letter cut off.
import { log, start, js, settle, awake, use, shot, sh, wait, close, send, pixels } from './phone.mjs';
import { two, events, trackers } from './samples.mjs';
import { ink } from './ink.mjs';
const [, design, mode] = process.env.PART.replace('soft16-', '').split('-'), theme = mode === 'dark' ? 'dark' : 'light', quick = mode === 'quick';
const press = (sel, text) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).find((e)=>${text ? `(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(text)})` : 'true'});b?.click();return !!b})()`);
const set = (c, language, o = {}) => two({ design, theme, primaryCalendar: c, enabledCalendars: [c], hijriSettings: { language: c === 'hijri' ? language : 'urdu' }, panchangSettings: { language: c === 'panchang' ? language : 'hindi' }, weekdayColors: { default: '', friday: '#228b22', saturday: '', sunday: '#c0392b' }, sounds: { on: false }, ...o });
const SCAN = (pure) => `(()=>{const out=new Set(),m=/\\b(January|February|March|April|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)\\b|\\b202[5-9]\\b|\\bMay \\d|\\d May\\b/,w=/\\b(Mon|Tues?|Wed(nes)?|Thur?s?|Fri|Sat(ur)?|Sun)(day)?\\b/;
const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;while(n=walk.nextNode()){const e=n.nodeType===1?n:n.parentElement;if(!e||!e.getClientRects().length||e.closest('[inert],script,style'))continue;const t=n.nodeType===1?(n.getAttribute('aria-label')||''):n.textContent;if(!t.trim()||/Good Friday|Sun is down|Sun (rises|sets|\\d)/.test(t)||/^(Sun|Moon)$/.test(t.trim())&&!e.closest('header'))continue;if(m.test(t)||(${pure}&&w.test(t)))out.add((n.nodeType===1?'label ':'')+(e.className&&e.className.baseVal===undefined?String(e.className).split(' ')[0]:e.tagName)+': '+t.trim().slice(0,70))}
return JSON.stringify([...out].slice(0,14))})()`;
let all = 0;
async function look(name, pure = true, pic = true) { await settle(600); const r = await ink(name); if (pure !== null) for (const t of JSON.parse((await js(SCAN(pure))) ?? '[]')) { all++; log('BAD', name, 'reads', t); } log(r.bad ? 'BAD' : 'ok ', name, r.n, 'pieces', r.bad, 'cut'); if (pic || r.fresh) shot(name); }
const down = async (sel, by) => { await js(`(()=>{const e=[...document.querySelectorAll('${sel}')].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).pop();if(e)e.scrollTop=${by}})()`); await wait(400); };
const back = async () => { await js('window.__closeTopLayer?.()'); await wait(500); };
await start(); await use(set('hijri', 'urdu'), events, trackers); await awake(); if (mode === 'small') await pixels('1080x1920', 480);
// A calendar that is switched off keeps its own figures in Settings, in every font.
await use(set('gregorian', 'english'), events, trackers); await send('Page.reload'); await wait(1800); await press('.dock button', 'Settings'); await look('hidden-Settings', null);
log(/[\u06f0-\u06f9]/.test(String(await js(`(document.querySelector('.cal-item.hijri')?.textContent||'')+(document.querySelector('.cal-item.hijri canvas')?'۲':'')`))) ? 'ok ' : 'BAD', 'the hidden Hijri figure is Urdu');
if (!quick) for (const [u, h] of [['Gulzar', 'Baloo'], ['Naskh', 'Laila'], ['Kitab', 'Martel'], ['Jadeed', 'Tiro']]) { await use(set('gregorian', 'english', { fonts: { english: 'own', urdu: u, hindi: h } }), events, trackers); await send('Page.reload'); await wait(1500); await press('.dock button', 'Settings'); await look(`hidden-${u}-${h}`, null); }
for (const [c, l] of quick ? [['panchang', 'hindi'], ['hijri', 'urdu']] : [['panchang', 'hindi'], ['hijri', 'urdu'], ['hijri', 'english'], ['panchang', 'english']]) {
  const n = `${c}-${l}`, pure = l !== 'english';
  await use(set(c, l), events, trackers); await send('Page.reload'); await wait(1800);
  await look(`${n}-month`, pure); await down('.month-page', 900); await look(`${n}-month-down`, pure); await press('.glance button', 'trackers'); await wait(500); await down('.month-page', 900); await look(`${n}-trackers`, pure); await down('.month-page', 0);
  await press('button[aria-label]', 'week'); await look(`${n}-week`, pure); await press('button[aria-label]', 'whole month'); await wait(500);
  await press('.big-title, .wall-title'); await look(`${n}-picker`, pure, !quick); await back();
  await press('.dock button', 'Day'); await look(`${n}-day`, pure); await down('.phone-page', 620); await look(`${n}-day-1`, pure); await down('.phone-page', 1400); await look(`${n}-day-2`, pure); await down('.phone-page', 9999); await look(`${n}-day-3`, pure);
  await press('.dock button', 'Events'); await look(`${n}-events`, pure); await down('.phone-page', 700); await look(`${n}-events-1`, pure); await down('.phone-page', 9999); await look(`${n}-events-2`, pure);
  await press('.dock button', 'Add an event'); await look(`${n}-new`, pure); await down('.event-form', 500); await look(`${n}-new-1`, pure); await down('.event-form', 0);
  await press('.event-form button', 'Choose the date') || await press('.when-field button, .event-form .when button'); await look(`${n}-date`, pure); await back(); await back(); await back();
  await press('.dock button', 'Settings'); await look(`${n}-settings`, pure, !quick);
  for (const p of ['My holidays', 'Event alerts', 'Widgets', 'Print']) { if (!(await press('.phone-page button', p))) continue; await wait(600); await look(`${n}-${p.split(' ').pop()}`, pure); await back(); await wait(300); }
  await press('.dock button', 'Month'); await wait(400);
  sh('settings put system accelerometer_rotation 0; settings put system user_rotation 1'); await wait(1800); await look(`${n}-sideways`, pure); await press('.wide-bar button', 'Day'); await look(`${n}-sideways-day`, pure, !quick); sh('settings put system user_rotation 0'); await wait(1500);
}
log('all', String(all), 'Gregorian readings');
close(); process.exit(0);
