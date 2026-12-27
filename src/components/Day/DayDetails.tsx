import type { CSSProperties } from 'react';
import { useMemo, type ReactNode } from 'react';
import type { CalendarEvent } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useEvents } from '../../context/EventsContext';
import { clock, moonRiseSet, nextElongation, sunDay, utcOffset } from '../../utils/astro';
import { phaseAt } from '../../utils/moonPhase';
import { rahuKaal, tithisBetween } from '../../utils/panchangCalculator';
import { CRESCENT_TEXT, crescentTonight, describeDay, keyDays } from '../../utils/monthView';
import { MoonIcon } from '../Calendar/MoonIcon';
import { DayTimeline } from './DayTimeline';
import { SunChart } from './SunChart';

function Row({ label, children }: { label: string; children: ReactNode }) {
  return <div className="details-row"><span>{label}</span><span>{children}</span></div>;
}

/** Everything about one day. The side panel, the sheet and the phone all show this. */
export function DayDetails({ date, onAddEvent, onEditEvent }: { date: Date; onAddEvent: () => void; onEditEvent: (e: CalendarEvent) => void }) {
  const { settings } = useSettings();
  const { events } = useEvents();
  const place = settings.userLocation;
  const calendars = settings.enabledCalendars;
  const hindi = settings.panchangSettings.language === 'hindi';

  const day = useMemo(() => describeDay(date, events, settings), [date, events, settings]);
  const sky = useMemo(() => {
    const sun = sunDay(date, place), dusk = sun.sunset ?? sun.start + 18 * 3_600_000;
    return {
      sun, moon: phaseAt(dusk), rise: moonRiseSet(sun.start, place),
      nextNew: nextElongation(dusk, 0), nextFull: nextElongation(dusk, 180),
      tithi: tithisBetween(sun.sunrise ?? dusk, (sun.sunrise ?? dusk) + 1)[0],
    };
  }, [date, place]);
  const { sun, moon } = sky, { hijri, panchang } = day;
  const time = (ms: number | null) => clock(ms, place);
  const dated = (ms: number) => new Date(ms + utcOffset(place, ms) * 3_600_000).toLocaleDateString('en-US', { timeZone: 'UTC', day: 'numeric', month: 'short' });
  const word = (x: { name: string; nameHindi: string }) => (hindi ? x.nameHindi : x.name);
  const sighting = calendars.includes('hijri') ? crescentTonight(day, settings) : null;
  const notes = keyDays(day, calendars, settings);
  const length = sun.sunrise && sun.sunset ? Math.round((sun.sunset - sun.sunrise) / 60000) : null;
  const rahu = sun.sunrise && sun.sunset ? rahuKaal(date.getDay(), sun.sunrise, sun.sunset) : null;

  return (
    <div className="day-details">
      <header>
        <div className="min-w-0 flex-1">
          <p>{date.toLocaleDateString('en-US', { weekday: 'long' })}{day.isToday && <span className="today-pill">Today</span>}</p>
          <h3>{date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</h3>
          {calendars.includes('hijri') && <div className="also hijri">{hijri.day} {hijri.monthName} {hijri.year} {!settings.englishOnly && <span dir="rtl" className="arabic">{hijri.monthNameArabic}</span>}</div>}
          {calendars.includes('panchang') && (
            <div className="also panchang">
              {panchang.masa.isAdhik && 'Adhik '}{panchang.masa.name} {panchang.tithi.paksha === 'shukla' ? 'Shukla' : 'Krishna'} {panchang.tithi.name}, {panchang.samvat} {!settings.englishOnly && <span className="hindi">{panchang.masa.nameHindi}</span>}
            </div>
          )}
          {notes.length > 0 && <div className="flex flex-wrap gap-1.5 mt-3">{notes.map((n) => <span key={n.name} className={`key-day big ${n.calendar}`}>{n.name}</span>)}</div>}
        </div>
        <figure>
          <MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={72} south={place.latitude < 0} />
          <figcaption>{moon.illumination}% lit</figcaption>
        </figure>
      </header>

      <section className="details-card">
        <div className="card-head">
          <h4>Events</h4>
          <button onClick={onAddEvent} className="add-event">+ Add</button>
        </div>
        {day.events.length === 0 ? <p className="quiet">Nothing planned</p> : day.events.map((e) => (
          <button key={e.id} onClick={() => onEditEvent(e)} className={`event-row ${e.holiday ? 'holiday' : ''}`} style={{ '--own': e.color || 'var(--gold-primary)' } as CSSProperties}>
            {e.emoji && <span className="text-lg">{e.emoji}</span>}
            {e.imageUrl && <img src={e.imageUrl} alt="" className="w-7 h-7 rounded-full object-cover" />}
            <span className="min-w-0 flex-1">
              <span className="block truncate">{e.title}</span>
              {(e.holiday || e.recurring !== 'none' || e.description) && <small className="block truncate">{[e.holiday && 'Holiday', e.recurring !== 'none' && `Repeats ${e.recurring}`, e.description].filter(Boolean).join(' · ')}</small>}
            </span>
          </button>
        ))}
      </section>

      <section className="details-card">
        <h4>Rise and set</h4>
        <div className="tiles mt-2">
          <span><small>Sunrise</small>{time(sun.sunrise)}</span>
          <span><small>Sunset</small>{time(sun.sunset)}</span>
          <span><small>Moonrise</small>{time(sky.rise.rise)}</span>
          <span><small>Moonset</small>{time(sky.rise.set)}</span>
        </div>
      </section>

      {calendars.length > 1 && <DayTimeline day={day} settings={settings} basis={settings} calendars={calendars} />}

      <section className="details-card">
        <div className="card-head"><h4>{moon.name}</h4><span className="quiet">{moon.waxing ? 'Growing' : 'Shrinking'}</span></div>
        {sighting && (
          <div className={`sighting-box ${sighting.band}`}>
            <strong>{CRESCENT_TEXT[sighting.band].long}</strong>
            {sighting.band !== 'none' && <span>Best at {time(sighting.bestTime)}, {sighting.altitude.toFixed(1)}° up at sunset, {Math.round(sighting.ageHours)} hours old.</span>}
            <span>Calculated for {place.name}. The local announcement decides the month.</span>
          </div>
        )}
        <div className="tiles">
          <span><small>Next full moon</small>{dated(sky.nextFull)}<em>{time(sky.nextFull)}</em></span>
          <span><small>Next new moon</small>{dated(sky.nextNew)}<em>{time(sky.nextNew)}</em></span>
        </div>
      </section>

      <section className="details-card">
        <div className="card-head"><h4>Sun in {place.name}</h4>{length !== null && <span className="quiet">{Math.floor(length / 60)} h {length % 60} min of daylight</span>}</div>
        <SunChart key={sun.start} sun={sun} place={place} isToday={day.isToday} />
      </section>

      {calendars.includes('panchang') && (
        <section className="details-card">
          <h4>Panchang at sunrise</h4>
          <Row label="Tithi">{word(panchang.tithi)}</Row>
          {settings.panchangAdjustment === 0 && <Row label="Tithi ends">{dated(sky.tithi.to)}, {time(sky.tithi.to)}</Row>}
          {panchang.skipped && <Row label="Skipped today">{word(panchang.skipped)}</Row>}
          <Row label="Nakshatra">{word(panchang.nakshatra)}</Row>
          <Row label="Yoga">{word(panchang.yoga)}</Row>
          <Row label="Karana">{word(panchang.karana)}</Row>
          {rahu && <Row label="Rahu Kaal">{time(rahu[0])} – {time(rahu[1])}</Row>}
          <Row label="Samvat">Vikram {panchang.samvat}, Shaka {panchang.samvat - 135}</Row>
        </section>
      )}
    </div>
  );
}
