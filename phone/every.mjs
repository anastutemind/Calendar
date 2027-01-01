// Presses every choice on the pages that change the look, with a finger and not by script: what a finger does on top, such as
// giving a switch the focus, once slid the page away under the month.
import { log, start, js, settle, pixels, awake, use, shot, tap, sh, wait, close } from './phone.mjs';
import { two, events } from './samples.mjs';
const [, design, kind] = process.env.PART.split('-'), APP = 'com.anaskhan.celestialcalendar.debug';
const where = async () => JSON.parse(await js(`(()=>{const m=document.querySelector('.month-page'),q=(s)=>document.querySelector(s),s=q('.look-slot')?.getBoundingClientRect(),b=q('.look-body')?.getBoundingClientRect(),h=q('.looking .page-head')?.getBoundingClientRect();if(!s||!b)return '{}';const t=new DOMMatrix(getComputedStyle(m).transform),c=getComputedStyle(m).clipPath.match(/[\\d.]+px/g).map(parseFloat),p=m.parentElement.getBoundingClientRect(),top=p.top+t.f+c[0]*t.a,foot=p.top+t.f+(m.offsetHeight-(c.length>3?c[2]:c[0]))*t.a;const slid=[...document.querySelectorAll('.phone-app, .phone-stage, .phone-page, .settings, .month-page')].map((e)=>e.scrollTop+e.scrollLeft).concat(scrollY);return JSON.stringify({side:q('.look-body').scrollLeft,top,foot,seat:[s.top,s.bottom],options:b.top,end:b.bottom,head:h.top,screen:innerHeight,slid})})()`));
const good = (r) => r.seat && r.side === 0 && r.slid.every((v) => v === 0) && r.head >= -1 && r.top >= r.seat[0] - 1 && r.foot <= r.seat[1] + 1 && r.foot <= r.options && Math.abs(r.end - r.screen) < 3;
const controls = `[...document.querySelectorAll('.look-body :is(button, label.toggle, label.glass, input[type=range], select)')].filter((e)=>e.getClientRects().length&&!e.disabled)`;
const open = async (p) => { for (let i = 0; i < 3; i++) await js('window.__closeTopLayer?.()'); await settle(300); await tap('.dock button[aria-label="Settings"]', 0, 900); const r = await js(`(()=>{const b=document.querySelector('.to-${p}')||[...document.querySelectorAll('.phone-page button')].find((e)=>(e.getAttribute('aria-label')||e.textContent).includes('${p}'));b?.click();return b?1:0})()`); await settle(700); return r; };
async function every(name, p) {
  if (!(await open(p)) || !(await js('!!document.querySelector(".look-body")'))) { log('no such page', name); return; }
  const n = await js(`${controls}.length`); let bad = 0, done = 0; shot(name);
  for (let i = 0; i < n; i++) {
    const c = JSON.parse(await js(`(()=>{const e=${controls}[${i}];if(!e)return 'null';e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect(),b=document.querySelector('.look-body').getBoundingClientRect();return JSON.stringify({t:(e.getAttribute('aria-label')||e.textContent||e.type).trim().slice(0,40),x:r.x+r.width/2,y:r.y+Math.min(r.height/2,60),in:r.bottom>b.top&&r.top<b.bottom})})()`));
    if (!c || /photo|picture from|gallery|^choose a pic|upload|reset|remove/i.test(c.t)) continue;
    // What a finger reaches there is the choice itself, and nothing that lies over it.
    const top = await js(`(()=>{const e=${controls}[${i}],t=document.elementFromPoint(${c.x},${c.y});return !!t&&(e===t||e.contains(t)||t.contains(e))})()`);
    const dpr = await js('devicePixelRatio'); sh(`input tap ${Math.round(c.x * dpr)} ${Math.round(c.y * dpr)}`); await wait(120); const during = await where(); await settle(500);
    if (!(await js('!!document.querySelector(".look-body")'))) { await open(p); continue; }
    if (!/celestial/.test(sh('dumpsys window | grep mCurrentFocus || true'))) { sh('input keyevent 4'); await wait(900); }
    if (await js("!!document.querySelector('.modal-overlay')")) { await js('window.__closeTopLayer?.()'); await settle(400); }
    const r = await where(); done++; if (!top || !good(r) || !good(during)) { if (bad++ < 4) { log('BAD', name, c.t, top ? '' : 'covered', JSON.stringify(r)); shot(`${name}-bad${bad}`); } }
  }
  log(bad ? 'BAD' : 'ok ', name, 'pressed', String(done), 'of', String(n), 'bad', String(bad)); shot(`${name}-after`);
}
const set = (theme) => two({ design, theme, gridLines: true, moonRing: true, enabledCalendars: ['gregorian', 'hijri', 'panchang'], hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, sounds: { on: false } });
// Two days of this week that are over, with something on them.
const mine = [...events, { id: 'p1', title: 'Call Asha', date: new Date(Date.now() + 19800000 - 86400000).toISOString().slice(0, 10), color: '#2f5fb0', recurring: 'none', calendarType: 'gregorian' }];
if (kind === 'large') { sh('settings put system font_scale 1.3'); await wait(2500); }
await start(); await use(set('light'), mine, []); await awake(); if (kind === 'small') { await pixels('1080x2000', 480); await use(set('light'), mine, []); }
if (kind === 'switch') { await every(`${design}-look`, 'look'); close(); process.exit(0); }
await every(`${design}-light-look`, 'look'); for (const p of kind ? ['fonts'] : ['fonts', 'picture', 'Gregorian', 'Hijri', 'Panchang']) { await use(set('light'), mine, []); await every(`${design}-light-${p}`, p); }
await use(set('dark'), mine, []); await every(`${design}-dark-look`, 'look');
close(); process.exit(0);
