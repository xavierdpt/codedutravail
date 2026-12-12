import { useState } from 'react';
import { fmt } from '../calculators/NumberField.jsx';
import { DateField, SelectField, Stats } from './fields.jsx';
import {
  DAY,
  addDays,
  addMonths,
  fmtDate,
  fmtShort,
  holidayName,
  isOuvrable,
  isOuvre,
  monthsBetween,
  parseDate,
  refPeriodStart,
  weekday,
} from './dates.js';

// Situation : congé posé pendant la période d'essai, plus long que les jours déjà acquis.
// Les premiers jours décomptés sont payés avec les congés acquis, les suivants ne le sont pas.

const CATEGORIES = {
  'etam-240': { label: 'ETAM, coefficients 240 à 250', months: 2, code: 'employé : 2 mois au plus' },
  'etam-275': { label: 'ETAM, coefficients 275 à 500', months: 3, code: 'technicien ou agent de maîtrise : 3 mois au plus' },
  cadre: { label: 'Ingénieur ou cadre', months: 4, code: 'cadre : 4 mois au plus' },
};

// Deux décomptes : jours ouvrables (Code, 2,5 par mois, 30 par an) et jours ouvrés (Syntec, 25 par an).
const UNITS = {
  code: { label: 'Code du travail', unit: 'jours ouvrables', perMonth: 2.5, max: 30, counts: isOuvrable },
  syntec: { label: 'Convention Syntec', unit: 'jours ouvrés', perMonth: 25 / 12, max: 25, counts: isOuvre },
};

function simulate(u, hire, depart, reprise) {
  const acquiredAtDepart = Math.min(u.max, u.perMonth * monthsBetween(hire, depart));
  const balance = Math.floor(acquiredAtDepart); // seuls des jours entiers peuvent être posés
  let paid = 0;
  let unpaid = 0;
  let firstUnpaid = null;
  const status = new Map();
  for (let d = depart; d < reprise; d += DAY) {
    if (!u.counts(d)) continue;
    if (paid < balance) {
      paid++;
      status.set(d, 'paid');
    } else {
      unpaid++;
      status.set(d, 'unpaid');
      if (firstUnpaid === null) firstUnpaid = d;
    }
  }
  // Les jours non payés suspendent le contrat, du premier jour non payé jusqu'à la reprise : ils n'ouvrent pas de congés.
  const periodEnd = addMonths(refPeriodStart(hire), 12);
  const lostMonths = firstUnpaid === null ? 0 : monthsBetween(firstUnpaid, Math.min(reprise, periodEnd));
  const fullMonths = monthsBetween(hire, periodEnd);
  const withoutAbsence = Math.min(u.max, u.perMonth * fullMonths);
  const withAbsence = Math.min(u.max, u.perMonth * (fullMonths - lostMonths));
  const atReprise = Math.min(
    u.max,
    u.perMonth * (monthsBetween(hire, reprise) - (firstUnpaid === null ? 0 : monthsBetween(firstUnpaid, reprise)))
  );
  return {
    acquiredAtDepart,
    balance,
    paid,
    unpaid,
    total: paid + unpaid,
    firstUnpaid,
    status,
    periodEnd,
    withoutAbsence,
    withAbsence,
    leftAtReprise: Math.max(0, atReprise - paid),
  };
}

const r2 = (n) => fmt(Math.round(n * 100) / 100);

// Calendrier semaine par semaine, du lundi au dimanche.
function Calendar({ from, to, hire, trialEnd, sim, unit }) {
  const start = addDays(from, -((weekday(from) + 6) % 7));
  const weeks = [];
  for (let w = start; w < to; w += 7 * DAY) weeks.push(w);
  return (
    <div className="cal" role="img" aria-label="Calendrier de la période d'essai et du congé">
      <div className="cal-row cal-head">
        <span />
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      {weeks.map((w) => (
        <div key={w} className="cal-row">
          <span className="cal-week">{fmtShort(w)}</span>
          {Array.from({ length: 7 }, (_, i) => {
            const d = w + i * DAY;
            const classes = ['cal-day'];
            let title = fmtShort(d);
            if (d < hire) classes.push('before');
            else {
              const s = sim.status.get(d);
              if (s) {
                classes.push(s);
                title += s === 'paid' ? ' : congé payé' : ' : congé non payé';
              } else if (holidayName(d)) {
                classes.push('off');
                title += ` : ${holidayName(d)}`;
              } else if (!UNITS[unit].counts(d) || weekday(d) === 6 || weekday(d) === 0) classes.push('off');
              else classes.push('work');
              if (d <= trialEnd) classes.push('trial');
            }
            return <span key={i} className={classes.join(' ')} title={title} />;
          })}
        </div>
      ))}
      <div className="cal-legend">
        <span className="cal-day work" /> travail <span className="cal-day paid" /> congé payé{' '}
        <span className="cal-day unpaid" /> congé non payé <span className="cal-day off" /> repos ou férié{' '}
        <span className="cal-day work trial" /> période d'essai
      </div>
    </div>
  );
}

export default function CongesEssaiSansSolde() {
  const [hireIso, setHireIso] = useState('2026-01-05');
  const [category, setCategory] = useState('cadre');
  const [departIso, setDepartIso] = useState('2026-02-16');
  const [repriseIso, setRepriseIso] = useState('2026-03-09');
  const [unit, setUnit] = useState('syntec');

  const hire = parseDate(hireIso);
  const depart = parseDate(departIso);
  const reprise = parseDate(repriseIso);
  const cat = CATEGORIES[category];
  const valid = hire !== null && depart !== null && reprise !== null && depart >= hire && reprise > depart;
  if (!valid) {
    return (
      <div className="calc situation-calc">
        <Inputs {...{ hireIso, setHireIso, category, setCategory, departIso, setDepartIso, repriseIso, setRepriseIso, unit, setUnit }} />
        <p className="warning">Le départ doit suivre l'embauche, et la reprise suivre le départ.</p>
      </div>
    );
  }

  const trialEnd = addDays(addMonths(hire, cat.months), -1);
  const sims = { code: simulate(UNITS.code, hire, depart, reprise), syntec: simulate(UNITS.syntec, hire, depart, reprise) };
  const sim = sims[unit];
  const u = UNITS[unit];
  const inTrial = depart <= trialEnd;

  return (
    <div className="calc situation-calc">
      <Inputs {...{ hireIso, setHireIso, category, setCategory, departIso, setDepartIso, repriseIso, setRepriseIso, unit, setUnit }} />

      <p className={inTrial ? 'note' : 'warning'}>
        Période d'essai ({cat.months} mois) : du {fmtDate(hire)} au {fmtDate(trialEnd)}.{' '}
        {inTrial
          ? 'Le congé commence pendant la période d\'essai.'
          : 'Le congé commence après la fin de la période d\'essai : ce n\'est plus la situation décrite.'}
      </p>

      <Stats
        items={[
          { label: `${u.unit} acquis au départ`, value: r2(sim.acquiredAtDepart) },
          { label: `${u.unit} décomptés pour l'absence`, value: sim.total },
          { label: 'payés avec les congés acquis', value: sim.paid, tone: 'accent' },
          { label: 'non payés', value: sim.unpaid, tone: sim.unpaid ? 'contra' : undefined },
        ]}
      />

      <Calendar
        from={hire}
        to={addDays(Math.max(trialEnd, reprise), 8)}
        hire={hire}
        trialEnd={trialEnd}
        sim={sim}
        unit={unit}
      />

      {sim.total > u.max && (
        <p className="warning">
          L'absence dépasse {u.max} {u.unit}. La convention Syntec ne permet un congé plus long que les jours acquis que
          dans la limite des congés payés légaux : au-delà, ce n'est plus qu'un congé sans solde, à la discrétion de
          l'employeur.
        </p>
      )}

      <div className="table-scroll">
        <table className="result wide">
          <thead>
            <tr>
              <th />
              <th>Code (ouvrables)</th>
              <th>Syntec (ouvrés)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Jours acquis au départ</th>
              <td>{r2(sims.code.acquiredAtDepart)}</td>
              <td>{r2(sims.syntec.acquiredAtDepart)}</td>
            </tr>
            <tr>
              <th>Jours décomptés pour l'absence</th>
              <td>{sims.code.total}</td>
              <td>{sims.syntec.total}</td>
            </tr>
            <tr>
              <th>dont payés (congés acquis)</th>
              <td>{sims.code.paid}</td>
              <td>{sims.syntec.paid}</td>
            </tr>
            <tr>
              <th>dont non payés</th>
              <td>{sims.code.unpaid}</td>
              <td>{sims.syntec.unpaid}</td>
            </tr>
            <tr>
              <th>Premier jour non payé</th>
              <td>{sims.code.firstUnpaid ? fmtDate(sims.code.firstUnpaid) : '—'}</td>
              <td>{sims.syntec.firstUnpaid ? fmtDate(sims.syntec.firstUnpaid) : '—'}</td>
            </tr>
            <tr>
              <th>Acquis au {fmtDate(addDays(sim.periodEnd, -1))} sans cette absence</th>
              <td>{r2(sims.code.withoutAbsence)}</td>
              <td>{r2(sims.syntec.withoutAbsence)}</td>
            </tr>
            <tr className="total">
              <th>Acquis au {fmtDate(addDays(sim.periodEnd, -1))} avec cette absence</th>
              <td>{r2(sims.code.withAbsence)}</td>
              <td>{r2(sims.syntec.withAbsence)}</td>
            </tr>
            <tr>
              <th>Restant dû si l'essai est rompu à la reprise</th>
              <td>{r2(sims.code.leftAtReprise)}</td>
              <td>{r2(sims.syntec.leftAtReprise)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="note">
        Hypothèses : les congés acquis au départ servent en premier, par jours entiers ({sim.balance} ici), et les jours
        suivants ne sont pas payés. Les jours non payés suspendent le contrat du premier d'entre eux jusqu'à la reprise,
        week-ends compris, et n'ouvrent pas de congés ; les jours de congé payé en ouvrent. Selon le Code, la partie non
        couverte par des jours acquis n'est possible qu'avec l'accord de l'employeur, puisque le Code ne prévoit pas de
        congé anticipé. La date de fin de l'essai n'est pas décalée par l'absence : aucun des deux textes ne le prévoit.
      </p>
    </div>
  );
}

function Inputs({ hireIso, setHireIso, category, setCategory, departIso, setDepartIso, repriseIso, setRepriseIso, unit, setUnit }) {
  return (
    <div className="fields">
      <DateField label="Date d'embauche (CDI)" value={hireIso} onChange={setHireIso} />
      <SelectField
        label="Catégorie"
        value={category}
        onChange={setCategory}
        options={Object.entries(CATEGORIES).map(([k, c]) => [k, c.label])}
        hint={`Code : ${CATEGORIES[category].code}`}
      />
      <DateField label="Premier jour d'absence" value={departIso} onChange={setDepartIso} />
      <DateField label="Date de reprise du travail" value={repriseIso} onChange={setRepriseIso} hint="premier jour de retour" />
      <SelectField
        label="Calendrier affiché"
        value={unit}
        onChange={setUnit}
        options={[
          ['syntec', 'Syntec : jours ouvrés (lundi – vendredi)'],
          ['code', 'Code : jours ouvrables (lundi – samedi)'],
        ]}
      />
    </div>
  );
}
