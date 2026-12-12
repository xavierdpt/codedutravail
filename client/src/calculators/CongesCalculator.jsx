import { useState } from 'react';
import NumberField, { num, fmt, fmtEur } from './NumberField.jsx';

const PER_MONTH = 2.5; // L3141-3
const MAX_DAYS = 30; // L3141-3
const PER_MONTH_SICK = 2; // L3141-5-1
const MAX_SICK = 24; // L3141-5-1

export default function CongesCalculator() {
  const [worked, setWorked] = useState('12');
  const [sick, setSick] = useState('0');
  const [outside, setOutside] = useState('0');
  const [gross, setGross] = useState('30000');

  const monthsWorked = Math.min(12, num(worked));
  const monthsSick = Math.min(12 - monthsWorked, num(sick));
  const tooManyMonths = num(worked) + num(sick) > 12;

  const fromWork = monthsWorked * PER_MONTH;
  const fromSick = Math.min(MAX_SICK, monthsSick * PER_MONTH_SICK);
  const days = Math.min(MAX_DAYS, Math.ceil(fromWork + fromSick)); // arrondi supérieur : L3141-7

  // Jours de fractionnement (L3141-23) : seuls les 24 premiers jours comptent.
  const out = Math.min(num(outside), Math.min(days, 24));
  const bonus = out >= 6 ? 2 : out >= 3 ? 1 : 0;

  // Règle du dixième (L3141-24), au prorata si les droits sont différents de 30 jours.
  const tenth = (num(gross) / 10) * (days / MAX_DAYS);

  return (
    <div className="calc">
      <h3>Jours acquis sur la période de référence</h3>
      <div className="fields">
        <NumberField label="Mois de travail effectif" value={worked} onChange={setWorked} max={12} step={0.5} hint="congés, maternité, RTT, AT/MP inclus" />
        <NumberField label="Mois d'arrêt maladie non professionnel" value={sick} onChange={setSick} max={12} step={0.5} />
      </div>
      {tooManyMonths && <p className="warning">La période de référence compte 12 mois au plus.</p>}
      <table className="result">
        <tbody>
          <tr>
            <th>Au titre du travail (2,5 j/mois)</th>
            <td>{fmt(fromWork)} j</td>
          </tr>
          <tr>
            <th>Au titre de la maladie (2 j/mois, 24 max.)</th>
            <td>{fmt(fromSick)} j</td>
          </tr>
          <tr className="total">
            <th>Congés acquis (arrondis, 30 max.)</th>
            <td>{days} jours ouvrables</td>
          </tr>
        </tbody>
      </table>

      <h3>Jours de fractionnement</h3>
      <div className="fields">
        <NumberField
          label="Jours du congé principal pris hors 1er mai – 31 octobre"
          value={outside}
          onChange={setOutside}
          hint="la 5e semaine ne compte pas"
        />
      </div>
      <table className="result">
        <tbody>
          <tr className="total">
            <th>Jours supplémentaires (sans accord contraire)</th>
            <td>{bonus} jour{bonus > 1 ? 's' : ''}</td>
          </tr>
        </tbody>
      </table>

      <h3>Indemnité de congés (règle du dixième)</h3>
      <div className="fields">
        <NumberField label="Rémunération brute de la période de référence (€)" value={gross} onChange={setGross} step={100} />
      </div>
      <table className="result">
        <tbody>
          <tr className="total">
            <th>Indemnité pour {days} jours</th>
            <td>{fmtEur(tenth)}</td>
          </tr>
          <tr>
            <th>Soit par jour ouvrable</th>
            <td>{fmtEur(days ? tenth / days : 0)}</td>
          </tr>
        </tbody>
      </table>
      <p className="note">
        L'indemnité ne peut pas être inférieure au salaire que vous auriez perçu en travaillant : on retient le montant le
        plus favorable (L. 3141-24). Les mois d'arrêt maladie sont pris en compte à 80 % de leur rémunération.
      </p>
    </div>
  );
}
