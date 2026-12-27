import type { CSSProperties } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { CALENDAR_LABEL } from '../../utils/labels';
import { ALL_CALENDARS } from '../../utils/settings';
import { Icon } from '../ui';

/** The calendars chosen in Settings, always in the same order. The name makes one the main calendar; the box shows or hides it beside the main one. */
export function CalendarSwitch() {
  const { settings, setMain, setBeside } = useSettings();
  const shown = ALL_CALENDARS.filter((c) => settings.quickCalendars.includes(c));
  if (!shown.length) return null;
  return (
    <div style={{ '--of': shown.length } as CSSProperties} className="calendar-switch no-print" role="group" aria-label="Calendars">
      {shown.map((c) => {
        const main = c === settings.primaryCalendar, on = settings.enabledCalendars.includes(c), name = CALENDAR_LABEL[c];
        return (
          <div key={c} className={`${c} ${main ? 'main' : on ? 'on' : ''}`}>
            <button type="button" aria-pressed={main} aria-label={main ? `${name} is the main calendar` : `Make ${name} the main calendar`} onClick={() => setMain(c)}>
              <b>{name}</b><small>{main ? 'Main' : on ? 'Alongside' : 'Hidden'}</small>
            </button>
            {!main && <button type="button" role="checkbox" aria-checked={on} aria-label={`Show ${name} alongside`} onClick={() => setBeside(c, !on)}><i>{on && <Icon name="tick" size={14} />}</i></button>}
          </div>
        );
      })}
    </div>
  );
}
