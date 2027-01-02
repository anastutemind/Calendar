// The app is never left empty when Android starts its screen over while the page is still on its way: with the sync off, and with it on.
import { adb, boot, install, start, awake, js, wait, close, sh, log, shot } from './phone.mjs';
import { APP, MAIL, calendars, check, iso, meeting } from './calendars.mjs';
await boot(); const C = calendars(); meeting(C.Work, 'Team review', iso(2), '11:00'); meeting(C[MAIL], 'Car service', iso(1), '10:00');
const mine = [{ id: '2', title: 'Dentist', date: iso(3), time: '16:30', recurring: 'none', calendarType: 'gregorian' }], on = { on: true, shown: [`${MAIL}|${MAIL}`, 'yourname@company.com|work@group.calendar.google.com'], to: `${MAIL}|${MAIL}` };
const pages = async () => { const pid = sh(`pidof ${APP}`).split(/\s+/)[0]; adb('forward', 'tcp:9223', `localabstract:webview_devtools_remote_${pid}`); return (await (await fetch('http://127.0.0.1:9223/json', { signal: AbortSignal.timeout(4000) })).json()).filter((p) => p.type === 'page').map((p) => p.url); };
const there = async () => { let u = []; for (let k = 0; k < 20; k++) { try { u = await pages(); if (u.some((x) => x.startsWith('http'))) return true; } catch { /* not yet */ } await wait(500); } return false; };
let scale = 1; const sums = {}, other = () => { scale = scale === 1 ? 1.05 : 1; return scale; };
for (const [name, dir, times, sync] of [['before', 'before', 10, false], ['sync off', '.', 20, false], ['sync on', '.', 20, true]]) {
  try { sh(`pm uninstall ${APP}`); } catch { /* not there */ } if (sync) install(dir, '-g'); else install(dir); await start(); await awake();
  await js(`localStorage.setItem('calendar-settings-v4',${JSON.stringify(JSON.stringify({ design: 'marble', theme: 'light', placeAsked: 'later', sounds: { on: false } }))});localStorage.setItem('calendar-events',${JSON.stringify(JSON.stringify(mine))});${sync ? `localStorage.setItem('calendar-google',${JSON.stringify(JSON.stringify(on))});` : ''}1`); await wait(6000); close();
  log('version', name, sh(`dumpsys package ${APP} | grep -m1 versionName`)); let blank = 0, over = 0;
  for (let i = 0; i < times; i++) {
    sh(`am force-stop ${APP}`); await wait(900); sh('logcat -b events -c'); const late = (i * 2 / times).toFixed(2);
    sh(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1; sleep ${late}; settings put system font_scale ${other()}`); await wait(4000);
    const ok = await there(), made = Number(sh("logcat -d -b events | grep -cE 'wm_relaunch_(resume_)?activity.*celestial|wm_on_create_called.*celestial'; true")); if (!ok) { blank++; if (blank < 3) { shot(`opening-${name.replace(' ', '-')}-${i}`); if (dir === '.') log('LOG', sh('logcat -d -t 300 | grep -iE "celestial|chromium|cr_" | cut -c1-240 | tail -40')); } } if (made > 1) over++;
    log(ok ? 'ok ' : dir === '.' ? 'BAD' : 'empty', name, `after ${late} s`, 'screen made', String(made), 'times');
  }
  sums[name] = { blank, over, times }; log('SUM', name, sums[name]);
  if (dir === '.') {
    check(blank === 0 && over > 0, name, 'never empty, and the screen was started over in', over); for (let i = 0; i < 3; i++) { sh(`settings put system font_scale ${other()}`); await wait(4000); check(await there(), name, 'started over once it was open'); }
    await start(); await wait(4000); check(JSON.parse(await js("localStorage.getItem('calendar-events')"))[0].title === 'Dentist', name, 'the event is still there'); check(!!JSON.parse(await js("localStorage.getItem('calendar-google')||'{}'")).on === sync, name, 'the sync is as it was'); shot(`opening-${name.replace(' ', '-')}-end`); close();
  }
}
check(sums.before.blank > 0, 'this does leave 4.5.0 empty, so it tries the right thing', sums.before); sh('settings put system font_scale 1.0'); process.exit(0);
