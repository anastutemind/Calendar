// Location, Event alerts, My holidays and Sound in one design, light and dark: pictures, and a check that nothing is cut off or lies over another thing.
import { log, start, js, settle, pixels, awake, use, shot, tap, sh, wait, close } from './phone.mjs';
import { two, events } from './samples.mjs';
const [, design, kind] = process.env.PART.split('-'), APP = 'com.anaskhan.celestialcalendar.debug', small = kind === 'small';
const set = (theme, more = {}) => two({ design, theme, enabledCalendars: ['gregorian', 'hijri', 'panchang'], sounds: { ...Object.fromEntries(['roll', 'knock', 'water', 'drop', 'page', 'pin', 'bend', 'glow', 'tear', 'press', 'tile', 'turn'].map((k) => [k, true])), on: true, touch: true }, ...more });
const open = async (p) => { for (let i = 0; i < 3; i++) await js('window.__closeTopLayer?.()'); await settle(200); await tap('.dock button[aria-label="Settings"]', 0, 700); await js(`document.querySelector('.to-${p}').click()`); await settle(1500); };
const look = async (n) => {
  const r = JSON.parse(await js(`(()=>{const p=document.querySelector('.phone-page .settings');if(!p)return '{"none":1}';const W=innerWidth,box=(e)=>e.getBoundingClientRect(),all=[...p.querySelectorAll('h2,h3,p,small,b,button,label,dt,dd,li>span,text')].filter((e)=>e.getClientRects().length&&box(e).width>1&&e.textContent.trim()&&!e.closest('.sr-only,.page-head,.holiday-found')),out=[],over=[];
    for(const e of all){const b=box(e);if(b.left<-1||b.right>W+1)out.push(e.textContent.trim().slice(0,24)+' '+Math.round(b.left)+' '+Math.round(b.right));if(e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&getComputedStyle(e).overflow!=='visible')out.push('cut '+e.textContent.trim().slice(0,24))}
    const top=p.querySelector('.page-head')?.getBoundingClientRect().bottom??0;const leaf=all.filter((e)=>box(e).top>=top).filter((e)=>!all.some((o)=>o!==e&&e.contains(o)));for(let i=0;i<leaf.length;i++)for(let j=i+1;j<leaf.length;j++){const g=(e)=>{const q=document.createRange();q.selectNodeContents(e);const r=q.getBoundingClientRect(),f=parseFloat(getComputedStyle(e).fontSize)*.3;return{left:r.left,right:r.right,top:r.top+f,bottom:r.bottom-f}},a=g(leaf[i]),b=g(leaf[j]);if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>3)over.push(leaf[i].textContent.trim().slice(0,18)+' / '+leaf[j].textContent.trim().slice(0,18))}
    const s=document.querySelector('.phone-page');return JSON.stringify({out:out.slice(0,6),over:over.slice(0,6),more:s.scrollHeight-s.clientHeight,wide:/auto|scroll/.test(getComputedStyle(s).overflowX)?s.scrollWidth-s.clientWidth:0})})()`));
  log(r.out?.length || r.over?.length || r.wide > 0 || r.none ? 'BAD' : 'ok ', n, JSON.stringify(r)); shot(n);
};
const down = async (n) => { await js(`(()=>{const s=document.querySelector('.phone-page');s.scrollTop=s.scrollHeight})()`); await wait(500); shot(n); await js(`document.querySelector('.phone-page').scrollTop=0`); };
const status = (s) => js(`(()=>{const b=window.__bridge??=window.AndroidBridge;window.AndroidBridge=new Proxy({},{get:(_,k)=>k==='alertStatus'?()=>${JSON.stringify(JSON.stringify(s))}:typeof b[k]==='function'?(...x)=>b[k](...x):b[k]});window.dispatchEvent(new Event('app-shown'))})()`);
const days = [['2027-01-26', 'Republic Day'], ['2027-03-09', 'Ramzan Eid'], ['2027-03-22', 'Holi'], ['2027-03-26', 'Good Friday'], ['2027-04-14', 'Dr Ambedkar Jayanti'], ['2027-05-01', 'Labour Day'], ['2027-08-15', 'Independence Day'], ['2027-10-02', 'Gandhi Jayanti'], ['2027-12-19', 'Goa Liberation Day'], ['2027-12-25', 'Christmas']].map(([date, title], i) => ({ id: `h${i}`, title, date, holiday: true, list: i < 8 ? 'Goa holidays' : 'Office list', color: '#d9545c', calendarType: 'gregorian', recurring: 'none' }));
sh(`pm grant ${APP} android.permission.POST_NOTIFICATIONS || true`);
await start(); await use(set('light'), [...events, ...days], []); await awake(); if (small) await pixels('1080x2000', 480);
for (const theme of ['light', 'dark']) {
  await use(set(theme), [...events, ...days], []); await open('place'); await look(`${theme}-place`); if (small) await down(`${theme}-place-foot`);
  await open('alerts'); await look(`${theme}-alerts`);
  await status({ notify: true, exact: true, full: false }); await settle(500); await look(`${theme}-alerts-one`); if (small) await down(`${theme}-alerts-foot`);
  await status({ notify: false, exact: true, full: true }); await settle(500); await look(`${theme}-alerts-off`); await status({ notify: true, exact: true, full: true });
  await open('holidays'); await look(`${theme}-holidays`); await down(`${theme}-holidays-foot`);
  const press = async (q, at, n) => { await js(`(()=>{const e=document.querySelectorAll('${q}')[${at}];e.click();const s=document.querySelector('.phone-page');s.scrollTop=0;s.scrollTop=e.getBoundingClientRect().top-170})()`); await settle(700); await look(n); };
  await press('.holiday-list h3 button', 0, `${theme}-list-open`); await js(`document.querySelectorAll('.holiday-list h3 button')[0].click()`);
  await press('.holiday-bar .soft-button', 0, `${theme}-holidays-add`); await down(`${theme}-holidays-add-foot`);
  if (theme === 'light') { await use(set(theme), [], []); await open('holidays'); await look('no-holidays'); await use(set(theme), [...events, ...days], []); }
  await open('sounds'); await look(`${theme}-sounds`); if (design === 'marble') await down(`${theme}-sounds-foot`);
  if (design === 'marble') { await js(`(()=>{const a=[...document.querySelectorAll('.stone-sounds ul input')];[0,3,5,10].forEach((i)=>a[i].click())})()`); await settle(900); await look(`${theme}-sounds-some`); await js(`document.querySelector('.great-two input').click()`); await settle(600); await look(`${theme}-sounds-off`); await js(`document.querySelector('.great-two input').click()`); await settle(300); await js(`(()=>{const a=[...document.querySelectorAll('.stone-sounds ul input')];[0,3,5,10].forEach((i)=>a[i].click())})()`); }
}
for (const [name, latitude, longitude, timezone, off] of [['New York', 40.71, -74.01, 'America/New_York', -5], ['Thiruvananthapuram, Kerala', 8.49, 76.95, 'Asia/Kolkata', 5.5], ['Longyearbyen', 78.22, 15.65, 'Europe/Oslo', 1]]) {
  await use(set('light', { userLocation: { name, latitude, longitude, timezone, timezoneOffset: off } }), events, []); await open('place'); await look(`town-${name.split(/[ ,]/)[0].toLowerCase()}`);
}
await js(`(()=>{const i=document.querySelector('.phone-page input[type=search]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,'pana');i.dispatchEvent(new Event('input',{bubbles:true}))})()`); await settle(900); await look('found');
await open('alerts'); await tap('.scene button:not(.needs button):not(.choices button), .bell', 0, 500); shot('trying'); await wait(5600); shot('came');
close(); process.exit(0);
