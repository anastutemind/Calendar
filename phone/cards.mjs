// New event: the chosen calendar under "Comes back" can be read in every design, and the weekday letters stand under their days.
import { log, start, js, settle, awake, use, shot, tap, close } from './phone.mjs';
import { two, events } from './samples.mjs';
await start(); let first = true;
const press = (t) => js(`(()=>{const b=[...document.querySelectorAll('.event-form button')].find((e)=>e.getClientRects().length&&e.textContent.trim().startsWith(${JSON.stringify(t)}));b?.click();return b?'pressed':'none'})()`);
const read = `(()=>{const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),rgb=(v)=>{c.clearRect(0,0,1,1);c.fillStyle=v;c.fillRect(0,0,1,1);return [...c.getImageData(0,0,1,1).data]},lum=(p)=>{const f=p.slice(0,3).map((x)=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]},low=[];
for(const b of document.querySelectorAll('.event-form :is(.repeat-by button,.choices button,.lead-choices button,.week-pick button:not(:first-of-type,:last-of-type))')){let g=b,bg=[0,0,0,0];while(g&&bg[3]<200){bg=rgb(getComputedStyle(g).backgroundColor);g=g.parentElement}for(const e of [b,...b.querySelectorAll('b,small')]){if(!e.textContent.trim()||(e===b&&b.children.length))continue;const s=getComputedStyle(e),a=lum(rgb(s.color)),z=lum(bg),k=(Math.max(a,z)+.05)/(Math.min(a,z)+.05);if(k<3)low.push(e.textContent.trim()+' '+k.toFixed(1))}}
const off=[...document.querySelectorAll('.week-pick button:not(:first-of-type,:last-of-type)')].map((b)=>{const s=b.querySelector('small').getBoundingClientRect(),n=(b.querySelector('.week-stone')??b.querySelector('b')).getBoundingClientRect();return +(s.left+s.width/2-n.left-n.width/2).toFixed(1)});return JSON.stringify({low,off})})()`;
for (const design of ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles']) for (const theme of ['light', 'dark']) {
  await use(two({ design, theme, hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, sounds: { on: false } }), events, []); if (first) { await awake(); first = false; }
  if (design === 'wall') { await tap('.dock button[aria-label="Events"]', 0, 1200); await js(`[...document.querySelectorAll('.page-events .page-head button')].find((e)=>e.textContent.includes('dd event')).click()`); } else await tap('.dock-add', 0, 900);
  await settle(700); await press('Yearly'); await settle(300);
  for (const c of ['hijri', 'panchang', 'gregorian']) { await js(`document.querySelector('.repeat-by .${c}').click()`); await settle(300); const r = JSON.parse(await js(read)); log(r.low.length || r.off.some((x) => Math.abs(x) > 0.7) ? 'BAD' : 'ok ', design, theme, c, JSON.stringify(r)); if (c !== 'gregorian') { await js("document.querySelector('.repeat-by').scrollIntoView({block:'center'})"); await settle(300); shot(`${design}-${theme}-${c}`); } }
}
close(); process.exit(0);
