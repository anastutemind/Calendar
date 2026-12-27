import type { ReactNode } from 'react';
import type { Settings } from '../../types';
import { clock } from '../../utils/astro';
import { MoonIcon } from '../Calendar/MoonIcon';
import type { MoonPhase } from '../../utils/moonPhase';

/** Sunrise, sunset, moonrise and moonset as four small skies in which it happens. */
export function RiseSet({ sun, moon, moonTimes, settings }: {
  sun: { sunrise: number | null; sunset: number | null }; moon: { phase: MoonPhase; angle: number };
  moonTimes: { rise: number | null; set: number | null }; settings: Settings;
}) {
  const place = settings.userLocation;
  const disc = <MoonIcon phase={moon.phase} angle={moon.angle} style={settings.moonIconStyle} size={34} south={place.latitude < 0} />;
  return (
    <div className="rise-set">
      <Scene kind="sun up" name="Sunrise" at={sun.sunrise} none="No sunrise" settings={settings}><i className="sun-disc" /></Scene>
      <Scene kind="sun down" name="Sunset" at={sun.sunset} none="No sunset" settings={settings}><i className="sun-disc" /></Scene>
      <Scene kind="moon up" name="Moonrise" at={moonTimes.rise} none="Not on this day" settings={settings}>{disc}</Scene>
      <Scene kind="moon down" name="Moonset" at={moonTimes.set} none="Not on this day" settings={settings}>{disc}</Scene>
    </div>
  );
}

function Scene({ kind, name, at, none, settings, children }: { kind: string; name: string; at: number | null; none: string; settings: Settings; children: ReactNode }) {
  return (
    <div className={`rise-scene ${kind} ${at === null ? 'none' : ''}`}>
      <span className="rise-glow" aria-hidden />
      <span className="rise-disc" aria-hidden>{children}</span>
      <svg className="rise-land" viewBox="0 0 170 26" preserveAspectRatio="none" aria-hidden><path d="M0 12C22 4 40 6 62 11S104 17 124 10 156 5 170 9V26H0Z" /><path d="M0 19C30 12 58 20 88 18S140 13 170 18V26H0Z" /></svg>
      <span className="rise-text"><small>{name}</small><b>{at === null ? none : clock(at, settings.userLocation)}</b></span>
    </div>
  );
}
