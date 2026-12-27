import { useState, type ReactNode } from 'react';

/** One choice out of a few, all in view. */
export function ButtonGroup<T extends string>({ options, value, onChange, labels, off = [], label }: {
  options: readonly T[]; value: T; onChange: (val: T) => void; labels?: Record<T, string>; /** Choices that cannot be made just now. */ off?: readonly T[]; label?: string;
}) {
  return (
    <div className="choices" role="radiogroup" aria-label={label}>
      {options.map((opt) => (
        <button key={opt} type="button" role="radio" aria-checked={value === opt} disabled={off.includes(opt)} onClick={() => onChange(opt)}>{labels?.[opt] ?? opt}</button>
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

/** One choice out of a few, each shown as a picture of itself. */
export function Choice<T extends string>({ options, value, onChange, label }: {
  options: readonly { value: T; name: string; picture: ReactNode }[]; value: T; onChange: (val: T) => void; label: string;
}) {
  return (
    <div className="pictured" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)}><span aria-hidden>{o.picture}</span>{o.name}</button>
      ))}
    </div>
  );
}

/** A small whole number, one step at a time. */
export function Stepped({ value, onChange, min, max, label, text }: { value: number; onChange: (val: number) => void; min: number; max: number; label: string; text: string }) {
  return (
    <div className="stepped" role="group" aria-label={label}>
      <button type="button" disabled={value <= min} onClick={() => onChange(value - 1)} aria-label="One day earlier">−</button>
      <output aria-live="polite">{text}</output>
      <button type="button" disabled={value >= max} onClick={() => onChange(value + 1)} aria-label="One day later">+</button>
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
