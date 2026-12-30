// Made-up people and plans, with public holidays that everybody knows. Nobody's own events.
const PANAJI = { name: 'Panaji, Goa', latitude: 15.4909, longitude: 73.8278, timezone: 'Asia/Kolkata', timezoneOffset: 5.5 };
export const two = (o = {}) => ({ hijriRule: 'local', design: 'matter', theme: 'dark', cellShape: 'square', monthView: 'month', firstDayOfWeek: 1, enabledCalendars: ['gregorian', 'hijri'], userLocation: PANAJI, placeAsked: 'chosen', moonIconStyle: 'realistic', weekdayColors: { default: '', friday: '#2e7d32', saturday: '#b0413e', sunday: '#b0413e' }, ...o });
export const three = (o = {}) => two({ enabledCalendars: ['gregorian', 'hijri', 'panchang'], weekdayColors: { default: '', friday: '', saturday: '', sunday: '' }, ...o });
const day = (id, date, title, description = 'Public holiday') => ({ id, title, date, holiday: true, color: '#d9545c', recurring: 'none', calendarType: 'gregorian', list: 'Goa holidays', description });
export const events = [
  day('g1', '2027-01-26', 'Republic Day'), day('g2', '2027-03-10', 'Id-Ul-Fitr (Ramzan Id)', 'Public holiday, subject to moon'), day('g3', '2027-03-22', 'Holi (Dhulivandana)'), day('g4', '2027-03-26', 'Good Friday'), day('g5', '2027-04-07', 'Gudi Padwa'), day('g6', '2027-04-14', 'Dr. B. R. Ambedkar Jayanti'), day('g7', '2027-05-01', 'May Day'), day('g8', '2027-05-17', 'Id-Ul-Zuha (Bakri Id)'), day('g9', '2027-08-15', 'Independence Day'),
  { id: 'n', title: 'New Year', date: '2027-01-01', emoji: '🎉', color: '#c0392b', recurring: 'yearly', holiday: true, calendarType: 'gregorian' },
  { id: 'm', title: 'Team lunch', date: '2026-12-29', emoji: '💼', color: '#0f766e', time: '13:00', recurring: 'none', calendarType: 'gregorian' },
  { id: 'b', title: 'Sara’s birthday', date: '2020-01-14', emoji: '🎂', color: '#5b3cc4', recurring: 'yearly', calendarType: 'gregorian' },
];
export const trackers = [{ id: 't1', title: 'Trip to Kashmir', date: '2027-05-10', kind: 'down', yearly: false }];
