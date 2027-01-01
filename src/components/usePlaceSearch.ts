import { useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import { whereAmI } from '../native';
import type { UserLocation } from '../types';
import { placeAt, searchLocations, typedCoordinates } from '../utils/locations';

/** Choosing the place: the phone's own, or a town by what is typed. */
export function usePlaceSearch() {
  const { updateSettings } = useSettings();
  const [typed, setTyped] = useState(''), [state, setState] = useState<'' | 'looking' | 'refused' | 'none'>('');
  const asked = typed.trim().length >= 2, found = asked ? [typedCoordinates(typed) ?? [], searchLocations(typed)].flat() : [];
  const take = (p: UserLocation) => { updateSettings({ userLocation: { name: p.name, latitude: p.latitude, longitude: p.longitude, timezone: p.timezone, timezoneOffset: p.timezoneOffset }, placeAsked: 'chosen' }); setTyped(''); setState(''); };
  const locate = async () => {
    setState('looking');
    try {
      const { latitude, longitude } = await whereAmI();
      take(placeAt(latitude, longitude, Intl.DateTimeFormat().resolvedOptions().timeZone, -new Date().getTimezoneOffset() / 60));
    } catch (error) { setState((error as Error).message === 'refused' ? 'refused' : 'none'); }
  };
  const trouble = state === 'refused' ? 'Location is not allowed for this app. Find your town instead, or allow it in your phone\u2019s settings.' : state === 'none' ? 'The phone could not say where it is. Check that location is on, or find your town.' : '';
  return { typed, setTyped, state, asked, found, take, locate, trouble };
}
