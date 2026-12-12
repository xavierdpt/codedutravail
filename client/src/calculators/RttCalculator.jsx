import { useState } from 'react';
import NumberField, { num, fmt, fmtEur } from './NumberField.jsx';
import { yearCounts } from './holidays.js';

const LEGAL_WEEK = 35; // L3121-27

// Plafonds de jours travaillés par an.
const CEILINGS = {
  'syntec-m2': { label: 'Syntec modalité 2 « réalisation de missions » (219 jours)', days: 219 },
  forfait: { label: 'Forfait jours, Syntec ou Code (218 jours)', days: 218 },
  autre: { label: 'Autre plafond fixé par accord d\'entreprise', days: null },
};

// Rachat de jours de repos en forfait jours Syntec (art. 4.6) : +20 % jusqu'à 222 jours, +35 % au-delà, 230 max.
const BUYBACK_TIER = 222;
const BUYBACK_MAX = 230;

export default function RttCalculator() {
  const [year, setYear] = useState(String(new Date().getFullYear() + 1));
  const [paidLeave, setPaidLeave] = useState('25');
  const [weekly, setWeekly] = useState('39');
  const [ceilingKind, setCeilingKind] = useState('syntec-m2');
  const [customCeiling, setCustomCeiling] = useState('215');
  const [weeksPresent, setWeeksPresent] = useState('47');
  const [salary, setSalary] = useState('50000');
  const [daysWorked, setDaysWorked] = useState('222');

  const y = Math.trunc(num(year));
  const validYear = y >= 1900 && y <= 2200;
  const { weekdays, holidaysOnWeekdays } = validYear ? yearCounts(y) : { weekdays: 0, holidaysOnWeekdays: [] };
  const workable = Math.max(0, weekdays - holidaysOnWeekdays.length - num(paidLeave));

  // Horaire > 35 h : jours de repos pour revenir à 35 h en moyenne sur les jours travaillables.
  const w = num(weekly);
  const rttHoraire = w > LEGAL_WEEK ? workable * (1 - LEGAL_WEEK / w) : 0;

  // Plafond annuel de jours : les jours travaillables au-delà du plafond sont des jours de repos.
  const ceiling = CEILINGS[ceilingKind].days ?? num(customCeiling);
  const rttPlafond = Math.max(0, workable - ceiling);
  // Année incomplète (Syntec art. 4.3.1) : plafond × semaines travaillées / 47.
  const weeks = Math.min(47, num(weeksPresent));
  const proratedDays = (ceiling * weeks) / 47;

  // Rachat : salaire journalier sur la base de 218 jours.
  const dw = Math.min(BUYBACK_MAX, Math.max(218, Math.trunc(num(daysWorked))));
  const daily = num(salary) / 218;
  const tier1 = Math.max(0, Math.min(dw, BUYBACK_TIER) - 218);
  const tier2 = Math.max(0, dw - BUYBACK_TIER);
  const buyback = tier1 * daily * 1.2 + tier2 * daily * 1.35;

  return (
    <div className="calc">
      <p className="note">
        Estimations : votre accord d'entreprise peut prévoir d'autres chiffres. Les congés payés sont saisis en jours
        ouvrés (5 semaines = 25 jours). Les jours d'ancienneté Syntec s'ajoutent aux jours de repos calculés ici.
      </p>
      <div className="fields">
        <NumberField label="Année" value={year} onChange={setYear} min={1900} max={2200} />
        <NumberField label="Congés payés (jours ouvrés)" value={paidLeave} onChange={setPaidLeave} />
      </div>
      {validYear && (
        <p className="note">
          {y} : {weekdays} jours du lundi au vendredi, dont {holidaysOnWeekdays.length} fériés (
          {holidaysOnWeekdays.map((h) => h.name).join(', ')}), soit <strong>{fmt(workable)}</strong> jours
          travaillables après congés.
        </p>
      )}

      <h3>Plafond annuel de jours travaillés</h3>
      <div className="fields">
        <label className="field">
          <span>Modalité</span>
          <select value={ceilingKind} onChange={(e) => setCeilingKind(e.target.value)}>
            {Object.entries(CEILINGS).map(([k, c]) => (
              <option key={k} value={k}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        {ceilingKind === 'autre' && (
          <NumberField label="Plafond (jours)" value={customCeiling} onChange={setCustomCeiling} />
        )}
      </div>
      <table className="result">
        <tbody>
          <tr>
            <th>Plafond</th>
            <td>{fmt(ceiling)} jours</td>
          </tr>
          <tr className="total">
            <th>Jours de repos (RTT) sur une année complète</th>
            <td>{fmt(rttPlafond)} jours</td>
          </tr>
        </tbody>
      </table>
      <p className="note">Calcul : jours travaillables − plafond.</p>

      <div className="fields">
        <NumberField
          label="Arrivée en cours d'année : semaines de présence"
          value={weeksPresent}
          onChange={setWeeksPresent}
          max={47}
          hint="47 = année complète (52 − 5 semaines de congés)"
        />
      </div>
      {weeks < 47 && (
        <table className="result">
          <tbody>
            <tr className="total">
              <th>Jours à travailler sur la période</th>
              <td>{fmt(Math.round(proratedDays * 10) / 10)} jours</td>
            </tr>
          </tbody>
        </table>
      )}
      {weeks < 47 && (
        <p className="note">
          Formule de l'avenant Syntec de 2014 : plafond × semaines / 47. L'entreprise fixe ensuite les jours de repos
          de la période. En modalité 2, le plafond de 219 jours ne s'applique qu'après un an de présence.
        </p>
      )}

      <h3>Horaire hebdomadaire supérieur à 35 h</h3>
      <div className="fields">
        <NumberField
          label="Horaire hebdomadaire (h)"
          value={weekly}
          onChange={setWeekly}
          step={0.5}
          hint="horaire collectif compensé en jours de repos"
        />
      </div>
      <table className="result">
        <tbody>
          <tr className="total">
            <th>Jours de RTT pour revenir à 35 h en moyenne</th>
            <td>{fmt(Math.round(rttHoraire * 10) / 10)} jours</td>
          </tr>
        </tbody>
      </table>
      <p className="note">
        Calcul : jours travaillables × (1 − 35 / horaire). Ne s'applique pas à la modalité 2 Syntec : jusqu'à 38 h 30,
        les variations d'horaire sont comprises dans le salaire et compensées par le plafond de 219 jours.
      </p>

      <h3>Rachat de jours de repos (forfait jours Syntec)</h3>
      <div className="fields">
        <NumberField label="Salaire annuel brut (€)" value={salary} onChange={setSalary} step={1000} />
        <NumberField
          label="Jours travaillés dans l'année"
          value={daysWorked}
          onChange={setDaysWorked}
          min={218}
          max={BUYBACK_MAX}
          hint="230 jours au plus"
        />
      </div>
      {num(daysWorked) > BUYBACK_MAX && (
        <p className="warning">Le rachat ne peut pas porter le nombre de jours travaillés au-delà de 230 (art. 4.6).</p>
      )}
      <table className="result">
        <tbody>
          <tr>
            <th>Jours rachetés majorés de 20 % (jusqu'à 222)</th>
            <td>{tier1} jours</td>
          </tr>
          <tr>
            <th>Jours rachetés majorés de 35 % (au-delà)</th>
            <td>{tier2} jours</td>
          </tr>
          <tr className="total">
            <th>Rémunération minimale du rachat</th>
            <td>{fmtEur(buyback)}</td>
          </tr>
        </tbody>
      </table>
      <p className="note">
        Salaire journalier estimé à {fmtEur(daily)} (salaire annuel / 218). La majoration est fixée par avenant au
        contrat de travail. Le Code ne prévoit qu'un minimum de 10 % (L. 3121-59).
      </p>
    </div>
  );
}
