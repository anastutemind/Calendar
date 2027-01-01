// Goes through every page and sheet of one design and looks for small faults of drawing: what is cut off by its box, what touches
// or crosses something else, what stands too near an edge, and what is not in the middle of the thing that holds it.
import { adb, sh, log, start, send, js, settle, pixels, awake, use, shot, tap, box, wait, close } from './phone.mjs';
import { two, events, trackers } from './samples.mjs';
import { readFileSync } from 'node:fs';
const design = process.env.PART.split('-')[1], only = process.env.PART.split('-')[2];
const AUDIT = readFileSync(new URL('./audit.js', import.meta.url), 'utf8');
const look = async (where) => { const r = JSON.parse((await js(`(${AUDIT})()`)) ?? '{"bad":["no answer"]}'); log(r.bad.length ? 'BAD' : 'ok ', where, '| edges', r.edges ?? ''); for (const b of r.bad) log('    ', where, '-', b); };
const both = async (name) => { await settle(500); await look(name); shot(name); };
const scroller = `([...document.querySelectorAll(document.querySelector('.modal-overlay') ? '.modal-overlay, .modal-overlay *' : '.phone-page, .month-page')].reverse().filter((e)=>e.getClientRects().length&&!e.closest('[inert]')&&e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY))[0])`;
const down = async (name, most = 7) => { for (let i = 1; i <= most; i++) { const r = await js(`(()=>{const e=${scroller};if(!e)return 'none';const a=e.scrollTop;e.scrollTop+=Math.round(e.clientHeight*.68);return Math.round(e.scrollTop)===Math.round(a)?'end':String(Math.round(e.scrollTop))})()`); if (r === 'none' || r === 'end') break; await settle(700); await both(`${name}-${i}`); } };
const press = (sel, text) => js(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e)=>e.getClientRects().length&&!e.closest('[inert]')).find((e)=>${text ? `(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(text)})` : 'true'});b?.click();return b?'pressed '+${JSON.stringify(text ?? sel)}:'NOTHING '+${JSON.stringify(text ?? sel)}})()`).then((r) => log(r));
const back = async () => { await js('window.__closeTopLayer?.()'); await settle(500); };
const tab = (n) => tap(`.dock button[aria-label="${n}"]`, 0, 1200);
// The day that the app takes for today.
let shim; const today = async (iso) => { if (shim) await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: shim }); const r = await send('Page.addScriptToEvaluateOnNewDocument', { source: `(()=>{const D=Date,off=D.parse('${iso}T10:20:00+05:30')-D.now();class N extends D{constructor(...a){a.length?super(...a):super(D.now()+off)}static now(){return D.now()+off}}window.Date=N})()` }); shim = r.result.identifier; };
const more = [...events, ...[['2027-01-31', 'Kala Ghoda Arts Festival opening ceremony', '🎭'], ['2027-02-01', 'Rent', '🏠'], ['2027-05-31', 'Report', ''], ['2027-08-01', 'Friendship Day', '🤝'], ['2027-01-15', 'Dentist', ''], ['2027-01-15', 'Call Asha', ''], ['2027-01-15', 'Gym', '']].map(([date, title, emoji], i) => ({ id: 'z' + i, title, date, ...(emoji && { emoji }), color: ['#0f766e', '#5b3cc4', '#3b82f6'][i % 3], time: '09:30', recurring: 'none', calendarType: 'gregorian' })), { id: 'h1', title: 'May holiday', date: '2027-05-31', recurring: 'none', holiday: true, calendarType: 'gregorian', color: '#d9545c' }, { id: 'h2', title: 'August holiday', date: '2027-08-01', recurring: 'none', holiday: true, calendarType: 'gregorian', color: '#d9545c' }];
const set = (o) => two({ design, gridLines: true, moonRing: true, hijriSettings: { language: 'urdu' }, panchangSettings: { language: 'hindi' }, sounds: { on: false }, ...o });
const picker = async (n, o) => { await press('.big-title, .wall-title, .spans button, .tide-title button, .poster-title button'); await settle(900); await both(`${n}-pick`); await down(`${n}-pick`, 2); for (const c of ['Hijri', 'Panchang']) if (o.includes(c)) { await press('.picker-calendars button', c); await settle(600); await js(`(()=>{const g=document.querySelector('.picker-grid');if(g)g.scrollTop=0})()`); await both(`${n}-pick-${c}`); } await press('.year-open'); await both(`${n}-pick-years`); await back(); };
const card = async (n) => { const b = await box('.cell.today, .cell[aria-current], .tide-day[aria-current], .marble-day[aria-current], .grid-page:not([inert]) button[aria-current="date"]'); if (!b) return log('no day to hold'); sh(`input swipe ${[b.x + b.w / 2, b.y + b.h / 2, b.x + b.w / 2, b.y + b.h / 2].map((v) => Math.round(v * 3)).join(' ')} 900`); await settle(900); await both(`${n}-held`); await back(); };
async function all(theme) {
  const n = theme; await today('2027-01-01'); await use(set({ theme }), more, trackers); if (theme === 'light') await awake(); await tab('Month');
  await both(`${n}-month`); await picker(n, ['Hijri']); await card(n); await down(`${n}-month`);
  await js(`document.querySelector('.month-page').scrollTop=0`); await press('button', 'My trackers'); await settle(600); await js(`[...document.querySelectorAll('button')].find((e)=>/My trackers/.test(e.textContent))?.scrollIntoView({block:'center'})`); await both(`${n}-trackers`); await press('button', 'Add a tracker'); await settle(600); await both(`${n}-tracker-form`); await back();
  await tab('Day'); await both(`${n}-day`); await down(`${n}-day`);
  await tab('Events'); await both(`${n}-events`); await down(`${n}-events`, 6);
  await tab('Settings'); await both(`${n}-settings`); await down(`${n}-settings`, 6);
  if (design === 'wall') { await tab('Events'); await press('.page-events .page-head button', 'dd event'); await settle(900); } else await tap('.dock-add', 0, 1000); await both(`${n}-new`); await down(`${n}-new`, 4); await back();
}
const month = async (n, iso, o, cals = []) => { await today(iso); await use(set(o), more, trackers); await tab('Month'); await both(`${n}-month`); if (cals.length) await picker(n, cals); else { await press('.big-title, .wall-title, .spans button'); await both(`${n}-pick`); await back(); } };
await start();
if (!only || only === 'light') await all('light');
if (!only || only === 'dark') await all('dark');
if (!only || only === 'odd') {
  if (only) { await use(set({ theme: 'light' }), more, trackers); await awake(); }
  const three = ['gregorian', 'hijri', 'panchang'];
  await month('last-first', '2027-05-31', { theme: 'dark', enabledCalendars: three });
  await month('first-last', '2027-08-01', { theme: 'light', enabledCalendars: three, primaryCalendar: 'hijri' }, ['Panchang']);
  await month('end', '2027-01-31', { theme: 'light', enabledCalendars: three, firstDayOfWeek: 1 });
  await month('hindi', '2027-02-21', { theme: 'light', enabledCalendars: three, primaryCalendar: 'panchang' });
  await month('tall', '2027-01-31', { theme: 'light', cellShape: 'tall' });
  await month('times', '2027-01-15', { theme: 'dark', dayTimes: true });
  await today('2027-01-01'); await use(set({ theme: 'light', monthView: 'week', enabledCalendars: three }), more, trackers); await both('week');
  for (const p of ['Design', 'Fonts', 'Sound and touch', 'Gregorian', 'Hijri', 'Panchang', 'Look of the month', 'Picture above the month', 'Location', 'My holidays', 'Event alerts', 'Print or save']) { const q = p.split(' ')[0].toLowerCase(); await back(); await back(); await tab('Month'); await tab('Settings'); await js(`(()=>{const b=[...document.querySelectorAll('.page-settings button')].find((e)=>e.textContent.trim().startsWith(${JSON.stringify(p)})||(e.getAttribute('aria-label')||'').startsWith(${JSON.stringify(p)}))||document.querySelector('.page-settings .to-${q}');b?.click();return b?b.className+' '+b.textContent.slice(0,30):'NONE'})()`).then((r) => log(p, String(r))); await settle(800); await both(`page-${q}`); await down(`page-${q}`, 3); await back(); }
  await pixels('1080x2000', 480);
  await month('small', '2027-05-31', { theme: 'light', enabledCalendars: three });
  await month('small-aug', '2027-08-01', { theme: 'dark' }, ['Hijri']);
  for (const t of ['Day', 'Events', 'Settings']) { await tab(t); await both(`small-${t}`); await down(`small-${t}`, 4); }
}
close(); process.exit(0);
