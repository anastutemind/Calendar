import { useEffect, useRef, type CSSProperties } from 'react';
import { Icon, type IconName } from '../components/ui';
import { PAGES, type SettingsPage } from '../components/Settings/pages';
import { useSettings } from '../context/SettingsContext';
import type { FontChoices, SoundChoices } from '../types';
import { Ball } from './Ball';
import { Field } from './Field';
import { FONTS, SAMPLE } from './fonts';
import { Bed, seatOn } from './MarbleRuns';
import { feel, MOVEMENTS, setSounds } from './sound';
import { stillBall } from './still';
import { usePageWidth } from './room';
import { useBeside } from './beside';
import { HEAD } from './settingParts';

/** Where there is less room, or the design says it with a picture. */
const SHORT: Partial<Record<SettingsPage, string>> = { sounds: 'Sound', holidays: 'Holidays', alerts: 'Alerts' };

/** What a tile shows of the page behind it. */
function Art({ page }: { page: SettingsPage }) {
  if (page === 'design') return <i className="art chips" aria-hidden>{['#3a4bff', '#14b887', '#7a2ff0', '#d3330f', '#ffc928', '#fff'].map((c) => <i key={c} style={{ background: c }} />)}</i>;
  if (page === 'fonts') return <i className="art scripts" aria-hidden><span className="hindi">अ</span><span className="urdu">اب</span><span>Aa</span></i>;
  if (page === 'sounds') return <i className="art"><Bars n={12} /></i>;
  if (page === 'place') return <svg className="art arc" viewBox="0 0 200 48" aria-hidden><path d="M4 44C50 -8 150 -8 196 44" /><circle cx="66" cy="11" r="8" /></svg>;
  if (page === 'look') return <i className="art week" aria-hidden>{['#d3330f', '', '', '', '#14b887'].map((c, i) => <i key={i} style={{ background: c || undefined }} />)}</i>;
  if (page === 'google') return <i className="art twins" aria-hidden><i>{new Date().getDate()}</i><Icon name="sync" size={18} /><i>{new Date().getDate()}</i></i>;
  return <i className="art"><Icon name={PAGES[page].icon} size={22} /></i>;
}

/** The sound of a movement as strokes: tall where it is loud. */
const Bars = ({ n }: { n: number }) => <span className="bars" aria-hidden>{Array.from({ length: n }, (_, i) => <i key={i} style={{ '--h': (0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + 0.6)) * Math.sin((Math.PI * (i + 0.7)) / (n + 0.4))).toFixed(2) } as CSSProperties} />)}</span>;
/** The same as thin lines that swell and die away. */
const Waves = () => (
  <svg className="waves" viewBox="0 0 120 36" preserveAspectRatio="none" aria-hidden>
    {[1, 0.72, 0.46, 0.22].map((h) => <path key={h} d={Array.from({ length: 61 }, (_, i) => { const x = i * 2, far = (x - 60) / 26; return `${i ? 'L' : 'M'}${x} ${(18 - 15 * h * Math.exp(-far * far) * Math.sin(x / 4.6)).toFixed(1)}`; }).join('')} />)}
    <path className="flat" d="M0 18H120" />
  </svg>
);

/** Every page of Settings, as this design shows them. */
export function Hub({ pages, now, onPage, onReset }: { pages: SettingsPage[]; now: Partial<Record<SettingsPage, string>>; onPage: (p: SettingsPage) => void; onReset: () => void }) {
  const { settings, updateSettings } = useSettings(), { design } = settings, tiles = design === 'tiles';
  return (
    <div className={`hub hub-${design}`} {...(design === 'tide' ? { 'data-design': 'tide', 'data-deep': true } : {})}>
      <div className="hub-pages">
        {pages.map((p) => (
          <button key={p} type="button" className={`to-${p}`} onClick={() => onPage(p)}>
            {tiles ? <Art page={p} /> : <i className="hub-mark"><Icon name={PAGES[p].icon} size={20} /></i>}
            <span className="hub-words"><b>{(tiles && SHORT[p]) || PAGES[p].title}</b><small>{tiles && p === 'holidays' && now[p]?.startsWith('None') ? 'None yet' : now[p]}</small></span>
            <Icon name="next" size={16} />
          </button>
        ))}
        {tiles && <English on={settings.englishOnly} set={(englishOnly) => updateSettings({ englishOnly })} short />}
      </div>
      {!tiles && <English on={settings.englishOnly} set={(englishOnly) => updateSettings({ englishOnly })} />}
      <button type="button" className="reset" onClick={onReset}>Reset all settings</button>
      <PolicyLink />
    </div>
  );
}
/** Opens in the browser of the phone, since this app has no way to the internet. */
export const PolicyLink = () => <a className="policy-link" href="https://anastutemind.github.io/celestial-calendar-privacy.html" target="_blank" rel="noreferrer">Privacy policy</a>;
const English = ({ on, set, short = false }: { on: boolean; set: (on: boolean) => void; short?: boolean }) => (
  <label className="toggle hub-english">
    <span className="min-w-0 flex-1"><span className="form-label">{short ? 'All in English' : 'Everything in English'}</span><span className="form-hint">{short ? (on ? 'On' : 'Off') : 'English month names, and 0 to 9 in every calendar'}</span></span>
    <input type="checkbox" role="switch" aria-label="Everything in English" checked={on} onChange={(e) => set(e.target.checked)} /><i aria-hidden />
  </label>
);

const SCRIPTS: { of: keyof FontChoices; title: string; language: string; lang: string }[] = [{ of: 'hindi', title: 'Panchang', language: 'hindi', lang: 'hi' }, { of: 'urdu', title: 'Urdu', language: 'urdu', lang: 'ur' }, { of: 'english', title: 'English', language: 'english', lang: 'en' }];
/** The lettering of each script: large in the one that is chosen, with the five to choose from under it. */
export function Lettering() {
  const { settings, updateSettings } = useSettings(), { fonts, design } = settings, width = Math.min(520, usePageWidth());
  return (
    <div className={`letters letters-${design}`}>
      {SCRIPTS.map(({ of, title, language, lang }, row) => {
        const all = FONTS[of], chosen = all.find((f) => f.value === fonts[of])!, face = (f: string) => (f === 'own' ? undefined : { fontFamily: `'${f}'` }), at = (i: number) => (width / 5) * (i + 0.5) + (2 - i) * 4, r = (i: number) => (all[i].value === fonts[of] ? 31 : 23.5) * Math.min(1, width / 412);
        return (
          <section key={of} className={`letter-set of-${of}`}>
            <header><h3>{title}</h3><p><b>{chosen.value === 'own' ? 'Its own' : chosen.name}</b><span>{chosen.about}</span></p></header>
            <p className={`letter-word ${language}`} lang={lang} style={face(chosen.value)}><span>{SAMPLE[of][0]}</span><span>{SAMPLE[of][1]}</span></p>
            <div className="letter-picks" role="radiogroup" aria-label={`${title} font`}>
              {design === 'marble' && <Bed width={width} top={62} lean={row % 2 ? -1 : 1} from={[22, 38, 30][row]} />}
              {design === 'matter' && <Field width={width} height={84} gap={5} strength={0.34} bodies={all.map((_, i) => ({ x: at(i), y: 42, r: r(i) }))} />}
              {all.map((f, i) => {
                const on = f.value === fonts[of];
                return (
                  <button key={f.value} type="button" role="radio" aria-checked={on} aria-label={`${f.name}. ${f.about}`} onClick={() => updateSettings({ fonts: { ...fonts, [of]: f.value } })}>
                    <span className={`letter-seat ${language}`} lang={lang} style={{ ...face(f.value), ...(design === 'marble' && { width: 2 * r(i), height: 2 * r(i), marginTop: seatOn(width, 62, row % 2 ? -1 : 1, at(i), r(i)) - r(i) }) }}>
                      {design === 'marble' && <Ball size={2 * r(i)} look={stillBall(on ? 'today' : 'ahead', i + row * 5)} />}<i>{SAMPLE[of][1]}</i>
                    </span>
                    <small>{f.value === 'own' ? 'Its own' : f.name}</small>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
      <p className="form-hint">The fonts are used in every design, and on the pages you print.</p>
    </div>
  );
}

/** One switch. It shows the sound it stands for, and can be heard without changing it. */
function Glass({ on, set, name, sub, hear, big = false }: { on: boolean; set: (on: boolean) => void; name: string; sub: string; hear?: () => void; big?: boolean }) {
  return (
    <div className={`glass ${on ? 'on' : ''} ${big ? 'big' : ''}`}>
      {hear && <button type="button" className="glass-try" onClick={hear} aria-label={`Hear it: ${name}`}><Icon name="play" size={16} /></button>}
      <label>
        <i className="glass-art" aria-hidden><Bars n={big ? 20 : 13} /><Waves /><svg className="fill" viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M0 6C20 0 32 1 50 5S82 12 100 5V12H0Z" /></svg></i>
        <span className="glass-words"><b>{name}</b><small>{on || big ? sub : 'Off'}</small></span>
        <input type="checkbox" role="switch" checked={on} onChange={(e) => set(e.target.checked)} /><i className="glass-switch" aria-hidden><span>{on ? 'On' : 'Off'}</span></i>
      </label>
    </div>
  );
}
const BRIEF: Partial<Record<keyof SoundChoices, string>> = { roll: 'Roll', knock: 'Knock', water: 'Water', drop: 'Drop', page: 'Page', pin: 'Pin', light: 'Bend', glow: 'Glow', tear: 'Tear', press: 'Print', tile: 'Turn' };
/** In Marbles the two great switches are stones that light up, and every other one is a stone that rolls across its groove. */
function StoneSounds({ sounds, set, heard }: { sounds: SoundChoices; set: (u: Partial<SoundChoices>) => void; heard: (id: keyof SoundChoices, play: () => void) => void }) {
  const page = usePageWidth(), side = useBeside(), big = side ? Math.round(Math.min(300, page * (side.two ? 0.34 : 0.32), side.tall - HEAD - side.foot - 36)) : Math.min(200, Math.round(page * 0.47)), small = Math.round(big * (side && !side.two ? 0.8 : 0.72));
  const great = (size: number, on: boolean, name: string, icon: IconName, turn: (on: boolean) => void) => (
    <label className={`great-switch ${on ? 'on' : ''}`} style={{ width: size, height: size }}>
      <input type="checkbox" role="switch" aria-label={name} checked={on} onChange={(e) => turn(e.target.checked)} /><Ball look={stillBall(on ? 'today' : 'past', size > 160 ? 1 : 3)} size={size} />
      <span><Icon name={icon} size={Math.round(size * 0.34)} /><b style={{ fontSize: Math.min(17, Math.round(size * 0.108)) }}>{name} {on ? 'on' : 'off'}</b></span>
    </label>
  );
  return (
    <div className="stone-sounds">
      <div className="great-two">{great(big, sounds.on, 'Sounds', 'sound', (on) => set({ on }))}{great(small, sounds.touch, 'Vibration', 'shake', (touch) => { set({ touch }); if (touch) feel(); })}</div>
      <p className="form-hint">Quiet when your phone is on silent. Vibration is light ticks under your finger.</p>
      {sounds.on && <ul>{MOVEMENTS.map((m, row) => (
        <li key={m.design}><h3>{m.design}</h3>{m.sounds.map((s, i) => (
          <div key={s.id} className={`groove ${sounds[s.id] ? 'on' : ''}`}>
            <label><input type="checkbox" role="switch" aria-label={s.name} checked={sounds[s.id]} onChange={(e) => { set({ [s.id]: e.target.checked }); if (e.target.checked) s.try(); }} /><span>{BRIEF[s.id] ?? s.name}</span><i><Ball look={stillBall(sounds[s.id] ? 'today' : 'past', row * 2 + i)} size={small < 128 ? 28 : 32} shadow={false} /></i></label>
            <button type="button" aria-label={`Hear it: ${s.name}`} onClick={() => heard(s.id, s.try)}><Icon name="play" size={14} /></button>
          </div>
        ))}</li>
      ))}</ul>}
      {sounds.on && <p className="form-hint">Tap one to switch it, or its arrow to hear it.</p>}
    </div>
  );
}
/** One switch for all sounds, one for the ticks, and one for every movement. */
export function Movements() {
  const { settings, updateSettings } = useSettings(), { sounds, design } = settings;
  const now = useRef(sounds); useEffect(() => { now.current = sounds; }, [sounds]);
  /** A sound can be heard even where its switch is off. */
  const heard = (id: keyof SoundChoices, play: () => void) => { setSounds({ ...sounds, [id]: true }); play(); setTimeout(() => setSounds(now.current), 1500); };
  const set = (u: Partial<SoundChoices>) => { const next = { ...sounds, ...u }; setSounds(next); updateSettings({ sounds: next }); };
  if (design === 'marble') return <StoneSounds sounds={sounds} set={set} heard={heard} />;
  return (
    <div className={`glasses glasses-${design}`}>
      <section className="masters">
        <Glass big on={sounds.on} set={(on) => set({ on })} name="Sounds" sub="Quiet on silent" />
        <Glass big on={sounds.touch} set={(touch) => { set({ touch }); if (touch) feel(); }} name="Vibration" sub="Light ticks under your finger" />
      </section>
      {sounds.on && MOVEMENTS.map((m) => (
        <section key={m.design} className={`moves of-${m.design.split(' ')[0].toLowerCase()}`}>
          <h3>{m.design}</h3>
          {m.sounds.map((s) => <Glass key={s.id} on={sounds[s.id]} set={(on) => { set({ [s.id]: on }); if (on) s.try(); }} name={s.name} sub={m.design} hear={() => heard(s.id, s.try)} />)}
        </section>
      ))}
      {sounds.on && <p className="form-hint">Tap one to switch it, or its arrow to hear it.</p>}
    </div>
  );
}
