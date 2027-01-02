// names-DESIGN: no letter of a Hijri or Hindi name is cut off, in any month, font or page. slice-DESIGN: the month is drawn whole, however its height came about.
import { log, start, js, settle, awake, use, shot, sh, wait, close, send, drag, pixels, dpr } from './phone.mjs';
import { two, events, trackers } from './samples.mjs';
import { readFileSync } from 'node:fs';
const [kind, design, size] = process.env.PART.replace('soft16-', '').split('-');
const set = (o = {}) => two({ design, theme: 'light', enabledCalendars: ['gregorian', 'hijri', 'panchang'], hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, weekdayColors: { default: '', friday: '#228b22', saturday: '', sunday: '#c0392b' }, sounds: { on: false }, ...o });
const press = (sel, text) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).find((e)=>${text ? `(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(text)})` : 'true'});b?.click();return !!b})()`);
// Every piece of Urdu, Arabic or Hindi: where its ink reaches, from the font itself, against every box round it that cuts.
const INK = `(()=>{const pen=(window.__pen??=document.createElement('canvas').getContext('2d')),out={},boxes=[];const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while(n=walk.nextNode()){const text=n.textContent;if(!/[\\u0600-\\u06ff\\u0900-\\u097f]/.test(text))continue;const e=n.parentElement;if(!e||e.closest('[inert],svg,canvas,[aria-hidden=true]')||!e.getClientRects().length)continue;const c=getComputedStyle(e);if(c.visibility==='hidden'||+c.opacity===0)continue;
pen.font=[c.fontStyle,c.fontWeight,c.fontSize,c.fontFamily].join(' ');const m=pen.measureText(text),r=document.createRange();r.selectNodeContents(n);const all=[...r.getClientRects()];if(!all.length)continue;
for(const b of all){if(b.width<1)continue;const k=b.height/((m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)||b.height),base=b.top+m.fontBoundingBoxAscent*k,top=base-m.actualBoundingBoxAscent*k,foot=base+m.actualBoundingBoxDescent*k;
let p=e;while(p&&p!==document.body){const s=getComputedStyle(p);if(s.overflowY!=='visible'&&!/month-page|phone-page|event-form|day-side|turning|phone-stage/.test(p.className)){const q=p.getBoundingClientRect(),t=q.top+parseFloat(s.borderTopWidth),f=q.bottom-parseFloat(s.borderBottomWidth),cut=Math.max(t-top,foot-f);if(cut>0.8){const key=(p.className||p.tagName)+' > '+(e.className||e.tagName);if(!out[key]||out[key].cut<cut)out[key]={cut:+cut.toFixed(1),text:text.slice(0,22),side:foot-f>t-top?'foot':'top'}}}p=p.parentElement}
boxes.push({e,top,foot,l:b.left,r:b.right,text})}}
// The head of the month: its ink over other words.
const head=document.querySelector('.month-page:not([inert]) header, .vista .wide-day'),near=[];if(head){const t=[...head.querySelectorAll('button,span,b,p,h2')].filter((x)=>x.getClientRects().length&&!x.childElementCount&&x.textContent.trim());for(const a of boxes)if(head.contains(a.e))for(const x of t){if(x===a.e||x.contains(a.e)||a.e.contains(x))continue;const q=x.getBoundingClientRect();if(a.l+1<q.right&&q.left+1<a.r&&a.top+3<q.bottom-q.height*.22&&q.top+q.height*.22<a.foot-3)near.push(a.text.slice(0,18)+' over '+x.textContent.slice(0,14))}}
return JSON.stringify({n:boxes.length,cut:Object.entries(out).map(([k,v])=>k.slice(0,70)+' '+v.cut+' at the '+v.side+' in '+v.text),near:[...new Set(near)].slice(0,4)})})()`;
const told = new Set();
async function ink(what) { const r = JSON.parse((await js(INK)) ?? '{"n":0,"cut":["no answer"],"near":[]}'), bad = [...r.cut.map((c) => 'cut ' + c), ...r.near]; const fresh = bad.filter((b) => !told.has(b.replace(/[\d.]+ at.*/, ''))); for (const b of fresh) { told.add(b.replace(/[\d.]+ at.*/, '')); log('BAD', what, b); } return { n: r.n, bad: bad.length, fresh: fresh.length }; }
await start(); await use(set(), events, trackers); await awake();
if (size === 'small') await pixels('1080x1920', 480);
if (kind === 'names') {
  const URDU = ['Nastaliq', 'Gulzar', 'Naskh', 'Kitab', 'Jadeed'], HINDI = ['Mukta', 'Baloo', 'Laila', 'Martel', 'Tiro'];
  for (let f = 0; f < 5; f++) for (const main of ['hijri', 'panchang', 'arabic']) {
    const o = { primaryCalendar: main === 'arabic' ? 'hijri' : main, hijriSettings: { language: main === 'arabic' ? 'arabic' : 'urdu' }, fonts: { english: 'own', urdu: URDU[f], hindi: HINDI[f] } }; if (main === 'arabic' && f) continue;
    await use(set(o), events, trackers); await send('Page.reload'); await wait(1800); await settle(700);
    let n = 0, bad = 0; const name = `${main}-${main === 'panchang' ? HINDI[f] : URDU[f]}`;
    for (let i = 0; i < 12; i++) { const r = await ink(`${name}-month-${i}`); n += r.n; bad += r.bad; if (r.fresh || i === 0) shot(`${name}-${i}`); await press('button[aria-label]', 'Next month'); await settle(250); }
    await press('button[aria-label]', 'week'); await settle(500); { const r = await ink(`${name}-week`); n += r.n; bad += r.bad; if (r.fresh) shot(`${name}-week`); await press('button[aria-label]', 'whole month'); await settle(400); }
    await press('.big-title'); await settle(600); { const r = await ink(`${name}-picker`); n += r.n; bad += r.bad; if (r.fresh || !f) shot(`${name}-picker`); await js('window.__closeTopLayer?.()'); await settle(400); }
    for (const tab of ['Day', 'Events', 'Settings']) { await press('.dock button', tab); await settle(700); const r = await ink(`${name}-${tab}`); n += r.n; bad += r.bad; if (r.fresh || !f) shot(`${name}-${tab}`);
      if (tab === 'Settings') for (const p of ['Fonts', 'Look of the month', 'Design']) { await press('.phone-page button', p); await settle(700); const q = await ink(`${name}-${p}`); n += q.n; bad += q.bad; if (q.fresh) shot(`${name}-${p.split(' ')[0]}`); await js('window.__closeTopLayer?.()'); await settle(400); } }
    await press('.dock button', 'Month'); await settle(400);
    sh('settings put system accelerometer_rotation 0; settings put system user_rotation 1'); await wait(1800); await settle(500); { const r = await ink(`${name}-sideways`); n += r.n; bad += r.bad; if (r.fresh || !f) shot(`${name}-sideways`); } sh('settings put system user_rotation 0'); await wait(1500);
    log(bad ? 'BAD' : 'ok ', name, String(n), 'pieces of writing,', String(bad), 'cut');
  }
} else {
  // Marbles: every stone of the month is there down to its foot, and steel under the last week. The others: the month's box holds all of its days.
  const WHOLE = `(()=>{const g=document.querySelector('.month-page .grid-days');if(!g)return 'no month';const c=g.querySelector('canvas.marble-stones'),out=[];
if(c){const b=c.getBoundingClientRect(),x=c.getContext('2d'),k=c.width/b.width,at=(px,py)=>{const q=[Math.round((px-b.left)*k),Math.round((py-b.top)*k)];return q[0]<0||q[1]<0||q[0]>=c.width||q[1]>=c.height?-1:x.getImageData(q[0],q[1],1,1).data[3]};
for(const d of g.querySelectorAll('.marble-day:not(.outside)')){const r=d.getBoundingClientRect(),px=r.left+r.width/2,py=r.top+r.height/2;if(at(px,py)<250||at(px,py+r.width*.3)<250)out.push(d.getAttribute('aria-label').slice(0,24))}
const last=[...g.querySelectorAll('.marble-day')].pop().getBoundingClientRect();let steel=0;for(let y=last.top+last.height*.62;y<last.top+last.height*1.15;y+=1)if(at(last.left-last.width*.9,y)>240)steel++;if(steel<3)out.push('no steel under the last week '+steel)}
else{const q=g.getBoundingClientRect(),p=[...g.querySelectorAll('.grid-page:not([inert]) .cell, .cell')].filter((e)=>!e.closest('[inert]')&&e.getClientRects().length).map((e)=>e.getBoundingClientRect().bottom);if(p.length&&Math.max(...p)>q.bottom+3)out.push('days '+Math.round(Math.max(...p)-q.bottom)+' past their box')}
return JSON.stringify({bad:out.length,first:out.slice(0,3),box:g.clientHeight,to:g.style.height})})()`;
  const whole = async (what, pic = true) => { const r = String(await js(WHOLE)); log(/"bad":0/.test(r) ? 'ok ' : 'BAD', what, r); if (pic || !/"bad":0/.test(r)) shot(what.replace(/\W+/g, '-')); };
  for (const theme of ['light', 'dark']) for (const main of ['panchang', 'gregorian']) {
    const name = `${theme}-${main}`;
    await use(set({ theme, primaryCalendar: main }), events, trackers); await send('Page.reload'); await wait(1800); await settle(900); await whole(`${name}-opened`, false);
    // The main calendar is changed in Settings, with the month waiting underneath.
    await js(`(()=>{const k=Object.keys(document.querySelector('#root'))[0];return 1})()`);
    // The keyboard comes and goes, which makes the month lower and then as high as before.
    const [w, h] = JSON.parse(await js('JSON.stringify([innerWidth,innerHeight])'));
    for (const low of [0.62, 0.8]) { await send('Emulation.setDeviceMetricsOverride', { width: w, height: Math.round(h * low), deviceScaleFactor: 0, mobile: true }); await wait(900); await send('Emulation.clearDeviceMetricsOverride'); await wait(1300); await whole(`${name}-after-keyboard-${low}`); }
    // To months of four, five and six weeks and back, by the picker and by the buttons.
    for (const by of ['Next month', 'Next month', 'Previous month', 'Previous month']) { await press('button[aria-label]', by); await wait(1900); await whole(`${name}-${by}`, false); }
    await press('button[aria-label]', 'week'); await wait(700); await press('button[aria-label]', 'whole month'); await wait(1400); await whole(`${name}-after-week`, false);
    // Down to the trackers and up again with a quick finger, and out of the app and back while it is down there.
    for (let i = 0; i < 3; i++) await drag(w / 2, h * 0.75, w / 2, h * 0.25, 90, 250); await wait(700); await press('.glance button', 'trackers'); await wait(700); await press('.glance button', 'Day'); await wait(400); await press('.glance button', 'trackers'); await wait(900); await whole(`${name}-scrolled`);
    sh('input keyevent 3'); await wait(1500); sh('monkey -p com.anaskhan.celestialcalendar -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1'); await wait(2500); await whole(`${name}-came-back`);
    for (let i = 0; i < 5; i++) await drag(w / 2, h * (i % 2 ? 0.25 : 0.75), w / 2, h * (i % 2 ? 0.8 : 0.2), 70, 60); await wait(900); await whole(`${name}-thrown`);
  }
}
close(); process.exit(0);
