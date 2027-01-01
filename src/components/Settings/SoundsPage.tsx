import { useSettings } from '../../context/SettingsContext';
import { MOVEMENTS, feel, setSounds } from '../../designs/sound';
import type { SoundChoices } from '../../types';
import { Icon, Toggle } from '../ui';

/** One switch for all sounds, one for the ticks, and one for every movement. A sound is heard when it is switched on. */
export function SoundsPage() {
  const { settings, updateSettings } = useSettings(), { sounds } = settings;
  const set = (u: Partial<SoundChoices>) => { const next = { ...sounds, ...u }; setSounds(next); updateSettings({ sounds: next }); };
  return (<>
    <div className="settings-card">
      <Toggle checked={sounds.on} onChange={(on) => set({ on })} label="Sounds" description="Quiet when your phone is on silent or vibrate" />
      <Toggle checked={sounds.touch} onChange={(touch) => { set({ touch }); if (touch) feel(); }} label="Vibration" description="Light ticks under your finger" />
    </div>
    {sounds.on && MOVEMENTS.map((m) => (
      <div key={m.design} className="settings-card sound-choices">
        <h3>{m.design}</h3>
        {m.sounds.map((s) => (
          <div key={s.id} className="sound-choice">
            <button type="button" className="round" disabled={!sounds[s.id]} onClick={s.try} aria-label={`Hear it: ${s.name}`}><Icon name="play" size={16} /></button>
            <Toggle checked={sounds[s.id]} onChange={(on) => { set({ [s.id]: on }); if (on) s.try(); }} label={s.name} />
          </div>
        ))}
      </div>
    ))}
  </>);
}
