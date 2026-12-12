import { useState } from 'react';
import NumberField, { num, fmt, fmtEur } from './NumberField.jsx';

const CARENCE = 7; // D1226-3
const BASE_PERIOD = 30; // D1226-1
const MAX_PERIOD = 90; // D1226-2

// Durée de chaque période (90 %, puis 2/3) selon l'ancienneté (D1226-2).
export function periodLength(years) {
  const extra = Math.floor(Math.max(0, years - 1) / 5) * 10;
  return Math.min(MAX_PERIOD, BASE_PERIOD + extra);
}

export default function ArretMaladieCalculator() {
  const [years, setYears] = useState('3');
  const [days, setDays] = useState('20');
  const [professional, setProfessional] = useState(false);
  const [already, setAlready] = useState('0');
  const [salary, setSalary] = useState('2500');

  const eligible = num(years) >= 1; // L1226-1
  const period = periodLength(num(years));
  const carence = professional ? 0 : CARENCE;
  const absence = Math.trunc(num(days));
  const payable = Math.max(0, absence - carence);

  // Les jours déjà indemnisés sur 12 mois consomment d'abord la période à 90 % (D1226-4).
  const used = Math.trunc(num(already));
  const left90 = Math.max(0, period - used);
  const left66 = Math.max(0, period - Math.max(0, used - period));
  const days90 = eligible ? Math.min(payable, left90) : 0;
  const days66 = eligible ? Math.min(payable - days90, left66) : 0;
  const unpaid = absence - days90 - days66;

  // Salaire journalier : mensuel brut / 30 (approximation calendaire).
  const daily = num(salary) / 30;
  const gross90 = days90 * daily * 0.9;
  const gross66 = days66 * daily * (2 / 3);

  return (
    <div className="calc">
      <div className="fields">
        <NumberField label="Ancienneté (années)" value={years} onChange={setYears} step={0.5} hint="au 1er jour d'absence" />
        <NumberField label="Durée de l'arrêt (jours calendaires)" value={days} onChange={setDays} />
        <label className="field">
          <span>Origine de l'arrêt</span>
          <select value={professional ? 'pro' : 'perso'} onChange={(e) => setProfessional(e.target.value === 'pro')}>
            <option value="perso">Maladie ou accident non professionnel (accident de trajet compris)</option>
            <option value="pro">Accident du travail ou maladie professionnelle</option>
          </select>
        </label>
        <NumberField
          label="Jours déjà indemnisés sur les 12 derniers mois"
          value={already}
          onChange={setAlready}
        />
        <NumberField label="Salaire mensuel brut (€)" value={salary} onChange={setSalary} step={50} />
      </div>

      {!eligible && (
        <p className="warning">
          Il faut un an d'ancienneté pour avoir droit à l'indemnité complémentaire légale (L. 1226-1). Votre convention
          collective peut être plus favorable.
        </p>
      )}

      <table className="result">
        <tbody>
          <tr>
            <th>Durée de chaque période (selon l'ancienneté)</th>
            <td>{period} jours</td>
          </tr>
          <tr>
            <th>Jours de carence</th>
            <td>{Math.min(carence, absence)} jours</td>
          </tr>
          <tr>
            <th>Jours indemnisés à 90 %</th>
            <td>{days90} jours</td>
          </tr>
          <tr>
            <th>Jours indemnisés aux 2/3</th>
            <td>{days66} jours</td>
          </tr>
          <tr>
            <th>Jours sans complément employeur</th>
            <td>{unpaid} jours</td>
          </tr>
          <tr className="total">
            <th>Rémunération garantie (brut, avant déduction des IJSS)</th>
            <td>{fmtEur(gross90 + gross66)}</td>
          </tr>
        </tbody>
      </table>
      <p className="note">
        L'employeur verse cette somme moins les indemnités journalières de la Sécurité sociale et la part de la prévoyance
        qu'il finance (D. 1226-5). Le salaire journalier est estimé à {fmt(daily)} € (mensuel / 30). Les carences de la
        Sécurité sociale et de votre convention collective ne sont pas prises en compte.
      </p>
    </div>
  );
}
