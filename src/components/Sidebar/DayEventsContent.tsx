import { DayData, CalendarEvent } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { gregorianToHijri } from '../../utils/hijriCalendar';
import { calculatePanchang } from '../../utils/panchangCalculator';

interface DayEventsContentProps {
  day: DayData | null;
  onAddEvent: () => void;
  onEditEvent: (event: CalendarEvent) => void;
}

export function DayEventsContent({ day, onAddEvent, onEditEvent }: DayEventsContentProps) {
  const { settings } = useSettings();

  if (!day) {
    return (
      <div className="text-center py-8 text-[var(--text-muted)]">
        <svg
          className="w-12 h-12 mx-auto mb-3 opacity-50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <p className="text-sm">Select a day to view details</p>
      </div>
    );
  }

  const showHijri = settings.enabledCalendars.includes('hijri');
  const showPanchang = settings.enabledCalendars.includes('panchang');
  const hijriDate = showHijri ? gregorianToHijri(day.date) : null;
  const panchangData = showPanchang ? calculatePanchang(day.date) : null;

  return (
    <div className="space-y-4">
      {/* Date Header */}
      <div className="text-center pb-4 border-b border-[var(--border-subtle)]">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
          {day.date.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </h3>
        <p className="text-sm text-[var(--text-muted)]">
          {day.date.toLocaleDateString('en-US', { year: 'numeric' })}
        </p>
        {day.isToday && (
          <span className="inline-block mt-2 text-xs font-semibold px-3 py-1 bg-[var(--gold-primary)] text-[var(--bg-deep)] rounded-full">
            Today
          </span>
        )}
      </div>

      {/* Calendar Information */}
      <div className="space-y-3">
        {/* Hijri Info */}
        {hijriDate && (
          <div className="info-card hijri">
            <div className="info-card-title">Hijri Date</div>
            <div className="text-[var(--text-primary)] font-medium">
              {hijriDate.day} {hijriDate.monthNameArabic} {hijriDate.year}
            </div>
            <div className="text-[var(--hijri)] text-xs mt-1 opacity-80">{hijriDate.monthName}</div>
          </div>
        )}

        {/* Panchang Info */}
        {panchangData && (
          <div className="info-card panchang">
            <div className="info-card-title">Panchang</div>
            <div className="grid grid-cols-2 gap-2 text-[var(--text-secondary)] text-xs mt-1">
              <div>
                <span className="text-[var(--panchang)]">Tithi:</span>{' '}
                {panchangData.tithi.nameHindi}
                <span className="opacity-70 ml-1">
                  ({panchangData.tithi.paksha === 'shukla' ? 'शुक्ल' : 'कृष्ण'})
                </span>
              </div>
              <div>
                <span className="text-[var(--panchang)]">Nakshatra:</span>{' '}
                {panchangData.nakshatra.nameHindi}
              </div>
              <div>
                <span className="text-[var(--panchang)]">Yoga:</span>{' '}
                {panchangData.yoga.nameHindi}
              </div>
              <div>
                <span className="text-[var(--panchang)]">Karana:</span>{' '}
                {panchangData.karana.nameHindi}
              </div>
            </div>
            <div className="text-[var(--panchang)] text-xs mt-2 opacity-80">
              {panchangData.masa.nameHindi}, विक्रम संवत {panchangData.samvat}
            </div>
          </div>
        )}
      </div>

      {/* Events Section */}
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
                className="flex items-start gap-3 p-3 rounded-lg cursor-pointer bg-[var(--bg-elevated)] hover:bg-[var(--bg-glass)] transition-colors border border-[var(--border-subtle)] hover:border-[var(--border-accent)]"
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
                  {event.description && (
                    <div className="text-xs text-[var(--text-secondary)] truncate mt-1">{event.description}</div>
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
