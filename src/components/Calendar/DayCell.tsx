import { memo, type CSSProperties } from 'react';
import type { CalendarSettings, CalendarType, DayData, Settings } from '../../types';
import { fontWeightMap } from '../../utils/numberSystems';
import { clock } from '../../utils/astro';
import { getMoonPhase } from '../../utils/moonPhase';
import {
  CRESCENT_TEXT, crescentTonight, dayNumberOf, keyDays, monthNameOf, pakshaName, startsMonth, sunTimes,
} from '../../utils/monthView';
import { softColor } from '../../utils/softColor';
import { weekdayColor } from '../../utils/weekdays';
import { MoonIcon } from './MoonIcon';
import { SkyTimes } from './SkyTimes';

const lettering = (s: CalendarSettings, theme: Settings['theme']): CSSProperties => ({
  fontWeight: fontWeightMap[s.fontWeight],
  color: softColor(s.textColor, theme) || undefined,
});

/** One other calendar's date: always number first, then the word that places it. */
function OtherDate({ day, calendar, settings, first }: { day: DayData; calendar: CalendarType; settings: Settings; first: boolean }) {
  const s = settings[`${calendar}Settings`];
  const opens = startsMonth(day, calendar, settings);
  const month = monthNameOf(day, calendar, s.language);
  const word = calendar === 'panchang' && !opens && !first ? pakshaName(day.panchang.tithi.paksha, s.language) : month;
  return (
    <div className={`other-date ${calendar} ${opens ? 'opens' : ''}`} style={{ color: softColor(s.textColor, settings.theme) || undefined }}>
      <span className={`other-day ${s.language}`} style={{ fontWeight: fontWeightMap[s.fontWeight] }}>{dayNumberOf(day, calendar, s.language)}</span>
      <span className={`other-word ${s.language}`}>{word}</span>
    </div>
  );
}

interface DayCellProps {
  day: DayData;
  settings: Settings;
  isSelected: boolean;
  /** First cell of the grid: spells out the month even when none begins here. */
  first: boolean;
  tabIndex: number;
  onSelect: (day: DayData) => void;
}

export const DayCell = memo(function DayCell({ day, settings, isSelected, first, tabIndex, onSelect }: DayCellProps) {
  const { primaryCalendar: main, userLocation: place } = settings;
  const shown = settings.enabledCalendars;
  const mainSettings = settings[`${main}Settings`];
  const moon = getMoonPhase(day.date, place);
  const crescent = shown.includes('hijri') ? crescentTonight(day, settings) : null;
  const notes = keyDays(day, shown, settings);
  const { sunrise, sunset } = sunTimes(day, settings);
  const tint = softColor(weekdayColor(day.dayOfWeek, settings.weekdayColors), settings.theme), holiday = day.events.some((e) => e.holiday);
  const label = day.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <button
      type="button"
      onClick={() => onSelect(day)}
      tabIndex={tabIndex}
      data-day={day.date.getTime()}
      aria-label={[label, ...day.events.filter((e) => e.holiday).map((e) => e.title), ...notes.map((n) => n.name)].join(', ')}
      aria-current={day.isToday ? 'date' : undefined}
      aria-pressed={isSelected}
      className={`day-cell ${day.isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${day.isCurrentMonth ? '' : 'other-month'} ${settings.fadePast && day.isPast ? 'past' : ''}`}
      style={tint && settings.weekdayColorMode === 'grid' ? { background: `color-mix(in srgb, ${tint} 16%, var(--bg-surface))` } : undefined}
    >
      <span className="day-top">
        <span className={`day-main ${mainSettings.language}`} style={{
          ...lettering(mainSettings, settings.theme), fontSize: Math.min(mainSettings.fontSize, 64),
          ...(tint && settings.weekdayColorMode === 'text' ? { color: tint } : null), ...(holiday ? { color: 'var(--holiday)' } : null),
        }}>
          {dayNumberOf(day, main, mainSettings.language)}
        </span>
        {main === 'panchang' && <span className="day-half">{pakshaName(day.panchang.tithi.paksha, mainSettings.language)}</span>}
        <span className="day-moon" title={`${moon.name}, ${moon.illumination}% lit at sunset`}>
          <MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={18} south={place.latitude < 0} />
        </span>
      </span>

      <span className="day-notes">
        {notes.map((n) => <span key={n.name} className={`key-day ${n.calendar}`}>{n.name}</span>)}
        {crescent && (
          <span className={`sighting ${crescent.band}`} title={CRESCENT_TEXT[crescent.band].long}>{CRESCENT_TEXT[crescent.band].short}</span>
        )}
        {day.events.slice(0, 2).map((e) => (
          <span key={e.id} className={`event-badge ${e.holiday ? 'holiday' : ''}`} style={{ '--own': e.color || 'var(--gold-primary)' } as CSSProperties}>
            {e.emoji && <span>{e.emoji}</span>}
            {e.imageUrl && <img src={e.imageUrl} alt="" className="w-3 h-3 rounded-full object-cover" />}
            <span className="truncate">{e.title}</span>
          </span>
        ))}
        {day.events.length > 2 && <span className="more">+{day.events.length - 2} more</span>}
      </span>

      <span className="day-others">
        {shown.filter((c) => c !== main).map((c) => <OtherDate key={c} day={day} calendar={c} settings={settings} first={first} />)}
        {settings.showSunTimes && (
          <span className="day-sun" title="Sunrise and sunset">
            <span>↑{clock(sunrise, place, true)}</span><span>↓{clock(sunset, place, true)}</span>
          </span>
        )}
        {settings.dayTimes && <SkyTimes date={day.date} place={place} only="moon" />}
      </span>
    </button>
  );
});
