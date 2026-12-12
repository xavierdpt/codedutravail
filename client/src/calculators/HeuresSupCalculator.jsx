import { useState } from 'react';
import NumberField, { num, fmt, fmtEur } from './NumberField.jsx';

const LEGAL_WEEK = 35; // L3121-27
const FIRST_TIER = 8; // L3121-36 : 8 premières heures à 25 %
const DEFAULT_QUOTA = 220; // D3121-24

export default function HeuresSupCalculator() {
  const [hours, setHours] = useState('43');
  const [rate, setRate] = useState('15');
  const [rate1, setRate1] = useState('25');
  const [rate2, setRate2] = useState('50');
  const [yearOvertime, setYearOvertime] = useState('250');
  const [quota, setQuota] = useState(String(DEFAULT_QUOTA));
  const [bigCompany, setBigCompany] = useState(true);

  // Semaine
  const overtime = Math.max(0, num(hours) - LEGAL_WEEK);
  const tier1 = Math.min(overtime, FIRST_TIER);
  const tier2 = Math.max(0, overtime - FIRST_TIER);
  const hourly = num(rate);
  const pay1 = tier1 * hourly * (1 + num(rate1) / 100);
  const pay2 = tier2 * hourly * (1 + num(rate2) / 100);
  const lowRate = (num(rate1) > 0 && num(rate1) < 10) || (num(rate2) > 0 && num(rate2) < 10);

  // Année
  const beyondQuota = Math.max(0, num(yearOvertime) - num(quota));
  const rest = beyondQuota * (bigCompany ? 1 : 0.5); // L3121-38

  return (
    <div className="calc">
      <h3>Majoration d'une semaine</h3>
      <div className="fields">
        <NumberField label="Heures travaillées dans la semaine" value={hours} onChange={setHours} step={0.5} />
        <NumberField label="Taux horaire brut (€)" value={rate} onChange={setRate} step={0.01} />
        <NumberField
          label="Majoration des 8 premières heures (%)"
          value={rate1}
          onChange={setRate1}
          hint="25 % sans accord"
        />
        <NumberField label="Majoration des heures suivantes (%)" value={rate2} onChange={setRate2} hint="50 % sans accord" />
      </div>
      {lowRate && <p className="warning">Un accord ne peut pas fixer un taux inférieur à 10 % (L. 3121-33).</p>}
      {num(hours) > 48 && (
        <p className="warning">Attention : la durée maximale hebdomadaire est de 48 heures (L. 3121-20).</p>
      )}
      <table className="result">
        <tbody>
          <tr>
            <th>Heures supplémentaires</th>
            <td>{fmt(overtime)} h</td>
          </tr>
          <tr>
            <th>dont majorées à {fmt(num(rate1))} %</th>
            <td>
              {fmt(tier1)} h → {fmtEur(pay1)}
            </td>
          </tr>
          <tr>
            <th>dont majorées à {fmt(num(rate2))} %</th>
            <td>
              {fmt(tier2)} h → {fmtEur(pay2)}
            </td>
          </tr>
          <tr className="total">
            <th>Total brut des heures supplémentaires</th>
            <td>{fmtEur(pay1 + pay2)}</td>
          </tr>
        </tbody>
      </table>

      <h3>Contingent annuel et contrepartie en repos</h3>
      <div className="fields">
        <NumberField
          label="Heures supplémentaires sur l'année"
          value={yearOvertime}
          onChange={setYearOvertime}
        />
        <NumberField label="Contingent annuel (h)" value={quota} onChange={setQuota} hint="Code : 220 h sans accord. Syntec : 130 h pour les ETAM" />
        <label className="field">
          <span>Effectif de l'entreprise</span>
          <select value={bigCompany ? 'big' : 'small'} onChange={(e) => setBigCompany(e.target.value === 'big')}>
            <option value="small">20 salariés au plus</option>
            <option value="big">Plus de 20 salariés</option>
          </select>
        </label>
      </div>
      <table className="result">
        <tbody>
          <tr>
            <th>Heures au-delà du contingent</th>
            <td>{fmt(beyondQuota)} h</td>
          </tr>
          <tr className="total">
            <th>Contrepartie obligatoire en repos ({bigCompany ? '100 %' : '50 %'})</th>
            <td>{fmt(rest)} h</td>
          </tr>
        </tbody>
      </table>
      <p className="note">
        Ce repos s'ajoute à la majoration de salaire. Il compte comme du travail effectif et se prend par journée
        ou demi-journée (D. 3121-19).
      </p>
    </div>
  );
}
