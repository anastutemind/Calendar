import type { IconName } from '../ui';

export type SettingsPage = 'gregorian' | 'hijri' | 'panchang' | 'look' | 'picture' | 'place' | 'holidays' | 'alerts' | 'save';

export const PAGES: Record<SettingsPage, { title: string; icon: IconName }> = {
  gregorian: { title: 'Gregorian', icon: 'month' },
  hijri: { title: 'Hijri', icon: 'month' },
  panchang: { title: 'Panchang', icon: 'month' },
  look: { title: 'Look of the month', icon: 'look' },
  picture: { title: 'Picture above the month', icon: 'picture' },
  place: { title: 'Location', icon: 'place' },
  holidays: { title: 'My holidays', icon: 'events' },
  alerts: { title: 'Event alerts', icon: 'bell' },
  save: { title: 'Print or save', icon: 'save' },
};
