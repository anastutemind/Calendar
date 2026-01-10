import { memo } from 'react';
import { DayData, Settings, CalendarEvent, CellPosition, CalendarType, NumberSystem, LanguageOption, CalendarSettings, FontWeight } from '../../types';
import { gregorianToHijri } from '../../utils/hijriCalendar';
import { calculatePanchang } from '../../utils/panchangCalculator';
import { hijriMonthNames, convertNumber } from '../../utils/numberSystems';
import { getMoonPhase, getPaksha, MoonDirection, getMoonSightingVisibility } from '../../utils/moonPhase';
import { getSunrise, getSunset } from '../../utils/sunCalculator';
import { MoonIcon } from './MoonIcon';

// Map language option to number system
function getNumberSystem(language: LanguageOption): NumberSystem {
  switch (language) {
    case 'arabic': return 'arabic';
    case 'urdu': return 'urdu';
    case 'hindi': return 'hindi';
    default: return 'western';
  }
}

// Map font weight to CSS value
function getFontWeight(weight: FontWeight): number {
  const weightMap: Record<FontWeight, number> = {
    light: 300,
    normal: 400,
    semibold: 600,
    bold: 700,
  };
  return weightMap[weight];
}

// Format time as h:mm AM/PM
function formatTime(date: Date | null): string {
  if (!date) return '--:--';
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'p' : 'a';
  hours = hours % 12;
  hours = hours ? hours : 12; // Convert 0 to 12
  return `${hours}:${minutes}${ampm}`;
}

// Calculate moon visibility for Hijri sighting
// Returns: 'impossible' | 'difficult' | 'possible' | 'easy'
function getMoonVisibility(daysIntoCycle: number): {
  level: 'impossible' | 'difficult' | 'possible' | 'easy';
  icon: string;
  title: string;
  color: string;
} {
  // Moon age in hours since new moon
  const hoursOld = daysIntoCycle * 24;

  if (hoursOld < 15) {
    return { level: 'impossible', icon: '✕', title: 'Not visible', color: 'var(--text-muted)' };
  } else if (hoursOld < 24) {
    return { level: 'difficult', icon: '?', title: 'Very difficult to sight', color: '#ef4444' };
  } else if (hoursOld < 48) {
    return { level: 'possible', icon: '◔', title: 'Possible sighting', color: '#f59e0b' };
  } else {
    return { level: 'easy', icon: '◑', title: 'Easily visible', color: '#22c55e' };
  }
}

// Get moon direction indicator icon
function getMoonDirectionIcon(direction: MoonDirection): { icon: string; title: string } {
  switch (direction) {
    case 'waxing':
      return { icon: '↑', title: 'Waxing (increasing)' };
    case 'waning':
      return { icon: '↓', title: 'Waning (decreasing)' };
    case 'full':
      return { icon: '○', title: 'Full Moon' };
    case 'new':
      return { icon: '●', title: 'New Moon' };
  }
}

interface DayCellProps {
  day: DayData;
  settings: Settings;
  isSelected: boolean;
  onClick: () => void;
}

function getGridPositionClass(position: CellPosition): string {
  const positionMap: Record<CellPosition, string> = {
    'top-left': 'col-start-1 row-start-1 justify-self-start self-start',
    'top-center': 'col-start-2 row-start-1 justify-self-center self-start',
    'top-right': 'col-start-3 row-start-1 justify-self-end self-start',
    'center-left': 'col-start-1 row-start-2 justify-self-start self-center',
    'center': 'col-start-2 row-start-2 justify-self-center self-center',
    'center-right': 'col-start-3 row-start-2 justify-self-end self-center',
    'bottom-left': 'col-start-1 row-start-3 justify-self-start self-end',
    'bottom-center': 'col-start-2 row-start-3 justify-self-center self-end',
    'bottom-right': 'col-start-3 row-start-3 justify-self-end self-end',
  };
  return positionMap[position];
}

function getSecondaryAreaClass(primaryPosition: CellPosition): string {
  const row = primaryPosition.startsWith('top') ? 'row-start-2 row-span-2' :
              primaryPosition.startsWith('center') ? 'row-start-3' :
              'row-start-1 row-span-2';

  const col = primaryPosition.includes('left') ? 'col-start-2 col-span-2' :
              primaryPosition.includes('right') ? 'col-start-1 col-span-2' :
              'col-start-1 col-span-3';

  return `${col} ${row}`;
}

// Get weekday color based on day index
function getWeekdayColor(dayIndex: number, colors: { default: string; friday?: string; saturday?: string; sunday?: string }): string {
  if (dayIndex === 5 && colors.friday) return colors.friday;
  if (dayIndex === 6 && colors.saturday) return colors.saturday;
  if (dayIndex === 0 && colors.sunday) return colors.sunday;
  return colors.default;
}

export const DayCell = memo(function DayCell({ day, settings, isSelected, onClick }: DayCellProps) {
  const {
    displayMode,
    primaryCalendar,
    enabledCalendars,
    weekdayColors,
    weekdayColorMode,
    weekdayColorTarget,
    hijriAdjustment,
    gregorianSettings,
    hijriSettings,
    panchangSettings,
    monthSystem,
    moonIconStyle,
    userLocation,
    panchangAdjustment,
  } = settings;

  const hijriDate = day.hijri || gregorianToHijri(day.date, hijriAdjustment);
  const panchangData = calculatePanchang(day.date, monthSystem, userLocation, panchangAdjustment);
  const isSingleMode = displayMode === 'single';

  // Get calendar settings based on type
  const getCalendarSettings = (calendarType: CalendarType): CalendarSettings => {
    switch (calendarType) {
      case 'gregorian': return gregorianSettings;
      case 'hijri': return hijriSettings;
      case 'panchang': return panchangSettings;
    }
  };

  const primarySettings = getCalendarSettings(primaryCalendar);

  const getHijriMonthName = (month: number) => {
    // Use hijri settings language
    const lang = hijriSettings.language;
    if (lang === 'urdu') return hijriMonthNames.urdu[month - 1];
    if (lang === 'arabic') return hijriMonthNames.arabic[month - 1];
    return hijriMonthNames.english[month - 1];
  };

  const getPrimaryDayNumber = () => {
    const numberSystem = getNumberSystem(primarySettings.language);
    if (primaryCalendar === 'hijri') return convertNumber(hijriDate.day, numberSystem);
    if (primaryCalendar === 'panchang') return convertNumber(panchangData.tithi.number, numberSystem);
    return convertNumber(day.gregorian.day, numberSystem);
  };

  const secondaryCalendars = enabledCalendars.filter(c => c !== primaryCalendar);

  const renderCalendarText = (calendarType: CalendarType, isPrimary: boolean) => {
    const calSettings = getCalendarSettings(calendarType);
    const numberSystem = getNumberSystem(calSettings.language);

    // Secondary calendars use fixed small size (12px) for consistency
    const secondaryFontSize = 12;

    const style: React.CSSProperties = {
      fontFamily: calSettings.fontFamily,
      fontSize: isPrimary ? calSettings.fontSize : secondaryFontSize,
      fontWeight: getFontWeight(calSettings.fontWeight),
      color: calSettings.textColor,
    };

    if (calendarType === 'hijri' && hijriDate) {
      const displayDay = convertNumber(hijriDate.day, numberSystem);
      if (isPrimary) {
        return <span style={style}>{displayDay}</span>;
      }
      return (
        <div key="hijri" className="leading-tight pr-4" style={style}>
          <span>{displayDay}</span>
          <span className="ml-0.5 opacity-80" style={{ fontSize: 10 }}>{getHijriMonthName(hijriDate.month)}</span>
        </div>
      );
    }

    if (calendarType === 'panchang' && panchangData) {
      if (isPrimary) {
        return <span style={style}>{convertNumber(panchangData.tithi.number, numberSystem)}</span>;
      }
      return (
        <div key="panchang" className="leading-tight pr-4" style={style}>
          <span>{panchangData.tithi.nameHindi}</span>
          <span className="ml-0.5 opacity-70" style={{ fontSize: 10 }}>
            {panchangData.masa.nameHindi}
          </span>
        </div>
      );
    }

    if (calendarType === 'gregorian') {
      const displayDay = convertNumber(day.gregorian.day, numberSystem);
      if (isPrimary) {
        return <span style={style}>{displayDay}</span>;
      }
      return (
        <div key="gregorian" className="leading-tight" style={style}>
          {displayDay}
        </div>
      );
    }

    return null;
  };

  // Non-current month days
  if (!day.isCurrentMonth) {
    const style: React.CSSProperties = {
      fontFamily: primarySettings.fontFamily,
      fontSize: primarySettings.fontSize,
      fontWeight: getFontWeight(primarySettings.fontWeight),
      color: primarySettings.textColor,
      opacity: 0.3,
    };
    return (
      <div className="day-cell other-month rounded-lg">
        <span style={style}>
          {getPrimaryDayNumber()}
        </span>
      </div>
    );
  }

  // Get weekday color styling for column mode
  const weekdayColor = weekdayColorTarget === 'column' ? getWeekdayColor(day.dayOfWeek, weekdayColors) : undefined;
  const cellStyle: React.CSSProperties = weekdayColorTarget === 'column' && weekdayColorMode === 'grid' ? {
    backgroundColor: weekdayColor,
  } : {};

  // Weekday text color override (only when weekday coloring is enabled for text)
  const useWeekdayTextColor = weekdayColorTarget === 'column' && weekdayColorMode === 'text' && weekdayColor;

  // Primary calendar style with weekday color override
  const primaryStyle: React.CSSProperties = {
    fontFamily: primarySettings.fontFamily,
    fontSize: primarySettings.fontSize,
    fontWeight: getFontWeight(primarySettings.fontWeight),
    color: useWeekdayTextColor ? weekdayColor : primarySettings.textColor,
  };

  // Get sunrise and sunset times
  const sunrise = getSunrise(day.date, userLocation.latitude, userLocation.longitude, userLocation.timezoneOffset);
  const sunset = getSunset(day.date, userLocation.latitude, userLocation.longitude, userLocation.timezoneOffset);

  // Get moon phase for this day
  const moonPhase = getMoonPhase(day.date);
  const paksha = getPaksha(day.date);
  const moonDirectionInfo = getMoonDirectionIcon(moonPhase.direction);
  const moonVisibility = getMoonVisibility(moonPhase.daysIntoCycle);

  // Calculate sunset hour for sighting visibility
  const sunsetHour = sunset ? sunset.getHours() + sunset.getMinutes() / 60 : 18;
  const sightingData = getMoonSightingVisibility(day.date, sunsetHour);

  // Show visibility indicator only in early waxing phase (relevant for Hijri sighting)
  const showVisibilityIndicator = enabledCalendars.includes('hijri') && moonPhase.daysIntoCycle < 3;

  // Build detailed tooltip for moon info
  const moonTooltip = [
    `${moonPhase.name} (${moonPhase.illumination}% illuminated)`,
    `${moonDirectionInfo.title}`,
    ``,
    `── At Sunset (${formatTime(sunset)}) ──`,
    `Moon Age: ${sightingData.moonAge.toFixed(1)} hours`,
    `Elongation: ${sightingData.elongation.toFixed(1)}°`,
    `Illumination: ${sightingData.illuminationAtSunset}%`,
    ``,
    `── Naked Eye Sighting ──`,
    `Probability: ${sightingData.probability}%`,
    `${sightingData.description}`,
  ].join('\n');

  return (
    <div
      onClick={onClick}
      className={`day-cell rounded-lg relative
        ${day.isToday ? 'today' : ''}
        ${isSelected ? 'selected' : ''}
      `}
      style={cellStyle}
    >
      {/* 3x3 Grid Container */}
      <div className="grid grid-cols-3 grid-rows-3 h-full w-full gap-0.5">
        {/* Primary Calendar - uses its own position */}
        <div className={`${getGridPositionClass(primarySettings.position)} z-10`}>
          <span style={primaryStyle}>
            {getPrimaryDayNumber()}
          </span>
        </div>

        {/* Secondary Calendars - Each in its own position */}
        {!isSingleMode && secondaryCalendars.map(cal => {
          const calSettings = getCalendarSettings(cal);
          return (
            <div key={cal} className={`${getGridPositionClass(calSettings.position)} z-5`}>
              {renderCalendarText(cal, false)}
            </div>
          );
        })}

        {/* Paksha display for Panchang - in multi mode or single Panchang mode */}
        {(enabledCalendars.includes('panchang') || primaryCalendar === 'panchang') && (
          <div className="col-start-1 row-start-3 self-end justify-self-start">
            <span
              style={{
                fontSize: 12,
                color: 'var(--panchang)',
                fontFamily: '"Noto Sans Devanagari", sans-serif',
                opacity: 0.9,
              }}
            >
              {paksha.shortNameHindi}
            </span>
          </div>
        )}
      </div>

      {/* Moon Phase Indicator with Direction - bottom right corner */}
      <div
        className="absolute bottom-0.5 right-0.5 flex items-center gap-0.5 cursor-help"
        title={moonTooltip}
      >
        {/* Hijri sighting visibility indicator - shows probability percentage */}
        {showVisibilityIndicator && (
          <span
            className="text-[7px] leading-none font-bold"
            style={{
              color: sightingData.probability < 15 ? '#ef4444' :
                     sightingData.probability < 50 ? '#f59e0b' :
                     sightingData.probability < 80 ? '#22c55e' : '#10b981',
            }}
            title={`${sightingData.probability}% chance of sighting`}
          >
            {sightingData.probability}%
          </span>
        )}
        {/* Direction indicator */}
        <span
          className="text-[9px] leading-none"
          style={{
            color: moonPhase.direction === 'waxing' ? '#fbbf24' :
                   moonPhase.direction === 'waning' ? '#94a3b8' :
                   moonPhase.direction === 'full' ? '#fcd34d' :
                   '#64748b',
          }}
          title={moonDirectionInfo.title}
        >
          {moonDirectionInfo.icon}
        </span>
        <MoonIcon
          phase={moonPhase.phase}
          style={moonIconStyle}
          size={moonIconStyle === 'emoji' ? 14 : 16}
        />
      </div>

      {/* Sunrise/Sunset Times - left side with better visibility */}
      <div
        className="absolute bottom-5 left-1 flex flex-col gap-0 text-[9px] leading-tight"
        style={{
          fontFamily: 'var(--font-body)',
        }}
      >
        <span
          title="Sunrise"
          style={{ color: '#fbbf24' }} // Warm amber for sunrise
        >
          ☀{formatTime(sunrise)}
        </span>
        <span
          title="Sunset"
          style={{ color: '#a78bfa' }} // Soft purple for sunset
        >
          ☾{formatTime(sunset)}
        </span>
      </div>

      {/* Today Badge - positioned at center-right to avoid overlap */}
      {day.isToday && (
        <span className="today-badge">Today</span>
      )}

      {/* Events */}
      {day.events.length > 0 && (
        <div className="absolute bottom-4 left-1 right-4 space-y-0.5 overflow-hidden">
          {day.events.slice(0, 2).map((event) => (
            <EventBadge key={event.id} event={event} />
          ))}
          {day.events.length > 2 && (
            <span className="text-[0.6rem] text-[var(--text-muted)]">
              +{day.events.length - 2} more
            </span>
          )}
        </div>
      )}
    </div>
  );
});

const EventBadge = memo(function EventBadge({ event }: { event: CalendarEvent }) {
  return (
    <div className="event-badge">
      {event.emoji && <span className="text-[0.7rem]">{event.emoji}</span>}
      {event.imageUrl && (
        <img
          src={event.imageUrl}
          alt=""
          className="w-3 h-3 rounded-full object-cover"
        />
      )}
      <span className="truncate">{event.title}</span>
    </div>
  );
});
