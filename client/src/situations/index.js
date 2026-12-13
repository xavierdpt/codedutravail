// Composants des situations, par le nom que leur donne le champ `component` d'une situation côté serveur.
// Chaque situation a son propre composant, avec son contexte et ses paramètres.
import CongesAcquisition from './CongesAcquisition.jsx';
import CongesEssaiSansSolde from './CongesEssaiSansSolde.jsx';
import RttForfaitArrivee from './RttForfaitArrivee.jsx';
import RttRachat from './RttRachat.jsx';
import HsContingent from './HsContingent.jsx';
import ArretAnciennete from './ArretAnciennete.jsx';
import SemaineType from './SemaineType.jsx';
import TeletravailDemande from './TeletravailDemande.jsx';
import TeletravailAccident from './TeletravailAccident.jsx';

export default {
  'conges-acquisition': CongesAcquisition,
  'conges-essai-sans-solde': CongesEssaiSansSolde,
  'rtt-forfait-arrivee': RttForfaitArrivee,
  'rtt-rachat': RttRachat,
  'hs-contingent': HsContingent,
  'arret-anciennete': ArretAnciennete,
  'semaine-type': SemaineType,
  'teletravail-demande': TeletravailDemande,
  'teletravail-accident': TeletravailAccident,
};
