import { boot, start, use, shot, tap, drag, film, js, log, box, wait, close } from './phone.mjs';
import { two, events } from './samples.mjs';
const where = `(()=>{const m=document.querySelector('.month-page');const t=document.querySelector('.big-title,.wall-title');return {title:t?.textContent,left:m.scrollLeft,wide:m.scrollWidth-m.clientWidth,top:Math.round(m.scrollTop)}})()`;
const tab = (n) => tap('.dock button[aria-label="' + n + '"]');
await boot(); await start();
log('page', await js('navigator.userAgent+" "+innerWidth+"x"+innerHeight+" @"+devicePixelRatio+" bar "+getComputedStyle(document.documentElement).getPropertyValue("--status-bar")'));
for (const design of ['wall', 'matter', 'tiles']) for (const theme of ['light', 'dark']) {
  await use(two({ design, theme }), events);
  shot(`${design}-${theme}-month`);
  await drag(330, 520, 80, 525); shot(`${design}-${theme}-january`); log(design, theme, 'after a swipe', await js(where));
  if (theme === 'light') for (const [n, a] of [['slow', [300, 500, 200, 510, 900]], ['short', [300, 500, 250, 500, 200]], ['slanted', [320, 450, 120, 560, 250]], ['quick', [340, 500, 60, 500, 60]], ['back', [80, 500, 330, 500, 200]]]) { await drag(...a); log(design, n, await js(where)); }
  await tab('Day'); shot(`${design}-${theme}-day`);
  await tab('Events'); shot(`${design}-${theme}-events`);
  await tab('Settings'); shot(`${design}-${theme}-settings`);
}
close(); process.exit(0);
