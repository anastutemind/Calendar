import type { Design, ThemeMode } from '../types';

/** Colours that are drawn rather than styled: the canvas, the previews and Android's own bars. The rest is in the style sheets. */
interface Ink { page: string; ink: string; soft: string; card: string; line: string; main: string; hijri: string; panchang: string; holiday: string; accent: string; onAccent: string }

export const INK: Record<Design, Record<ThemeMode, Ink>> = {
  matter: {
    dark: { page: '#000000', ink: '#f3f1ed', soft: '#a2a1a6', card: '#131315', line: '#2a2a2e', main: '#dedcd7', hijri: '#6fe3b4', panchang: '#c9a6ff', holiday: '#ff6a4d', accent: '#f3f1ed', onAccent: '#09090a' },
    light: { page: '#e8e6e1', ink: '#121214', soft: '#5d5c62', card: '#f5f4f1', line: '#cac7c0', main: '#1a1a1c', hijri: '#00704b', panchang: '#6a2fc0', holiday: '#bf290e', accent: '#121214', onAccent: '#f5f4f1' },
  },
  wall: {
    dark: { page: '#14172e', ink: '#f7f0dc', soft: '#aab0d0', card: '#1d2142', line: '#333a66', main: '#ffb700', hijri: '#5fd0a0', panchang: '#d79af0', holiday: '#ff6a55', accent: '#c9281a', onAccent: '#ffffff' },
    light: { page: '#fffef9', ink: '#1c2466', soft: '#5c6390', card: '#ffffff', line: '#c9cde4', main: '#ffb700', hijri: '#08754a', panchang: '#86278f', holiday: '#df2a1b', accent: '#df2a1b', onAccent: '#ffffff' },
  },
  tiles: {
    dark: { page: '#100e20', ink: '#f6f4ff', soft: '#aaa5cc', card: '#221f3b', line: '#3b3660', main: '#5262ff', hijri: '#1fc897', panchang: '#9a55ff', holiday: '#f04a2c', accent: '#ffc928', onAccent: '#17142e' },
    light: { page: '#eceaf6', ink: '#17142e', soft: '#625e7d', card: '#ffffff', line: '#d5d1e8', main: '#3a4bff', hijri: '#12b886', panchang: '#8b3dff', holiday: '#e63d20', accent: '#ffc928', onAccent: '#17142e' },
  },
  marble: {
    dark: { page: '#2b2926', ink: '#efe9dc', soft: '#b3ab9d', card: '#383530', line: '#4d4942', main: '#d9a75c', hijri: '#a9cbab', panchang: '#ceb6d8', holiday: '#eda28c', accent: '#e4ddcd', onAccent: '#24241f' },
    light: { page: '#e6dfd2', ink: '#24241f', soft: '#5c5a50', card: '#f1ece1', line: '#cdc4b3', main: '#8a5a1c', hijri: '#2f5c3f', panchang: '#694a73', holiday: '#8f3b29', accent: '#33332e', onAccent: '#f3efe6' },
  },
  tide: {
    dark: { page: '#0a1512', ink: '#eaf3ec', soft: '#96ada2', card: '#12231d', line: '#21382f', main: '#0f6b52', hijri: '#8fd3b6', panchang: '#cbb3e6', holiday: '#ff8a68', accent: '#eaf3ec', onAccent: '#0a1512' },
    light: { page: '#f3f5ef', ink: '#0c2f26', soft: '#4d6a5f', card: '#ffffff', line: '#d5ddd2', main: '#0d5b47', hijri: '#2f7a62', panchang: '#6b3f94', holiday: '#c93610', accent: '#0d5b47', onAccent: '#ffffff' },
  },
  poster: {
    dark: { page: '#121212', ink: '#f5f3ee', soft: '#a19f99', card: '#1e1e1d', line: '#333230', main: '#ff4a24', hijri: '#6fcf9b', panchang: '#c8a5ee', holiday: '#ff6a48', accent: '#f5f3ee', onAccent: '#121212' },
    light: { page: '#ffffff', ink: '#141414', soft: '#66645f', card: '#f5f4f0', line: '#e4e3df', main: '#f03a17', hijri: '#1d7a4f', panchang: '#7238a3', holiday: '#cf2c0d', accent: '#141414', onAccent: '#ffffff' },
  },
};

export const PAGE = Object.fromEntries(Object.entries(INK).map(([d, v]) => [d, { dark: v.dark.page, light: v.light.page }])) as Record<Design, Record<ThemeMode, string>>;

export const DESIGN_NAME: Record<Design, { name: string; about: string }> = {
  matter: { name: 'Dark matter', about: 'Matte black, with light bending round the moon' },
  wall: { name: 'Wall calendar', about: 'Big printed dates, and a leaf to tear off each day' },
  tiles: { name: 'Colour tiles', about: 'A colour and a shape for each calendar' },
  marble: { name: 'Marbles', about: 'Every day a stone, rolling along a steel track' },
  tide: { name: 'Tide', about: 'One deep colour that comes in as the days go by' },
  poster: { name: 'Poster', about: 'Today set huge, in the middle of its month' },
};

/** Each month of the wall calendar is printed in its own ink. January first. */
export const MONTH_INK = ['#8ab6ff', '#ff9ec2', '#ffb700', '#2ec4b0', '#ff9166', '#f2d14b', '#6fc3e8', '#9db7ff', '#c9a2ff', '#ff8a5c', '#7ed08a', '#ff7f7f'];
