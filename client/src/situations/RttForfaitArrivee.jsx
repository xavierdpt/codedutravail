import { useState } from 'react';
import NumberField, { num, fmt } from '../calculators/NumberField.jsx';
import TimeControl from './TimeControl.jsx';
import LineChart from './LineChart.jsx';
import { Stats } from './fields.jsx';
import { DAY, countDays, fmtDate, isOuvre } from './dates.js';

// Situation : cadre au forfait Syntec de 218 jours, embauché en cours d'année civile.
// Formule de l'avenant de 2014 (art. 4.3.1) : jours à travailler = 218 × semaines travaillées / 47.
const FORFAIT = 218;
const BASE_WEEKS = 47;
const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

function compute(arrival, yearEnd, leaveWeeks) {
  const weeksLeft = (yearEnd - arrival) / (7 * DAY); // semaines restant à courir jusqu'au 31 décembre
  const weeksWorked = Math.max(0, weeksLeft - leaveWeeks);
  const workable = Math.max(0, countDays(arrival, yearEnd, isOuvre) - leaveWeeks * 5);
  const daysA = (FORFAIT * weeksLeft) / BASE_WEEKS;
  const daysB = (FORFAIT * weeksWorked) / BASE_WEEKS;
  return {
    weeksLeft,
    weeksWorked,
    workable,
    daysA,
    daysB,
    restA: Math.max(0, workable - daysA),
    restB: Math.max(0, workable - daysB),
  };
}

const r1 = (n) => fmt(Math.round(n * 10) / 10);

export default function RttForfaitArrivee() {
  const [yearStr, setYearStr] = useState('2027');
  const [leave, setLeave] = useState('0');
  const y = Math.min(2200, Math.max(1900, Math.trunc(num(yearStr)) || 2027));
  const yearStart = Date.UTC(y, 0, 1);
  const yearEnd = Date.UTC(y + 1, 0, 1);
  const [arrivalRaw, setArrival] = useState(Date.UTC(2027, 8, 1));
  // Le curseur garde le même jour de l'année quand on change d'année.
  const dayOfYear = Math.round((arrivalRaw - Date.UTC(new Date(arrivalRaw).getUTCFullYear(), 0, 1)) / DAY);
  const arrival = Math.min(yearEnd - DAY, yearStart + dayOfYear * DAY);
  const leaveWeeks = Math.min(num(leave), 5);
  const r = compute(arrival, yearEnd, leaveWeeks);

  // Courbes selon la date d'arrivée, chaque semaine de l'année.
  const ptsA = [];
  const ptsB = [];
  const ptsWork = [];
  for (let d = yearStart; d < yearEnd; d += 7 * DAY) {
    const c = compute(d, yearEnd, leaveWeeks);
    ptsA.push([d, c.daysA]);
    ptsB.push([d, c.daysB]);
    ptsWork.push([d, c.workable]);
  }

  return (
    <div className="calc situation-calc">
      <div className="fields">
        <NumberField label="Année civile" value={yearStr} onChange={setYearStr} min={1900} max={2200} />
        <NumberField
          label="Semaines de congé prises d'ici le 31 décembre"
          value={leave}
          onChange={setLeave}
          max={5}
          step={0.5}
          hint="un nouvel arrivant a peu de congés acquis"
        />
      </div>

      <TimeControl
        label="Date d'arrivée"
        min={yearStart}
        max={yearEnd - DAY}
        step={DAY}
        speed={40}
        value={arrival}
        onChange={setArrival}
        format={fmtDate}
      />

      <Stats
        items={[
          { label: 'semaines restant à courir jusqu\'au 31 décembre', value: r1(r.weeksLeft) },
          { label: 'jours ouvrés non fériés disponibles, congés déduits', value: r.workable },
          { label: 'jours à travailler, semaines restant à courir', value: r1(r.daysA), tone: 'accent' },
          { label: 'jours à travailler, semaines travaillées (congés déduits)', value: r1(r.daysB), tone: 'diff' },
        ]}
      />

      {r.daysA > FORFAIT && (
        <p className="warning">
          Avec les semaines restant à courir, le résultat dépasse 218 jours : pour une arrivée en tout début d'année, la
          formule ne se lit qu'avec les semaines réellement travaillées (47 pour une année complète).
        </p>
      )}

      <LineChart
        label="Jours à travailler et jours disponibles selon la date d'arrivée"
        xMin={yearStart}
        xMax={yearEnd}
        yMax={260}
        yTicks={[0, 50, 100, 150, 218, 260]}
        xTicks={MONTHS.map((m, i) => ({ x: Date.UTC(y, i, 15), label: m }))}
        marker={arrival}
        series={[
          { label: 'Jours ouvrés disponibles', tone: 'muted', points: ptsWork },
          { label: '218 × semaines restant à courir / 47', tone: 'accent', points: ptsA },
          { label: '218 × semaines travaillées / 47', tone: 'diff', points: ptsB },
        ]}
      />

      <table className="result">
        <tbody>
          <tr>
            <th>Jours de repos, lecture « semaines restant à courir »</th>
            <td>{r1(r.restA)} jours</td>
          </tr>
          <tr>
            <th>Jours de repos, lecture « semaines travaillées »</th>
            <td>{r1(r.restB)} jours</td>
          </tr>
        </tbody>
      </table>
      <p className="note">
        Jours de repos estimés = jours ouvrés non fériés entre l'arrivée et le 31 décembre, moins les congés, moins les
        jours à travailler. C'est l'entreprise qui fixe le nombre de jours de repos de la période ; l'estimation ne
        compte pas les jours d'ancienneté ni les absences.
      </p>
    </div>
  );
}
