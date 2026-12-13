import { useState } from 'react';
import { Stats } from './fields.jsx';

// Situation : une semaine de travail chargée, saisie jour par jour, confrontée aux limites du Code.
const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
const INITIAL = [
  { on: true, start: '09:00', end: '19:30', pause: '60' },
  { on: true, start: '08:30', end: '19:30', pause: '15' },
  { on: true, start: '09:00', end: '23:00', pause: '45' },
  { on: true, start: '08:00', end: '18:30', pause: '60' },
  { on: true, start: '09:00', end: '17:00', pause: '60' },
  { on: true, start: '10:00', end: '14:00', pause: '0' },
  { on: false, start: '09:00', end: '17:00', pause: '60' },
];

const minutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const hm = (min) => {
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  return `${h} h ${String(m).padStart(2, '0')}`;
};

function analyse(days) {
  // Plages de travail en minutes depuis lundi 0 h ; une fin avant le début passe au lendemain.
  const rows = days.map((d, i) => {
    if (!d.on) return { ...d, i, work: 0 };
    const start = i * 1440 + minutes(d.start);
    let end = i * 1440 + minutes(d.end);
    if (end <= start) end += 1440;
    const pause = Math.max(0, Number(d.pause) || 0);
    const work = Math.max(0, end - start - pause);
    return { ...d, i, start, end, pause, work, amplitude: end - start };
  });
  const worked = rows.filter((r) => r.on);
  // Repos entre deux journées : la semaine est supposée se répéter (dimanche → lundi suivant).
  worked.forEach((r, idx) => {
    const prev = idx > 0 ? worked[idx - 1] : worked[worked.length - 1];
    const prevEnd = idx > 0 ? prev.end : prev.end - 7 * 1440;
    r.restBefore = r.start - prevEnd;
  });
  const total = worked.reduce((s, r) => s + r.work, 0);
  const longestRest = worked.length ? Math.max(...worked.map((r) => r.restBefore)) : 7 * 1440;
  return { rows, worked, total, longestRest };
}

export default function SemaineType() {
  const [days, setDays] = useState(INITIAL);
  const update = (i, patch) => setDays(days.map((d, j) => (j === i ? { ...d, ...patch } : d)));
  const { rows, worked, total, longestRest } = analyse(days);

  const issues = [];
  for (const r of worked) {
    if (r.work > 600) issues.push(`${DAYS[r.i]} : ${hm(r.work)} de travail, plus de 10 heures (L. 3121-18).`);
    if (r.work >= 360 && r.pause < 20)
      issues.push(`${DAYS[r.i]} : ${hm(r.work)} de travail avec ${r.pause} min de pause, moins de 20 minutes (L. 3121-16).`);
    if (r.restBefore < 660) issues.push(`${DAYS[r.i]} : ${hm(r.restBefore)} de repos depuis la journée précédente, moins de 11 heures (L. 3131-1).`);
    if (r.end > (r.i + 1) * 1440 && r.i === 6)
      issues.push('Dimanche : la journée déborde sur la semaine suivante, qui commence le lundi à 0 h (L. 3121-35).');
  }
  if (worked.length > 6) issues.push(`${worked.length} jours travaillés : plus de 6 jours dans la semaine (L. 3132-1).`);
  if (longestRest < 35 * 60)
    issues.push(`Repos le plus long de la semaine : ${hm(longestRest)}, moins de 35 heures consécutives (L. 3132-2).`);
  if (total > 48 * 60) issues.push(`${hm(total)} sur la semaine, plus de 48 heures (L. 3121-20).`);

  const overtime = Math.max(0, total - 35 * 60);
  const t1 = Math.min(overtime, 8 * 60);

  return (
    <div className="calc situation-calc">
      <div className="table-scroll">
        <table className="result wide week">
          <thead>
            <tr>
              <th>Jour</th>
              <th>Travaillé</th>
              <th>Début</th>
              <th>Fin</th>
              <th>Pause (min)</th>
              <th>Travail</th>
              <th>Amplitude</th>
              <th>Repos avant</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.i} className={r.on ? undefined : 'off'}>
                <th>{DAYS[r.i]}</th>
                <td>
                  <input type="checkbox" checked={r.on} onChange={(e) => update(r.i, { on: e.target.checked })} aria-label={`${DAYS[r.i]} travaillé`} />
                </td>
                <td>
                  <input type="time" value={r.start} disabled={!r.on} onChange={(e) => update(r.i, { start: e.target.value || '00:00' })} />
                </td>
                <td>
                  <input type="time" value={r.end} disabled={!r.on} onChange={(e) => update(r.i, { end: e.target.value || '00:00' })} />
                </td>
                <td>
                  <input type="number" min="0" step="5" value={r.pause} disabled={!r.on} onChange={(e) => update(r.i, { pause: e.target.value })} />
                </td>
                <td className={r.on && r.work > 600 ? 'bad' : undefined}>{r.on ? hm(r.work) : '—'}</td>
                <td>{r.on ? hm(r.amplitude) : '—'}</td>
                <td className={r.on && r.restBefore < 660 ? 'bad' : undefined}>{r.on ? hm(r.restBefore) : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Stats
        items={[
          { label: 'de travail sur la semaine', value: hm(total), tone: total > 48 * 60 ? 'contra' : 'accent' },
          { label: 'heures supplémentaires à +25 %', value: hm(t1) },
          { label: 'heures supplémentaires à +50 %', value: hm(overtime - t1) },
          { label: 'limites dépassées', value: issues.length, tone: issues.length ? 'contra' : 'accent' },
        ]}
      />

      {issues.length ? (
        <ul className="issues">
          {issues.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      ) : (
        <p className="note">Aucune limite du Code n'est dépassée cette semaine.</p>
      )}
      <p className="note">
        Hypothèses : la pause n'est pas du travail effectif, une fin antérieure au début passe au lendemain, et la même
        semaine se répète, ce qui donne le repos du lundi. Majorations sans accord d'entreprise : 25 % pour les 8
        premières heures supplémentaires, 50 % ensuite. La moyenne de 44 heures sur 12 semaines n'est
        dépassée que si de telles semaines se répètent.
      </p>
    </div>
  );
}
