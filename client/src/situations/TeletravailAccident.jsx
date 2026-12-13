import { useState } from 'react';
import { Choice } from './fields.jsx';

// Situation : accident un jour de télétravail. Présomption d'accident du travail (L1222-9, III).
export default function TeletravailAccident() {
  const [place, setPlace] = useState('lieu');
  const [moment, setMoment] = useState('activite');
  const presumed = place === 'lieu' && moment === 'activite';

  return (
    <div className="calc situation-calc">
      <div className="choices">
        <Choice
          label="Où l'accident a-t-il eu lieu ?"
          value={place}
          onChange={setPlace}
          options={[
            ['lieu', 'Sur le lieu où le salarié télétravaille'],
            ['ailleurs', 'Ailleurs (trajet, course, autre lieu)'],
          ]}
        />
        <Choice
          label="À quel moment ?"
          value={moment}
          onChange={setMoment}
          options={[
            ['activite', "Pendant l'activité professionnelle"],
            ['hors', "En dehors de l'activité professionnelle"],
          ]}
        />
      </div>
      <ul className="outcomes">
        {presumed ? (
          <li className="outcome outcome-yes">
            Lieu du télétravail et activité professionnelle : l'accident est présumé être un accident du travail.
          </li>
        ) : (
          <li className="outcome outcome-no">
            {place === 'ailleurs' ? "L'accident n'a pas eu lieu sur le lieu du télétravail" : "L'accident a eu lieu en dehors de l'activité professionnelle"}{' '}
            : la présomption du Code du travail ne joue pas. La qualification relève alors du code de la sécurité sociale,
            qui n'est pas reproduit sur ce site.
          </li>
        )}
      </ul>
    </div>
  );
}
