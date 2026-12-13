import { useState } from 'react';
import { Choice } from './fields.jsx';

// Situation : un salarié demande à télétravailler. Ce que l'employeur doit faire, selon le cadre en place (L1222-9, L1222-11).
const YES_NO = [
  ['oui', 'Oui'],
  ['non', 'Non'],
];

export default function TeletravailDemande() {
  const [framework, setFramework] = useState('non');
  const [eligible, setEligible] = useState('oui');
  const [protectedProfile, setProtectedProfile] = useState('non');
  const [exceptional, setExceptional] = useState('non');

  const outcomes = [];
  if (framework === 'oui') {
    outcomes.push({
      tone: 'neutral',
      text: "Le télétravail se met en place selon l'accord collectif ou la charte, qui fixe notamment les conditions de passage en télétravail et de retour, et les plages horaires où l'employeur peut joindre le salarié.",
    });
    outcomes.push(
      eligible === 'oui'
        ? { tone: 'yes', text: "Le poste est éligible selon ce texte : si l'employeur refuse, il doit motiver sa réponse." }
        : {
            tone: 'no',
            text: "Le poste n'est pas éligible selon ce texte : le Code n'impose pas à l'employeur de motiver un refus.",
          }
    );
  } else {
    outcomes.push({
      tone: 'neutral',
      text: "Sans accord ni charte, le télétravail est possible si le salarié et l'employeur sont d'accord ; ils formalisent cet accord par tout moyen.",
    });
    outcomes.push(
      protectedProfile === 'oui'
        ? {
            tone: 'yes',
            text: "Le salarié est travailleur handicapé ou aidant d'un enfant, d'un parent ou d'un proche : l'employeur qui refuse doit motiver sa décision.",
          }
        : { tone: 'no', text: "Le Code n'oblige pas l'employeur à motiver son refus dans ce cas." }
    );
  }
  outcomes.push(
    exceptional === 'oui'
      ? {
          tone: 'neutral',
          text: "Circonstances exceptionnelles ou force majeure : le télétravail peut être un aménagement du poste rendu nécessaire pour la continuité de l'activité et la protection des salariés.",
        }
      : {
          tone: 'neutral',
          text: "Hors circonstances exceptionnelles, le télétravail est volontaire : refuser un poste de télétravailleur n'est pas un motif de rupture du contrat.",
        }
  );

  return (
    <div className="calc situation-calc">
      <div className="choices">
        <Choice label="L'entreprise a-t-elle un accord collectif ou une charte sur le télétravail ?" value={framework} onChange={setFramework} options={YES_NO} />
        {framework === 'oui' ? (
          <Choice label="Le poste du salarié est-il éligible selon cet accord ou cette charte ?" value={eligible} onChange={setEligible} options={YES_NO} />
        ) : (
          <Choice
            label="Le salarié est-il travailleur handicapé, ou aidant d'un enfant, d'un parent ou d'un proche ?"
            value={protectedProfile}
            onChange={setProtectedProfile}
            options={YES_NO}
          />
        )}
        <Choice label="Y a-t-il des circonstances exceptionnelles (menace d'épidémie, force majeure) ?" value={exceptional} onChange={setExceptional} options={YES_NO} />
      </div>
      <ul className="outcomes">
        {outcomes.map((o) => (
          <li key={o.text} className={`outcome outcome-${o.tone}`}>
            {o.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
