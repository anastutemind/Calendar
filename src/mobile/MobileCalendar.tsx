import { memo, useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { useSettings } from '../context/SettingsContext';
import type { CalendarEvent, CalendarType, DayData, LanguageOption, Settings } from '../types';
import { dayNumberOf, keyDays, pakshaName, spanTitle, startsMonth, toISODateString } from '../utils/monthView';
import { weekdayNames } from '../utils/numberSystems';
import { getMoonPhase } from '../utils/moonPhase';
import { weekdayColor, weekOrder } from '../utils/weekdays';
import { CALENDAR_LABEL } from '../utils/labels';
import { Chevron, MonthPicker } from '../components/Calendar/MonthHeader';
import { MoonIcon } from '../components/Calendar/MoonIcon';
import { useMonth } from '../components/Calendar/useMonth';
import { DayGlance } from './DayGlance';
import { MobileDaySheet } from './MobileDaySheet';
import { EventModal } from '../components/Events/EventModal';
import { PdfExportButton } from '../components/PdfExport';
import { IntegratedSidebar } from '../components/Sidebar';

interface MobileCalendarProps {
  /** Optional hook for a parent that wants to trap the drawer state. */
  onSettingsOpenChange?: (open: boolean) => void;
}

/**
 * Phone layout: the leading calendar large, the others beneath it in the same order in
 * every cell, and the full story of a day one tap away. Swipe sideways to change month.
 */
export function MobileCalendar({ onSettingsOpenChange }: MobileCalendarProps) {
  const { settings, toggleTheme } = useSettings();

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpenState] = useState(false);

  const setSettingsOpen = useCallback((open: boolean) => {
    setSettingsOpenState(open);
    onSettingsOpenChange?.(open);
  }, [onSettingsOpenChange]);

  const month = useMonth();
  const { days, basis, first, last, go, jump, hasToday } = month;
  const main = settings.primaryCalendar, own = settings[`${main}Settings`];
  const others = settings.displayMode === 'single' ? [] : settings.enabledCalendars.filter((c) => c !== main);
  const title = spanTitle({ first, last }, main, own.language, own.headerFormat, basis);
  const [picking, setPicking] = useState(false);

  // Square cells leave room below, so a tap fills that first and the sheet opens from there.
  const square = settings.cellShape === 'square';
  const [glanced, setGlanced] = useState<Date | null>(null);
  const inMonth = days.filter((d) => d.isCurrentMonth);
  const focus = (glanced && days.find((d) => d.date.getTime() === glanced.getTime())) || inMonth.find((d) => d.isToday) || inMonth[0];
  const tap = useCallback((d: Date) => (square ? setGlanced(d) : setSelectedDate(d)), [square, setGlanced, setSelectedDate]);
  const shown = useMemo(() => settings.enabledCalendars.filter((c) => c === main || settings.displayMode !== 'single'), [settings.enabledCalendars, settings.displayMode, main]);

  // A sideways swipe turns the page; anything steeper is left to scrolling.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.8) go(dx < 0 ? 1 : -1);
  };

  // The Android shell calls this on the hardware/gesture back press so the
  // topmost layer closes before the app does.
  useEffect(() => {
    const host = window as unknown as { __closeTopLayer?: () => boolean };
    host.__closeTopLayer = () => {
      if (settingsOpen) {
        setSettingsOpen(false);
        return true;
      }
      if (eventModalOpen) {
        setEventModalOpen(false);
        setEditingEvent(null);
        return true;
      }
      if (picking) {
        setPicking(false);
        return true;
      }
      if (selectedDate) {
        setSelectedDate(null);
        return true;
      }
      return false;
    };
    return () => {
      delete host.__closeTopLayer;
    };
  }, [settingsOpen, eventModalOpen, selectedDate, picking, setSettingsOpen]);

  const openEventModal = (event: CalendarEvent | null) => {
    setEditingEvent(event);
    setEventModalOpen(true);
  };

  return (
    <div className="h-[100dvh] flex flex-col overflow-hidden">
      {/* App bar */}
      <header
        className="sticky top-0 z-40 border-b border-[var(--border-subtle)]"
        style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(14px)' }}
      >
        <div className="flex items-center justify-between px-4 pt-3 pb-1">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--gold-primary)]">
              Celestial Calendar
            </p>
            <p className="text-[11px] text-[var(--text-muted)] truncate">
              {settings.userLocation.name}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
            >
              {settings.theme === 'dark' ? (
                <svg className="w-4 h-4 text-[var(--gold-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <PdfExportButton />

            <button
              onClick={() => setSettingsOpen(true)}
              aria-label="Settings"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
            >
              <svg className="w-4 h-4 text-[var(--text-secondary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Month navigator */}
        <div className="flex items-center justify-between px-2 pb-2">
          <button onClick={() => go(-1)} aria-label="Previous month" className="phone-nav"><Chevron back /></button>
          <div className="text-center flex-1 min-w-0">
            <button onClick={() => setPicking(true)} className={`month-title phone ${own.language}`}>
              {title.months} <span className="month-year">{title.year}</span>
            </button>
            <div className="flex justify-center flex-wrap gap-1.5">
              {others.map((c) => {
                const s = settings[`${c}Settings`], t = spanTitle({ first, last }, c, s.language, s.headerFormat, basis);
                return (
                  <button key={c} onClick={() => month.lead(c)} className={`calendar-tag phone ${c}`} aria-label={`Make ${CALENDAR_LABEL[c]} the main calendar`}>
                    <span className={s.language}>{t.months} {t.year}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <button onClick={() => go(1)} aria-label="Next month" className="phone-nav"><Chevron /></button>
        </div>
      </header>

      <main className={`${square ? 'flex-none pb-1' : 'flex-1 pb-3'} flex flex-col px-2 pt-1 min-h-0`} id="calendar-export-root" data-export-name={toISODateString(first).slice(0, 7)}
        onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }} onTouchEnd={onTouchEnd}>
        <div className="grid grid-cols-7 gap-1 pb-1">
          {weekOrder(settings.firstDayOfWeek).map((i) => (
            <div key={i} className="weekday-cell phone" style={{ color: weekdayColor(i, settings.weekdayColors) || undefined }}>{weekdayNames.english.short[i]}</div>
          ))}
        </div>

        <div key={first.getTime()} className={`phone-grid ${settings.cellShape} ${month.direction > 0 ? 'from-right' : 'from-left'}`}>
          {days.map((day) => <PhoneDay key={toISODateString(day.date)} day={day} settings={settings} others={others} onSelect={tap} chosen={square && day === focus} />)}
        </div>
      </main>

      {square && (
        <DayGlance date={focus.date} days={days} calendars={shown} onOpen={() => setSelectedDate(focus.date)} onPick={setGlanced} onToday={hasToday ? undefined : () => { setGlanced(null); jump(new Date()); }}
          onAdd={() => openEventModal(null)} onEdit={openEventModal} />
      )}

      {!hasToday && !square && <button onClick={() => jump(new Date())} className="today-button floating">Today</button>}
      {picking && <MonthPicker settings={settings} basis={basis} span={{ first, last }} onPick={jump} onClose={() => setPicking(false)} />}

      {selectedDate && (
        <MobileDaySheet
          date={selectedDate}
          onClose={() => setSelectedDate(null)}
          onAddEvent={() => openEventModal(null)}
          onEditEvent={(event) => openEventModal(event)}
        />
      )}

      <EventModal
        isOpen={eventModalOpen}
        onClose={() => {
          setEventModalOpen(false);
          setEditingEvent(null);
        }}
        selectedDate={selectedDate ?? (square ? focus.date : null)}
        editEvent={editingEvent}
      />

      {settingsOpen && (
        <div className="fixed inset-0 z-[80]">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSettingsOpen(false)} />
          <div
            className="absolute right-0 top-0 bottom-0 w-[94%] max-w-sm shadow-2xl"
            style={{ background: 'var(--bg-surface)' }}
          >
            <IntegratedSidebar
              mobile
              isOpen
              onToggle={() => setSettingsOpen(false)}
              selectedDate={selectedDate ?? month.today}
              onAddEvent={() => {
                setSettingsOpen(false);
                openEventModal(null);
              }}
              onEditEvent={(event) => {
                setSettingsOpen(false);
                openEventModal(event);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

const MAIN_PHASES = new Set(['new', 'first-quarter', 'full', 'last-quarter']);

/** The short forms printed panchangs use. */
const pakshaMark = (paksha: 'shukla' | 'krishna', language: LanguageOption) =>
  language === 'hindi' ? (paksha === 'shukla' ? 'शु' : 'कृ') : paksha === 'shukla' ? 'S' : 'K';

const PhoneDay = memo(function PhoneDay({ day, settings, others, onSelect, chosen }: {
  chosen: boolean; day: DayData; settings: Settings; others: CalendarType[]; onSelect: (d: Date) => void;
}) {
  const main = settings.primaryCalendar, own = settings[`${main}Settings`], place = settings.userLocation;
  const moon = getMoonPhase(day.date, place);
  const notes = keyDays(day, [main, ...others], settings);
  return (
    <button onClick={() => onSelect(day.date)} aria-current={day.isToday ? 'date' : undefined}
      aria-label={[day.date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }), ...notes.map((n) => n.name)].join(', ')}
      className={`phone-day ${chosen ? 'chosen' : ''} ${day.isToday ? 'today' : ''} ${day.isCurrentMonth ? '' : 'other-month'}`}>
      {MAIN_PHASES.has(moon.phase) && (
        <span className="phone-moon"><MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={11} south={place.latitude < 0} /></span>
      )}
      <span className="phone-main" style={{ color: own.textColor || undefined }}>{dayNumberOf(day, main, own.language)}</span>
      {main === 'panchang' && <span className="phone-half">{pakshaName(day.panchang.tithi.paksha, own.language)}</span>}
      <span className="phone-others">{others.map((c) => {
        const s = settings[`${c}Settings`], opens = startsMonth(day, c, settings);
        return (
          <span key={c} className={`phone-other ${c} ${s.language} ${opens ? 'opens' : ''}`}>
            {dayNumberOf(day, c, s.language)}{c === 'panchang' && <small> {pakshaMark(day.panchang.tithi.paksha, s.language)}</small>}
          </span>
        );
      })}</span>
      <span className="phone-dots">
        {notes.map((n) => <i key={n.name} className={n.calendar} />)}
        {day.events.slice(0, 3).map((e) => <i key={e.id} style={{ background: e.color || 'var(--gold-primary)' }} />)}
      </span>
    </button>
  );
});
