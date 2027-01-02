// Two pictures that showed something left over from before: is it in the page, or only in the picture?
import { log, start, js, settle, awake, use, shot, sh, wait, close, send, pixels } from './phone.mjs';
import { two, events } from './samples.mjs';
const tab = process.env.PART.endsWith('tab'), design = tab ? 'wall' : 'tide';
const press = (sel, text) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).find((e)=>(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(text)}));b?.click();return !!b})()`);
const at = (x, y) => js(`JSON.stringify(document.elementsFromPoint(${x},${y}).map((e)=>[e.tagName,(typeof e.className==='string'?e.className:''),getComputedStyle(e).backgroundColor,e.scrollLeft,e.scrollTop,Math.round(e.getBoundingClientRect().left),Math.round(e.getBoundingClientRect().top)].join(' ')))`);
await start(); await use(two({ design, theme: 'light', enabledCalendars: ['gregorian', 'hijri', 'panchang'], sounds: { on: false } }), events, []); await awake(); if (tab) await pixels('1600x2560', 320);
sh('settings put system accelerometer_rotation 0; settings put system user_rotation 1'); await wait(3000); await send('Page.reload'); await wait(2500); await settle(900);
await press('.wide-bar .word', 'Settings'); await settle(900); shot('settings-first');
if (tab) { await js("(()=>{const p=document.querySelector('.phone-page');p.scrollTop=600;return 1})()"); await settle(500); await js("document.querySelector('.phone-page').scrollTop=0"); await settle(700); shot('settings-back'); await wait(3000); shot('settings-later'); log(await at(700, 110)); }
else { await press('.phone-page button', 'Event alerts'); await settle(900); shot('alerts'); log(await at(10, 200)); log(await at(300, 8)); log(String(await js("getComputedStyle(document.querySelector('.phone-app')).getPropertyValue('--ground')+' '+getComputedStyle(document.querySelector('.vista')).backgroundColor+' '+JSON.stringify(document.querySelector('.vista').getBoundingClientRect())"))); await wait(3000); shot('alerts-later'); }
await js("document.documentElement.style.opacity='0.999';1"); await settle(600); await js("document.documentElement.style.opacity='';1"); await settle(600); shot('painted-again');
close(); process.exit(0);
