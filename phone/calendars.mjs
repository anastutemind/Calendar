// Made-up calendars on the virtual phone, put there through Android as an account's own sync would.
import { adb, sh, log } from './phone.mjs';
export const APP = 'com.anaskhan.celestialcalendar.debug', HOST = 'content://com.android.calendar';
export const check = (ok, ...w) => log(ok ? 'ok ' : 'BAD', ...w);
const q = (v) => `'${String(v).replace(/'/g, "'\\''")}'`;
const bind = (o) => Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => `--bind ${q(v === null ? `${k}:n:` : `${k}:${typeof v === 'number' ? (Math.abs(v) > 2 ** 31 ? 'l' : 'i') : 's'}:${v}`)}`).join(' ');
const as = (path, account) => q(`${HOST}/${path}?caller_is_syncadapter=true&account_name=${encodeURIComponent(account)}&account_type=LOCAL`);
export const insert = (path, o, account) => sh(`content insert --uri ${account ? as(path, account) : q(`${HOST}/${path}`)} ${bind(o)}`);
export const update = (path, where, o) => sh(`content update --uri ${q(`${HOST}/${path}`)} ${bind(o)} --where ${q(where)}`);
export const remove = (path, where) => sh(`content delete --uri ${q(`${HOST}/${path}`)} --where ${q(where)}`);
/** Rows as objects. What holds a comma and a name of a column in itself is not asked for. */
export function rows(path, cols, where) {
  const out = sh(`content query --uri ${q(`${HOST}/${path}`)} --projection ${cols.join(':')}${where ? ` --where ${q(where)}` : ''}`);
  return out.split(/\n(?=Row: \d+ )/).filter((l) => l.startsWith('Row:')).map((l) => Object.fromEntries(cols.map((c, i) => { const a = l.indexOf(`${i ? ', ' : ' '}${c}=`), b = i + 1 < cols.length ? l.indexOf(`, ${cols[i + 1]}=`, a) : l.length, v = l.slice(a + c.length + (i ? 3 : 2), b); return [c, v === 'NULL' ? null : v]; })));
}
const argb = (hex) => (0xff000000 | parseInt(hex.slice(1), 16)) | 0;
export const MAIL = 'yourname@gmail.com', WORK = 'yourname@company.com';
export function calendars() {
  for (const [account, name, color, level, owner] of [[MAIL, MAIL, '#dcae58', 700, MAIL], [MAIL, 'Family', '#b3402c', 700, 'family@group.calendar.google.com'], [MAIL, 'Birthdays', '#2f8a4b', 200, 'x#contacts@group.v.calendar.google.com'], [MAIL, 'Holidays in India', '#808080', 200, 'en.indian#holiday@group.v.calendar.google.com'], [WORK, 'Work', '#2b6fb3', 700, 'work@group.calendar.google.com']])
    insert('calendars', { account_name: account, account_type: 'LOCAL', name, calendar_displayName: name, calendar_color: argb(color), calendar_access_level: level, ownerAccount: owner, visible: 1, sync_events: 1, calendar_timezone: 'Asia/Kolkata' }, account);
  for (const account of [MAIL, WORK]) for (const [k, c] of [['1', '#a4bdfc'], ['2', '#7ae7bf'], ['5', '#fbd75b'], ['7', '#46d6db'], ['10', '#51b749'], ['11', '#dc2127']]) insert('colors', { account_name: account, account_type: 'LOCAL', color_type: 1, color_index: k, color: argb(c) }, account);
  const all = rows('calendars', ['_id', 'calendar_displayName', 'account_name']); log('calendars', all);
  return Object.fromEntries(all.map((r) => [r.calendar_displayName, Number(r._id)]));
}
export const pad = (n) => String(n).padStart(2, '0');
/** Days from today, as the phone in India has it. */
export const iso = (n = 0) => new Date(Date.now() + 19800000 + n * 864e5).toISOString().slice(0, 10);
export const at = (date, time) => Date.parse(`${date}T${time}:00+05:30`), midnight = (date) => Date.parse(`${date}T00:00:00Z`);
export const meeting = (calendar_id, title, date, time, more = {}) => insert('events', { calendar_id, title, dtstart: at(date, time), dtend: at(date, time) + 36e5, eventTimezone: 'Asia/Kolkata', ...more });
export const whole = (calendar_id, title, date, days = 1, more = {}) => insert('events', { calendar_id, title, dtstart: midnight(date), dtend: midnight(date) + days * 864e5, allDay: 1, eventTimezone: 'UTC', ...more });
/** The words on one of Android's own buttons, tapped. */
export async function press(re) {
  for (let i = 0; i < 8; i++) {
    const x = sh('uiautomator dump /sdcard/u.xml > /dev/null 2>&1; cat /sdcard/u.xml'), m = new RegExp(`text="(${re})"[^>]*bounds="\\[(\\d+),(\\d+)\\]\\[(\\d+),(\\d+)\\]"`).exec(x);
    if (m) { adb('shell', `input tap ${(+m[2] + +m[4]) / 2} ${(+m[3] + +m[5]) / 2}`); return m[1]; }
    await new Promise((r) => setTimeout(r, 1500));
  }
  return null;
}
