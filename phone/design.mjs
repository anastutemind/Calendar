// The Design page: how it looks in every design, light and dark, on a narrow phone and with large letters, and how long it takes to open.
import { sh, log, start, send, js, settle, pixels, awake, use, shot, tap, wait, close, sh as run } from './phone.mjs';
import { two, events } from './samples.mjs';
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
const AUDIT = readFileSync(new URL('./audit.js', import.meta.url), 'utf8');
const look = async (where) => { const r = JSON.parse((await js(`(${AUDIT})()`)) ?? '{"bad":["no answer"]}'); log(r.bad.length ? 'BAD' : 'ok ', where, '| edges', r.edges ?? ''); for (const b of r.bad) log('    ', where, '-', b); };
const both = async (name) => { await settle(400); await look(name); shot(name); };
const set = (o) => two({ gridLines: true, moonRing: true, hijriSettings: { language: 'urdu' }, sounds: { on: false }, ...o });
// From the press to the first frame in which every picture on the screen is drawn.
const open = `(async()=>{const q=()=>new Promise((r)=>requestAnimationFrame(()=>r()));const b=document.querySelector('.to-design');const t=performance.now();b.click();await q();await q();const f=Math.round(performance.now()-t);const i=[...document.querySelectorAll('.design-face img')];await Promise.all(i.map((e)=>e.decode().catch(()=>0)));await q();await q();return 'first frame '+f+' ms, all '+i.length+' pictures '+Math.round(performance.now()-t)+' ms'})()`;
const page = async () => { await tap('.dock button[aria-label="Settings"]', 0, 1200); await settle(300); return js(open); };
const scroll = (y) => js(`(()=>{const e=document.querySelector('.phone-page');e.scrollTop=${y};return Math.round(e.scrollTop)})()`);
await start(); let first = true;
// The pictures on the page are taken first, on this same phone: every design's Month page below the phone's own clock.
const faces = {}, NAMES = { marble: 'Marbles', tide: 'Tide', poster: 'Poster', matter: 'Dark matter', wall: 'Wall calendar', tiles: 'Colour tiles' }, slow = /^hang/.test(process.env.PART);
if (!slow) {
  execSync('sudo apt-get install -y -qq webp > /dev/null 2>&1 || (sudo apt-get update -qq > /dev/null 2>&1; sudo apt-get install -y -qq webp > /dev/null 2>&1)');
  const { result: { identifier } } = await send('Page.addScriptToEvaluateOnNewDocument', { source: "(()=>{const D=Date,off=D.parse('2027-01-15T10:20:00+05:30')-D.now();class N extends D{constructor(...a){a.length?super(...a):super(D.now()+off)}static now(){return D.now()+off}}window.Date=N})()" });
  const place = { name: 'New Delhi', latitude: 28.6139, longitude: 77.209, timezone: 'Asia/Kolkata', timezoneOffset: 5.5 }, off = events.filter((e) => e.title === 'Republic Day');
  for (const design of ['tide', 'marble', 'poster', 'matter', 'wall', 'tiles']) for (const theme of ['light', 'dark']) {
    await use(set({ design, theme, userLocation: place }), off, []); if (first) { await awake(); first = false; } await tap('.dock button[aria-label="Month"]', 0, 1200); await settle(1800);
    shot(`face-${design}-${theme}`); execSync(`cwebp -quiet -q 84 -m 6 -crop 0 100 1264 2606 -resize 540 1113 out/face-${design}-${theme}.png -o out/${design}-${theme}.webp`); faces[`${design}-${theme}`] = readFileSync(`out/${design}-${theme}.webp`).toString('base64');
  }
  await send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
}
const dress = async (theme) => { for (const [d, n] of Object.entries(NAMES)) if (faces[`${d}-${theme}`]) await js(`(()=>{const i=[...document.querySelectorAll('.design-choice')].find((e)=>e.textContent.includes('${n}')).querySelector('img');i.src='data:image/webp;base64,${faces[`${d}-${theme}`]}';return i.decode().then(()=>1)})()`); };
for (const design of ['marble', 'tide', 'poster', 'matter', 'wall', 'tiles']) for (const theme of ['light', 'dark']) {
  await use(set({ design, theme }), events, []); if (first) { await awake(); first = false; }
  log('opened', design, theme, await page()); await dress(theme); await both(`${design}-${theme}`);
  if (theme === 'light' || design === 'matter') { await scroll(560); await both(`${design}-${theme}-1`); await scroll(9999); await both(`${design}-${theme}-2`); }
}
// One tap changes every page, and it is kept.
await use(set({ design: 'matter', theme: 'light' }), events, []); await page();
for (const [n, want] of [['Wall calendar', 'wall'], ['Colour tiles', 'tiles'], ['Marbles', 'marble'], ['Tide', 'tide'], ['Poster', 'poster'], ['Dark matter', 'matter']]) {
  const i = await js(`[...document.querySelectorAll('.design-choice')].findIndex((e)=>e.textContent.includes('${n}'))`); await js(`document.querySelectorAll('.design-choice')[${i}].scrollIntoView({block:'center'})`); await settle(200); await tap('.design-choice', i, 1500);
  log((await js(`document.documentElement.dataset.design+' '+JSON.parse(localStorage.getItem('calendar-settings-v4')).design+' '+document.querySelector('.design-choice[aria-checked="true"]').textContent`)) === `${want} ${want} ${n}` ? 'ok ' : 'BAD', 'a tap on', n, await js(`document.documentElement.dataset.design`));
}
if (!/^hang/.test(process.env.PART)) {
  await pixels('1080x2000', 480); for (const design of ['wall', 'tiles', 'matter']) { await use(set({ design, theme: 'light' }), events, []); await page(); await dress('light'); await both(`small-${design}`); }
  sh('settings put system font_scale 1.3'); await wait(3000); await start(); for (const design of ['wall', 'marble']) { await use(set({ design, theme: 'dark' }), events, []); await page(); await dress('dark'); await both(`large-${design}`); await scroll(9999); await both(`large-${design}-1`); }
}
close(); process.exit(0);
