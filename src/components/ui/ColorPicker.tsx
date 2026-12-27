import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { isHex, toHex, toHsv, type Hsv } from '../../utils/hsv';
import { Icon } from './Icon';

const READY: Record<string, string> = {
  '#c0262d': 'Red', '#d9541e': 'Orange', '#b7791f': 'Amber', '#3f7d20': 'Green', '#0f766e': 'Teal', '#0e7490': 'Sea blue',
  '#1d4ed8': 'Blue', '#5b3cc4': 'Indigo', '#9333a8': 'Purple', '#be185d': 'Pink', '#7a5238': 'Brown', '#64748b': 'Slate',
};
const clamp = (x: number) => Math.min(1, Math.max(0, x));

/**
 * Ready colours one tap away, and any other from a field that opens below them.
 * `plain` adds a first choice that clears the colour; `shown` is how a colour will really look.
 */
export function ColorPicker({ value, onChange, label, plain, shown = (c) => c }: {
  value: string; onChange: (color: string) => void; label: string; plain?: string; shown?: (color: string) => string;
}) {
  const own = value !== '' && !(value.toLowerCase() in READY);
  const [open, setOpen] = useState(false);
  return (
    <div className="picker">
      <div className="swatches" role="radiogroup" aria-label={label}>
        {plain && <button type="button" role="radio" aria-checked={value === ''} aria-label={plain} title={plain} className="plain" onClick={() => { onChange(''); setOpen(false); }}>{value === '' ? <Icon name="tick" size={18} /> : 'A'}</button>}
        {Object.entries(READY).map(([c, name]) => (
          <button key={c} type="button" role="radio" aria-checked={value.toLowerCase() === c} aria-label={name} title={name} style={{ background: shown(c) }} onClick={() => { onChange(c); setOpen(false); }}>
            {value.toLowerCase() === c && <Icon name="tick" size={18} />}
          </button>
        ))}
        <button type="button" aria-expanded={open} aria-label="Mix a colour" title="Mix a colour" className={`mix ${own ? 'own' : ''}`} style={own ? { background: shown(value) } : undefined} onClick={() => setOpen(!open)}>
          <Icon name={own && !open ? 'tick' : open ? 'close' : 'add'} size={18} />
        </button>
      </div>
      {open && <Mixer value={isHex(value) ? value : '#1d4ed8'} onChange={onChange} />}
    </div>
  );
}

function Mixer({ value, onChange }: { value: string; onChange: (color: string) => void }) {
  // Kept as hue, strength and light, since a black or grey has no hue to come back to.
  const [mix, setMix] = useState<Hsv>(() => toHsv(value));
  const [typed, setTyped] = useState<string | null>(null);
  const set = (next: Hsv) => { setMix(next); setTyped(null); onChange(toHex(next)); };
  const pick = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    set({ ...mix, s: clamp((e.clientX - box.left) / box.width), v: 1 - clamp((e.clientY - box.top) / box.height) });
  };
  const keys = (e: KeyboardEvent) => {
    const by = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, 0.05], ArrowDown: [0, -0.05] }[e.key];
    if (by) { e.preventDefault(); set({ ...mix, s: clamp(mix.s + by[0]), v: clamp(mix.v + by[1]) }); }
  };
  const hex = toHex(mix);
  return (
    <div className="mixer" style={{ '--hue': `hsl(${mix.h} 100% 50%)`, '--now': hex } as CSSProperties} onTouchStart={(e) => e.stopPropagation()}>
      <div className="mixer-field" role="slider" tabIndex={0} aria-label="Strength and light" aria-valuenow={Math.round(mix.s * 100)} aria-valuetext={`Strength ${Math.round(mix.s * 100)}, light ${Math.round(mix.v * 100)}`}
        onKeyDown={keys} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); pick(e); }} onPointerMove={(e) => { if (e.buttons) pick(e); }}>
        <i style={{ left: `${mix.s * 100}%`, top: `${(1 - mix.v) * 100}%` }} />
      </div>
      <input className="mixer-hue" type="range" min={0} max={359} value={Math.round(mix.h)} aria-label="Hue" onChange={(e) => set({ ...mix, h: Number(e.target.value) })} />
      <label className="mixer-code"><i /><span>Colour code</span>
        <input className="field" value={typed ?? hex} maxLength={7} spellCheck={false} onBlur={() => setTyped(null)}
          onChange={(e) => { const t = e.target.value.trim(), c = t.startsWith('#') ? t : `#${t}`; setTyped(t); if (isHex(c)) { setMix(toHsv(c)); onChange(c.toLowerCase()); } }} />
      </label>
    </div>
  );
}
