import { useState } from 'react';
import NumberField, { num, fmtEur } from '../calculators/NumberField.jsx';
import TimeControl from './TimeControl.jsx';
import LineChart from './LineChart.jsx';
import { Stats } from './fields.jsx';

// Situation : un cadre au forfait jours renonce à des jours de repos. Minimum du Code et de la convention Syntec.
const BASE = 218;
const CODE = { rate: 0.1, max: 235 }; // L3121-59, L3121-66 (à défaut de précision dans l'accord)
const SYNTEC = { tier: 222, rate1: 0.2, rate2: 0.35, max: 230 }; // accord de 1999, art. 4.6
const LAST = 240;

function codeMin(days, daily) {
  if (days > CODE.max) return null;
  return (days - BASE) * daily * (1 + CODE.rate);
}

function syntecMin(days, daily) {
  if (days > SYNTEC.max) return null;
  const t1 = Math.max(0, Math.min(days, SYNTEC.tier) - BASE);
  const t2 = Math.max(0, days - SYNTEC.tier);
  return daily * (t1 * (1 + SYNTEC.rate1) + t2 * (1 + SYNTEC.rate2));
}

export default function RttRachat() {
  const [salary, setSalary] = useState('60000');
  const [days, setDays] = useState(224);
  const daily = num(salary) / BASE;
  const code = codeMin(days, daily);
  const syntec = syntecMin(days, daily);

  const codePts = [];
  const syntecPts = [];
  for (let d = BASE; d <= LAST; d++) {
    const c = codeMin(d, daily);
    const s = syntecMin(d, daily);
    if (c !== null) codePts.push([d, c]);
    if (s !== null) syntecPts.push([d, s]);
  }
  const yMax = Math.max(1, ...syntecPts.map((p) => p[1]), ...codePts.map((p) => p[1]));
  const step = Math.max(1000, Math.ceil(yMax / 4 / 1000) * 1000);

  return (
    <div className="calc situation-calc">
      <div className="fields">
        <NumberField label="Salaire annuel brut du forfait (€)" value={salary} onChange={setSalary} step={1000} />
      </div>

      <TimeControl
        label="Jours travaillés dans l'année"
        min={BASE}
        max={LAST}
        step={1}
        speed={350}
        value={days}
        onChange={setDays}
        format={(d) => `${d} jours (${d - BASE} rachetés)`}
      />

      <Stats
        items={[
          { label: 'salaire journalier estimé (annuel / 218)', value: fmtEur(daily) },
          {
            label: 'minimum du Code (+10 %)',
            value: code === null ? 'au-delà de 235 j' : fmtEur(code),
            tone: code === null ? 'contra' : 'accent',
          },
          {
            label: 'minimum Syntec (+20 % puis +35 %)',
            value: syntec === null ? 'interdit au-delà de 230 j' : fmtEur(syntec),
            tone: syntec === null ? 'contra' : 'diff',
          },
        ]}
      />

      {days > SYNTEC.max && days <= CODE.max && (
        <p className="warning">
          Entre 231 et 235 jours, le Code admettrait le rachat à défaut de précision dans l'accord collectif. Mais l'accord
          Syntec précise un maximum de 230 jours, et l'article L. 3121-66 ne s'applique qu'à défaut d'une telle précision.
        </p>
      )}
      {days > CODE.max && (
        <p className="warning">Au-delà de 235 jours, aucun des deux textes ne permet le rachat.</p>
      )}

      <LineChart
        label="Supplément de salaire minimal selon le nombre de jours travaillés"
        xMin={BASE}
        xMax={LAST}
        yMax={step * 4}
        yTicks={[0, step, step * 2, step * 3, step * 4]}
        xTicks={[218, 222, 226, 230, 235, 240].map((d) => ({ x: d, label: `${d} j` }))}
        marker={days}
        series={[
          { label: 'Code : +10 %, jusqu\'à 235 jours', tone: 'accent', points: codePts },
          { label: 'Syntec : +20 % jusqu\'à 222 jours, +35 % au-delà, 230 jours au plus', tone: 'diff', points: syntecPts },
        ]}
      />
      <p className="note">
        Montants bruts minimaux pour les jours rachetés (jours au-delà de 218), majoration comprise. Les deux textes
        fixent un taux plancher : l'avenant au contrat peut prévoir plus.
      </p>
    </div>
  );
}
