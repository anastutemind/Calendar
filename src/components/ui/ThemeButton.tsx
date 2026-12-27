import { useSettings } from '../../context/SettingsContext';
import { Icon } from './Icon';

/** Light or dark, one tap away on every page. */
export function ThemeButton() {
  const { settings, toggleTheme } = useSettings(), dark = settings.theme === 'dark';
  return <button type="button" className="round theme-button" onClick={toggleTheme} aria-label={dark ? 'Use the light theme' : 'Use the dark theme'}><Icon name={dark ? 'light' : 'dark'} size={20} /></button>;
}
