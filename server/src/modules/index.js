import tempsDeTravail from './temps-de-travail.js';
import heuresSupplementaires from './heures-supplementaires.js';
import rtt from './rtt.js';
import conges from './conges.js';
import arretMaladie from './arret-maladie.js';
import teletravail from './teletravail.js';
import syntec from './sources/syntec.js';

// Textes partagés entre modules (autres que le Code du travail), par référence.
const sharedArticles = { ...syntec };

// Ajoute à un module les textes partagés qu'il cite, dans l'ordre de première citation.
// Une référence sans texte, ni dans le module ni dans les sources partagées, est une erreur.
function withSharedArticles(mod) {
  const refs = [];
  for (const section of mod.sections) {
    for (const fact of section.facts ?? []) refs.push(fact.ref);
    for (const point of section.points) refs.push(...point.refs);
  }
  for (const item of mod.faq ?? []) refs.push(...item.refs);
  for (const situation of mod.situations ?? []) {
    for (const point of situation.points) refs.push(...point.refs);
  }
  const articles = { ...mod.articles };
  for (const ref of refs) {
    if (articles[ref]) continue;
    if (!sharedArticles[ref]) throw new Error(`Module ${mod.id} : aucun texte pour la référence ${ref}`);
    articles[ref] = sharedArticles[ref];
  }
  return { ...mod, articles };
}

// Ordre d'affichage dans l'application.
export const modules = [tempsDeTravail, heuresSupplementaires, rtt, conges, arretMaladie, teletravail].map(
  withSharedArticles
);

export function findModule(id) {
  return modules.find((m) => m.id === id);
}
