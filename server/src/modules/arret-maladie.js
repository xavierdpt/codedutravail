// Contenu tiré du Code du travail (LEGITEXT000006072050) : L1226-1 et suivants, D1226-1 à D1226-8.
export default {
  id: 'arret-maladie',
  title: 'Arrêt maladie et jours de carence',
  summary:
    "Le maintien de salaire par l'employeur pendant un arrêt maladie : qui y a droit, le délai de carence de 7 jours, les taux et les durées.",
  calculator: 'arret-maladie',
  sections: [
    {
      title: "Droit à l'indemnité complémentaire de l'employeur",
      points: [
        {
          text: "Un salarié qui a un an d'ancienneté et qui est absent pour maladie ou accident constaté par certificat médical reçoit de l'employeur une indemnité qui complète les indemnités journalières de la Sécurité sociale.",
          refs: ['L1226-1'],
        },
        {
          text: "Conditions : justifier l'arrêt dans les 48 heures, être pris en charge par la Sécurité sociale, et être soigné en France ou dans un autre État de l'Union européenne ou de l'EEE.",
          refs: ['L1226-1'],
        },
        {
          text: "Ce droit ne concerne pas les travailleurs à domicile, les saisonniers, les intermittents et les intérimaires. Il est aussi exclu en cas de fraude avérée aux indemnités journalières.",
          refs: ['L1226-1'],
        },
        {
          text: "L'ancienneté s'apprécie au premier jour de l'absence.",
          refs: ['D1226-8'],
        },
      ],
    },
    {
      title: 'Jours de carence',
      facts: [
        { value: '7 jours', label: 'de carence pour une maladie ou un accident non professionnel', ref: 'D1226-3' },
        { value: '0 jour', label: 'pour un accident du travail ou une maladie professionnelle', ref: 'D1226-3' },
      ],
      points: [
        {
          text: "En cas d'accident du travail ou de maladie professionnelle, l'indemnité complémentaire est due dès le premier jour d'absence. Un accident de trajet ne compte pas comme un accident du travail pour cette règle.",
          refs: ['D1226-3'],
        },
        {
          text: "Dans tous les autres cas, dont la maladie ordinaire et l'accident de trajet, l'indemnisation par l'employeur ne commence qu'au-delà de 7 jours d'absence. Ce délai s'applique à chaque arrêt.",
          refs: ['D1226-3'],
        },
        {
          text: "La carence des indemnités journalières de la Sécurité sociale relève du Code de la sécurité sociale, pas de ce texte. Beaucoup de conventions collectives réduisent ou suppriment la carence de 7 jours à la charge de l'employeur.",
          refs: ['L1226-1'],
        },
      ],
    },
    {
      title: "Montant et durée de l'indemnisation",
      facts: [
        { value: '90 %', label: 'du salaire brut pendant 30 jours', ref: 'D1226-1' },
        { value: '2/3', label: 'du salaire brut pendant les 30 jours suivants', ref: 'D1226-1' },
        { value: '+10 jours', label: "par tranche de 5 ans d'ancienneté en plus de la première année", ref: 'D1226-2' },
        { value: '90 jours', label: 'au plus pour chaque période', ref: 'D1226-2' },
      ],
      points: [
        {
          text: "Le salarié reçoit 90 % de la rémunération brute qu'il aurait perçue en travaillant pendant les 30 premiers jours indemnisés, puis deux tiers pendant les 30 jours suivants.",
          refs: ['D1226-1'],
        },
        {
          text: "Chaque durée augmente de 10 jours par période entière de 5 ans d'ancienneté au-delà de la première année requise, sans dépasser 90 jours.",
          refs: ['D1226-2'],
        },
        {
          text: "Les durées s'apprécient sur 12 mois glissants : les jours déjà indemnisés lors d'arrêts des 12 mois précédents sont décomptés.",
          refs: ['D1226-4'],
        },
        {
          text: "On déduit les indemnités journalières de la Sécurité sociale et la part des prestations de prévoyance financée par l'employeur. Si les indemnités de la Sécurité sociale sont réduites, par exemple en cas d'hospitalisation ou de sanction, elles sont comptées comme si elles étaient versées en entier.",
          refs: ['D1226-5', 'D1226-6'],
        },
        {
          text: "La rémunération de référence correspond à l'horaire pratiqué pendant l'absence, sans tenir compte des heures en plus faites par les collègues pour remplacer le salarié.",
          refs: ['D1226-7'],
        },
      ],
    },
    {
      title: 'Liens avec les autres modules',
      points: [
        {
          text: "Un arrêt maladie non professionnel permet d'acquérir 2 jours ouvrables de congés payés par mois, dans la limite de 24 jours. Un arrêt pour accident du travail ou maladie professionnelle compte comme du travail effectif.",
          refs: ['L3141-5', 'L3141-5-1'],
        },
        {
          text: "Les congés qui n'ont pas pu être pris à cause de la maladie peuvent être reportés pendant 15 mois.",
          refs: ['L3141-19-1'],
        },
      ],
    },
  ],
  articles: {
    'L1226-1':
      "Tout salarié ayant une année d'ancienneté dans l'entreprise bénéficie, en cas d'absence au travail justifiée par l'incapacité résultant de maladie ou d'accident constaté par certificat médical et contre-visite s'il y a lieu, d'une indemnité complémentaire à l'allocation journalière prévue à l'article L. 321-1 du code de la sécurité sociale, à condition :\n1° D'avoir justifié dans les quarante-huit heures de cette incapacité, sauf si le salarié fait partie des personnes mentionnées à l'article L. 169-1 du même code ;\n2° D'être pris en charge par la sécurité sociale ;\n3° D'être soigné sur le territoire français ou dans l'un des autres Etats membres de la Communauté européenne ou dans l'un des autres Etats partie à l'accord sur l'Espace économique européen.\n\nCes dispositions ne s'appliquent pas aux salariés travaillant à domicile, aux salariés saisonniers, aux salariés intermittents et aux salariés temporaires.\n\nCes dispositions ne s'appliquent pas en cas de fraude avérée du salarié afin d'obtenir le versement des indemnités journalières mentionnées à l'article L. 321-1 dudit code ou au 2° de l'article L. 431-1 du même code dont l'employeur a été informé en application du VI de l'article L. 114-9 du même code.\n\nUn décret en Conseil d'Etat détermine les formes et conditions de la contre-visite mentionnée au premier alinéa du présent article.\n\nLe taux, les délais et les modalités de calcul de l'indemnité complémentaire sont déterminés par voie réglementaire.",
    'D1226-1':
      "L'indemnité complémentaire prévue à l'article L. 1226-1 est calculée selon les modalités suivantes :\n1° Pendant les trente premiers jours, 90 % de la rémunération brute que le salarié aurait perçue s'il avait continué à travailler ;\n2° Pendant les trente jours suivants, deux tiers de cette même rémunération.",
    'D1226-2':
      "Les durées d'indemnisation sont augmentées de dix jours par période entière de cinq ans d'ancienneté en plus de la durée d'une année requise à l'article L. 1226-1, sans que chacune d'elle puisse dépasser quatre-vingt-dix jours.",
    'D1226-3':
      "Lors de chaque arrêt de travail, les durées d'indemnisation courent à compter du premier jour d'absence si celle-ci est consécutive à un accident du travail ou à une maladie professionnelle, à l'exclusion des accidents de trajet.\n\nToutefois, dans tous les autres cas, le délai d'indemnisation court au-delà de sept jours d'absence.",
    'D1226-4':
      "Pour le calcul des indemnités dues au titre d'une période de paie, il est tenu compte des indemnités déjà perçues par l'intéressé durant les douze mois antérieurs, de telle sorte que si plusieurs absences pour maladie ou accident ont été indemnisées au cours de ces douze mois, la durée totale d'indemnisation ne dépasse pas celle applicable en application des articles D. 1226-1 et D. 1226-2.",
    'D1226-5':
      "Sont déduites de l'indemnité complémentaire les allocations que le salarié perçoit de la sécurité sociale et des régimes complémentaires de prévoyance, mais en ne retenant dans ce dernier cas que la part des prestations résultant des versements de l'employeur.",
    'D1226-6':
      "Lorsque les indemnités de la sécurité sociale sont réduites du fait, notamment, de l'hospitalisation ou d'une sanction par la caisse du non respect de son règlement intérieur, elles sont réputées servies intégralement pour le calcul de l'indemnité complémentaire.",
    'D1226-7':
      "La rémunération à prendre en considération pour le calcul de l'indemnité complémentaire est celle correspondant à l'horaire pratiqué pendant l'absence du salarié dans l'établissement ou partie d'établissement. Toutefois, si l'horaire des salariés a été augmenté par suite de l'absence du salarié, cette augmentation n'est pas prise en considération pour la fixation de la rémunération.",
    'D1226-8':
      "L'ancienneté prise en compte pour la détermination du droit à l'indemnité complémentaire s'apprécie au premier jour de l'absence.",
    'L3141-5':
      "Sont considérées comme périodes de travail effectif pour la détermination de la durée du congé : […]\n5° Les périodes pendant lesquelles l'exécution du contrat de travail est suspendue pour cause d'accident du travail ou de maladie professionnelle ; […]\n7° Les périodes pendant lesquelles l'exécution du contrat de travail est suspendue pour cause d'arrêt de travail lié à un accident ou une maladie n'ayant pas un caractère professionnel ; […]",
    'L3141-5-1':
      "Par dérogation au premier alinéa de l'article L. 3141-3, la durée du congé auquel le salarié a droit au titre des périodes mentionnées au 7° de l'article L. 3141-5 est de deux jours ouvrables par mois, dans la limite d'une attribution, à ce titre, de vingt-quatre jours ouvrables par période de référence mentionnée à l'article L. 3141-10.",
    'L3141-19-1':
      "Lorsqu'un salarié est dans l'impossibilité, pour cause de maladie ou d'accident, de prendre au cours de la période de prise de congés tout ou partie des congés qu'il a acquis, il bénéficie d'une période de report de quinze mois afin de pouvoir les utiliser.\n\nCette période débute à la date à laquelle le salarié reçoit, après sa reprise du travail, les informations prévues à l'article L. 3141-19-3.",
  },
};
