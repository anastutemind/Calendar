import { FirstDayOfWeek, LayoutDirection, WeekdayFormat, WeekdayColors, WeekdayColorMode, CalendarType, DisplayMode, WeekdayHeaderSettings, FontWeight } from '../../types';
import { weekdayNames } from '../../utils/numberSystems';
import { reorderWeekdays } from '../../utils/dateUtils';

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

interface WeekdayHeaderProps {
  firstDayOfWeek: FirstDayOfWeek;
  layout: LayoutDirection;
  weekdayHeader: WeekdayHeaderSettings;
  weekdayColors: WeekdayColors;
  primaryCalendar: CalendarType;
  displayMode: DisplayMode;
}

// Get the language for weekday names based on primary calendar in single mode
function getWeekdayLanguage(primaryCalendar: CalendarType, displayMode: DisplayMode): 'english' | 'arabic' | 'urdu' | 'hindi' {
  if (displayMode === 'single') {
    if (primaryCalendar === 'hijri') return 'urdu';
    if (primaryCalendar === 'panchang') return 'hindi';
  }
  return 'english';
}

function getWeekdayColor(dayIndex: number, colors: WeekdayColors): string {
  if (dayIndex === 5 && colors.friday) return colors.friday;
  if (dayIndex === 6 && colors.saturday) return colors.saturday;
  if (dayIndex === 0 && colors.sunday) return colors.sunday;
  return colors.default;
}

function formatWeekdayName(short: string, full: string, format: WeekdayFormat): string {
  switch (format) {
    case 'short-upper':
      return short.toUpperCase();
    case 'short-cap':
      return short;
    case 'full-upper':
      return full.toUpperCase();
    case 'full-cap':
      return full;
    default:
      return short;
  }
}

export function WeekdayHeader({
  firstDayOfWeek,
  layout,
  weekdayHeader,
  weekdayColors,
  primaryCalendar,
  displayMode,
}: WeekdayHeaderProps) {
  const language = getWeekdayLanguage(primaryCalendar, displayMode);
  const weekdayNamesData = weekdayNames[language];

  const weekdayItems = [0, 1, 2, 3, 4, 5, 6].map((i) => ({
    index: i,
    short: weekdayNamesData.short[i],
    full: weekdayNamesData.full[i],
  }));

  const orderedWeekdays = reorderWeekdays(weekdayItems, firstDayOfWeek);

  // Text style from weekdayHeader settings
  const textStyle: React.CSSProperties = {
    fontFamily: weekdayHeader.fontFamily,
    fontSize: weekdayHeader.fontSize,
    fontWeight: getFontWeight(weekdayHeader.fontWeight),
  };

  if (layout === 'vertical') {
    return (
      <div className="flex flex-col">
        <div className="h-8 border border-[var(--border-subtle)] bg-[var(--bg-elevated)]" />
        {orderedWeekdays.map((weekday) => {
          const color = getWeekdayColor(weekday.index, weekdayColors);
          const displayText = formatWeekdayName(weekday.short, weekday.full, weekdayHeader.format);
          const isTextMode = weekdayHeader.colorMode === 'text';

          return (
            <div
              key={weekday.index}
              className="weekday-cell h-[60px] sm:h-[80px] border border-[var(--border-subtle)] flex items-center justify-center px-1"
              style={{
                color: isTextMode ? color : 'var(--text-primary)',
                backgroundColor: isTextMode ? 'var(--bg-surface)' : color,
              }}
            >
              <span className="truncate" style={textStyle}>
                {displayText}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  // Horizontal layout
  return (
    <div className="weekday-header rounded-lg mb-1">
      {orderedWeekdays.map((weekday) => {
        const color = getWeekdayColor(weekday.index, weekdayColors);
        const displayText = formatWeekdayName(weekday.short, weekday.full, weekdayHeader.format);
        const isTextMode = weekdayHeader.colorMode === 'text';

        return (
          <div
            key={weekday.index}
            className="weekday-cell"
            style={{
              color: isTextMode ? color : 'var(--text-primary)',
              backgroundColor: isTextMode ? undefined : color,
            }}
          >
            <span className="truncate" style={textStyle}>
              {displayText}
            </span>
          </div>
        );
      })}
    </div>
  );
}
