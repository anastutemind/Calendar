import type { FirstDayOfWeek, LanguageOption, WeekdayColors, WeekdayFormat, WeekdayHeaderSettings } from '../../types';
import { fontWeightMap, weekdayNames } from '../../utils/numberSystems';
import { weekdayColor, weekOrder } from '../../utils/weekdays';

function format(short: string, full: string, style: WeekdayFormat): string {
  const text = style.startsWith('full') ? full : short;
  return style.endsWith('upper') ? text.toUpperCase() : text;
}

export function WeekdayHeader({ firstDayOfWeek, vertical, weekdayHeader, weekdayColors, language }: {
  firstDayOfWeek: FirstDayOfWeek; vertical: boolean; weekdayHeader: WeekdayHeaderSettings; weekdayColors: WeekdayColors; language: LanguageOption;
}) {
  const names = weekdayNames[language];
  return (
    <div className={vertical ? 'weekday-header vertical' : 'weekday-header'}>
      {weekOrder(firstDayOfWeek).map((i) => {
        const color = weekdayColor(i, weekdayColors), fill = weekdayHeader.colorMode === 'grid' && color;
        return (
          <div key={i} className={`weekday-cell ${language}`} style={{
            color: fill ? undefined : color || undefined, background: fill ? `color-mix(in srgb, ${color} 22%, transparent)` : undefined,
            fontFamily: weekdayHeader.fontFamily || undefined, fontSize: weekdayHeader.fontSize, fontWeight: fontWeightMap[weekdayHeader.fontWeight],
          }}>
            {format(names.short[i], names.full[i], weekdayHeader.format)}
          </div>
        );
      })}
    </div>
  );
}
