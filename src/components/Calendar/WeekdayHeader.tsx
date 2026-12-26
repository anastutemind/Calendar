import type { FirstDayOfWeek, LanguageOption, WeekdayFormat, WeekdayHeaderSettings } from '../../types';
import { fontWeightMap, weekdayNames } from '../../utils/numberSystems';
import { weekOrder } from '../../utils/weekdays';

function format(short: string, full: string, style: WeekdayFormat): string {
  const text = style.startsWith('full') ? full : short;
  return style.endsWith('upper') ? text.toUpperCase() : text;
}

export function WeekdayHeader({ firstDayOfWeek, vertical, weekdayHeader, language }: {
  firstDayOfWeek: FirstDayOfWeek; vertical: boolean; weekdayHeader: WeekdayHeaderSettings; language: LanguageOption;
}) {
  const names = weekdayNames[language];
  return (
    <div className={vertical ? 'weekday-header vertical' : 'weekday-header'}>
      {weekOrder(firstDayOfWeek).map((i) => (
        <div key={i} className={`weekday-cell ${language}`} style={{ fontSize: weekdayHeader.fontSize, fontWeight: fontWeightMap[weekdayHeader.fontWeight] }}>
          {format(names.short[i], names.full[i], weekdayHeader.format)}
        </div>
      ))}
    </div>
  );
}
