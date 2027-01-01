import type { Design, SoundChoices } from '../types';
import { isQuiet, tick } from '../native';

/*
 * The sounds of what moves. Every one is a recording of a real thing, free for anyone to use (public/sounds/SOURCES.txt). Each belongs
 * to a movement that has a switch of its own in Settings. A phone on silent or vibrate stays silent, and nothing runs while nothing sounds.
 */
export type Movement = Exclude<keyof SoundChoices, 'on' | 'touch'>;
type File = 'paper-move' | 'paper-land' | 'paper-tear' | 'stone-1' | 'stone-2' | 'stone-3' | 'stone-roll' | 'water-move' | 'water-in' | 'water-drop' | 'light-bend' | 'light-touch' | 'press' | 'pin' | 'tile-1' | 'tile-2' | 'tile-3';
export const MOVEMENTS: { design: string; sounds: { id: Movement; name: string; try: () => void }[] }[] = [
  { design: 'Marbles', sounds: [{ id: 'roll', name: 'Stones rolling', try: () => trial('roll') }, { id: 'knock', name: 'Stones knocking together', try: () => { knock(0.9); setTimeout(() => knock(0.5), 90); setTimeout(() => knock(0.25), 170); } }] },
  { design: 'Tide', sounds: [{ id: 'water', name: 'Water coming in', try: () => play('water', 'water-in') }, { id: 'drop', name: 'Reaching today', try: () => play('drop', 'water-drop') }] },
  { design: 'Poster', sounds: [{ id: 'page', name: 'Page turning', try: () => { trial('page'); landing(0.7); } }, { id: 'pin', name: 'A date put up', try: () => play('pin', 'pin') }] },
  { design: 'Dark matter', sounds: [{ id: 'light', name: 'Light bending', try: () => play('light', 'light-bend') }, { id: 'glow', name: 'Touching the light', try: () => play('glow', 'light-touch', 0.7) }] },
  { design: 'Wall calendar', sounds: [{ id: 'tear', name: 'Leaf torn off', try: () => play('tear', 'paper-tear') }, { id: 'press', name: 'Month being printed', try: () => play('press', 'press') }] },
  { design: 'Colour tiles', sounds: [{ id: 'tile', name: 'Tiles turning', try: () => tiles() }] },
];

let chosen: SoundChoices | null = null, context: AudioContext | null = null, out: GainNode | null = null, rest = 0, quiet = { at: 0, is: false };
const files = new Map<File, Promise<AudioBuffer | null>>();
/** Nothing sounds, and the phone's audio is left alone, until the page has been touched: what moves by itself as the app opens is silent. */
let touched = false;
if (typeof document !== 'undefined') {
  document.addEventListener('pointerdown', () => { touched = true; }, { capture: true, once: true, passive: true });
  // The end of the first touch lets a page sound, so the player is woken then and the next movement is heard.
  document.addEventListener('pointerup', () => setTimeout(() => { if (chosen?.on && typeof AudioContext !== 'undefined' && !isQuiet()) awake(); }, 0), { capture: true, once: true, passive: true });
}
export const setSounds = (s: SoundChoices) => { chosen = s; };

const wanted = (m: Movement) => {
  if (!touched || !chosen?.on || !chosen[m] || typeof AudioContext === 'undefined' || document.hidden) return false;
  const now = Date.now();
  if (now - quiet.at > 1000) quiet = { at: now, is: isQuiet() };
  return !quiet.is;
};
/** The player, awake only while there is something to hear. */
function awake(): AudioContext {
  if (!context) { context = new AudioContext({ latencyHint: 'interactive' }); out = context.createGain(); out.gain.value = 0.8; out.connect(context.destination); }
  if (context.state === 'suspended') void context.resume();
  clearTimeout(rest); rest = window.setTimeout(() => { void context?.suspend(); }, 4000);
  return context;
}
/** Read and unpacked away from the phone's player, so that this can be done before anything may sound. */
const get = (name: File) => { let f = files.get(name); if (!f) { f = fetch(`${import.meta.env.BASE_URL}sounds/${name}.ogg`).then((r) => r.arrayBuffer()).then((b) => new OfflineAudioContext(1, 1, 48000).decodeAudioData(b)).catch(() => { files.delete(name); return null; }); files.set(name, f); } return f; };

/** Plays a sound once. A little is left to chance in its pitch, as no two knocks are alike. */
export function play(m: Movement, name: File, loud = 1, pitch = 1, after = 0, skip = 0) {
  if (loud < 0.02 || !wanted(m)) return;
  const c = awake(), asked = c.currentTime;
  void get(name).then((b) => {
    // Too late to belong to what was seen.
    if (!b || !out || c.currentTime - asked > 0.25) return;
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = pitch * (0.96 + Math.random() * 0.08); g.gain.value = Math.min(1, loud); s.connect(g).connect(out); s.start(Math.max(c.currentTime, asked + after), skip);
  });
}

/** A sound that lasts as long as its movement, as loud as the movement is quick. It stops by itself when it is no longer told how loud. */
function bed(m: Movement, name: File, most: number, pace: [number, number] = [0.85, 0.35]) {
  let on: { s: AudioBufferSourceNode; g: GainNode } | null = null, stop = 0, wait = false;
  const end = () => { if (!on || !context) return; const { s, g } = on; on = null; g.gain.setTargetAtTime(0, context.currentTime, 0.04); s.stop(context.currentTime + 0.25); };
  return (level: number) => {
    if (level <= 0.01 || !wanted(m)) { if (on && !stop) stop = window.setTimeout(() => { stop = 0; end(); }, 60); return; }
    clearTimeout(stop); stop = window.setTimeout(() => { stop = 0; end(); }, 140);
    const c = awake();
    if (on) { on.g.gain.setTargetAtTime(level * most, c.currentTime, 0.03); on.s.playbackRate.setTargetAtTime(pace[0] + pace[1] * level, c.currentTime, 0.05); return; }
    if (wait) return;
    wait = true;
    void get(name).then((b) => { wait = false; if (!b || !out || on || !stop) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; s.connect(g).connect(out); s.start(0, Math.random() * b.duration); g.gain.setTargetAtTime(level * most, c.currentTime, 0.03); on = { s, g }; });
  };
}
const paper = bed('page', 'paper-move', 1.25, [0.94, 0.14]);
/** Paper on paper. Even a slow page can be heard, so the quiet end is brought up. */
export const rustle = (level: number) => paper(level > 0 ? level ** 0.62 : 0);
export const rolling = bed('roll', 'stone-roll', 0.9), washing = bed('water', 'water-move', 0.8);
/** Runs a lasting sound up and down once, to hear what it is like. */
function trial(m: 'roll' | 'page') { const t0 = performance.now(), step = () => { const k = (performance.now() - t0) / 700; if (k >= 1) return; (m === 'roll' ? rolling : rustle)(Math.sin(Math.PI * k)); requestAnimationFrame(step); }; step(); }

export const knock = (hard: number) => play('knock', `stone-${1 + Math.floor(Math.random() * 3)}` as File, hard ** 1.3 * 0.9, 0.92 + 0.12 * hard);
/** A few tiles going over, one just after another. */
export const tiles = () => [0, 1, 2, 3, 4, 5].forEach((i) => play('tile', `tile-${1 + (i % 3)}` as File, 0.5 - i * 0.05, 1, i * 0.055));

/** Where in its recording the sheet comes down, in seconds. */
const LANDS = 0.5;
/** A sheet that will have come down after so many seconds. The recording begins early enough to meet it there. */
export const landing = (after: number, loud = 1) => play('page', 'paper-land', loud, 1, Math.max(0, after - LANDS), Math.max(0, LANDS - after));
const NEEDS: Record<Design, File[]> = {
  marble: ['stone-roll', 'stone-1', 'stone-2', 'stone-3'], tide: ['water-move', 'water-drop', 'water-in'], poster: ['paper-move', 'paper-land', 'pin'],
  matter: ['light-bend', 'light-touch'], wall: ['paper-tear', 'press'], tiles: ['tile-1', 'tile-2', 'tile-3'],
};
/** Fetches what a design will need once the page is at rest, so that its first sound is on time. */
export const ready = (design: Design) => {
  if (typeof OfflineAudioContext === 'undefined') return;
  setTimeout(() => { if (chosen?.on) NEEDS[design].forEach((n) => void get(n)); }, 1200);
};

let felt = 0;
/** A light tick under the finger, never more than a few in a moment. */
export function feel() { const now = performance.now(); if (!chosen?.touch || now - felt < 45) return; felt = now; tick(); }
