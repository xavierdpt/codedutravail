import { useState } from 'react';
import NumberField, { num, fmtEur } from '../calculators/NumberField.jsx';
import { DateField, SelectField, Stats } from './fields.jsx';
import { DAY, addDays, addMonths, fmtDate, fmtShort, fullYears, parseDate } from './dates.js';

// Situation : arrêt maladie qui commence avant le premier anniversaire d'embauche et le dépasse.
// Code : ancienneté appréciée au premier jour de l'absence (D1226-8), carence de 7 jours (D1226-3).
// Syntec (art. 9.2) : allocation dès le premier jour ; la nouvelle ancienneté vaut pour les jours restant à courir.
const MAX_DAYS = 120;

// Durée de chaque période du Code (90 %, puis 2/3), selon l'ancienneté au premier jour (D1226-2).
function codePeriod(years) {
  return Math.min(90, 30 + Math.floor(Math.max(0, years - 1) / 5) * 10);
}

// Taux Syntec pour le k-ième jour d'arrêt (compté depuis le premier jour), selon l'ancienneté à cette date.
function syntecRate(k, years, category) {
  if (k > 90) return 0; // relais par la prévoyance au-delà de 90 jours
  if (category === 'cadre') return 1;
  if (years >= 5) return k <= 60 ? 1 : 0.8;
  return k <= 30 ? 1 : 0.8;
}

const RATE_CLASS = { 1: 'full', 0.9: 'high', 0.8: 'mid', [2 / 3]: 'low', 0: 'none' };
const RATE_LABEL = (r) => (r === 0 ? 'rien' : r === 2 / 3 ? '2/3' : `${Math.round(r * 100)} %`);

export default function ArretAnciennete() {
  const [hireIso, setHireIso] = useState('2025-04-14');
  const [startIso, setStartIso] = useState('2026-03-30');
  const [length, setLength] = useState('45');
  const [origin, setOrigin] = useState('perso');
  const [category, setCategory] = useState('etam');
  const [salary, setSalary] = useState('3000');

  const hire = parseDate(hireIso);
  const start = parseDate(startIso);
  const n = Math.min(MAX_DAYS, Math.max(1, Math.trunc(num(length))));
  const inputs = (
    <div className="fields">
      <DateField label="Date d'embauche" value={hireIso} onChange={setHireIso} />
      <DateField label="Premier jour de l'arrêt" value={startIso} onChange={setStartIso} />
      <NumberField label="Durée de l'arrêt (jours calendaires)" value={length} onChange={setLength} max={MAX_DAYS} hint={`${MAX_DAYS} jours au plus ici`} />
      <SelectField
        label="Origine de l'arrêt"
        value={origin}
        onChange={setOrigin}
        options={[
          ['perso', 'Maladie ou accident non professionnel'],
          ['pro', 'Accident du travail ou maladie professionnelle'],
        ]}
      />
      <SelectField
        label="Catégorie (convention Syntec)"
        value={category}
        onChange={setCategory}
        options={[
          ['etam', 'ETAM'],
          ['cadre', 'Ingénieur ou cadre'],
        ]}
      />
      <NumberField label="Salaire mensuel brut (€)" value={salary} onChange={setSalary} step={100} />
    </div>
  );
  if (hire === null || start === null || start < hire) {
    return (
      <div className="calc situation-calc">
        {inputs}
        <p className="warning">L'arrêt doit commencer après l'embauche.</p>
      </div>
    );
  }

  const pro = origin === 'pro';
  const anniversary = addMonths(hire, 12);
  const yearsAtStart = fullYears(hire, start);
  const codeEligible = yearsAtStart >= 1; // L1226-1, apprécié au premier jour (D1226-8)
  const carence = pro ? 0 : 7;
  const period = codePeriod(yearsAtStart);
  const daily = num(salary) / 30;

  const days = [];
  for (let k = 1; k <= n; k++) {
    const date = addDays(start, k - 1);
    // Code
    let code = 0;
    const j = k - carence;
    if (codeEligible && j >= 1) code = j <= period ? 0.9 : j <= 2 * period ? 2 / 3 : 0;
    // Syntec
    const years = fullYears(hire, date);
    const syntecEligible = pro || date >= anniversary;
    const syntec = syntecEligible ? syntecRate(k, years, category) : 0;
    days.push({ k, date, code, syntec, anniversary: date === anniversary });
  }
  const sum = (key) => days.reduce((s, d) => s + d[key] * daily, 0);
  const count = (key) => days.filter((d) => d[key] > 0).length;
  const anniversaryDay = days.find((d) => d.anniversary);

  return (
    <div className="calc situation-calc">
      {inputs}

      <p className="note">
        Un an d'ancienneté le {fmtDate(anniversary)}.{' '}
        {anniversaryDay
          ? `C'est le ${anniversaryDay.k}e jour de l'arrêt.`
          : start >= anniversary
            ? "L'arrêt commence après ce cap."
            : "L'arrêt se termine avant ce cap."}{' '}
        Ancienneté au premier jour de l'arrêt : {yearsAtStart} an{yearsAtStart > 1 ? 's' : ''}.
      </p>

      <Stats
        items={[
          { label: 'jours indemnisés par l\'employeur selon le Code', value: count('code'), tone: 'accent' },
          { label: 'complément brut garanti selon le Code', value: fmtEur(sum('code')), tone: 'accent' },
          { label: 'jours indemnisés selon la convention Syntec', value: count('syntec'), tone: 'diff' },
          { label: 'maintien brut garanti selon Syntec', value: fmtEur(sum('syntec')), tone: 'diff' },
        ]}
      />

      <div className="strip" role="img" aria-label="Indemnisation jour par jour">
        {[
          ['Code', 'code'],
          ['Syntec', 'syntec'],
        ].map(([label, key]) => (
          <div key={key} className="strip-row">
            <span className="strip-label">{label}</span>
            <div className="strip-days">
              {days.map((d) => (
                <span
                  key={d.k}
                  className={`strip-day rate-${RATE_CLASS[d[key]]}${d.anniversary ? ' mark' : ''}`}
                  title={`Jour ${d.k}, ${fmtShort(d.date)} : ${RATE_LABEL(d[key])}`}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="cal-legend">
          <span className="strip-day rate-full" /> 100 % <span className="strip-day rate-high" /> 90 %{' '}
          <span className="strip-day rate-mid" /> 80 % <span className="strip-day rate-low" /> 2/3{' '}
          <span className="strip-day rate-none" /> rien <span className="strip-day rate-none mark" /> 1 an d'ancienneté
        </div>
      </div>

      {!codeEligible && (
        <p className="warning">
          Code : moins d'un an d'ancienneté au premier jour de l'arrêt, donc aucun complément de l'employeur pour tout
          l'arrêt{anniversaryDay ? ', même après le ' + fmtDate(anniversary) : ''}.
        </p>
      )}
      <p className="note">
        Montants bruts estimés sur un salaire journalier de mensuel / 30, avant déduction des indemnités journalières de
        la Sécurité sociale et de la prévoyance. Pour la convention, les jours se comptent depuis le premier jour de
        l'arrêt. Les arrêts des 12 mois précédents ne sont pas pris en compte (voir le calculateur du module).
      </p>
    </div>
  );
}
