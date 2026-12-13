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
  faq: [
    {
      kind: 'difference',
      question: "Combien de jours de carence en cas d'arrêt maladie ?",
      answer:
        "Il s'agit ici du complément de salaire versé par l'employeur ; la carence des indemnités journalières de la Sécurité sociale relève du Code de la sécurité sociale.\nCode du travail : 7 jours de carence pour une maladie ou un accident non professionnel, et pour un accident de trajet. Aucune carence pour un accident du travail ou une maladie professionnelle. Le délai s'applique à chaque arrêt.\nConvention Syntec : l'allocation maladie est due dès le premier jour d'absence constatée par certificat médical, sans carence.",
      refs: ['D1226-3', 'syntec-t9-9-2'],
    },
    {
      kind: 'difference',
      question: 'Combien vais-je toucher pendant mon arrêt ?',
      answer:
        "Code du travail : 90 % de la rémunération brute pendant 30 jours, puis deux tiers pendant 30 jours. Chaque durée augmente de 10 jours par tranche entière de 5 ans d'ancienneté au-delà de la première année, sans dépasser 90 jours.\nConvention Syntec : pour les ETAM entre 1 et 5 ans d'ancienneté, 100 % du salaire brut pendant 30 jours puis 80 % pendant 60 jours ; au-delà de 5 ans, 100 % pendant 60 jours puis 80 % pendant 30 jours. Pour les ingénieurs et cadres, 100 % pendant 90 jours dès un an d'ancienneté. Le total ne peut pas dépasser le salaire net que le salarié aurait perçu en travaillant, primes et gratifications non comprises.\nLe Code déduit les indemnités journalières de la Sécurité sociale et la part des prestations de prévoyance financée par l'employeur. La convention Syntec parle de compléter les indemnités journalières et les prestations de prévoyance.",
      refs: ['D1226-1', 'D1226-2', 'D1226-5', 'syntec-t9-9-2'],
    },
    {
      kind: 'difference',
      question: "Faut-il de l'ancienneté pour être indemnisé par l'employeur ?",
      answer:
        "Code du travail : un an d'ancienneté, apprécié au premier jour de l'absence, quelle que soit la cause de l'arrêt.\nConvention Syntec : pour un accident du travail ou une maladie professionnelle, le droit est acquis dès le premier jour de présence dans l'entreprise. Pour les autres arrêts, il faut un an d'ancienneté. Si le salarié atteint une nouvelle tranche d'ancienneté pendant son arrêt, il reçoit l'allocation correspondante pour les jours restants.",
      refs: ['L1226-1', 'D1226-8', 'syntec-t9-9-2'],
    },
    {
      kind: 'difference',
      question: 'Dans quel délai dois-je prévenir mon employeur ?',
      answer:
        "Code du travail : pour avoir droit au complément de salaire, le salarié doit justifier son arrêt dans les 48 heures.\nConvention Syntec : il doit avertir son employeur du motif et de la durée probable de son absence dès que possible, et au plus tard dans les 24 heures, puis envoyer un certificat médical dans les 48 heures suivant le premier jour d'arrêt.",
      refs: ['L1226-1', 'syntec-t9-9-1'],
    },
    {
      question: 'Mon employeur peut-il faire contrôler mon arrêt ?',
      answer:
        "Oui. Le Code prévoit une contre-visite, dont un décret fixe les conditions. La convention Syntec précise que l'employeur qui verse un complément aux indemnités journalières peut faire effectuer une contre-visite par un médecin de son choix.\nEn Moselle, dans le Bas-Rhin et le Haut-Rhin, le Code prévoit un maintien de salaire propre à ces départements. L'employeur peut l'interrompre si la contre-visite conclut que l'arrêt n'est pas justifié, ou si le contrôle est impossible du fait du salarié.",
      refs: ['L1226-1', 'syntec-t9-9-1', 'L1226-23'],
    },
    {
      question: "J'ai eu plusieurs arrêts dans l'année : comment sont-ils comptés ?",
      answer:
        "Code du travail : les durées d'indemnisation s'apprécient sur 12 mois. Les jours déjà indemnisés lors des arrêts des 12 mois précédents sont déduits, et la carence de 7 jours s'applique à chaque nouvel arrêt non professionnel.\nConvention Syntec : le complément est garanti pour 90 jours d'absence au plus, consécutifs ou non, sur 12 mois consécutifs. Au-delà de 90 jours consécutifs d'absence, le relais est assuré par l'accord de branche sur la prévoyance du 27 mars 1997.",
      refs: ['D1226-4', 'D1226-3', 'syntec-t9-9-2'],
    },
    {
      question: "Mon arrêt maladie compte-t-il dans mon ancienneté ?",
      answer:
        "Selon la convention Syntec, oui pour les arrêts maladie ou accident de moins de 6 mois ininterrompus, quelle que soit l'ancienneté du salarié. Le congé maternité ou d'adoption compte aussi.",
      refs: ['syntec-t3-3-7'],
    },
    {
      question: 'Et pendant un congé maternité ou paternité ?',
      answer:
        "Ces congés ne relèvent pas du complément de salaire maladie prévu par le Code. La convention Syntec prévoit son propre maintien de salaire, sous condition d'un an d'ancienneté, ou dès que cette ancienneté est atteinte pendant le congé.\nMaternité : maintien intégral du salaire mensuel pendant le congé légal, sous déduction des indemnités de la Sécurité sociale et de la prévoyance.\nPaternité et accueil de l'enfant : complément jusqu'à 100 % du salaire de base, hors primes, dans la limite du plafond journalier de la Sécurité sociale, et sans dépasser le salaire net journalier.",
      refs: ['L1226-1', 'syntec-t9-parentalite'],
    },
    {
      question: 'Est-ce que je continue à acquérir des congés payés pendant mon arrêt ?',
      answer:
        "Oui. Un arrêt maladie non professionnel donne 2 jours ouvrables de congés par mois, dans la limite de 24 jours par période de référence. Un arrêt pour accident du travail ou maladie professionnelle compte comme du travail effectif. Le module « Les jours de congés » détaille ce que prévoit la convention Syntec, qui ne dit pas la même chose.",
      refs: ['L3141-5', 'L3141-5-1'],
    },
  ],
  situations: [
    {
      id: 'premier-anniversaire',
      component: 'arret-anciennete',
      title: "Un arrêt maladie qui commence peu avant le premier anniversaire d'embauche",
      summary:
        "Un salarié tombe malade alors qu'il n'a pas encore un an d'ancienneté, et passe ce cap pendant son arrêt. Réglez les dates et suivez, jour par jour, ce que l'employeur doit verser selon le Code et selon la convention Syntec.",
      points: [
        {
          text: "Code du travail : le complément de salaire de l'employeur suppose un an d'ancienneté, apprécié au premier jour de l'absence. Un salarié qui n'a pas un an ce jour-là n'a droit à rien pour tout l'arrêt, même s'il passe le cap pendant l'arrêt.",
          refs: ['L1226-1', 'D1226-8'],
        },
        {
          kind: 'difference',
          text: "Ancienneté atteinte pendant l'arrêt. Code : l'ancienneté s'apprécie au premier jour de l'absence. Convention Syntec : si le salarié atteint l'ancienneté requise pendant sa maladie, il reçoit l'allocation de sa nouvelle ancienneté à partir de ce moment, pour chacun des jours de maladie restant à courir.",
          refs: ['D1226-8', 'syntec-t9-9-2'],
        },
        {
          kind: 'difference',
          text: "Carence. Code : l'indemnisation ne commence qu'au-delà de 7 jours d'absence, sauf accident du travail ou maladie professionnelle. Convention Syntec : l'allocation est due dès le premier jour d'absence.",
          refs: ['D1226-3', 'syntec-t9-9-2'],
        },
        {
          kind: 'difference',
          text: "Accident du travail ou maladie professionnelle. Code : un an d'ancienneté est exigé quelle que soit l'origine de l'arrêt. Convention Syntec : le droit est acquis dès le premier jour de présence dans l'entreprise.",
          refs: ['L1226-1', 'syntec-t9-9-2'],
        },
        {
          kind: 'difference',
          text: "Montant et durée. Code : 90 % de la rémunération brute pendant 30 jours, puis deux tiers pendant 30 jours, chaque durée augmentant de 10 jours par tranche entière de 5 ans d'ancienneté au-delà de la première année, 90 jours au plus. Convention Syntec : ETAM de 1 à 5 ans, 30 jours à 100 % puis 60 jours à 80 % ; ETAM de plus de 5 ans, 60 jours à 100 % puis 30 jours à 80 % ; ingénieurs et cadres, 90 jours à 100 %.",
          refs: ['D1226-1', 'D1226-2', 'syntec-t9-9-2'],
        },
        {
          text: "Pour un accident du travail ou une maladie professionnelle survenu avant un an d'ancienneté, la convention ouvre le droit dès le premier jour de présence, mais ses barèmes ne visent que les salariés de plus d'un an. La situation applique alors le barème de la première tranche : 30 jours à 100 % puis 60 jours à 80 % pour un ETAM, 90 jours à 100 % pour un cadre.",
          refs: ['syntec-t9-9-2'],
        },
        {
          text: "La convention ne dit pas si, pour un salarié qui atteint son ancienneté pendant l'arrêt, les 30, 60 ou 90 jours se comptent depuis le début de l'arrêt ou depuis la date anniversaire. La situation les compte depuis le premier jour de l'arrêt.",
          refs: ['syntec-t9-9-2'],
        },
        {
          text: "Les montants affichés sont bruts, avant déduction des indemnités journalières de la Sécurité sociale et de la part de prévoyance financée par l'employeur. Selon la convention, le total ne peut pas dépasser le salaire net que le salarié aurait perçu en travaillant.",
          refs: ['D1226-5', 'syntec-t9-9-2'],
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
    'L1226-23':
      "Le salarié dont le contrat de travail est suspendu pour une cause personnelle indépendante de sa volonté et pour une durée relativement sans importance a droit au maintien de son salaire.\n\nToutefois, pendant la suspension du contrat, les indemnités versées par un régime d'assurances sociales obligatoire sont déduites du montant de la rémunération due par l'employeur.\n\nEn contrepartie du maintien du salaire versé au salarié en congé de maladie, l'employeur peut faire procéder à une contre-visite médicale dans les conditions prévues à l'avant-dernier alinéa de l'article L. 1226-1.\n\nLorsque la contre-visite médicale conclut à l'absence de justification de l'arrêt de travail ou lorsqu'il est impossible de procéder au contrôle pour un motif imputable au salarié, l'employeur peut interrompre le maintien du salaire.",
  },
};
