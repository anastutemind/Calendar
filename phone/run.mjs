import { existsSync } from 'node:fs';
import { boot, install, start, use, shot, tap, drag, film, js, log, touch, rush, wait, close } from './phone.mjs';
import { two, three, events, trackers } from './samples.mjs';
const where = `(()=>{const m=document.querySelector('.month-page'),t=document.querySelector('.big-title,.wall-title'),g=document.querySelector('.grid-days');return [t?.textContent.trim(),'left',m.scrollLeft,'too wide by',m.scrollWidth-m.clientWidth,'grid at',+g.getBoundingClientRect().x.toFixed(1),+g.getBoundingClientRect().width.toFixed(1)].join(' ')})()`;
const tab = (n, after) => tap('.dock button[aria-label="' + n + '"]', 0, after);
await boot();
if (existsSync('before')) {
  install('before'); await start();
  for (const design of ['wall', 'matter', 'tiles']) {
    const theme = design === 'matter' ? 'dark' : 'light';
    await use(two({ design, theme }), events, trackers); shot(`old-${design}-month`);
    await drag(330, 520, 80, 525); shot(`old-${design}-january`); log('OLD', design, await js(where));
    for (const a of [[300, 500, 200, 510, 900], [320, 450, 120, 560, 250]]) { await drag(...a); log('OLD', design, await js(where)); }
    await tab('Events'); shot(`old-${design}-events`);
  }
}
install(); await start();
log('page', await js('navigator.userAgent+" "+innerWidth+"x"+innerHeight+" @"+devicePixelRatio+" bar "+getComputedStyle(document.documentElement).getPropertyValue("--status-bar")'));
for (const design of ['wall', 'matter', 'tiles']) for (const theme of ['light', 'dark']) {
  const n = `${design}-${theme}`;
  await use(two({ design, theme }), events, trackers); shot(`${n}-month`);
  if (theme === (design === 'matter' ? 'dark' : 'light')) {
    await film(`${design}-swipes`, 14, async () => { await drag(330, 520, 90, 525, 260); await drag(330, 520, 90, 525, 220); await drag(90, 520, 330, 525, 220); await tab('Day'); await tab('Events'); await tab('Settings'); await tab('Month'); });
    log(n, 'after the film', await js(where));
    const say = async (what) => log(n, what, await js(where));
    await drag(300, 500, 262, 505, 700); await say('a small slow pull');
    await drag(320, 450, 120, 560, 250); await say('slanted');
    await drag(300, 420, 250, 700, 300); await say('mostly down');
    await js('document.querySelector(".month-page").scrollTo(0,0)');
    await drag(340, 500, 60, 500, 50); await say('a flick');
    await rush([[330, 500, 80, 500, 70], [330, 500, 80, 500, 70], [330, 500, 80, 500, 70], [80, 500, 330, 500, 70]]); await say('four in a rush');
    await touch([['DOWN', 330, 500], ['MOVE', 280, 500], ['MOVE', 200, 500], ['MOVE', 150, 500], ['CANCEL', 150, 500]]); await say('cut short by the phone');
    await touch([['DOWN', 330, 500], ['MOVE', 280, 500], ['MOVE', 200, 500]], 300); shot(`${n}-held`); await touch([['MOVE', 120, 500], ['UP', 120, 500]]); await say('held, then let go');
    await touch([['DOWN', 330, 500], ['MOVE', 250, 500], ['MOVE', 180, 500], ['MOVE', 320, 500], ['UP', 325, 500]]); await say('pulled back');
  }
  await use(two({ design, theme }), events, trackers);
  await drag(330, 520, 80, 525); shot(`${n}-january`);
  await drag(330, 520, 80, 525); await drag(330, 520, 80, 525); shot(`${n}-march`);
  await tab('Day'); shot(`${n}-day`);
  await tab('Events'); shot(`${n}-events`);
  await drag(200, 700, 200, 180, 500, 1500); await drag(200, 700, 200, 180, 500, 1500); await drag(200, 700, 200, 250, 500, 1500); shot(`${n}-events-later`);
  await tab('Settings'); shot(`${n}-settings`);
  await use(three({ design, theme }), events, trackers); shot(`${n}-three`);
}
close(); process.exit(0);
