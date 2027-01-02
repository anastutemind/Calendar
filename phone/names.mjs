// names-DESIGN: no letter of a Hijri or Hindi name is cut off, in any month, font or page. slice-DESIGN: the month is drawn whole, however its height came about.
import { log, start, js, settle, awake, use, shot, sh, wait, close, send, drag, pixels, dpr, tap } from './phone.mjs';
import { two, events, trackers } from './samples.mjs';
import { readFileSync } from 'node:fs';
const [kind, design, size] = process.env.PART.replace('soft16-', '').split('-');
const set = (o = {}) => two({ design, theme: 'light', ...(kind === 'slice' && { firstDayOfWeek: 0 }), enabledCalendars: ['gregorian', 'hijri', 'panchang'], hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, weekdayColors: { default: '', friday: '#228b22', saturday: '', sunday: '#c0392b' }, sounds: { on: false }, ...o });
const press = (sel, text) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).find((e)=>${text ? `(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(text)})` : 'true'});b?.click();return !!b})()`);
import { ink } from './ink.mjs';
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
  // The phone's own keyboard comes up for a tracker's name and goes again, with the month waiting underneath.
  const keyboard = async (name) => {
    sh('settings put secure show_ime_with_hard_keyboard 1'); await wait(500);
    for (const end of ['Save', 'Close']) {
      await press('.dock button', 'Month'); await wait(500); await press('.glance button', 'trackers'); await wait(700); await press('button', 'Add a tracker'); await wait(900);
      const before = await js('innerHeight'); await tap('input.field', 0, 3500); sh('input text Trip'); await wait(1200); const low = await js('innerHeight'); shot(`${name}-writing-${end}`); await whole(`${name}-while-writing-${end}`, false);
      if (end === 'Save') { await js("[...document.querySelectorAll('button[type=submit]')].filter((e)=>e.getClientRects().length).pop()?.click()"); } else { sh('input keyevent 4'); await wait(900); await press('button[aria-label]', 'Close'); }
      await wait(2500); log('window', String(before), String(low), String(await js('innerHeight'))); await whole(`${name}-written-${end}`);
      await js("document.querySelector('.month-page').scrollTop=400"); await wait(700); shot(`${name}-written-down-${end}`); await js("document.querySelector('.month-page').scrollTop=0");
    }
  };
  if (size === 'kbd') for (const main of ['panchang', 'gregorian']) { await use(set({ primaryCalendar: main, enabledCalendars: [main] }), events, trackers); await send('Page.reload'); await wait(2500); await settle(900); await keyboard(`light-${main}`); }
  else for (const theme of size === 'dark' ? ['dark'] : ['light']) for (const main of ['panchang', 'gregorian']) {
    const name = `${theme}-${main}`;
    await use(set({ theme, primaryCalendar: main }), events, trackers); await send('Page.reload'); await wait(1800); await settle(900); await whole(`${name}-opened`, false);
    const [w0, h0] = JSON.parse(await js('JSON.stringify([innerWidth,innerHeight])'));
    // The main calendar is changed in Settings, with the month waiting underneath.
    for (const [to, label] of [['hijri', 'Hijri'], ['gregorian', 'Gregorian'], ['panchang', 'Panchang'], ['hijri', 'Hijri'], ['panchang', 'Panchang']]) {
      await press('.dock button', 'Settings'); await wait(700); await press('.cal-item', label); await wait(700); await press('.phone-page button', 'Main'); await wait(300); await js('window.__closeTopLayer?.()'); await wait(300); await press('.dock button', 'Month'); await wait(1500); await whole(`${name}-made-${to}`);
      for (let i = 0; i < 2; i++) await drag(w0 / 2, h0 * 0.7, w0 / 2, h0 * 0.3, 120, 200); await wait(600); shot(`${name}-made-${to}-down`); await js("document.querySelector('.month-page').scrollTop=0"); await wait(300);
    }
    // The keyboard comes and goes, which makes the month lower and then as high as before.
    const [w, h] = JSON.parse(await js('JSON.stringify([innerWidth,innerHeight])'));
    for (const low of [0.62, 0.8]) { await send('Emulation.setDeviceMetricsOverride', { width: w, height: Math.round(h * low), deviceScaleFactor: 0, mobile: true }); await wait(900); await send('Emulation.clearDeviceMetricsOverride'); await wait(1300); await whole(`${name}-after-keyboard-${low}`); }
    // To months of four, five and six weeks and back, by the picker and by the buttons.
    for (const by of ['Next month', 'Next month', 'Previous month', 'Previous month']) { await press('button[aria-label]', by); await wait(1900); await whole(`${name}-${by}`, false); }
    await press('button[aria-label]', 'week'); await wait(700); await press('button[aria-label]', 'whole month'); await wait(1400); await whole(`${name}-after-week`, false);
    // Down to the trackers and up again with a quick finger, and out of the app and back while it is down there.
    for (let i = 0; i < 3; i++) await drag(w / 2, h * 0.75, w / 2, h * 0.25, 90, 250); await wait(700); await press('.glance button', 'trackers'); await wait(700); await press('.glance button', 'Day'); await wait(400); await press('.glance button', 'trackers'); await wait(900); await whole(`${name}-scrolled`);
    for (let i = 0; i < 5; i++) await drag(w / 2, h * (i % 2 ? 0.25 : 0.75), w / 2, h * (i % 2 ? 0.8 : 0.2), 70, 60); await wait(900); await whole(`${name}-thrown`);
  }
}
close(); process.exit(0);
