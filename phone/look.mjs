// The pages that change how the month looks: the whole month must stay in view above the options, whatever is changed or scrolled.
import { sh, log, start, js, settle, pixels, awake, use, shot, tap, wait, close } from './phone.mjs';
import { two, three, events } from './samples.mjs';
import { readFileSync } from 'node:fs';
const AUDIT = readFileSync(new URL('./audit.js', import.meta.url), 'utf8'), large = /large/.test(process.env.PART);
const look = async (where) => { const r = JSON.parse((await js(`(${AUDIT})()`)) ?? '{"bad":["no answer"]}'); log(r.bad.length ? 'BAD' : 'ok ', where, '| edges', r.edges ?? ''); for (const b of r.bad) log('    ', where, '-', b); };
// The month's own corners on the glass, against the seat made for it and the options under it.
const whole = async (where) => { const r = JSON.parse(await js(`(()=>{const m=document.querySelector('.month-page'),s=document.querySelector('.look-slot')?.getBoundingClientRect(),b=document.querySelector('.look-body')?.getBoundingClientRect();if(!s||!b)return '{}';const t=new DOMMatrix(getComputedStyle(m).transform),c=getComputedStyle(m).clipPath.match(/[\\d.]+px/g).map(parseFloat),p=m.parentElement.getBoundingClientRect(),top=p.top+t.f+c[0]*t.a,foot=p.top+t.f+(m.offsetHeight-(c.length>3?c[2]:c[0]))*t.a;return JSON.stringify({clip:getComputedStyle(m).clipPath,scale:+t.a.toFixed(3),left:Math.round(p.left+t.e),right:Math.round(p.left+t.e+m.offsetWidth*t.a),top:Math.round(top),foot:Math.round(foot),seat:[Math.round(s.top),Math.round(s.bottom)],options:[Math.round(b.top),Math.round(b.bottom)],screen:[innerWidth,innerHeight],dock:getComputedStyle(document.querySelector('.dock')).visibility})})()`));
  log(r.seat && r.top >= r.seat[0] - 1 && r.foot <= r.seat[1] + 1 && r.foot <= r.options[0] && r.left >= 0 && r.right <= r.screen[0] ? 'ok ' : 'BAD', where, 'in view', JSON.stringify(r)); };
const both = async (n) => { await settle(700); await whole(n); await look(n); shot(n); };
const press = (sel, text) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e)=>e.getClientRects().length).find((e)=>((e.getAttribute('aria-label')||'')+' '+e.textContent).includes(${JSON.stringify(text)}));if(!b)return 'none';b.scrollIntoView({block:'nearest'});b.click();return 'pressed'})()`);
const set = (o) => two({ gridLines: true, moonRing: true, hijriSettings: { language: 'urdu' }, sounds: { on: false }, ...o });
const go = async (p) => { await js('window.__closeTopLayer?.()'); await js('window.__closeTopLayer?.()'); await settle(300); await tap('.dock button[aria-label="Settings"]', 0, 1000); log(p, await js(`(()=>{const b=document.querySelector('.to-${p}');b?.click();return b?'open':'none'})()`)); await settle(500); };
const calendar = async (c) => { await js('window.__closeTopLayer?.()'); await js('window.__closeTopLayer?.()'); await settle(300); await tap('.dock button[aria-label="Settings"]', 0, 1000); log(c, await press('.phone-page button', c)); await settle(500); };
if (large) { sh('settings put system font_scale 1.3'); await wait(2500); }
await start(); let first = true;
const round = async (n, o) => {
  await use(set(o), events, []); if (first) { await awake(); first = false; }
  await go('fonts'); await both(`${n}-fonts`); log('font', await press('.of-hindi .letter-picks button:nth-child(5)', ''), await press('.of-urdu .letter-picks button:nth-child(3)', '')); await both(`${n}-fonts-changed`);
  await js("document.querySelector('.look-body').scrollTop=9999"); await both(`${n}-fonts-end`);
  await go('look'); await both(`${n}-look`); log('colour', await js("(()=>{const b=document.querySelectorAll('.look-body .swatches button')[3];b?.click();return b?'pressed':'none'})()"), 'tall', await press('.look-body button', 'Tall')); await both(`${n}-look-changed`);
  await js("document.querySelector('.look-body').scrollTop=9999"); await both(`${n}-look-end`);
  await press('.page-head button', 'ark'); await both(`${n}-look-other`);
};
if (large) for (const design of ['wall', 'marble', 'tiles']) await round(`large-${design}`, { design, theme: 'light' });
else {
  for (const [design, theme] of [['tide', 'light'], ['marble', 'light'], ['poster', 'dark'], ['matter', 'dark'], ['wall', 'light'], ['tiles', 'light']]) {
    await round(design, { design, theme });
    if (design === 'tide' || design === 'matter') { await tap('.look-slot', 0, 900); await settle(600); shot(`${design}-near`); await js('window.__closeTopLayer?.()'); await both(`${design}-near-back`); await calendar('Hijri'); await both(`${design}-hijri`); }
    await js('window.__closeTopLayer?.()'); await settle(300); await tap('.dock button[aria-label="Month"]', 0, 900); await settle(600); log((await js("getComputedStyle(document.querySelector('.month-page')).transform+getComputedStyle(document.querySelector('.dock')).visibility")) === 'nonevisible' ? 'ok ' : 'BAD', design, 'the month is back in its place'); shot(`${design}-month-after`);
  }
  await pixels('1080x2000', 480); for (const design of ['matter', 'tiles', 'wall']) await round(`small-${design}`, { design, theme: 'light' });
}
close(); process.exit(0);
