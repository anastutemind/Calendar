/** Reads a pasted list of holidays, one to a line, with the date written any common way. */
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH = '(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?';
const FORMS: [RegExp, (m: RegExpMatchArray) => [number | null, number, number]][] = [
  [/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/, (m) => [+m[1], +m[2], +m[3]]],
  [/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})\b/, (m) => [m[3].length === 2 ? 2000 + +m[3] : +m[3], +m[2], +m[1]]],
  [new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s,-]+${MONTH}(?:[\\s,-]+(\\d{4}))?`, 'i'), (m) => [m[3] ? +m[3] : null, MONTHS.indexOf(m[2].toLowerCase()) + 1, +m[1]]],
  [new RegExp(`\\b${MONTH}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:[\\s,-]+(\\d{4}))?`, 'i'), (m) => [m[3] ? +m[3] : null, MONTHS.indexOf(m[1].toLowerCase()) + 1, +m[2]]],
];
const WEEKDAY = /\(?\b(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?\b\.?\)?/gi;

export interface HolidayLine { title: string; date: string }

export function readHolidays(text: string, year: number): { found: HolidayLine[]; missed: string[] } {
  const found: HolidayLine[] = [], missed: string[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.replace(/^\s*\d{1,3}(?:[.)]\s+|\t+)/, '').trim();
    if (!line) continue;
    const hit = FORMS.map(([form, read]) => { const m = line.match(form); return m && { text: m[0], date: read(m) }; }).find(Boolean);
    const title = hit ? line.replace(hit.text, ' ').replace(WEEKDAY, ' ').replace(/[\s,:;|–—-]+/g, (x) => (/[-–—]/.test(x) && !/\s/.test(x) ? x : ' ')).trim().replace(/^[-–—*•\s]+|[-–—\s]+$/g, '') : '';
    const [y, m, d] = hit ? hit.date : [null, 0, 0], at = new Date(y ?? year, m - 1, d);
    if (!title || at.getMonth() !== m - 1 || at.getDate() !== d) { missed.push(raw.trim()); continue; }
    found.push({ title, date: `${at.getFullYear()}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` });
  }
  return { found, missed };
}
