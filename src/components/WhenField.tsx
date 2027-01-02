import type { InputHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { useSettings } from '../context/SettingsContext';
import { clockText } from '../utils/alerts';
import { parseISODateString } from '../utils/monthView';
import { ownCalendar } from '../utils/ownCalendar';
import { OwnWhen } from './DatePicker';

/** A date or a time, written the way people read it. The phone's own picker opens on a tap anywhere on it, and one of the main calendar where the Gregorian one is hidden. */
export function WhenField({ type, value, words, onValue, ...rest }: { type: 'date' | 'time'; value: string; /** Said in place of the short date or time. */ words?: ReactNode; onValue: (v: string) => void } & Pick<InputHTMLAttributes<HTMLInputElement>, 'id' | 'form' | 'required' | 'aria-label'>) {
  const { settings } = useSettings();
  if (type === 'date' && ownCalendar(settings)) return <OwnWhen value={value} words={words} id={rest.id} label={rest['aria-label']} onValue={onValue} />;
  const read = words && value ? words : !value ? (type === 'date' ? 'Choose a date' : 'Add a time') : type === 'time' ? clockText(value) : parseISODateString(value).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).replace(',', '');
  const pick = (e: MouseEvent<HTMLInputElement>) => { try { e.currentTarget.showPicker?.(); } catch { /* It opens by itself where this is not allowed. */ } };
  return <span className={`field when-field ${value ? '' : 'empty'}`}><span aria-hidden>{read}</span><input {...rest} type={type} value={value} onChange={(e) => onValue(e.target.value)} onClick={pick} /></span>;
}
