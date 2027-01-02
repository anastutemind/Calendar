import type { CSSProperties } from 'react';
import type { Settings } from '../types';
import { weekOrder } from '../utils/weekdays';
import { weekdayLanguage, weekdayName } from '../utils/written';

/** The seven names over a month, in the language of the only calendar there is, and otherwise in English. One letter is enough in English alone: in the other scripts two days would share it, or it would be no word. */
export function WeekdayNames({ settings, letter, style }: { settings: Settings; letter?: boolean; style?: (day: number, column: number) => CSSProperties | undefined }) {
  const language = weekdayLanguage(settings), english = language === 'english';
  return <>{weekOrder(settings.firstDayOfWeek).map((i, c) => <span key={i} className={[i === 0 && 'sunday', !english && language].filter(Boolean).join(' ')} style={style?.(i, c)}>{weekdayName(i, letter && english ? 'narrow' : 'short', settings)}</span>)}</>;
}
