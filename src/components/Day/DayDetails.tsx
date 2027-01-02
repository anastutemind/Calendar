import type { CSSProperties } from 'react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CalendarEvent, Design, UserLocation } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useEvents } from '../../context/EventsContext';
import { clock, dateAt, moonRiseSet, nextElongation, sunAltitude, sunDay } from '../../utils/astro';
import { phaseAt } from '../../utils/moonPhase';
import { gurupushya, limbEnds, rahuKaal, sankashti, tithisBetween } from '../../utils/panchangCalculator';
import { CRESCENT_TEXT, crescentTonight, describeDay, hijriOf, keyDays, toISODateString, monthNameOf } from '../../utils/monthView';
import { MoonIcon } from '../Calendar/MoonIcon';
import { DayTimeline } from './DayTimeline';
import { clockText, inDays } from '../../utils/alerts';
import { daylight, hoursAndMinutes, nextInSky } from '../../utils/dayFacts';
import { addDays, dayNumber } from '../../utils/hijriCalendar';
import { occasions } from '../../utils/upcoming';
import { RiseSet } from './RiseSet';
import { SunChart } from './SunChart';
import { Days, Light, Moons } from '../../designs/InnerPages';
import { hasEveryLight, itemOf } from '../../designs/inner';
import { MarbleComing, MoonRun } from '../../designs/MarbleGlance';
import { usePageWidth } from '../../designs/room';
import { useBeside } from '../../designs/beside';
import { Said } from '../../designs/DayWords';
import { inDigits } from '../../designs/words';
import { aloud, dated as datedDay, dayAndMonth, dayOfMoment, monthOf, weekdayIn, weekdayOf } from '../../utils/ownDay';
import { languageOf, written } from '../../utils/written';

function Row({ label, children }: { label: string; children: ReactNode }) {
  return <div className="details-row"><span>{label}</span><span>{children}</span></div>;
}

/** What follows the light. In some designs it lies in the night that the light ended with, in that design's own dark colours. */
function Below({ deep, design, children }: { deep: boolean; design: Design; children: ReactNode }) {
  return deep ? <div className="deep" data-design={design} data-deep>{children}</div> : <>{children}</>;
}

/** From today a date is “in 3 days”; from any other day it is “3 days later”. */
const later = (n: number, today: boolean) => (today ? inDays(n) : n === 1 ? 'Next day' : `${n} days later`);

/** What the sun or moon does next, counted down while the page is open. */
export function NextInSky({ place }: { place: UserLocation }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 20_000); return () => clearInterval(t); }, []);
  const next = nextInSky(now, place);
  return next && <div className="next-sky"><b>{next.name} in {hoursAndMinutes(next.at - now)}</b><span>{clock(next.at, place)}</span></div>;
}

/** Everything about one day. The side panel, the sheet and the phone all show this. */
export function DayDetails({ date, onAddEvent, onEditEvent, onDay, brief = false, ahead: showAhead = true }: { /** On a phone the head of the page has already told the date, the times and what is planned. */ brief?: boolean; /** What is coming in the next weeks. */ ahead?: boolean; date: Date; onAddEvent: () => void; onEditEvent: (e: CalendarEvent) => void; onDay: (d: Date) => void }) {
  const { settings } = useSettings(), across = usePageWidth(), side = useBeside();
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
  const limbs = useMemo(() => limbEnds(date, place), [date, place]), pushya = gurupushya(date, place), fast = sankashti(date, place);
  const time = (ms: number | null) => clock(ms, place);
  const main = settings.primaryCalendar, dated = (ms: number) => <Said of={[dayAndMonth(dateAt(ms, place), settings)]} />, ends = (ms: number) => <Said of={dayOfMoment(dateAt(ms, place), settings, { day: 'numeric', month: 'short' })} />;
  const until = (ms: number) => <small className="limb-end">until {time(ms)}{dayNumber(dateAt(ms, place)) !== dayNumber(date) && <>, {ends(ms)}</>}</small>;
  const word = (x: { name: string; nameHindi: string }) => (hindi ? x.nameHindi : x.name);
  const sighting = calendars.includes('hijri') ? crescentTonight(day, settings) : null;
  const notes = keyDays(day, calendars, settings), samvat = (n: number) => (main === 'panchang' ? inDigits(n, settings, main) : n);
  const light = useMemo(() => daylight(date, place), [date, place]);
  const ahead = useMemo(() => occasions(addDays(date, 1), addDays(date, 46), events, settings).filter((o) => !o.regular).slice(0, 4), [date, events, settings]);
  const tomorrow = calendars.includes('hijri') ? hijriOf(addDays(date, 1), settings) : null;
  const span = (a: number | null, b: number | null) => (a === null || b === null ? null : `${clock(a, place, true)} – ${clock(b, place, true)}`);
  const evening = span(sun.golden[1], sun.sunset), morning = span(sun.sunrise, sun.golden[0]);
  const length = sun.sunrise && sun.sunset ? Math.round((sun.sunset - sun.sunrise) / 60000) : null;
  const rahu = sun.sunrise && sun.sunset ? rahuKaal(date.getDay(), sun.sunrise, sun.sunset) : null;

  // On the phone every design tells the light, the days ahead and the moon in its own way. In three of them the page goes on down into the night.
  const stones = brief && settings.design === 'marble', lit = brief && hasEveryLight(sun), night = lit && ['tide', 'poster', 'wall'].includes(settings.design);
  const away = (o: { date: Date }) => later(dayNumber(o.date) - dayNumber(date), day.isToday);
  // A leaf of the wall calendar has the number large, and the month under it.
  const leafMonth = (d: Date) => (main === 'gregorian' ? d.toLocaleDateString('en-US', { month: 'short' }) : <Said of={[{ text: monthOf(d, settings, true, false), language: languageOf(settings) }]} />);
  const moons = [{ name: 'Next full moon', angle: 180, ms: sky.nextFull }, { name: 'Next new moon', angle: 4, ms: sky.nextNew }].sort((a, b) => a.ms - b.ms);

  return (
    <div className={`day-details ${brief ? 'brief' : ''}`}>
      {!brief && <header>
        <div className="min-w-0 flex-1">
          <p><Said of={[{ text: weekdayOf(date, 'long', settings), language: weekdayIn(settings) }]} />{day.isToday && <span className="today-pill">Today</span>}</p>
          <h3>{main === 'gregorian' ? date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : <Said of={[{ text: written(date, settings, { day: 'numeric', month: 'long', year: 'numeric' }), language: languageOf(settings) }]} />}</h3>
          {calendars.includes('hijri') && <div className="also hijri">{hijri.day} {hijri.monthName} {hijri.year} {settings.hijriSettings.language !== 'english' && <span dir="rtl" className={settings.hijriSettings.language}>{monthNameOf(day, 'hijri', settings.hijriSettings.language)}</span>}</div>}
          {tomorrow && sun.sunset !== null && <div className="day-line">Until sunset at {time(sun.sunset)}, then {tomorrow.day} {tomorrow.monthName}</div>}
          {calendars.includes('panchang') && (
            <div className="also panchang">
              {panchang.masa.isAdhik && 'Adhik '}{panchang.masa.name} {panchang.tithi.paksha === 'shukla' ? 'Shukla' : 'Krishna'} {panchang.tithi.name}, {panchang.samvat} {hindi && <span className="hindi">{panchang.masa.nameHindi}</span>}
            </div>
          )}
          <div className="day-line">{moon.name}, {sky.nextFull < sky.nextNew ? <>full moon {dated(sky.nextFull)}</> : <>new moon {dated(sky.nextNew)}</>}</div>
          {notes.length > 0 && <div className="flex flex-wrap gap-1.5 mt-3">{notes.map((n) => <span key={n.name} className={`key-day big ${n.calendar}`}>{n.name}</span>)}</div>}
        </div>
        <figure>
          <MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={72} south={place.latitude < 0} />
          <figcaption>{moon.illumination}% lit</figcaption>
        </figure>
      </header>}

      {day.isToday && <NextInSky place={place} />}

      {!brief && <section className="details-card">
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
              {(e.time || e.alerts || e.holiday || e.recurring !== 'none' || e.description) && <small className="block truncate">{[e.time && clockText(e.time), e.alerts && (e.ring ? 'Alarm set' : 'Alert set'), e.holiday && 'Holiday', e.recurring !== 'none' && `Repeats ${e.recurring}`, e.description].filter(Boolean).join(', ')}</small>}
            </span>
          </button>
        ))}
      </section>}

      {lit ? <Light key={sun.start} date={date} sun={sun} place={place} isToday={day.isToday} /> : <section className="details-card">
        <h4>{brief ? 'Light' : 'Rise and set'}</h4>
        {!brief && <RiseSet sun={sun} moon={moon} moonTimes={sky.rise} settings={settings} />}
        <div className="day-facts">
          {light && <span><small>Daylight</small><b>{hoursAndMinutes(light.length)}</b><em>{light.change}</em></span>}
          <span><small>Sun at its highest</small><b>{time(sun.noon)}</b><em>{Math.round(sunAltitude(sun.noon, place))}° above the horizon</em></span>
          {evening && <span><small>Golden hour</small><b>{evening}</b>{morning && <em>Morning {morning}</em>}</span>}
          {sun.civil[0] !== null && sun.civil[1] !== null && <span><small>First and last light</small><b>{span(sun.civil[0], sun.civil[1])}</b>{sun.astronomical[1] !== null && <em>Fully dark from {time(sun.astronomical[1])}</em>}</span>}
        </div>
      </section>}

      <Below deep={night} design={settings.design}>
      {stones && ahead.length > 0 && <MarbleComing list={ahead} onDay={onDay} away={away} />}
      {brief && !stones && showAhead && ahead.length > 0 && <section className="on-wall"><h4>Coming up</h4><Days items={ahead.map((o) => ({ ...itemOf(o, settings, date, () => onDay(o.date)), sub: settings.design === 'wall' ? <span>{leafMonth(o.date)}, {away(o).toLowerCase()}</span> : away(o), detail: <Said of={datedDay(o.date, settings, 'long')} /> }))} /></section>}
      {!brief && showAhead && ahead.length > 0 && (
        <section className="details-card">
          <h4>Coming up</h4>
          <div className="coming">
            {ahead.map((o) => (
              <button key={`${toISODateString(o.date)}-${o.name}`} type="button" onClick={() => onDay(o.date)} style={{ '--own': o.event?.holiday ? 'var(--holiday)' : o.color || (o.family === 'yours' || o.family === 'sky' ? 'var(--gold-primary)' : `var(--${o.family})`) } as CSSProperties}>
                <i /><span><b>{o.event?.emoji && `${o.event.emoji} `}{o.name}</b><small><Said of={datedDay(o.date, settings, 'long')} /></small></span>
                <em>{later(dayNumber(o.date) - dayNumber(date), day.isToday)}</em>
              </button>
            ))}
          </div>
        </section>
      )}

      {calendars.length > 1 && <DayTimeline day={day} settings={settings} basis={settings} calendars={calendars} />}

      <section className={brief ? 'on-wall' : 'details-card'}>
        <div className="card-head"><h4>{moon.name}</h4><span className="quiet">{moon.waxing ? 'Growing' : 'Shrinking'}</span></div>
        {sighting && (
          <div className={`sighting-box ${sighting.band}`}>
            <strong>{CRESCENT_TEXT[sighting.band].long}</strong>
            {sighting.band !== 'none' && <span>Best at {time(sighting.bestTime)}, {sighting.altitude.toFixed(1)}° up at sunset, {Math.round(sighting.ageHours)} hours old.</span>}
            <span>Calculated for {place.name}. The local announcement decides the month.</span>
          </div>
        )}
        {stones ? <MoonRun width={side?.page ?? Math.min(520, across)} bleed={side?.edge ?? 22} clear={side?.right} onPick={onDay} phases={moons.map(({ name, angle, ms }) => ({ name, angle, date: dateAt(ms, place), time: time(ms) }))} />
          : brief ? <Moons whole moons={moons.map(({ name, angle, ms }) => ({ key: name, name, angle, date: dateAt(ms, place), time: time(ms), sub: `${aloud([dayAndMonth(dateAt(ms, place), settings)])}, ${time(ms)}`, onPick: () => onDay(dateAt(ms, place)) }))} />
          : <div className="tiles">
          <span><small>Next full moon</small>{dated(sky.nextFull)}<em>{time(sky.nextFull)}</em></span>
          <span><small>Next new moon</small>{dated(sky.nextNew)}<em>{time(sky.nextNew)}</em></span>
        </div>}
      </section>

      {!lit && <section className="details-card">
        <div className="card-head"><h4>Sun in {place.name}</h4>{length !== null && <span className="quiet">{Math.floor(length / 60)} h {length % 60} min of daylight</span>}</div>
        <SunChart key={sun.start} sun={sun} place={place} isToday={day.isToday} />
      </section>}

      {calendars.includes('panchang') && (
        <section className="details-card">
          <h4>{brief ? 'More of the panchang' : 'Panchang at sunrise'}</h4>
          {!brief && <Row label="Tithi">{word(panchang.tithi)}{settings.panchangAdjustment === 0 && until(sky.tithi.to)}</Row>}
          {panchang.skipped && <Row label="Skipped today">{word(panchang.skipped)}</Row>}
          {!brief && <Row label="Nakshatra">{word(panchang.nakshatra)}{until(limbs.nakshatra)}</Row>}
          <Row label="Yoga">{word(panchang.yoga)}{until(limbs.yoga)}</Row>
          <Row label="Karana">{word(panchang.karana)}{until(limbs.karana)}</Row>
          <Row label="Moon sign">{word(limbs.rashi)}{until(limbs.rashi.to)}</Row>
          {fast && <Row label="Sankashti moonrise">{time(fast)}</Row>}
          {pushya && <Row label="Gurupushya">{time(pushya[0])} – {time(pushya[1])}{dayNumber(dateAt(pushya[1], place)) !== dayNumber(date) && <>, {ends(pushya[1])}</>}</Row>}
          {!brief && rahu && <Row label="Rahu Kaal">{time(rahu[0])} – {time(rahu[1])}</Row>}
          <Row label="Samvat">Vikram {samvat(panchang.samvat)}, Shaka {samvat(panchang.samvat - 135)}</Row>
        </section>
      )}
      </Below>
    </div>
  );
}
