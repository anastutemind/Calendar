import type { ReactNode } from 'react';
import { useState, useEffect, useRef, createContext, useContext } from 'react';
import { CellPosition } from '../../types';

// Context for managing accordion behavior
const AccordionContext = createContext<{
  openSection: string | null;
  setOpenSection: (section: string | null) => void;
} | null>(null);

export function AccordionProvider({ children }: { children: ReactNode }) {
  const [openSection, setOpenSection] = useState<string | null>('Display');
  return (
    <AccordionContext.Provider value={{ openSection, setOpenSection }}>
      {children}
    </AccordionContext.Provider>
  );
}

// Collapsible section component with auto-collapse
export function SettingsSection({
  title,
  icon,
  children,
  defaultOpen = false
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const context = useContext(AccordionContext);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isOpen = context ? context.openSection === title : defaultOpen;

  const handleToggle = () => {
    if (context) {
      context.setOpenSection(isOpen ? null : title);
    }
  };

  // Scroll into view when opened
  useEffect(() => {
    if (isOpen && sectionRef.current) {
      setTimeout(() => {
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [isOpen]);

  return (
    <div ref={sectionRef} className="settings-section group">
      <button
        type="button"
        onClick={handleToggle}
        className="settings-section-header w-full"
      >
        <div className="flex items-center gap-3">
          {icon && <span className="text-[var(--gold-primary)]">{icon}</span>}
          <span>{title}</span>
        </div>
        <svg
          className={`w-5 h-5 text-[var(--text-muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="settings-section-content">
          {children}
        </div>
      )}
    </div>
  );
}

// Card component - now uses dark theme
export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-subtle)] mb-4 overflow-hidden">
      <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)]">
        <h3 className="font-semibold text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>{title}</h3>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

// Button group component - dark theme
export function ButtonGroup<T extends string>({
  options,
  value,
  onChange,
  labels,
  size = 'default'
}: {
  options: readonly T[];
  value: T;
  onChange: (val: T) => void;
  labels?: Record<T, string>;
  size?: 'small' | 'default';
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`
            ${size === 'small' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm'}
            rounded-lg font-medium transition-all duration-200
            ${value === opt
              ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)] shadow-md'
              : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]'
            }
          `}
        >
          {labels?.[opt] || opt}
        </button>
      ))}
    </div>
  );
}

// Form row component - dark theme
export function FormRow({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="mb-5 last:mb-0">
      <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{label}</label>
      {hint && <p className="text-xs text-[var(--text-muted)] mb-2">{hint}</p>}
      {children}
    </div>
  );
}

// Color input with label - dark theme
export function ColorInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | undefined;
  onChange: (val: string | undefined) => void;
}) {
  return (
    <div className="flex items-center gap-3 p-2 rounded-lg bg-[var(--bg-glass)] border border-[var(--border-subtle)]">
      <div className="relative">
        <input
          type="color"
          value={value || '#374151'}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-lg cursor-pointer border-2 border-[var(--border-accent)] appearance-none bg-transparent"
          style={{ backgroundColor: value || '#374151' }}
        />
      </div>
      <span className="text-sm text-[var(--text-secondary)] flex-1">{label}</span>
      {value && (
        <button
          onClick={() => onChange(undefined)}
          className="text-xs text-[var(--text-muted)] hover:text-red-400 transition-colors px-2 py-1 rounded hover:bg-[var(--bg-elevated)]"
        >
          Reset
        </button>
      )}
    </div>
  );
}

// Position grid selector - dark theme
export function PositionSelector({
  value,
  onChange,
}: {
  value: CellPosition;
  onChange: (pos: CellPosition) => void;
}) {
  const positions: CellPosition[] = [
    'top-left', 'top-center', 'top-right',
    'center-left', 'center', 'center-right',
    'bottom-left', 'bottom-center', 'bottom-right',
  ];

  const positionLabels: Record<CellPosition, string> = {
    'top-left': '↖', 'top-center': '↑', 'top-right': '↗',
    'center-left': '←', 'center': '•', 'center-right': '→',
    'bottom-left': '↙', 'bottom-center': '↓', 'bottom-right': '↘',
  };

  return (
    <div className="grid grid-cols-3 gap-1.5 w-fit p-2 bg-[var(--bg-glass)] rounded-xl border border-[var(--border-subtle)]">
      {positions.map((pos) => (
        <button
          key={pos}
          onClick={() => onChange(pos)}
          title={pos.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ')}
          className={`w-10 h-10 text-lg rounded-lg transition-all duration-200 ${
            value === pos
              ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)] shadow-md'
              : 'bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
          }`}
        >
          {positionLabels[pos]}
        </button>
      ))}
    </div>
  );
}

// Toggle switch component
export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer group">
      <div className="relative mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div className={`
          w-11 h-6 rounded-full transition-colors duration-200
          ${checked ? 'bg-[var(--gold-primary)]' : 'bg-[var(--bg-glass)] border border-[var(--border-subtle)]'}
        `}>
          <div className={`
            absolute top-1 w-4 h-4 rounded-full transition-all duration-200 shadow-md
            ${checked
              ? 'left-6 bg-[var(--bg-deep)]'
              : 'left-1 bg-[var(--text-muted)]'
            }
          `} />
        </div>
      </div>
      <div className="flex-1">
        <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--gold-light)] transition-colors">
          {label}
        </span>
        {description && (
          <p className="text-xs text-[var(--text-muted)] mt-0.5">{description}</p>
        )}
      </div>
    </label>
  );
}

// Select dropdown - dark theme
export function Select<T extends string>({
  value,
  onChange,
  options,
  labels,
}: {
  value: T;
  onChange: (val: T) => void;
  options: readonly T[];
  labels?: Record<T, string>;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full px-4 py-2.5 rounded-lg bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm appearance-none cursor-pointer hover:border-[var(--border-accent)] focus:border-[var(--gold-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--gold-primary)]/20 transition-all"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
            {labels?.[opt] || opt}
          </option>
        ))}
      </select>
      <svg
        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] pointer-events-none"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}

// Checkbox group for multi-select
export function CheckboxGroup<T extends string>({
  options,
  value,
  onChange,
  labels,
}: {
  options: readonly T[];
  value: T[];
  onChange: (val: T[]) => void;
  labels?: Record<T, string>;
}) {
  const handleToggle = (opt: T) => {
    if (value.includes(opt)) {
      onChange(value.filter(v => v !== opt));
    } else {
      onChange([...value, opt]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <label
          key={opt}
          className={`
            flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 border
            ${value.includes(opt)
              ? 'bg-[var(--gold-primary)]/10 border-[var(--gold-primary)] text-[var(--gold-light)]'
              : 'bg-[var(--bg-glass)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-accent)]'
            }
          `}
        >
          <input
            type="checkbox"
            checked={value.includes(opt)}
            onChange={() => handleToggle(opt)}
            className="sr-only"
          />
          <span className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
            value.includes(opt)
              ? 'bg-[var(--gold-primary)] border-[var(--gold-primary)]'
              : 'border-[var(--border-accent)]'
          }`}>
            {value.includes(opt) && (
              <svg className="w-3 h-3 text-[var(--bg-deep)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </span>
          <span className="text-sm font-medium capitalize">{labels?.[opt] || opt}</span>
        </label>
      ))}
    </div>
  );
}
