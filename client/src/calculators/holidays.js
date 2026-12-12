// Jours fériés de l'article L3133-1, et comptage des jours ouvrés d'une année.

// Dimanche de Pâques (algorithme de Meeus/Jones/Butcher, calendrier grégorien).
function easterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

function addDays(date, days) {
  return new Date(date.getTime() + days * 86400000);
}

export function publicHolidays(year) {
  const easter = easterSunday(year);
  const d = (m, day) => new Date(Date.UTC(year, m - 1, day));
  return [
    { name: '1er janvier', date: d(1, 1) },
    { name: 'Lundi de Pâques', date: addDays(easter, 1) },
    { name: '1er mai', date: d(5, 1) },
    { name: '8 mai', date: d(5, 8) },
    { name: 'Ascension', date: addDays(easter, 39) },
    { name: 'Lundi de Pentecôte', date: addDays(easter, 50) },
    { name: '14 juillet', date: d(7, 14) },
    { name: 'Assomption', date: d(8, 15) },
    { name: 'Toussaint', date: d(11, 1) },
    { name: '11 novembre', date: d(11, 11) },
    { name: 'Noël', date: d(12, 25) },
  ];
}

const isWeekday = (date) => date.getUTCDay() !== 0 && date.getUTCDay() !== 6;

// Jours du lundi au vendredi dans l'année, et fériés qui tombent sur l'un d'eux.
export function yearCounts(year) {
  let weekdays = 0;
  for (let t = Date.UTC(year, 0, 1); t < Date.UTC(year + 1, 0, 1); t += 86400000) {
    if (isWeekday(new Date(t))) weekdays++;
  }
  const holidaysOnWeekdays = publicHolidays(year).filter((h) => isWeekday(h.date));
  return { weekdays, holidaysOnWeekdays };
}
