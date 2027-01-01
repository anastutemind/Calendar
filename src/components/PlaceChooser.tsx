import { useSettings } from '../context/SettingsContext';
import { DEFAULT_LOCATION, formatCoordinates } from '../utils/locations';
import type { UserLocation } from '../types';
import { Icon } from './ui';
import { usePlaceSearch } from './usePlaceSearch';

/** The phone's own place, or a town by name. Used by the first question and by Settings. */
export function PlaceChooser() {
  const { typed, setTyped, state, asked, found, take, locate, trouble } = usePlaceSearch();
  return (
    <div className="place-chooser">
      <button type="button" className="main-button w-full" disabled={state === 'looking'} onClick={() => void locate()}><Icon name="place" size={18} />{state === 'looking' ? 'Finding you' : 'Use my location'}</button>
      <p className="form-hint" role="status">{trouble || 'Read once, kept on this phone and never sent anywhere.'}</p>
      <input className="field" type="search" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Or find your city or town" aria-label="Find your city or town" />
      {asked && found.length === 0 && <p className="form-hint">No place by that name. Try the nearest town, or type its latitude and longitude, such as 15.49, 73.83.</p>}
      {found.length > 0 && (
        <div className="settings-list">
          {found.map((l) => (
            <button key={l.id} type="button" onClick={() => take(l)}><span className="flex-1">{l.name}</span><small>{l.country}</small></button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Asked once, when the app first opens and no place has been chosen yet. */
export function PlaceQuestion() {
  const { settings, updateSettings } = useSettings();
  if (settings.placeAsked || !isDefault(settings.userLocation)) return null;
  const later = () => updateSettings({ placeAsked: 'later' });
  return (
    <div className="modal-overlay sheet-overlay">
      <div className="sheet place-question" role="dialog" aria-label="Where are you?">
        <h3>Where are you?</h3>
        <p>Sunrise, moonrise and the start of each Islamic and Hindu month depend on the place.</p>
        <PlaceChooser />
        <button type="button" className="plain-button w-full" data-back onClick={later}>Not now, use New Delhi</button>
      </div>
    </div>
  );
}

const isDefault = (p: UserLocation) => p.latitude === DEFAULT_LOCATION.latitude && p.longitude === DEFAULT_LOCATION.longitude;

/** The place everything is worked out for, always in view and one tap from being changed. */
export function PlaceName({ onOpen }: { onOpen: () => void }) {
  const { settings: { userLocation: p, placeAsked } } = useSettings(), guessed = isDefault(p) && placeAsked !== 'chosen';
  return <button type="button" className="sky-place" onClick={onOpen} title={formatCoordinates(p.latitude, p.longitude)} aria-label={`Worked out for ${p.name}${guessed ? ', which is only a guess' : ''}. Change place`}><Icon name="place" size={14} /><span>{guessed ? `${p.name}, set yours` : p.name}</span></button>;
}
