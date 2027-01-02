// Two pictures that showed something left over from before: is it in the page, or only in the picture?
import { log, start, js, settle, awake, use, shot, sh, wait, close, send, pixels } from './phone.mjs';
import { two, events } from './samples.mjs';
const tab = process.env.PART.endsWith('tab'), design = tab ? 'wall' : 'tide';
const press = (sel, text) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).find((e)=>(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(text)}));b?.click();return !!b})()`);
const at = (x, y) => js(`JSON.stringify(document.elementsFromPoint(${x},${y}).map((e)=>[e.tagName,(typeof e.className==='string'?e.className:''),getComputedStyle(e).backgroundColor,e.scrollLeft,e.scrollTop,Math.round(e.getBoundingClientRect().left),Math.round(e.getBoundingClientRect().top)].join(' ')))`);
await start(); await use(two({ design, theme: 'light', enabledCalendars: ['gregorian', 'hijri', 'panchang'], sounds: { on: false } }), events, []); await awake(); if (tab) await pixels('1600x2560', 320);
sh('settings put system accelerometer_rotation 0; settings put system user_rotation 1'); await wait(3000); await send('Page.reload'); await wait(2500); await settle(900);

// One thing taken away at a time, to see which of them leaves the strip.
log('browser '+await js('navigator.userAgent'));
const T = { plain: '', vista: '.vista{will-change:transform}', vista2: '.vista{will-change:transform}', page: '.phone-page{will-change:transform}', needs: '.alert-tide .needs li{overflow:clip!important}', path: '.alert-tide .needs li{overflow:visible!important;clip-path:inset(0 round 22px)}', path2: '.alert-tide .needs li{overflow:visible!important;clip-path:inset(0 round 22px)}' };
const W = { plain: '', plain2: '', kids: '.phone-page>*{animation:none!important}', kids2: '.phone-page>*{animation:none!important}', page: '.phone-page{will-change:transform}', page2: '.phone-page{will-change:transform}', scroll: '.phone-page{will-change:scroll-position}', inner: '.phone-page::before{content:"";display:block;height:0.02px;background:inherit}', both: '.vista,.phone-page{will-change:transform}', nolayer: '*{will-change:auto!important}' };
for (const [k, css] of Object.entries(tab ? W : T)) {
  await send('Page.reload'); await wait(2500); await settle(900);
  await js(`(()=>{const e=document.createElement('style');e.textContent=${JSON.stringify(css)};document.head.append(e);return 1})()`); await settle(300);
  await press('.wide-bar .word', 'Settings'); await settle(900);
  if (tab) { await js("(()=>{const p=document.querySelector('.phone-page');p.scrollTop=600;return 1})()"); await settle(500); await js("document.querySelector('.phone-page').scrollTop=0"); await settle(700); await wait(500); shot('try-' + k + '-a'); sh('input swipe 1500 1300 1500 500 300; sleep 1; input swipe 1500 500 1500 1400 300; sleep 1; input swipe 1500 500 1500 1400 300'); await settle(900); }
  else { await press('.phone-page button', 'Event alerts'); await settle(900); }
  await wait(800); shot('try-' + k);
}
if (!tab) log(await js(`JSON.stringify([...document.querySelectorAll('*')].filter((e)=>{const c=getComputedStyle(e);return c.willChange!=='auto'||c.transform!=='none'||c.opacity<1||c.mixBlendMode!=='normal'||c.maskImage!=='none'||c.contain!=='none'||c.backdropFilter!=='none'||c.position==='fixed'}).map((e)=>{const c=getComputedStyle(e);return [e.tagName,(e.getAttribute('class')||'').slice(0,40),c.position,c.willChange,c.transform.slice(0,30),c.opacity,c.contain,c.backdropFilter,c.maskImage.slice(0,20)].join('|')}))`));
close(); process.exit(0);
