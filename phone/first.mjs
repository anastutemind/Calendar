// What a new install opens in, and what an update from an earlier version leaves as it was.
import { execFileSync } from 'node:child_process';
import { sh, log, install, start, js, settle, shot, tap, wait, close } from './phone.mjs';
const APP = 'com.anaskhan.celestialcalendar.debug', look = () => js("(()=>{const s=JSON.parse(localStorage.getItem('calendar-settings-v4')||'{}'),d=document.documentElement.dataset;return [d.design,d.theme,s.design,s.theme,s.cellShape].join(' ')})()");
const check = (ok, ...w) => log(ok ? 'ok ' : 'BAD', ...w), version = () => sh(`dumpsys package ${APP} | grep -m1 versionName`).trim();
// The first moments of a start, one picture after another.
const opening = async (n) => { close(); sh(`am force-stop ${APP}`); await wait(1500); sh(`mkdir -p /sdcard/o; rm -f /sdcard/o/*; monkey -p ${APP} -c android.intent.category.LAUNCHER 1 > /dev/null; for i in 1 2 3 4 5 6 7 8; do screencap -p /sdcard/o/$i.png; done`); for (const i of [1, 2, 3, 4, 5, 6, 7, 8]) execFileSync('adb', ['pull', `/sdcard/o/${i}.png`, `out/${n}-open-${i}.png`]); };
const month = async (n) => { await settle(1200); shot(n); };
if (!/fresh/.test(process.env.PART)) {
// An update from the version on the phone, with nothing ever changed in it.
const from = version(); await start(); await wait(3000); const was = await look(); log('before', from, was); await month('old-month');
close(); sh(`am force-stop ${APP}`); await wait(2000); install('.'); await opening('updated'); await start(); await wait(2500); const now = await look();
check(now === was && now.startsWith('matter dark matter dark'), 'an untouched app keeps its look', from, '->', version(), '|', was, '->', now); await month('updated-month');
// The same with a look of one's own.
close(); sh(`pm uninstall ${APP}`); install('before'); await start(); await wait(2500); await js("(()=>{const k='calendar-settings-v4',s=JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify({...s,design:'tide',theme:'dark'}));return 1})()"); await wait(1500);
close(); sh(`am force-stop ${APP}`); await wait(2000); install('.'); await start(); await wait(2500); const own = await look(); check(own.startsWith('tide dark tide dark'), 'a chosen look is kept', own);
}
// Fresh on a phone that is itself in dark mode.
if (!/fresh/.test(process.env.PART)) { close(); process.exit(0); }
try { sh(`pm uninstall ${APP}`); } catch { /* not there yet */ } sh('cmd uimode night yes'); install('.'); await opening('fresh'); await start(); await wait(2500); const fresh = await look(); check(fresh === 'marble light marble light square', 'a new install on a dark phone', fresh); await month('fresh-month');
await js('window.__closeTopLayer?.()'); await tap('.dock button[aria-label="Settings"]', 0, 1500); await js("document.querySelector('.to-design').click()"); await month('fresh-design'); check((await js("document.querySelector('.design-choice').textContent")) === 'Marbles', 'Marbles stands first');
// Changed, it stays changed, and the phone's own screen at the start follows.
await js("[...document.querySelectorAll('.page-head button')].pop().click()"); await wait(1500); await opening('changed'); await start(); await wait(2500); const dark = await look(); check(dark.startsWith('marble dark'), 'a change is kept', dark);
close(); process.exit(0);
