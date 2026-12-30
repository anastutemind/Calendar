import { boot, install, start, use, shot, tap, drag, film, js, log, touch, rush, wait, settle, pixels, awake, reel, close } from './phone.mjs';
import { two, three, events, trackers } from './samples.mjs';
const where = `(()=>{const m=document.querySelector('.month-page'),t=document.querySelector('.big-title,.wall-title'),g=document.querySelector('.grid-days');return [t?.textContent.trim(),'left',m.scrollLeft,'too wide by',m.scrollWidth-m.clientWidth,'grid off by',+(g.getBoundingClientRect().x-(g.parentElement.clientWidth-g.clientWidth)/2).toFixed(2)].join(' ')})()`;
const tab = (n, after = 300) => tap('.dock button[aria-label="' + n + '"]', 0, after);
const LOOK = { wall: 'light', matter: 'dark', tiles: 'light' };
await boot(); install();
if (/^swipes/.test(process.env.PART)) {
await pixels('632x1390', 245);
log('page', await js('navigator.userAgent+" "+innerWidth+"x"+innerHeight+" @"+devicePixelRatio+" bar "+getComputedStyle(document.documentElement).getPropertyValue("--status-bar")'));
await use(two({ design: 'wall', theme: 'light' }), events, trackers); await awake();
for (const design of ['wall', 'matter', 'tiles'].filter((d) => process.env.PART.endsWith(d))) {
  const n = design; await use(two({ design, theme: LOOK[design] }), events, trackers);
  // What reached the page: a swipe Android took back itself is told by a cancel, and one it never delivered by its absence.
  await js('window.__ev=[];for(const t of ["pointerdown","pointerup","pointercancel"])addEventListener(t,(e)=>__ev.push(t.slice(7)+Math.round(e.clientX)+"@"+Math.round(e.timeStamp)),true);1');
  await js('window.__long=[];new PerformanceObserver((l)=>{for(const e of l.getEntries())window.__long.push(Math.round(e.duration))}).observe({type:"longtask"});1');
  const say = async (what, want) => { const got = await js(where); const card = await js('!!document.querySelector(".day-card")'); if (card) { log(n, what, 'the finger was still for so long that the day opened'); await js('document.querySelector(".day-card button[aria-label=Close]")?.click()'); await settle(); } log(got.includes(want) && /left 0 too wide by 0 grid off by 0$/.test(got) ? 'ok ' : 'BAD', n, what, '|', got, '| slow', (await js('JSON.stringify(window.__long.splice(0))'))); };
  await say('start', 'December');
  await drag(330, 520, 80, 525, 250); await say('a swipe on', 'January');
  await drag(80, 520, 330, 525, 250); await say('a swipe back', 'December');
  await drag(300, 500, 262, 505, 700); await say('a small slow pull', 'December');
  await drag(320, 450, 120, 560, 300); await say('slanted', 'January');
  await drag(300, 420, 250, 700, 300); await say('mostly down', 'January');
  await js('document.querySelector(".month-page").scrollTo(0,0)');
  await drag(340, 500, 60, 500, 60); await say('a flick', 'February');
  await js('window.__ev.splice(0);1'); await rush([[330, 500, 80, 500, 90], [330, 500, 80, 500, 90], [80, 500, 330, 500, 90]], 2500); await settle(); const got = await js('window.__ev.splice(0).join(" ")'), kept = [...got.matchAll(/down(\d+)@\d+ up(\d+)@/g)].reduce((m, [, x, y]) => m + (+y < +x ? 1 : -1), 0), taken = (got.match(/cancel/g) ?? []).length;
  log(n, 'rush reached the page as', got, taken ? `; Android took back ${taken} itself` : ''); const M = ['December', 'January', 'February', 'March', 'April', 'May', 'June'], base = 2 + kept; await say('three in a rush', M[base]);
  await touch([['DOWN', 330, 500], ['MOVE', 280, 500], ['MOVE', 200, 500], ['MOVE', 150, 500], ['CANCEL', 150, 500]]); await say('cut short by the phone', M[base]);
  await touch([['DOWN', 330, 500], ['MOVE', 280, 500], ['MOVE', 200, 500]], 700); shot(`${n}-held`); await touch([['MOVE', 120, 500], ['UP', 120, 500]]); await settle(); await say('held, then let go', M[base + 1]);
  await touch([['DOWN', 330, 500], ['MOVE', 250, 500], ['MOVE', 180, 500], ['MOVE', 320, 500], ['UP', 325, 500]]); await settle(); await say('pulled back', M[base + 1]);
  await tab('Day', 900); log(n, 'tab', await js('document.querySelector(".dock [aria-current]").getAttribute("aria-label")+" "+getComputedStyle(document.querySelector(".dock [aria-current] svg")).color'));
  const day = () => js('document.querySelector(".page-day").textContent.replace(/\\s+/g," ").slice(0,60)'); const d1 = await day(); await drag(330, 780, 80, 785, 250); log(n, 'day', d1, '->', await day());
  await tab('Settings'); await js('[...document.querySelectorAll(".phone-page button")].find((b)=>/Print/.test(b.textContent)).click()'); await wait(2500);
  const page = () => js('document.querySelector(".sheet-head b").textContent'); const p1 = await page(); await js('document.querySelector(".print-sheet").scrollIntoView({block:"center"})'); await wait(500); await drag(330, 450, 80, 455, 250, 2500); log(n, 'print', p1, '->', await page()); shot(`${n}-print`);
  await use(two({ design, theme: LOOK[design] }), events, trackers);
}
// Every month at rest: nothing of the next one may show, and the head must be easy to read over its photograph.
await use(two({ design: 'wall', theme: 'light' }), events, trackers);
if (process.env.PART.endsWith('wall')) for (let i = 1; i <= 12; i++) { await drag(330, 520, 80, 525, 250); const got = await js(where); log(/left 0 too wide by 0 grid off by 0$/.test(got) ? 'ok ' : 'BAD', 'at rest', got); shot(`year-${String(i).padStart(2, '0')}`); }
}
if (process.env.PART === 'looks') {
await pixels('1264x2780', 490); await use(two({ design: 'wall', theme: 'light' }), events, trackers); await awake();
for (const design of ['wall', 'matter', 'tiles']) for (const theme of ['light', 'dark']) {
  const n = `${design}-${theme}`;
  await use(two({ design, theme }), events, trackers); shot(`${n}-month`);
  await drag(330, 520, 80, 525); shot(`${n}-january`);
  await drag(330, 520, 80, 525); await drag(330, 520, 80, 525); shot(`${n}-march`);
  await use(two({ design, theme }), events, trackers);
  await tab('Day', 2600); shot(`${n}-day`);
  await tab('Events'); await wait(800); shot(`${n}-events`);
  await js('[...document.querySelectorAll(".event-month")].find((e)=>/March/.test(e.textContent.slice(0,12))).scrollIntoView();document.querySelector(".phone-page").scrollBy(0,-110)'); await settle(); shot(`${n}-events-march`);
  await tab('Settings'); shot(`${n}-settings`);
  if (theme === LOOK[design]) {
    await tap('.phone-page button', 0, 100); await use(two({ design, theme, monthView: 'week' }), events, trackers); shot(`${n}-week`);
    await use(two({ design, theme }), events, trackers); await touch([['DOWN', 200, 520]], 900); shot(`${n}-card`); await touch([['UP', 200, 520]]);
    await use(two({ design, theme }), events, trackers); await tab('Settings'); await js('[...document.querySelectorAll(".phone-page button")].find((b)=>/^Design/.test(b.textContent)).click()'); await settle(2500); shot(`${n}-designs`);
  }
  await use(three({ design, theme }), events, trackers); await drag(330, 520, 80, 525); await drag(330, 520, 80, 525); await drag(330, 520, 80, 525); shot(`${n}-three`);
}
}
if (process.env.PART === 'clips') {
await pixels('948x2085', 367); await use(two({ design: 'wall', theme: 'light' }), events, trackers); await awake();
for (const design of ['matter', 'wall', 'tiles']) {
  await use(two({ design, theme: LOOK[design] }), events, trackers); await settle(2500);
  const r = await reel(design), dock = (n) => `.dock button[aria-label="${n}"]`;
  await r.hold(14); await r.swipe(345, 95, 560); await r.swipe(345, 95, 560); await r.swipe(75, 325, 560); await r.press('.grid-page:not([inert]) .grid-week:nth-of-type(3) .cell:nth-child(4)', 24);
  await r.press(dock('Day'), 46); await r.press(dock('Events'), 34); await r.press(dock('Settings'), 30); await r.press(dock('Month'), 26); await r.end();
}
}
close(); process.exit(0);
