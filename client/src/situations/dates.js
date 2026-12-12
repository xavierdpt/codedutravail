// Dates en millisecondes UTC (minuit), pour éviter les décalages de fuseau horaire.
import { publicHolidays } from '../calculators/holidays.js';

export const DAY = 86400000;

export function parseDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  return m ? Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}

export const toISO = (t) => new Date(t).toISOString().slice(0, 10);
export const addDays = (t, n) => t + n * DAY;
export const daysBetween = (a, b) => Math.round((b - a) / DAY);
export const year = (t) => new Date(t).getUTCFullYear();
export const weekday = (t) => new Date(t).getUTCDay(); // 0 = dimanche

// Ajoute des mois civils, en restant sur le dernier jour du mois si besoin (31 janvier + 1 mois = 28 ou 29 février).
export function addMonths(t, n) {
  const d = new Date(t);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + n;
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return Date.UTC(y, m, Math.min(d.getUTCDate(), last));
}

// Années révolues entre deux dates.
export function fullYears(from, to) {
  let n = year(to) - year(from);
  if (addMonths(from, 12 * n) > to) n--;
  return Math.max(0, n);
}

// Mois de présence dans [a, b) : chaque mois civil compte pour la part de ses jours couverte.
export function monthsBetween(a, b) {
  let total = 0;
  let t = a;
  while (t < b) {
    const d = new Date(t);
    const first = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
    const next = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
    const end = Math.min(next, b);
    total += (end - t) / (next - first);
    t = end;
  }
  return total;
}

// Début (1er juin) de la période de référence des congés qui contient t.
export function refPeriodStart(t) {
  const d = new Date(t);
  const y = d.getUTCMonth() >= 5 ? d.getUTCFullYear() : d.getUTCFullYear() - 1;
  return Date.UTC(y, 5, 1);
}

const holidayCache = new Map();
export function holidayName(t) {
  const y = year(t);
  if (!holidayCache.has(y)) {
    holidayCache.set(y, new Map(publicHolidays(y).map((h) => [h.date.getTime(), h.name])));
  }
  return holidayCache.get(y).get(t) ?? null;
}

// Jour ouvré : du lundi au vendredi, hors jour férié. Jour ouvrable : du lundi au samedi, hors jour férié.
export const isOuvre = (t) => weekday(t) !== 0 && weekday(t) !== 6 && !holidayName(t);
export const isOuvrable = (t) => weekday(t) !== 0 && !holidayName(t);

export function countDays(a, b, predicate) {
  let n = 0;
  for (let t = a; t < b; t += DAY) if (predicate(t)) n++;
  return n;
}

const long = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const short = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const monthYear = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: '2-digit', timeZone: 'UTC' });
const dayName = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', timeZone: 'UTC' });
export const fmtDate = (t) => long.format(t);
export const fmtShort = (t) => short.format(t);
export const fmtMonthYear = (t) => monthYear.format(t);
export const fmtDayName = (t) => dayName.format(t);
