import { useState } from 'react';
import { fmt } from '../calculators/NumberField.jsx';
import TimeControl from './TimeControl.jsx';
import LineChart from './LineChart.jsx';
import { DateField, SelectField, Stats } from './fields.jsx';
import {
  DAY,
  addDays,
  addMonths,
  fmtDate,
  fmtMonthYear,
  fullYears,
  monthsBetween,
  parseDate,
  refPeriodStart,
  year,
} from './dates.js';

// Situation : salarié en CDI à temps plein, sans absence, qui acquiert ses congés au fil des mois.
const CODE_PER_MONTH = 2.5; // L3141-3, jours ouvrables
const CODE_MAX = 30;
const SYNTEC_PER_YEAR = 25; // Syntec art. 5.1, jours ouvrés

// Congés d'ancienneté Syntec (art. 5.1), selon l'ancienneté au 1er mai.
function seniorityDays(years) {
  if (years >= 20) return 4;
  if (years >= 15) return 3;
  if (years >= 10) return 2;
  if (years >= 5) return 1;
  return 0;
}

function acquired(hire, start, until) {
  const months = Math.max(0, monthsBetween(Math.max(start, hire), until));
  return {
    months,
    code: Math.min(CODE_MAX, CODE_PER_MONTH * months),
    syntec: Math.min(SYNTEC_PER_YEAR, (SYNTEC_PER_YEAR / 12) * months),
  };
}

export default function CongesAcquisition() {
  const [hireIso, setHireIso] = useState('2025-09-15');
  const [horizon, setHorizon] = useState('3');
  const hire = parseDate(hireIso) ?? Date.UTC(2025, 8, 15);
  const end = addMonths(hire, 12 * Number(horizon));
  const [tRaw, setT] = useState(() => addMonths(hire, 7));
  const t = Math.min(end, Math.max(hire, tRaw));

  // Périodes de référence (1er juin – 31 mai) depuis l'embauche jusqu'à la date T.
  const periods = [];
  for (let s = refPeriodStart(hire); s <= t; s = addMonths(s, 12)) {
    const e = addMonths(s, 12);
    const done = t >= e;
    const a = acquired(hire, s, Math.min(e, t));
    const mayOpen = Date.UTC(year(e), 4, 1); // ouverture de la prise : 1er mai (Syntec art. 5.3)
    periods.push({
      start: s,
      end: e,
      done,
      ...a,
      codeFinal: done ? Math.ceil(a.code) : null, // arrondi au jour supérieur : L3141-7
      seniority: seniorityDays(fullYears(hire, mayOpen)),
      mayOpen,
      deadline: Date.UTC(year(e) + 1, 4, 31), // 13 mois au plus à partir du 1er mai
    });
  }
  const current = periods[periods.length - 1];
  const totalCode = periods.reduce((sum, p) => sum + (p.done ? p.codeFinal : p.code), 0);
  const totalSyntec = periods.reduce((sum, p) => sum + p.syntec + (t >= p.mayOpen ? p.seniority : 0), 0);

  // Courbe des jours acquis sur la période en cours, remise à zéro chaque 1er juin.
  const codePts = [];
  const syntecPts = [];
  let prev = null;
  for (let x = hire; ; x = Math.min(t, x + 7 * DAY)) {
    const s = refPeriodStart(x);
    if (prev !== null && refPeriodStart(prev) !== s) {
      // Fin de période : la courbe atteint son maximum au 31 mai, puis repart de zéro le 1er juin.
      const last = acquired(hire, refPeriodStart(prev), s);
      codePts.push([s, last.code], [s, 0]);
      syntecPts.push([s, last.syntec], [s, 0]);
    }
    const a = acquired(hire, s, x);
    codePts.push([x, a.code]);
    syntecPts.push([x, a.syntec]);
    prev = x;
    if (x >= t) break;
  }
  const xTicks = [];
  for (let s = addMonths(refPeriodStart(hire), 12); s < end; s = addMonths(s, 12)) xTicks.push({ x: s, label: `1er juin ${year(s)}` });

  return (
    <div className="calc situation-calc">
      <div className="fields">
        <DateField label="Date d'embauche (CDI)" value={hireIso} onChange={setHireIso} />
        <SelectField
          label="Durée à parcourir"
          value={horizon}
          onChange={setHorizon}
          options={[
            ['3', '3 ans'],
            ['6', '6 ans (premier jour d\'ancienneté Syntec)'],
            ['11', '11 ans'],
            ['21', '21 ans'],
          ]}
        />
      </div>

      <TimeControl
        label="Date T"
        min={hire}
        max={end}
        step={7 * DAY}
        value={t}
        onChange={setT}
        format={fmtDate}
      />

      <Stats
        items={[
          { label: 'ancienneté à la date T', value: `${fullYears(hire, t)} an${fullYears(hire, t) > 1 ? 's' : ''}` },
          { label: 'jours ouvrables acquis sur la période en cours (Code)', value: fmt(Math.round(current.code * 100) / 100), tone: 'accent' },
          { label: 'jours ouvrés acquis sur la période en cours (Syntec)', value: fmt(Math.round(current.syntec * 100) / 100), tone: 'diff' },
          { label: 'jours ouvrés acquis depuis l\'embauche, ancienneté comprise (Syntec)', value: fmt(Math.round(totalSyntec * 100) / 100) },
        ]}
      />

      <LineChart
        label="Jours acquis sur la période de référence en cours"
        xMin={hire}
        xMax={end}
        yMax={30}
        yTicks={[0, 10, 20, 25, 30]}
        xTicks={xTicks}
        marker={t}
        series={[
          { label: 'Code : jours ouvrables', tone: 'accent', points: codePts },
          { label: 'Syntec : jours ouvrés', tone: 'diff', points: syntecPts },
        ]}
      />

      <div className="table-scroll">
        <table className="result wide">
          <thead>
            <tr>
              <th>Période de référence</th>
              <th>Mois de présence</th>
              <th>Code (ouvrables)</th>
              <th>Syntec (ouvrés)</th>
              <th>Ancienneté Syntec</th>
              <th>À prendre (Syntec) jusqu'au</th>
            </tr>
          </thead>
          <tbody>
            {periods.map((p) => (
              <tr key={p.start} className={p.done ? undefined : 'current'}>
                <th>
                  {fmtMonthYear(p.start)} – {fmtMonthYear(addDays(p.end, -1))}
                  {!p.done && <small> en cours</small>}
                </th>
                <td>{fmt(Math.round(p.months * 100) / 100)}</td>
                <td>{p.done ? `${p.codeFinal} j` : `${fmt(Math.round(p.code * 100) / 100)} j`}</td>
                <td>{fmt(Math.round(p.syntec * 100) / 100)} j</td>
                <td>{p.seniority ? `+${p.seniority} j au 1er mai ${year(p.mayOpen)}` : '—'}</td>
                <td>{fmtDate(p.deadline)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">
        Total acquis depuis l'embauche si aucun jour n'a été pris : {fmt(Math.round(totalCode * 100) / 100)} jours
        ouvrables selon le Code, {fmt(Math.round(totalSyntec * 100) / 100)} jours ouvrés selon la convention. Si le contrat
        était rompu à la date T, les jours acquis et non pris seraient payés en indemnité compensatrice.
      </p>
      <p className="note">
        Hypothèses : chaque mois civil compte pour la part de ses jours où le salarié est présent, et les jours
        s'ajoutent au fil du mois. Le Code arrondit le total au jour supérieur à la fin de la période ; la convention ne
        dit rien de l'arrondi, les jours ouvrés restent donc en décimales.
      </p>
    </div>
  );
}
