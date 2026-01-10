import { useState, useMemo } from 'react';
import { CalendarType, DisplayMode, HeaderStyle, HijriAdjustment, HeaderTypography, FontWeight, MonthSystem, CalendarSettings, HeaderDateFormat, DayData, UserLocation, PanchangAdjustment } from '../../types';
import { monthNames, hijriMonthNames, hinduMonthNames, convertNumber } from '../../utils/numberSystems';
import { gregorianToHijri } from '../../utils/hijriCalendar';
import { calculatePanchang } from '../../utils/panchangCalculator';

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

// Format helper functions
function formatGregorianDate(month: number, year: number, format: HeaderDateFormat): { month: string; year: string } {
  const fullMonth = monthNames.english[month];
  const shortMonth = fullMonth.slice(0, 3).toUpperCase();

  switch (format) {
    case 'full':
      return { month: fullMonth, year: String(year) };
    case 'short':
      return { month: shortMonth, year: String(year) };
    case 'short-year':
      return { month: shortMonth, year: String(year).slice(-2) };
    case 'month-only':
      return { month: fullMonth, year: '' };
    case 'numeric':
      return { month: String(month + 1).padStart(2, '0'), year: String(year) };
    default:
      return { month: fullMonth, year: String(year) };
  }
}

function formatHijriDate(month: number, year: number, format: HeaderDateFormat): { month: string; year: string } {
  const fullMonth = hijriMonthNames.urdu[month - 1];

  switch (format) {
    case 'full':
      return { month: fullMonth, year: String(year) };
    case 'short':
      return { month: fullMonth, year: String(year) };
    case 'short-year':
      return { month: fullMonth, year: String(year).slice(-2) };
    case 'month-only':
      return { month: fullMonth, year: '' };
    case 'numeric':
      return { month: String(month).padStart(2, '0'), year: String(year) };
    default:
      return { month: fullMonth, year: String(year) };
  }
}

function formatPanchangDate(monthName: string, samvat: number, format: HeaderDateFormat): { month: string; year: string } {
  switch (format) {
    case 'full':
      return { month: monthName, year: String(samvat) };
    case 'short':
      return { month: monthName, year: String(samvat) };
    case 'short-year':
      return { month: monthName, year: String(samvat).slice(-2) };
    case 'month-only':
      return { month: monthName, year: '' };
    case 'numeric':
      return { month: monthName, year: String(samvat) };
    default:
      return { month: monthName, year: String(samvat) };
  }
}

interface MonthHeaderProps {
  year: number;
  month: number;
  hijriYear?: number;
  hijriMonth?: number;
  panchangMasa?: number;
  panchangSamvat?: number;
  enabledCalendars: CalendarType[];
  primaryCalendar: CalendarType;
  displayMode: DisplayMode;
  headerStyle: HeaderStyle;
  headerTypography: HeaderTypography;
  hijriAdjustment: HijriAdjustment;
  monthSystem: MonthSystem;
  gregorianSettings: CalendarSettings;
  hijriSettings: CalendarSettings;
  panchangSettings: CalendarSettings;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onMonthSelect: (month: number) => void;
  onYearSelect: (year: number) => void;
  onGoToToday: () => void;
  isCurrentMonth: boolean;
  days?: DayData[]; // Calendar days for calculating date ranges
  userLocation?: UserLocation;
  panchangAdjustment?: PanchangAdjustment;
}

export function MonthHeader({
  year,
  month,
  hijriYear,
  hijriMonth,
  panchangMasa,
  panchangSamvat,
  enabledCalendars,
  primaryCalendar,
  displayMode,
  headerTypography,
  hijriAdjustment,
  monthSystem,
  gregorianSettings,
  hijriSettings,
  panchangSettings,
  onPrevMonth,
  onNextMonth,
  onMonthSelect,
  onYearSelect,
  onGoToToday,
  isCurrentMonth,
  days,
  userLocation,
  panchangAdjustment,
}: MonthHeaderProps) {
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [activeCalendar, setActiveCalendar] = useState<'gregorian' | 'hijri' | 'panchang'>('gregorian');

  // Calculate date ranges for secondary calendars when they span multiple months
  const dateRanges = useMemo(() => {
    if (!days || days.length === 0) {
      return { gregorian: null, hijri: null, panchang: null };
    }

    // Get first and last days of the current month from the grid
    const currentMonthDays = days.filter(d => d.isCurrentMonth);
    if (currentMonthDays.length === 0) {
      return { gregorian: null, hijri: null, panchang: null };
    }

    const firstDay = currentMonthDays[0];
    const lastDay = currentMonthDays[currentMonthDays.length - 1];

    // Calculate Gregorian range
    const firstGreg = { month: firstDay.date.getMonth(), year: firstDay.date.getFullYear() };
    const lastGreg = { month: lastDay.date.getMonth(), year: lastDay.date.getFullYear() };
    const gregorianRange = (firstGreg.month !== lastGreg.month || firstGreg.year !== lastGreg.year)
      ? { start: firstGreg, end: lastGreg }
      : null;

    // Calculate Hijri range
    const firstHijri = gregorianToHijri(firstDay.date, hijriAdjustment);
    const lastHijri = gregorianToHijri(lastDay.date, hijriAdjustment);
    const hijriRange = (firstHijri.month !== lastHijri.month || firstHijri.year !== lastHijri.year)
      ? { start: { month: firstHijri.month, year: firstHijri.year }, end: { month: lastHijri.month, year: lastHijri.year } }
      : null;

    // Calculate Panchang range
    const firstPanchang = calculatePanchang(firstDay.date, monthSystem, userLocation, panchangAdjustment);
    const lastPanchang = calculatePanchang(lastDay.date, monthSystem, userLocation, panchangAdjustment);
    const panchangRange = (firstPanchang.masa.month !== lastPanchang.masa.month || firstPanchang.samvat !== lastPanchang.samvat)
      ? {
          start: { month: firstPanchang.masa.month, name: firstPanchang.masa.nameHindi, samvat: firstPanchang.samvat },
          end: { month: lastPanchang.masa.month, name: lastPanchang.masa.nameHindi, samvat: lastPanchang.samvat }
        }
      : null;

    return { gregorian: gregorianRange, hijri: hijriRange, panchang: panchangRange };
  }, [days, hijriAdjustment, monthSystem, userLocation, panchangAdjustment]);

  // Helper to format range display
  const formatGregorianRange = (range: { start: { month: number; year: number }; end: { month: number; year: number } } | null, format: HeaderDateFormat) => {
    if (!range) return null;
    const startMonth = monthNames.english[range.start.month];
    const endMonth = monthNames.english[range.end.month];
    if (range.start.year === range.end.year) {
      return `${startMonth.slice(0, 3)} - ${endMonth.slice(0, 3)} ${range.start.year}`;
    }
    return `${startMonth.slice(0, 3)} ${range.start.year} - ${endMonth.slice(0, 3)} ${range.end.year}`;
  };

  const formatHijriRange = (range: { start: { month: number; year: number }; end: { month: number; year: number } } | null, format: HeaderDateFormat) => {
    if (!range) return null;
    const startMonth = hijriMonthNames.urdu[range.start.month - 1];
    const endMonth = hijriMonthNames.urdu[range.end.month - 1];
    if (range.start.year === range.end.year) {
      return `${startMonth} - ${endMonth} ${range.start.year}`;
    }
    return `${startMonth} ${range.start.year} - ${endMonth} ${range.end.year}`;
  };

  const formatPanchangRange = (range: { start: { month: number; name: string; samvat: number }; end: { month: number; name: string; samvat: number } } | null, format: HeaderDateFormat) => {
    if (!range) return null;
    if (range.start.samvat === range.end.samvat) {
      return `${range.start.name} - ${range.end.name} ${range.start.samvat}`;
    }
    return `${range.start.name} ${range.start.samvat} - ${range.end.name} ${range.end.samvat}`;
  };

  const isSingleMode = displayMode === 'single';
  const isHijriPrimaryMode = primaryCalendar === 'hijri';
  const isPanchangPrimaryMode = primaryCalendar === 'panchang';

  const gregorianMonthName = monthNames.english[month];

  let displayHijriYear: number;
  let displayHijriMonth: number;

  if (isHijriPrimaryMode && hijriYear && hijriMonth) {
    displayHijriYear = hijriYear;
    displayHijriMonth = hijriMonth;
  } else {
    const midMonthDate = new Date(year, month, 15);
    const hijriDate = gregorianToHijri(midMonthDate, hijriAdjustment);
    displayHijriYear = hijriDate.year;
    displayHijriMonth = hijriDate.month;
  }

  // Use Urdu month names in Hijri primary mode, otherwise English
  const hijriMonthName = isHijriPrimaryMode
    ? hijriMonthNames.urdu[displayHijriMonth - 1]
    : hijriMonthNames.english[displayHijriMonth - 1];

  // Panchang data - use passed values in Panchang primary mode, otherwise calculate
  let displayPanchangMasa: number;
  let displayPanchangSamvat: number;
  let panchangData;

  if (isPanchangPrimaryMode && panchangMasa && panchangSamvat) {
    displayPanchangMasa = panchangMasa;
    displayPanchangSamvat = panchangSamvat;
    panchangData = {
      masa: {
        name: hinduMonthNames.english[panchangMasa - 1],
        nameHindi: hinduMonthNames.hindi[panchangMasa - 1],
        month: panchangMasa,
      },
      samvat: panchangSamvat,
    };
  } else {
    const midMonthDate = new Date(year, month, 15);
    panchangData = calculatePanchang(midMonthDate, monthSystem);
    displayPanchangMasa = panchangData.masa.month;
    displayPanchangSamvat = panchangData.samvat;
  }

  // Use Hindi month names in Panchang primary mode
  const hinduMonthName = isPanchangPrimaryMode
    ? panchangData.masa.nameHindi || panchangData.masa.name
    : panchangData.masa.name;

  const handleMonthClick = (selectedMonth: number) => {
    onMonthSelect(selectedMonth);
    setShowMonthPicker(false);
  };

  const handleYearClick = (selectedYear: number) => {
    onYearSelect(selectedYear);
    setShowYearPicker(false);
  };

  const currentYear = new Date().getFullYear();
  const currentHijriYear = displayHijriYear || 1446;
  const currentSamvat = displayPanchangSamvat || 2082;

  // Generate year range based on calendar type
  const yearRange = isHijriPrimaryMode
    ? Array.from({ length: 21 }, (_, i) => currentHijriYear - 10 + i)
    : isPanchangPrimaryMode
    ? Array.from({ length: 21 }, (_, i) => currentSamvat - 10 + i)
    : Array.from({ length: 21 }, (_, i) => currentYear - 10 + i);

  // Header typography styles
  const headerTextStyle: React.CSSProperties = {
    fontFamily: headerTypography.fontFamily,
    fontSize: headerTypography.fontSize,
    fontWeight: getFontWeight(headerTypography.fontWeight),
  };

  // Format dates according to settings
  const formattedGregorian = formatGregorianDate(month, year, gregorianSettings.headerFormat);
  const formattedHijri = formatHijriDate(displayHijriMonth, displayHijriYear, hijriSettings.headerFormat);
  const formattedPanchang = formatPanchangDate(panchangData.masa.nameHindi, displayPanchangSamvat, panchangSettings.headerFormat);

  return (
    <div className="month-header p-4 sm:p-5">
      <div className="flex items-center justify-between">
        {/* Previous Button */}
        <button
          onClick={onPrevMonth}
          className="nav-button"
          aria-label="Previous month"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Month/Year Display */}
        <div className="text-center flex-1 px-4 relative">
          {isSingleMode ? (
            <div className="month-title" style={headerTextStyle}>
              {primaryCalendar === 'gregorian' && (
                <span className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => setShowMonthPicker(!showMonthPicker)}
                    className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                  >
                    {formattedGregorian.month}
                  </button>
                  {formattedGregorian.year && (
                    <button
                      onClick={() => setShowYearPicker(!showYearPicker)}
                      className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                    >
                      {formattedGregorian.year}
                    </button>
                  )}
                </span>
              )}
              {primaryCalendar === 'hijri' && (
                <span
                  className="flex items-center justify-center gap-3"
                  style={{
                    fontFamily: '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", serif',
                    fontSize: 90,
                  }}
                >
                  <button
                    onClick={() => setShowMonthPicker(!showMonthPicker)}
                    className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                  >
                    {formattedHijri.month}
                  </button>
                  {formattedHijri.year && (
                    <button
                      onClick={() => setShowYearPicker(!showYearPicker)}
                      className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                    >
                      {formattedHijri.year}
                    </button>
                  )}
                </span>
              )}
              {primaryCalendar === 'panchang' && (
                <span className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => setShowMonthPicker(!showMonthPicker)}
                    className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                  >
                    {formattedPanchang.month}
                  </button>
                  {formattedPanchang.year && (
                    <button
                      onClick={() => setShowYearPicker(!showYearPicker)}
                      className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                    >
                      {formattedPanchang.year}
                    </button>
                  )}
                  {panchangSettings.headerFormat !== 'numeric' && (
                    <span className="text-[var(--panchang)]">विक्रम संवत्</span>
                  )}
                </span>
              )}
            </div>
          ) : (
            <>
              {/* Primary Calendar as Main Title */}
              <div className="month-title flex items-center justify-center gap-2" style={headerTextStyle}>
                {primaryCalendar === 'gregorian' && (
                  <>
                    <button
                      onClick={() => { setActiveCalendar('gregorian'); setShowMonthPicker(true); }}
                      className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                    >
                      {formattedGregorian.month}
                    </button>
                    {formattedGregorian.year && (
                      <button
                        onClick={() => { setActiveCalendar('gregorian'); setShowYearPicker(true); }}
                        className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                      >
                        {formattedGregorian.year}
                      </button>
                    )}
                  </>
                )}
                {primaryCalendar === 'hijri' && (
                  <span
                    className="flex items-center justify-center gap-3"
                    style={{
                      fontFamily: '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", serif',
                      fontSize: Math.min(headerTypography.fontSize * 1.5, 48),
                    }}
                  >
                    <button
                      onClick={() => { setActiveCalendar('hijri'); setShowMonthPicker(true); }}
                      className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                    >
                      {formattedHijri.month}
                    </button>
                    {formattedHijri.year && (
                      <button
                        onClick={() => { setActiveCalendar('hijri'); setShowYearPicker(true); }}
                        className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                      >
                        {formattedHijri.year}
                      </button>
                    )}
                  </span>
                )}
                {primaryCalendar === 'panchang' && (
                  <>
                    <button
                      onClick={() => { setActiveCalendar('panchang'); setShowMonthPicker(true); }}
                      className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                    >
                      {formattedPanchang.month}
                    </button>
                    {formattedPanchang.year && (
                      <button
                        onClick={() => { setActiveCalendar('panchang'); setShowYearPicker(true); }}
                        className="hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                      >
                        {formattedPanchang.year}
                      </button>
                    )}
                    {panchangSettings.headerFormat !== 'numeric' && (
                      <span className="text-[var(--panchang)] text-sm">विक्रम संवत्</span>
                    )}
                  </>
                )}
              </div>
              {/* Secondary Calendars as Tags - Show range if spanning multiple months */}
              <div className="flex flex-wrap justify-center gap-4 mt-2">
                {enabledCalendars.includes('gregorian') && primaryCalendar !== 'gregorian' && (
                  <div className="calendar-tag gregorian flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {dateRanges.gregorian ? (
                      <span>{formatGregorianRange(dateRanges.gregorian, gregorianSettings.headerFormat)}</span>
                    ) : (
                      <>
                        <button
                          onClick={() => { setActiveCalendar('gregorian'); setShowMonthPicker(true); }}
                          className="hover:underline cursor-pointer"
                        >
                          {formattedGregorian.month}
                        </button>
                        {formattedGregorian.year && (
                          <button
                            onClick={() => { setActiveCalendar('gregorian'); setShowYearPicker(true); }}
                            className="hover:underline cursor-pointer"
                          >
                            {formattedGregorian.year}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                )}
                {enabledCalendars.includes('hijri') && primaryCalendar !== 'hijri' && (
                  <div className="calendar-tag hijri flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {dateRanges.hijri ? (
                      <span style={{ fontFamily: 'var(--font-urdu)' }}>{formatHijriRange(dateRanges.hijri, hijriSettings.headerFormat)}</span>
                    ) : (
                      <>
                        <button
                          onClick={() => { setActiveCalendar('hijri'); setShowMonthPicker(true); }}
                          className="hover:underline cursor-pointer"
                        >
                          {formattedHijri.month}
                        </button>
                        {formattedHijri.year && (
                          <button
                            onClick={() => { setActiveCalendar('hijri'); setShowYearPicker(true); }}
                            className="hover:underline cursor-pointer"
                          >
                            {formattedHijri.year}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                )}
                {enabledCalendars.includes('panchang') && primaryCalendar !== 'panchang' && (
                  <div className="calendar-tag panchang flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {dateRanges.panchang ? (
                      <span style={{ fontFamily: 'var(--font-hindi)' }}>{formatPanchangRange(dateRanges.panchang, panchangSettings.headerFormat)}</span>
                    ) : (
                      <>
                        <button
                          onClick={() => { setActiveCalendar('panchang'); setShowMonthPicker(true); }}
                          className="hover:underline cursor-pointer"
                        >
                          {formattedPanchang.month}
                        </button>
                        {formattedPanchang.year && (
                          <button
                            onClick={() => { setActiveCalendar('panchang'); setShowYearPicker(true); }}
                            className="hover:underline cursor-pointer"
                          >
                            {formattedPanchang.year}
                          </button>
                        )}
                        {panchangSettings.headerFormat !== 'numeric' && (
                          <span>विक्रम संवत्</span>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Month Picker Dropdown - Fixed position modal */}
          {showMonthPicker && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={() => { setShowMonthPicker(false); setActiveCalendar(primaryCalendar); }}>
              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-2xl p-4 min-w-[280px] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
                {/* Calendar type indicator */}
                <div className="text-center text-xs text-[var(--text-muted)] mb-3 pb-2 border-b border-[var(--border-subtle)]">
                  {activeCalendar === 'gregorian' && 'Gregorian Months'}
                  {activeCalendar === 'hijri' && 'Hijri Months'}
                  {activeCalendar === 'panchang' && 'Hindu Months'}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(isHijriPrimaryMode || activeCalendar === 'hijri') ? (
                    // Show Hijri months in Urdu
                    hijriMonthNames.urdu.map((m, i) => (
                      <button
                        key={i}
                        onClick={() => handleMonthClick(i)}
                        className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                          i === displayHijriMonth - 1
                            ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)]'
                            : 'hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                        }`}
                        style={{ fontFamily: 'var(--font-urdu)' }}
                      >
                        {m}
                      </button>
                    ))
                  ) : (isPanchangPrimaryMode || activeCalendar === 'panchang') ? (
                    // Show Hindu months in Hindi
                    hinduMonthNames.hindi.map((m, i) => (
                      <button
                        key={i}
                        onClick={() => handleMonthClick(i)}
                        className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                          i === (panchangData.masa.month - 1)
                            ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)]'
                            : 'hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                        }`}
                        style={{ fontFamily: 'var(--font-hindi)' }}
                      >
                        {m}
                      </button>
                    ))
                  ) : (
                    // Show Gregorian months
                    monthNames.english.map((m, i) => (
                      <button
                        key={i}
                        onClick={() => handleMonthClick(i)}
                        className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                          i === month
                            ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)]'
                            : 'hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {m.slice(0, 3)}
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Year Picker Dropdown - Fixed position modal */}
          {showYearPicker && (() => {
            const isHijriYear = isHijriPrimaryMode || activeCalendar === 'hijri';
            const isPanchangYear = isPanchangPrimaryMode || activeCalendar === 'panchang';
            const activeYearRange = isHijriYear
              ? Array.from({ length: 21 }, (_, i) => currentHijriYear - 10 + i)
              : isPanchangYear
                ? Array.from({ length: 21 }, (_, i) => panchangData.samvat - 10 + i)
                : Array.from({ length: 21 }, (_, i) => currentYear - 10 + i);
            const currentActiveYear = isHijriYear ? displayHijriYear : isPanchangYear ? panchangData.samvat : year;

            return (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={() => { setShowYearPicker(false); setActiveCalendar(primaryCalendar); }}>
                <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-2xl p-4 min-w-[240px] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
                  {/* Calendar type indicator */}
                  <div className="text-center text-xs text-[var(--text-muted)] mb-3 pb-2 border-b border-[var(--border-subtle)]">
                    {activeCalendar === 'gregorian' && 'Gregorian Years'}
                    {activeCalendar === 'hijri' && 'Hijri Years'}
                    {activeCalendar === 'panchang' && 'Vikram Samvat Years'}
                  </div>
                  <div className="max-h-[50vh] overflow-y-auto grid grid-cols-3 gap-2">
                    {activeYearRange.map((y) => (
                      <button
                        key={y}
                        onClick={() => handleYearClick(y)}
                        className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                          y === currentActiveYear
                            ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)]'
                            : 'hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Today Button & Next Button */}
        <div className="flex items-center gap-2">
          {!isCurrentMonth && (
            <button
              onClick={onGoToToday}
              className="px-3 py-1.5 text-xs font-medium bg-[var(--gold-primary)] text-[var(--bg-deep)] rounded-lg hover:bg-[var(--gold-light)] transition-colors"
            >
              Today
            </button>
          )}
          <button
            onClick={onNextMonth}
            className="nav-button"
            aria-label="Next month"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
