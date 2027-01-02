/**
 * Bridge to the Android shell (see android/.../MainActivity.kt).
 *
 * The packaged app has no network permission and no download manager, so a
 * generated file is handed to Kotlin, which writes it into the public
 * Downloads collection. In a browser the same bytes go through a normal
 * anchor download.
 */

import type { Design } from './types';

interface AndroidBridgeShape {
  saveFile(name: string, mimeType: string, base64: string): string;
  beginFile?(name: string, mimeType: string): boolean;
  addToFile?(base64: string): boolean;
  finishFile?(): boolean;
  dropFile?(): void;
  openSaved?(): boolean;
  setStatusIcons?(dark: boolean): void;
  setFoot?(color: string, light: boolean): void;
  holdFeedback?(): void;
  tick?(): void;
  isQuiet?(): boolean;
  setWidgets?(json: string): void;
  widgets?(): string;
  addWidget?(): void;
  dressWidget?(id: number): void;
  setAlerts?(json: string): void;
  alertStatus?(): string;
  allowAlerts?(what: string): void;
  tryAlert?(json: string): void;
  startDate?(): string;
  startPage?(): string;
  locate?(): void;
  calendarAllowed?(): boolean;
  allowCalendar?(): void;
  calendar?(id: number, what: string, json: string): void;
  calendarNow?(what: string, json: string): string;
  watchCalendar?(json: string): void;
  openCalendar?(what: string, event: string, begin: string): void;
}

declare global {
  interface Window {
    AndroidBridge?: AndroidBridgeShape;
  }
}

export function isNativeApp(): boolean {
  return typeof window !== 'undefined' && !!window.AndroidBridge;
}

/** Dark status-bar icons over a light page, white ones over the sky. */
export const setStatusIcons = (dark: boolean) => window.AndroidBridge?.setStatusIcons?.(dark);

/** Carries the colour a page ends in on behind the phone's own bar at the foot. Takes what the browser says a colour is, "rgb(3, 35, 27)". */
export const setFoot = (rgb: string) => {
  const [r, g, b] = (rgb.match(/[\d.]+/g) ?? []).map(Number);
  if (b !== undefined) window.AndroidBridge?.setFoot?.(`#${[r, g, b].map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`, r * 0.3 + g * 0.59 + b * 0.11 > 140);
};

/** The small tap felt when a finger is kept on something. */
export const holdFeedback = () => window.AndroidBridge?.holdFeedback?.();

/** A light tick, felt as something is passed while dragging. */
export const tick = () => window.AndroidBridge?.tick?.();
/** Whether the phone is set to be silent or only to vibrate. */
export const isQuiet = () => window.AndroidBridge?.isQuiet?.() ?? false;
/** The coming days, for the home-screen widgets. */
export const setWidgets = (json: string) => window.AndroidBridge?.setWidgets?.(json);
/** One of this app's widgets on the home screen. With no design of its own it goes with the app. */
export interface PlacedWidget { id: number; name: string; design?: Design; mode?: 'phone' | 'light' | 'dark' }
export const hasWidgets = () => typeof window !== 'undefined' && !!window.AndroidBridge?.widgets;
export const placedWidgets = () => window.AndroidBridge?.widgets?.() ?? '[]';
export const addWidget = () => window.AndroidBridge?.addWidget?.();
/** Opens the page where one widget is given its design. */
export const dressWidget = (id: number) => window.AndroidBridge?.dressWidget?.(id);
export const setAlerts = (json: string) => window.AndroidBridge?.setAlerts?.(json);
export const alertStatus = () => window.AndroidBridge?.alertStatus?.();
export const allowAlerts = (what: 'notify' | 'exact' | 'full') => window.AndroidBridge?.allowAlerts?.(what);
export const tryAlert = (json: string) => window.AndroidBridge?.tryAlert?.(json);
/** The day of a notification that was tapped, once. */
export const startDate = () => window.AndroidBridge?.startDate?.() || null;
/** What was chosen by a long press on the app's icon, once. */
export const startPage = () => window.AndroidBridge?.startPage?.() || null;

/** Where this device is, asked once. The app reads it from the phone itself; a browser asks in its own way. */
export function whereAmI(): Promise<{ latitude: number; longitude: number }> {
  return new Promise((done, fail) => {
    const app = window.AndroidBridge;
    if (app?.locate) {
      window.addEventListener('app-place', (e) => {
        const { lat, lon, why } = (e as CustomEvent<{ lat?: number; lon?: number; why?: string }>).detail;
        if (lat !== undefined && lon !== undefined) done({ latitude: lat, longitude: lon }); else fail(new Error(why ?? 'none'));
      }, { once: true });
      app.locate();
    } else if (navigator.geolocation) navigator.geolocation.getCurrentPosition((p) => done(p.coords), (e) => fail(new Error(e.code === 1 ? 'refused' : 'none')), { timeout: 20_000, maximumAge: 1_800_000 });
    else fail(new Error('none'));
  });
}

/** Strips the `data:<mime>;base64,` prefix. */
function payloadOf(dataUrl: string): string {
  const comma = dataUrl.indexOf(',');
  return comma === -1 ? dataUrl : dataUrl.slice(comma + 1);
}

/**
 * Saves a base64 data URL as `name`. Returns the human-readable destination
 * ("Downloads" in the app, a browser download otherwise).
 */
export function saveDataUrl(name: string, mimeType: string, dataUrl: string): string {
  if (isNativeApp()) {
    return window.AndroidBridge!.saveFile(name, mimeType, payloadOf(dataUrl));
  }

  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  return 'your downloads folder';
}

/** Saves raw base64 bytes (no data-URL prefix). */
export function saveBase64(name: string, mimeType: string, base64: string): string {
  return saveDataUrl(name, mimeType, `data:${mimeType};base64,${base64}`);
}

function toBase64(bytes: Uint8Array): string {
  let text = '';
  for (let i = 0; i < bytes.length; i += 32768) text += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(text);
}

/** Shows the file saved last in whichever app the phone opens it with. Not offered in a browser, which shows its own. */
export const openSaved = typeof window !== 'undefined' && window.AndroidBridge?.openSaved ? () => window.AndroidBridge!.openSaved!() : undefined;

export interface OpenFile { write(bytes: Uint8Array): void; finish(): string; drop(): void }

/** A file written as it is made, for ones too large to hold. */
export function openFile(name: string, mimeType: string): OpenFile {
  const app = window.AndroidBridge;
  if (app?.beginFile) {
    const must = (ok: boolean) => { if (!ok) throw new Error('there may not be enough space on the phone'); };
    must(app.beginFile(name, mimeType));
    return {
      write: (bytes) => { for (let i = 0; i < bytes.length; i += 786_432) must(app.addToFile!(toBase64(bytes.subarray(i, i + 786_432)))); },
      finish: () => { must(app.finishFile!()); return 'Downloads'; },
      drop: () => app.dropFile!(),
    };
  }
  const parts: Uint8Array<ArrayBuffer>[] = [];
  return {
    write: (bytes) => { parts.push(new Uint8Array(bytes)); },
    finish: () => {
      const url = URL.createObjectURL(new Blob(parts, { type: mimeType })), a = document.createElement('a');
      a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      return 'your downloads folder';
    },
    drop: () => { parts.length = 0; },
  };
}

/* ---------- the phone's calendars ---------- */

export const hasCalendar = () => typeof window !== 'undefined' && !!window.AndroidBridge?.calendar;
export const calendarAllowed = () => window.AndroidBridge?.calendarAllowed?.() ?? false;
type Answer = Record<string, unknown> & { error?: string };
const asked = new Map<number, (a: Answer) => void>();
let count = 0;
if (typeof window !== 'undefined') window.addEventListener('app-calendar', (e) => {
  const { what, with: told } = (e as CustomEvent<{ what: string; with: { id?: number; answer?: Answer } }>).detail;
  if (what === 'answer' && told.id !== undefined) { asked.get(told.id)?.(told.answer!); asked.delete(told.id); }
});
/** Asks the phone's calendar something. What fails comes back as an error in words, never as a broken promise. */
export const calendar = <T,>(what: 'calendars' | 'read' | 'made' | 'add' | 'change' | 'remove', o: object = {}): Promise<T & { error?: string }> => new Promise((done) => {
  const app = window.AndroidBridge; if (!app?.calendar) { done({ error: 'none' } as T & { error?: string }); return; }
  const id = ++count; asked.set(id, done as (a: Answer) => void); app.calendar(id, what, JSON.stringify(o));
});
/** The same at once. Only for the little that the first picture of the month needs. */
export const calendarNow = <T,>(what: 'calendars' | 'read', o: object = {}): (T & { error?: string }) | null => { try { return JSON.parse(window.AndroidBridge!.calendarNow!(what, JSON.stringify(o))); } catch { return null; } };
export const allowCalendar = (): Promise<{ allowed: boolean; shut: boolean }> => new Promise((done) => {
  const hear = (e: Event) => { const { what, with: told } = (e as CustomEvent<{ what: string; with: { allowed: boolean; shut: boolean } }>).detail; if (what !== 'allowed') return; window.removeEventListener('app-calendar', hear); done(told); };
  window.addEventListener('app-calendar', hear);
  window.AndroidBridge?.allowCalendar?.();
});
export const watchCalendar = (calendars: { id: number; color: string }[]) => window.AndroidBridge?.watchCalendar?.(JSON.stringify({ calendars }));
export const openCalendar = (what: 'event' | 'account' | 'settings', event = 0, begin = 0) => window.AndroidBridge?.openCalendar?.(what, String(event), String(begin));
