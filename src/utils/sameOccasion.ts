/**
 * Whether a title of yours and a day the app knows are the same occasion under two names. Holiday lists write
 * “Id-Ul-Fitr (Ramzan Id)” and “Dussehra (Vijaya Dashmi)”; without this both would stand on the day, one above the other.
 */
const ALIASES: [RegExp, string][] = [
  [/\b(e?id|eid)\b.*\bfit(r|ar)\b|\bramzan (e?id|eid)\b/, 'eid al fitr'], [/\b(zuha|adha|azha|bakr(i|a)?|bakrid)\b/, 'eid al adha'], [/\b(ashura|muharram)\b/, 'ashura'],
  [/\b(milad|mawlid|maulid|barawafat)\b|prophet.*birth/, 'mawlid'], [/\bdus+(eh|h)ra\b|\bvija?ya? ?dash(a)?mi\b/, 'dussehra'], [/\bdi(w|v)ali\b|\bdeepa(w|v)ali\b|\bla(x|ksh)mi puja/, 'diwali'],
  [/\bgudi? pad(a)?(w|v)a\b|\bugadi\b/, 'gudi padwa'], [/\bram(a)? ?nav(a)?mi\b/, 'ram navami'], [/^holi\b|dhuli?(v|w)andan|dhuleti/, 'holi'], [/\bgood friday\b/, 'good friday'], [/\beaster\b/, 'easter'],
  [/\bchristmas eve\b/, 'christmas eve'], [/\b(christmas|xmas)\b/, 'christmas'], [/\bnew year'?s? eve\b/, 'new year eve'], [/^(happy )?new year\b/, 'new year'], [/\bambedkar\b/, 'ambedkar'], [/\bgandhi\b/, 'gandhi'],
  [/\bmay day\b|\blabou?r day\b|\bmaharashtra day\b/, 'may day'], [/\brepublic day\b/, 'republic day'], [/\bindependence day\b/, 'independence day'], [/\bjanmasht(a)?mi\b/, 'janmashtami'],
  [/\bmaha ?shi(v|w)a?ratri\b/, 'maha shivaratri'], [/\braksha ?bandhan\b|\brakhi\b/, 'raksha bandhan'], [/\bguru ?nanak\b/, 'guru nanak'], [/\bmaha(v|w)ir\b/, 'mahavir'], [/\bbuddha\b/, 'buddha'], [/\bhanuman\b/, 'hanuman'],
  [/\bganesh\b|\bvinayaka? chat/, 'ganesh chaturthi'],
];

const plain = (name: string) => {
  const text = name.toLowerCase().replace(/[’`]/g, "'").replace(/[-–.]/g, ' ').replace(/\s+/g, ' ').trim();
  // The second day of a feast is a day of its own.
  if (/\b(2nd|second|3rd|third)\b|\bday (2|3)\b/.test(text)) return text;
  return ALIASES.find(([of]) => of.test(text))?.[1] ?? text.replace(/\(.*?\)/g, '').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\b(day|the|of|happy)\b/g, '').replace(/\s+/g, ' ').trim();
};

export const sameOccasion = (a: string, b: string) => { const x = plain(a); return x !== '' && x === plain(b); };
