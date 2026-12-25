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
        <p>{date.toLocaleDateString('en-US', { weekday: 'long' })}{day.isToday && <span className="today-pill">Today</span>}</p>
        <h3>{date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</h3>
        {calendars.includes('hijri') && <div className="also hijri">{hijri.day} {hijri.monthName} {hijri.year} <span dir="rtl" className="arabic">{hijri.monthNameArabic}</span></div>}
        {calendars.includes('panchang') && (
          <div className="also panchang">
            {panchang.masa.isAdhik && 'Adhik '}{panchang.masa.name} {panchang.tithi.paksha === 'shukla' ? 'Shukla' : 'Krishna'} {panchang.tithi.name}, {panchang.samvat} <span className="hindi">{panchang.masa.nameHindi}</span>
          </div>
        )}
        {notes.length > 0 && <div className="flex flex-wrap gap-1.5 mt-2">{notes.map((n) => <span key={n.name} className={`key-day big ${n.calendar}`}>{n.name}</span>)}</div>}
      </header>

      <section className="details-card">
        <div className="flex items-center justify-between mb-2">
          <h4 className="!mb-0">Events</h4>
          <button onClick={onAddEvent} className="add-event">+ Add</button>
        </div>
        {day.events.length === 0 ? <p className="quiet">Nothing planned</p> : day.events.map((e) => (
          <button key={e.id} onClick={() => onEditEvent(e)} className="event-row" style={{ borderLeftColor: e.color || 'var(--gold-primary)' }}>
            {e.emoji && <span className="text-lg">{e.emoji}</span>}
            {e.imageUrl && <img src={e.imageUrl} alt="" className="w-7 h-7 rounded-full object-cover" />}
            <span className="min-w-0 flex-1">
              <span className="block truncate">{e.title}</span>
              {(e.recurring !== 'none' || e.description) && <small className="block truncate">{[e.recurring !== 'none' && `Repeats ${e.recurring}`, e.description].filter(Boolean).join(' · ')}</small>}
            </span>
          </button>
        ))}
      </section>

      {calendars.length > 1 && <DayTimeline day={day} settings={settings} basis={settings} calendars={calendars} />}

      <section className="details-card">
        <div className="flex items-center gap-4 mb-3">
          <MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={56} south={place.latitude < 0} />
          <div><h4 className="!mb-0.5">{moon.name}</h4><p className="quiet">{moon.illumination}% lit at sunset, {moon.waxing ? 'growing' : 'shrinking'}</p></div>
        </div>
        {sighting && (
          <div className={`sighting-box ${sighting.band}`}>
            <strong>{CRESCENT_TEXT[sighting.band].long}</strong>
            {sighting.band !== 'none' && <span>Best at {time(sighting.bestTime)}, {sighting.altitude.toFixed(1)}° up at sunset, {Math.round(sighting.ageHours)} hours old.</span>}
            <span>Calculated for {place.name}. The local announcement decides the month.</span>
          </div>
        )}
        <Row label="Moonrise">{time(sky.rise.rise)}</Row>
        <Row label="Moonset">{time(sky.rise.set)}</Row>
        <Row label="Next full moon">{dated(sky.nextFull)}, {time(sky.nextFull)}</Row>
        <Row label="Next new moon">{dated(sky.nextNew)}, {time(sky.nextNew)}</Row>
      </section>

      <section className="details-card">
        <h4>Sun in {place.name}</h4>
        <Row label="First light (18°)">{time(sun.astronomical[0])}</Row>
        <Row label="Nautical dawn (12°)">{time(sun.nautical[0])}</Row>
        <Row label="Civil dawn (6°)">{time(sun.civil[0])}</Row>
        <Row label="Sunrise"><b>{time(sun.sunrise)}</b></Row>
        <Row label="Midday">{time(sun.noon)}</Row>
        <Row label="Evening golden hour">{time(sun.golden[1])}</Row>
        <Row label="Sunset"><b>{time(sun.sunset)}</b></Row>
        <Row label="Civil dusk (6°)">{time(sun.civil[1])}</Row>
        <Row label="Nautical dusk (12°)">{time(sun.nautical[1])}</Row>
        <Row label="Full darkness (18°)">{time(sun.astronomical[1])}</Row>
        {length !== null && <Row label="Day length">{Math.floor(length / 60)} h {length % 60} min</Row>}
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
