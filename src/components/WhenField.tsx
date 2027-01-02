import type { InputHTMLAttributes, MouseEvent } from 'react';
import { clockText } from '../utils/alerts';
import { parseISODateString } from '../utils/monthView';

/** A date or a time, written the way people read it. The phone's own picker opens on a tap anywhere on it. */
export function WhenField({ type, value, words, onValue, ...rest }: { type: 'date' | 'time'; value: string; /** Said in place of the short date or time. */ words?: string; onValue: (v: string) => void } & Pick<InputHTMLAttributes<HTMLInputElement>, 'id' | 'form' | 'required' | 'aria-label'>) {
  const read = words && value ? words : !value ? (type === 'date' ? 'Choose a date' : 'Add a time') : type === 'time' ? clockText(value) : parseISODateString(value).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).replace(',', '');
  const pick = (e: MouseEvent<HTMLInputElement>) => { try { e.currentTarget.showPicker?.(); } catch { /* It opens by itself where this is not allowed. */ } };
  return <span className={`field when-field ${value ? '' : 'empty'}`}><span aria-hidden>{read}</span><input {...rest} type={type} value={value} onChange={(e) => onValue(e.target.value)} onClick={pick} /></span>;
}
