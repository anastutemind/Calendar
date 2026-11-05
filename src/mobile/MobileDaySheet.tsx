import { useMemo } from 'react';
import { DayData, CalendarEvent } from '../types';
import { useSettings } from '../context/SettingsContext';
import { gregorianToHijri } from '../utils/hijriCalendar';
import { calculatePanchang } from '../utils/panchangCalculator';
import { getMoonPhase } from '../utils/moonPhase';
import { getSunrise, getSunset } from '../utils/sunCalculator';

interface MobileDaySheetProps {
  day: DayData;
  onClose: () => void;
  onAddEvent: () => void;
  onEditEvent: (event: CalendarEvent) => void;
}

function timeLabel(value: Date | null): string {
  if (!value) return '—';
  return value.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function Chip({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="flex-1 min-w-0 rounded-xl px-3 py-2 bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
      <div className="text-[10px] uppercase tracking-wider" style={{ color: accent }}>
        {label}
      </div>
      <div className="text-[13px] text-[var(--text-primary)] truncate">{value}</div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 rounded-xl px-2 py-2 bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-center">
      <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">{label}</div>
      <div className="text-[13px] font-medium text-[var(--text-primary)]">{value}</div>
    </div>
  );
}

/** Full detail for one day, shown as a bottom sheet on phones. */
export function MobileDaySheet({ day, onClose, onAddEvent, onEditEvent }: MobileDaySheetProps) {
  const { settings } = useSettings();
  const showHijri = settings.enabledCalendars.includes('hijri');
  const showPanchang = settings.enabledCalendars.includes('panchang');
  const { userLocation } = settings;

  const hijri = useMemo(
    () => (showHijri ? gregorianToHijri(day.date, settings.hijriAdjustment) : null),
    [day.date, showHijri, settings.hijriAdjustment],
  );
  const panchang = useMemo(
    () => (showPanchang ? calculatePanchang(day.date) : null),
    [day.date, showPanchang],
  );
  const moon = useMemo(() => getMoonPhase(day.date), [day.date]);
  const sunrise = useMemo(
    () => getSunrise(day.date, userLocation.latitude, userLocation.longitude, userLocation.timezoneOffset),
    [day.date, userLocation],
  );
  const sunset = useMemo(
    () => getSunset(day.date, userLocation.latitude, userLocation.longitude, userLocation.timezoneOffset),
    [day.date, userLocation],
  );

  return (
    <div className="fixed inset-0 z-[70] flex flex-col justify-end">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      <div
        className="relative rounded-t-3xl border-t border-[var(--border-subtle)] shadow-2xl flex flex-col"
        style={{
          background: 'var(--bg-surface)',
          maxHeight: '82vh',
          paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
        }}
      >
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-10 h-1 rounded-full bg-[var(--border-accent)]" />
        </div>

        <div className="flex items-start justify-between px-5 pb-2">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--gold-primary)]">
              {day.date.toLocaleDateString('en-US', { weekday: 'long' })}
            </p>
            <h2
              className="text-2xl leading-tight text-[var(--text-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {day.date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
            </h2>
            {day.isToday && (
              <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 bg-[var(--gold-primary)] text-[var(--bg-deep)] rounded-full">
                Today
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
          >
            <svg className="w-4 h-4 text-[var(--text-secondary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto px-5 pb-4 space-y-3">
          {(hijri || panchang) && (
            <div className="flex gap-2">
              {hijri && (
                <Chip
                  label="Hijri"
                  accent="var(--hijri)"
                  value={`${hijri.day} ${hijri.monthName} ${hijri.year}`}
                />
              )}
              {panchang && (
                <Chip
                  label="Panchang"
                  accent="var(--panchang)"
                  value={`${panchang.masa.nameHindi} ${panchang.samvat}`}
                />
              )}
            </div>
          )}

          {hijri && (
            <p className="text-sm text-[var(--hijri)] text-right" dir="rtl">
              {hijri.day} {hijri.monthNameArabic} {hijri.year}
            </p>
          )}

          <div className="flex gap-2">
            <Stat label="Sunrise" value={timeLabel(sunrise)} />
            <Stat label="Sunset" value={timeLabel(sunset)} />
            <Stat
              label="Moon"
              value={`${moon.getIcon(settings.moonIconStyle)} ${moon.illumination}%`}
            />
          </div>

          {panchang && (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] divide-y divide-[var(--border-subtle)]">
              {[
                ['Tithi', `${panchang.tithi.nameHindi} (${panchang.tithi.paksha === 'shukla' ? 'Shukla' : 'Krishna'})`],
                ['Nakshatra', panchang.nakshatra.nameHindi],
                ['Yoga', panchang.yoga.nameHindi],
                ['Karana', panchang.karana.nameHindi],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between px-3 py-2 text-[13px]">
                  <span className="text-[var(--text-muted)]">{label}</span>
                  <span className="text-[var(--text-primary)]">{value}</span>
                </div>
              ))}
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3
                className="text-base text-[var(--text-primary)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Events
              </h3>
              <button
                onClick={onAddEvent}
                className="text-sm text-[var(--gold-primary)] flex items-center gap-1 px-2 py-1"
              >
                + Add
              </button>
            </div>

            {day.events.length === 0 ? (
              <p className="text-sm italic text-[var(--text-muted)]">Nothing planned</p>
            ) : (
              <div className="space-y-2">
                {day.events.map((event) => (
                  <button
                    key={event.id}
                    onClick={() => onEditEvent(event)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-left bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
                    style={{ borderLeftColor: event.color || 'var(--gold-primary)', borderLeftWidth: 3 }}
                  >
                    {event.emoji && <span className="text-lg">{event.emoji}</span>}
                    <span className="flex-1 min-w-0">
                      <span className="block text-[var(--text-primary)] truncate">{event.title}</span>
                      {event.recurring !== 'none' && (
                        <span className="block text-xs text-[var(--text-muted)]">Repeats {event.recurring}</span>
                      )}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
