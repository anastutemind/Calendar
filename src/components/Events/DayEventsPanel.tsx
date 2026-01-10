import { DayData, CalendarEvent } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { gregorianToHijri } from '../../utils/hijriCalendar';
import { calculatePanchang } from '../../utils/panchangCalculator';

interface DayEventsPanelProps {
  day: DayData | null;
  onAddEvent: () => void;
  onEditEvent: (event: CalendarEvent) => void;
  onClose: () => void;
}

export function DayEventsPanel({ day, onAddEvent, onEditEvent, onClose }: DayEventsPanelProps) {
  const { settings } = useSettings();

  if (!day) return null;

  const showHijri = settings.enabledCalendars.includes('hijri');
  const showPanchang = settings.enabledCalendars.includes('panchang');
  const hijriDate = showHijri ? gregorianToHijri(day.date) : null;
  const panchangData = showPanchang ? calculatePanchang(day.date) : null;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
            {day.date.toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'short',
              day: 'numeric',
            })}
          </h3>
          {day.isToday && (
            <span className="inline-block mt-1 text-xs font-semibold px-2 py-0.5 bg-[var(--gold-primary)] text-[var(--bg-deep)] rounded-full">
              Today
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="btn-icon lg:hidden"
          aria-label="Close"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Calendar Information */}
      <div className="space-y-3">
        {hijriDate && (
          <div className="info-card hijri">
            <div className="info-card-title">Hijri Date</div>
            <div className="text-[var(--text-primary)] font-medium">
              {hijriDate.day} {hijriDate.monthNameArabic} {hijriDate.year}
            </div>
            <div className="text-[var(--hijri)] text-xs mt-1 opacity-80">{hijriDate.monthName}</div>
          </div>
        )}

        {panchangData && (
          <div className="info-card panchang">
            <div className="info-card-title">Panchang</div>
            <div className="grid grid-cols-2 gap-2 text-[var(--text-secondary)] text-xs mt-1">
              <div>
                <span className="text-[var(--panchang)]">Tithi:</span> {panchangData.tithi.nameHindi}
              </div>
              <div>
                <span className="text-[var(--panchang)]">Nakshatra:</span> {panchangData.nakshatra.nameHindi}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Events List */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
            Events
          </h4>
          <button
            onClick={onAddEvent}
            className="text-[var(--gold-primary)] hover:text-[var(--gold-light)] text-sm flex items-center gap-1 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add
          </button>
        </div>

        {day.events.length === 0 ? (
          <p className="text-[var(--text-muted)] text-sm italic">No events for this day</p>
        ) : (
          <div className="space-y-2">
            {day.events.map((event) => (
              <div
                key={event.id}
                onClick={() => onEditEvent(event)}
                className="flex items-start gap-3 p-3 rounded-lg cursor-pointer bg-[var(--bg-elevated)] hover:bg-[var(--bg-glass)] transition-colors border border-[var(--border-subtle)]"
                style={{ borderLeftColor: event.color || 'var(--gold-primary)', borderLeftWidth: 3 }}
              >
                {event.emoji && <span className="text-lg">{event.emoji}</span>}
                {event.imageUrl && (
                  <img src={event.imageUrl} alt="" className="w-6 h-6 rounded-full object-cover" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-[var(--text-primary)] truncate">{event.title}</div>
                  {event.recurring !== 'none' && (
                    <div className="text-xs text-[var(--text-muted)]">Repeats {event.recurring}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Add Button */}
      <button
        onClick={onAddEvent}
        className="w-full py-3 border-2 border-dashed border-[var(--border-subtle)] rounded-lg text-[var(--text-muted)] hover:border-[var(--gold-primary)] hover:text-[var(--gold-primary)] transition-colors flex items-center justify-center gap-2"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Add Event
      </button>
    </div>
  );
}
