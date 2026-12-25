import { useState, type ReactNode } from 'react';

/** One choice out of a few, all in view. */
export function ButtonGroup<T extends string>({ options, value, onChange, labels }: {
  options: readonly T[]; value: T; onChange: (val: T) => void; labels?: Record<T, string>;
}) {
  return (
    <div className="choices" role="radiogroup">
      {options.map((opt) => (
        <button key={opt} type="button" role="radio" aria-checked={value === opt} onClick={() => onChange(opt)}>{labels?.[opt] ?? opt}</button>
      ))}
    </div>
  );
}

export function FormRow({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="form-row">
      <p className="form-label">{label}</p>
      {hint && <p className="form-hint">{hint}</p>}
      {children}
    </div>
  );
}

export function ColorInput({ label, value, onChange }: { label: string; value: string | undefined; onChange: (val: string) => void }) {
  return (
    <div className="color-row">
      <label>
        <input type="color" value={value || '#8795aa'} onChange={(e) => onChange(e.target.value)} />
        <span>{label}</span>
      </label>
      {value ? <button type="button" onClick={() => onChange('')}>Reset</button> : <small>Follows the theme</small>}
    </div>
  );
}

export function Toggle({ checked, onChange, label, description }: {
  checked: boolean; onChange: (checked: boolean) => void; label: ReactNode; description?: string;
}) {
  return (
    <label className="toggle">
      <span className="min-w-0 flex-1">
        <span className="form-label">{label}</span>
        {description && <span className="form-hint">{description}</span>}
      </span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <i aria-hidden />
    </label>
  );
}

export function Select<T extends string>({ value, onChange, options, labels, label }: {
  value: T; onChange: (val: T) => void; options: readonly T[]; labels?: Record<T, string>; label: string;
}) {
  return (
    <select className="field" aria-label={label} value={value} onChange={(e) => onChange(e.target.value as T)}>
      {options.map((opt) => <option key={opt} value={opt}>{labels?.[opt] ?? opt}</option>)}
    </select>
  );
}

/** Checked when you leave the box, so a number can be typed freely. */
export function NumberInput({ value, onChange, min, max, label }: { value: number; onChange: (val: number) => void; min: number; max: number; label: string }) {
  const [typed, setTyped] = useState<string | null>(null);
  return (
    <span className="flex items-center gap-2">
      <input className="field !w-24" type="number" aria-label={label} min={min} max={max} value={typed ?? value}
        onChange={(e) => setTyped(e.target.value)}
        onBlur={() => { if (typed !== null) onChange(Math.max(min, Math.min(max, parseInt(typed) || value))); setTyped(null); }}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
      <span className="form-hint">pixels, {min} to {max}</span>
    </span>
  );
}
