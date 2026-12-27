import type { IconName } from '../ui';

export type SettingsPage = 'calendars' | 'gregorian' | 'hijri' | 'panchang' | 'look' | 'week' | 'title' | 'picture' | 'place' | 'holidays' | 'alerts' | 'save';

export const PAGES: Record<SettingsPage, { title: string; icon: IconName }> = {
  calendars: { title: 'Calendars to show', icon: 'calendars' },
  gregorian: { title: 'Gregorian', icon: 'month' },
  hijri: { title: 'Hijri', icon: 'month' },
  panchang: { title: 'Panchang', icon: 'month' },
  look: { title: 'Appearance', icon: 'look' },
  week: { title: 'Week and weekday colours', icon: 'week' },
  title: { title: 'Month title', icon: 'title' },
  picture: { title: 'Picture above the month', icon: 'picture' },
  place: { title: 'Location', icon: 'place' },
  holidays: { title: 'My holidays', icon: 'events' },
  alerts: { title: 'Event alerts', icon: 'bell' },
  save: { title: 'Save as picture or PDF', icon: 'save' },
};
