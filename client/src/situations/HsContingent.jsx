import { useState } from 'react';
import NumberField, { num, fmt, fmtEur } from '../calculators/NumberField.jsx';
import TimeControl from './TimeControl.jsx';
import LineChart from './LineChart.jsx';
import { SelectField, Stats } from './fields.jsx';

// Situation : salarié à temps plein, sans annualisation, qui fait le même horaire chaque semaine.
const LEGAL = 35; // L3121-27
const QUOTA_CODE = 220; // D3121-24
const QUOTA_SYNTEC_ETAM = 130; // Syntec art. 6.2

// Cumul après n semaines, pour un contingent donné.
function cumulate(n, weekly, rate, quota, big) {
  const hs = Math.max(0, weekly - LEGAL);
  const t1 = Math.min(8, hs); // L3121-36 : 8 premières heures à 25 %
  const t2 = hs - t1;
  const total = hs * n;
  const beyond = Math.max(0, total - quota);
  return {
    hs,
    total,
    beyond,
    rest: beyond * (big ? 1 : 0.5), // L3121-38
    pay: n * rate * (t1 * 1.25 + t2 * 1.5),
    reachedWeek: hs > 0 ? Math.ceil(quota / hs) : null,
  };
}

const r2 = (n) => fmt(Math.round(n * 100) / 100);

export default function HsContingent() {
  const [weekly, setWeekly] = useState('39');
  const [rate, setRate] = useState('18');
  const [category, setCategory] = useState('etam');
  const [size, setSize] = useState('big');
  const [weeksStr, setWeeksStr] = useState('47');
  const [week, setWeek] = useState(20);

  const w = num(weekly);
  const big = size === 'big';
  const weeks = Math.max(1, Math.min(52, Math.trunc(num(weeksStr)) || 47));
  const n = Math.min(week, weeks);
  const quota = category === 'etam' ? QUOTA_SYNTEC_ETAM : QUOTA_CODE;
  const main = cumulate(n, w, num(rate), quota, big);
  const codeOnly = cumulate(n, w, num(rate), QUOTA_CODE, big);

  const pts = [];
  for (let i = 0; i <= n; i++) pts.push([i, main.hs * i]);
  const yearTotal = main.hs * weeks;
  const yMax = Math.max(240, Math.ceil(yearTotal / 50) * 50);

  return (
    <div className="calc situation-calc">
      <div className="fields">
        <NumberField label="Heures travaillées chaque semaine" value={weekly} onChange={setWeekly} step={0.5} />
        <NumberField label="Taux horaire brut (€)" value={rate} onChange={setRate} step={0.5} />
        <SelectField
          label="Catégorie (convention Syntec)"
          value={category}
          onChange={setCategory}
          options={[
            ['etam', 'ETAM : contingent de 130 h'],
            ['cadre', 'Ingénieur ou cadre : contingent réglementaire, 220 h'],
          ]}
        />
        <SelectField
          label="Effectif de l'entreprise"
          value={size}
          onChange={setSize}
          options={[
            ['small', '20 salariés au plus'],
            ['big', 'Plus de 20 salariés'],
          ]}
        />
        <NumberField label="Semaines travaillées dans l'année" value={weeksStr} onChange={setWeeksStr} max={52} hint="52 moins les semaines de congé" />
      </div>

      {w > 48 && <p className="warning">Plus de 48 heures sur une même semaine : c'est au-delà de la durée maximale.</p>}
      {w > 44 && w <= 48 && (
        <p className="warning">
          {fmt(w)} heures chaque semaine, c'est plus de 44 heures en moyenne sur 12 semaines consécutives : la limite est
          dépassée dès la 12e semaine.
        </p>
      )}

      <TimeControl
        label="Semaines écoulées"
        min={0}
        max={weeks}
        step={1}
        speed={300}
        value={n}
        onChange={setWeek}
        format={(v) => `semaine ${v} sur ${weeks}`}
      />

      <Stats
        items={[
          { label: 'heures supplémentaires cumulées', value: `${r2(main.total)} h`, tone: 'accent' },
          { label: `contingent annuel applicable`, value: `${quota} h` },
          { label: 'heures au-delà du contingent', value: `${r2(main.beyond)} h`, tone: main.beyond ? 'contra' : undefined },
          { label: `contrepartie obligatoire en repos (${big ? '100' : '50'} %)`, value: `${r2(main.rest)} h`, tone: main.rest ? 'diff' : undefined },
        ]}
      />

      <LineChart
        label="Heures supplémentaires cumulées au fil des semaines"
        xMin={0}
        xMax={weeks}
        yMax={yMax}
        yTicks={[0, 50, 100, 150, 200].filter((y) => y < yMax)}
        xTicks={[0, 10, 20, 30, 40, 50].filter((x) => x <= weeks).map((x) => ({ x, label: `S${x}` }))}
        marker={n}
        hlines={[
          ...(category === 'etam' ? [{ y: QUOTA_SYNTEC_ETAM, label: 'Syntec ETAM : 130 h', tone: 'diff' }] : []),
          { y: QUOTA_CODE, label: 'Code, sans accord : 220 h', tone: 'muted' },
        ]}
        series={[{ label: 'Heures supplémentaires cumulées', tone: 'accent', points: pts }]}
      />

      <div className="table-scroll">
        <table className="result wide">
          <thead>
            <tr>
              <th>Après {n} semaine{n > 1 ? 's' : ''}</th>
              <th>{category === 'etam' ? 'Syntec ETAM (130 h)' : 'Contingent réglementaire (220 h)'}</th>
              {category === 'etam' && <th>Code seul (220 h)</th>}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Contingent atteint</th>
              <td>{main.reachedWeek && main.reachedWeek <= weeks ? `semaine ${main.reachedWeek}` : 'pas dans l\'année'}</td>
              {category === 'etam' && (
                <td>{codeOnly.reachedWeek && codeOnly.reachedWeek <= weeks ? `semaine ${codeOnly.reachedWeek}` : 'pas dans l\'année'}</td>
              )}
            </tr>
            <tr>
              <th>Heures au-delà du contingent</th>
              <td>{r2(main.beyond)} h</td>
              {category === 'etam' && <td>{r2(codeOnly.beyond)} h</td>}
            </tr>
            <tr>
              <th>Contrepartie obligatoire en repos</th>
              <td>{r2(main.rest)} h</td>
              {category === 'etam' && <td>{r2(codeOnly.rest)} h</td>}
            </tr>
            <tr className="total">
              <th>Majorations comprises : heures supplémentaires payées</th>
              <td>{fmtEur(main.pay)}</td>
              {category === 'etam' && <td>{fmtEur(codeOnly.pay)}</td>}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="note">
        Chaque semaine : {r2(main.hs)} heures supplémentaires, dont {r2(Math.min(8, main.hs))} à +25 % et{' '}
        {r2(Math.max(0, main.hs - 8))} à +50 % (sans accord d'entreprise). La contrepartie en repos s'ajoute à cette
        majoration ; elle se prend par journée ou demi-journée. La situation suppose qu'aucune heure n'est compensée par
        un repos de remplacement, ce qui la sortirait du contingent.
      </p>
    </div>
  );
}
