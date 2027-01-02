import type { IconName } from '../ui';

export type SettingsPage = 'design' | 'fonts' | 'sounds' | 'gregorian' | 'hijri' | 'panchang' | 'look' | 'picture' | 'place' | 'holidays' | 'alerts' | 'save' | 'google' | 'widgets';

/** The pages that change how the month looks. On a phone the whole month stays in view above their options. */
export const LOOKS: readonly SettingsPage[] = ['fonts', 'look', 'picture', 'gregorian', 'hijri', 'panchang'];

export const PAGES: Record<SettingsPage, { title: string; icon: IconName }> = {
  design: { title: 'Design', icon: 'look' },
  fonts: { title: 'Fonts', icon: 'letters' },
  sounds: { title: 'Sound and touch', icon: 'sound' },
  gregorian: { title: 'Gregorian', icon: 'month' },
  hijri: { title: 'Hijri', icon: 'month' },
  panchang: { title: 'Panchang', icon: 'month' },
  look: { title: 'Look of the month', icon: 'month' },
  picture: { title: 'Picture above the month', icon: 'picture' },
  place: { title: 'Location', icon: 'place' },
  holidays: { title: 'My holidays', icon: 'flag' },
  alerts: { title: 'Event alerts', icon: 'bell' },
  google: { title: 'Google Calendar', icon: 'sync' },
  save: { title: 'Print or save', icon: 'print' },
  widgets: { title: 'Widgets', icon: 'widgets' },
};
