// Location and Event alerts in Marbles: how they look, a town found and the earth turned to it, and what happens when the phone does not allow something.
import { log, start, js, settle, pixels, awake, use, shot, tap, sh, wait, drag, close } from './phone.mjs';
import { two, events } from './samples.mjs';
const kind = process.env.PART.split('-')[1], APP = 'com.anaskhan.celestialcalendar.debug';
const set = (theme) => two({ design: 'marble', theme, enabledCalendars: ['gregorian', 'hijri', 'panchang'], sounds: { on: false } });
const open = async (p) => { for (let i = 0; i < 3; i++) await js('window.__closeTopLayer?.()'); await settle(200); await tap('.dock button[aria-label="Settings"]', 0, 700); await js(`document.querySelector('.to-${p}').click()`); await settle(1600); };
/** Nothing is cut off, and no word lies over another thing. */
const look = async (n) => {
  const r = JSON.parse(await js(`(()=>{const p=document.querySelector('.big-stone-page');if(!p)return '{"none":1}';const box=(e)=>e.getBoundingClientRect(),all=[...p.querySelectorAll('h3,p,small,b,button,label,li,.great-stone,.choices')].filter((e)=>e.getClientRects().length),over=[];const leaf=[...p.querySelectorAll('h3,p,small,.choices,.allow,.pocket,.great-stone,label.well,.find-row button')].filter((e)=>e.getClientRects().length&&e.textContent!==' ');for(let i=0;i<leaf.length;i++)for(let k=i+1;k<leaf.length;k++){const a=leaf[i],b=leaf[k];if(a.contains(b)||b.contains(a))continue;const x=box(a),y=box(b);if(x.right-y.left>1&&y.right-x.left>1&&x.bottom-y.top>1&&y.bottom-x.top>1)over.push(a.className+'|'+a.textContent.slice(0,18)+' x '+b.className+'|'+b.textContent.slice(0,18))}const out=all.filter((e)=>box(e).left<0||box(e).right>innerWidth+.5||/^(H3|P|SMALL|B)$/.test(e.tagName)&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map((e)=>e.tagName+e.textContent.slice(0,20));const page=document.querySelector('.phone-page');return JSON.stringify({over,out,tall:page.scrollHeight-page.clientHeight,stone:Math.round(box(p.querySelector('.great-stone')||p).width)})})()`));
  log(r.over?.length || r.out?.length || r.none ? 'BAD' : 'ok ', n, JSON.stringify(r)); shot(n);
};
const turnTo = async (town, n) => {
  await js(`(()=>{const i=document.querySelector('.find-row input');i.focus();Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,${JSON.stringify(town)});i.dispatchEvent(new Event('input',{bubbles:true}))})()`); await settle(900); if (n === 'found') shot('found-keyboard');
  const got = await js(`(()=>{window.__f=[];let t=performance.now();const f=(now)=>{window.__f.push(now-t);t=now;if(window.__f.length<150)requestAnimationFrame(f)};requestAnimationFrame(f);const b=document.querySelector('.found button');b?.click();document.activeElement?.blur();return b?.textContent??''})()`); await wait(3200); await settle(300);
  const f = JSON.parse(await js('JSON.stringify(window.__f.slice(1,70))')).sort((a, b) => a - b); log('turned to', town, got, 'frame ms: middle', f[f.length >> 1]?.toFixed(1), 'slowest', f.at(-1)?.toFixed(0)); await look(`town-${n}`);
};
if (kind === 'large') { sh('settings put system font_scale 1.3'); await wait(2500); }
sh(`pm grant ${APP} android.permission.POST_NOTIFICATIONS || true`); sh(`appops set ${APP} SCHEDULE_EXACT_ALARM allow || true`); sh(`appops set ${APP} USE_FULL_SCREEN_INTENT allow || true`);
await start(); await use(set('dark'), events, []); await awake(); if (kind === 'small') await pixels('1080x2000', 480);
for (const theme of ['dark', 'light']) {
  await use(set(theme), events, []); await open('place'); await look(`${theme}-place`);
  if (theme === 'dark') { await js(`window.__g=[];(()=>{let t=performance.now();const f=(n)=>{window.__g.push(n-t);t=n;if(window.__g.length<90)requestAnimationFrame(f)};requestAnimationFrame(f)})()`); await drag(300, 300, 120, 300, 900, 100); shot('dragged'); await wait(1800); const g = JSON.parse(await js('JSON.stringify(window.__g.slice(1))')).sort((a, b) => a - b); log('turned by hand, frame ms: middle', g[g.length >> 1]?.toFixed(1), 'nine in ten under', g[Math.floor(g.length * 0.9)]?.toFixed(1), 'slowest', g.at(-1)?.toFixed(0)); }
  if (!kind || theme === 'light') for (const [t, n] of [['New York', 'found'], ['Reykjav', 'north'], ['Thiruvananthapuram', 'long']]) await turnTo(t, n === 'found' ? n : `${theme}-${n}`);
  await use(set(theme), events, []); await open('alerts'); await look(`${theme}-alerts`);
  log('allowed', await js('String(window.CalendarApp?.alertStatus?.() ?? window.Android?.alertStatus?.())'));
  await tap('.bell', 0, 700); await look(`${theme}-try`); await wait(5200); shot(`${theme}-came`); log('sample', sh('dumpsys notification --noredact | grep -c "This is a notification" || true').trim());
  await tap('.big-stone-page .choices button', 1, 500); await tap('.bell', 0, 400); await look(`${theme}-try-alarm`); await wait(5600); shot(`${theme}-alarm`); sh('input keyevent 4'); await wait(900); close(); sh(`am force-stop ${APP}`); await wait(600);
  sh(`appops set ${APP} SCHEDULE_EXACT_ALARM deny || true`); sh(`appops set ${APP} USE_FULL_SCREEN_INTENT deny || true`);
  await start(); await use(set(theme), events, []); await js(`(()=>{const b=window.AndroidBridge;window.AndroidBridge=new Proxy({},{get:(_,k)=>k==='alertStatus'?()=>JSON.stringify({notify:true,exact:false,full:false}):typeof b[k]==='function'?(...x)=>b[k](...x):b[k]})})()`); await open('alerts'); await look(`${theme}-two-off`);
  close(); sh(`pm revoke ${APP} android.permission.POST_NOTIFICATIONS || true`); await wait(900); await start(); await use(set(theme), events, []); await open('alerts'); await look(`${theme}-all-off`);
  const q = JSON.parse(await js(`(()=>{const b=document.querySelector('.bell').getBoundingClientRect();return JSON.stringify([b.x+b.width/2,b.y+b.height/2].map((v)=>v*devicePixelRatio))})()`)); sh(`input tap ${Math.round(q[0])} ${Math.round(q[1])}`); await wait(2500); shot(`${theme}-asked`); sh('input keyevent 4'); await wait(700); close();
  sh(`pm grant ${APP} android.permission.POST_NOTIFICATIONS || true`); sh(`appops set ${APP} SCHEDULE_EXACT_ALARM allow || true`); sh(`appops set ${APP} USE_FULL_SCREEN_INTENT allow || true`); await wait(600); await start();
}
close(); process.exit(0);
