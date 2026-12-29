import { memo, useMemo } from 'react';
import type { UserLocation } from '../../types';
import { skyTimes, type SkyTime } from '../../utils/dayFacts';

/** A small sun or moon with an arrow: which of the two, and whether it rises or sets. */
const Mark = ({ body, up }: { body: SkyTime['body']; up: boolean }) => (
  <svg viewBox="0 0 13 8" aria-hidden>
    {body === 'sun' ? <circle cx="4" cy="4" r="3" fill="currentColor" /> : <path d="M5.2 .8A3.3 3.3 0 1 0 7 5.6 2.9 2.9 0 0 1 5.2 .8Z" fill="currentColor" />}
    <path d={up ? 'M10.5 7V1.4M8.7 3.2l1.8-1.8 1.8 1.8' : 'M10.5 1v5.6M8.7 4.8l1.8 1.8 1.8-1.8'} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** When the sun and moon rise and set, inside one day of the month. */
export const SkyTimes = memo(function SkyTimes({ date, place, only }: { date: Date; place: UserLocation; only?: SkyTime['body'] }) {
  const times = useMemo(() => skyTimes(date, place).filter((t) => !only || t.body === only), [date, place, only]);
  return <span className="in-day-times">{times.map((t) => <span key={t.name} className={t.body} title={t.name}><Mark body={t.body} up={t.up} />{t.text}</span>)}</span>;
});
