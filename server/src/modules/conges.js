// Contenu tiré du Code du travail, partie 3, livre Ier (LEGITEXT000006072050).
export default {
  id: 'conges',
  title: 'Les jours de congés',
  summary:
    "Combien de congés payés on acquiert, quand et comment on les prend, ce qu'ils rapportent, et les congés pour événements familiaux.",
  calculator: 'conges',
  sections: [
    {
      title: 'Acquisition des congés payés',
      facts: [
        { value: '2,5 jours', label: 'ouvrables par mois de travail effectif', ref: 'L3141-3' },
        { value: '30 jours', label: 'ouvrables au plus par an (5 semaines)', ref: 'L3141-3' },
        { value: '2 jours', label: "par mois d'arrêt maladie non professionnel (max. 24)", ref: 'L3141-5-1' },
        { value: '1er juin', label: 'début de la période de référence (sans accord)', ref: 'R3141-4' },
      ],
      points: [
        {
          text: "Tout salarié a droit chaque année à un congé payé par l'employeur, de 2,5 jours ouvrables par mois de travail effectif, dans la limite de 30 jours ouvrables.",
          refs: ['L3141-1', 'L3141-3'],
        },
        {
          text: "Quatre semaines ou vingt-quatre jours de travail valent un mois. Un résultat non entier est arrondi au jour supérieur.",
          refs: ['L3141-4', 'L3141-7'],
        },
        {
          text: "Comptent comme du travail effectif : les congés payés, les congés maternité, paternité et adoption, les repos compensateurs, les jours de repos (RTT), les arrêts pour accident du travail ou maladie professionnelle, et les arrêts maladie non professionnels.",
          refs: ['L3141-5'],
        },
        {
          text: "Pendant un arrêt maladie non professionnel, on acquiert 2 jours ouvrables par mois au lieu de 2,5, dans la limite de 24 jours par période de référence.",
          refs: ['L3141-5-1'],
        },
        {
          text: "Sans accord, la période de référence commence le 1er juin, ou le 1er avril dans les professions affiliées à une caisse de congés. Un accord peut changer cette date, ou majorer les congés selon l'âge, l'ancienneté ou le handicap.",
          refs: ['R3141-4', 'L3141-10'],
        },
      ],
    },
    {
      title: 'Prise des congés',
      facts: [
        { value: '1er mai – 31 oct.', label: 'période incluse dans tous les cas', ref: 'L3141-13' },
        { value: '24 jours', label: 'au plus en une seule fois', ref: 'L3141-17' },
        { value: '12 jours', label: 'continus au moins pour le congé principal', ref: 'L3141-19' },
      ],
      points: [
        {
          text: "Les congés peuvent être pris dès l'embauche. La période de prise comprend toujours la période du 1er mai au 31 octobre.",
          refs: ['L3141-12', 'L3141-13'],
        },
        {
          text: "Sans accord, l'employeur fixe la période et l'ordre des départs après avis du CSE, en tenant compte notamment de la situation de famille et de l'ancienneté. Sauf circonstances exceptionnelles, il ne peut pas modifier les dates moins d'un mois avant le départ.",
          refs: ['L3141-15', 'L3141-16'],
        },
        {
          text: "On ne peut pas prendre plus de 24 jours ouvrables d'un coup, sauf contraintes géographiques ou personne handicapée ou âgée dépendante au foyer. Un congé de 12 jours ou moins doit être continu.",
          refs: ['L3141-17', 'L3141-18'],
        },
        {
          text: "Au-delà de 12 jours, le congé principal peut être fractionné avec l'accord du salarié, mais une fraction d'au moins 12 jours ouvrables continus est obligatoire.",
          refs: ['L3141-19'],
        },
      ],
    },
    {
      title: 'Jours de fractionnement',
      points: [
        {
          text: "Sans accord, si des jours du congé principal sont pris hors de la période du 1er mai au 31 octobre, le salarié reçoit 2 jours supplémentaires pour 6 jours ou plus pris hors période, et 1 jour pour 3 à 5 jours. La 5e semaine n'entre pas dans le calcul. Le salarié peut renoncer individuellement à ces jours.",
          refs: ['L3141-23'],
        },
      ],
    },
    {
      title: 'Maladie et report',
      points: [
        {
          text: "Un salarié qui n'a pas pu prendre ses congés à cause d'une maladie ou d'un accident dispose de 15 mois pour les prendre.",
          refs: ['L3141-19-1'],
        },
        {
          text: "Dans le mois qui suit son retour, l'employeur lui indique le nombre de jours dont il dispose et la date limite pour les prendre, par exemple sur le bulletin de paie. Les 15 mois commencent à cette date.",
          refs: ['L3141-19-3', 'L3141-19-1'],
        },
      ],
    },
    {
      title: 'Indemnité de congés',
      facts: [{ value: '1/10e', label: 'de la rémunération brute de la période de référence', ref: 'L3141-24' }],
      points: [
        {
          text: "L'indemnité de congés vaut le dixième de la rémunération brute totale perçue pendant la période de référence. Elle ne peut pas être inférieure au salaire que le salarié aurait touché s'il avait travaillé. On retient la plus favorable des deux méthodes.",
          refs: ['L3141-24'],
        },
        {
          text: "Les périodes d'arrêt maladie non professionnel sont prises en compte à 80 % de la rémunération correspondante dans ce calcul.",
          refs: ['L3141-24'],
        },
        {
          text: "Si le contrat est rompu avant que tous les congés aient été pris, le salarié reçoit une indemnité compensatrice, quelle que soit la cause de la rupture.",
          refs: ['L3141-28'],
        },
      ],
    },
    {
      title: 'Congés pour événements familiaux (minimums)',
      facts: [
        { value: '4 jours', label: 'mariage ou PACS du salarié', ref: 'L3142-4' },
        { value: '1 jour', label: "mariage d'un enfant", ref: 'L3142-4' },
        { value: '3 jours', label: 'naissance ou arrivée d\'un enfant adopté', ref: 'L3142-4' },
        { value: '12 / 14 jours', label: "décès d'un enfant", ref: 'L3142-4' },
        { value: '3 jours', label: "décès du conjoint, d'un parent, beau-parent, frère ou sœur", ref: 'L3142-4' },
        { value: '10 jours', label: "annonce d'un handicap, d'une maladie chronique ou d'un cancer chez un enfant", ref: 'L3142-4' },
      ],
      points: [
        {
          text: "Ces durées sont des minimums en jours ouvrables. Un accord collectif peut prévoir plus.",
          refs: ['L3142-4'],
        },
      ],
    },
  ],
  faq: [
    {
      kind: 'difference',
      question: 'Combien de jours de congés payés ai-je par an ?',
      answer:
        "Code du travail : 2,5 jours ouvrables par mois de travail effectif, soit 30 jours ouvrables pour une année complète. Un accord peut majorer ce nombre selon l'âge, l'ancienneté ou le handicap.\nConvention Syntec : 25 jours ouvrés pour un an de présence, qu'elle présente comme l'équivalent de 30 jours ouvrables, et au prorata pour une année incomplète. Elle ajoute des congés d'ancienneté : 1 jour ouvré après 5 ans, 2 après 10 ans, 3 après 15 ans et 4 après 20 ans, appréciés au début de la période de prise, le 1er mai sauf autre date.\nLa convention renvoie aussi aux jours supplémentaires pour enfant à charge prévus par le Code.",
      refs: ['L3141-3', 'L3141-10', 'syntec-t5-5-1', 'L3141-8'],
    },
    {
      question: 'Jours ouvrables, jours ouvrés : quelle différence ?',
      answer:
        "Le Code du travail compte les congés payés et les congés pour événements familiaux en jours ouvrables. La convention Syntec compte en jours ouvrés, qu'elle définit comme les lundis, mardis, mercredis, jeudis et vendredis non fériés et non chômés. Elle fait correspondre 25 jours ouvrés à 30 jours ouvrables.",
      refs: ['L3141-3', 'L3142-4', 'syntec-t5-5-1'],
    },
    {
      kind: 'difference',
      question: "Puis-je poser des congés dès mon embauche, ou plus de jours que ceux que j'ai acquis ?",
      answer:
        "Dès l'embauche, oui : le Code et la convention Syntec le disent tous les deux, en tenant compte de la période de prise, de l'ordre des départs et des règles de fractionnement de l'entreprise.\nPlus de jours que ceux acquis : le Code ne le prévoit pas. La convention Syntec permet un congé plus long que les jours acquis, dans la limite des congés payés légaux, la partie en trop n'étant pas payée. L'employeur ne peut pas imposer un congé non rémunéré.",
      refs: ['L3141-12', 'syntec-t5-5-1', 'syntec-t5-5-2'],
    },
    {
      kind: 'difference',
      question: "Mon employeur peut-il changer mes dates de congés, ou me rappeler pendant mes congés ?",
      answer:
        "Code du travail : sauf circonstances exceptionnelles, l'employeur ne peut pas modifier l'ordre et les dates de départ moins d'un mois avant le départ prévu.\nConvention Syntec : toute modification demandée moins de deux mois avant le départ nécessite l'accord des deux parties, sauf circonstances exceptionnelles. Si l'employeur en prend l'initiative, il rembourse tous les frais occasionnés, sur justificatifs. Un salarié rappelé pendant ses congés a droit à 2 jours de congés payés en plus et au remboursement de ses frais.",
      refs: ['L3141-16', 'syntec-t5-5-4', 'syntec-t5-5-1'],
    },
    {
      kind: 'difference',
      question: "Qui décide de l'ordre des départs ? Mon entreprise peut-elle fermer l'été ?",
      answer:
        "Code du travail : sans accord, l'employeur fixe la période de prise et l'ordre des départs après avis du CSE, en tenant compte notamment de la situation de famille, de l'ancienneté et d'une activité chez un autre employeur. Les conjoints et partenaires de PACS qui travaillent dans la même entreprise ont droit à un congé simultané.\nConvention Syntec : après consultation du CSE, l'employeur choisit entre la fermeture totale de l'entreprise et les congés par roulement. Une fermeture entre le 1er mai et le 31 octobre est annoncée au plus tard le 1er mars, une fermeture en dehors de cette période au moins deux mois avant. Par roulement, les dates sont fixées après consultation des salariés, et la liste des départs est communiquée deux mois avant. Dans la mesure du possible, les parents d'enfants scolarisés sont prioritaires pour les vacances scolaires.",
      refs: ['L3141-16', 'L3141-14', 'syntec-t5-5-4'],
    },
    {
      kind: 'difference',
      question: "Ai-je droit à des jours de fractionnement ?",
      answer:
        "Oui, si une partie du congé principal est prise en dehors de la période du 1er mai au 31 octobre, la 5e semaine n'étant pas comptée.\nCode du travail, sans accord : 2 jours ouvrables en plus pour 6 jours ou plus pris hors période, 1 jour pour 3 à 5 jours. On peut y déroger avec l'accord individuel du salarié.\nConvention Syntec, en jours ouvrés : 2 jours ouvrés en plus pour 5 jours ouvrés ou plus pris hors période, 1 jour pour 3 ou 4 jours. Un accord d'entreprise peut adapter ou supprimer ce droit. Sans un tel accord, la renonciation du salarié doit être un accord individuel écrit.",
      refs: ['L3141-23', 'syntec-t5-5-1'],
    },
    {
      question: "Je n'ai pas pu prendre mes congés à cause d'un arrêt maladie : sont-ils perdus ?",
      answer:
        "Non. Code du travail : le salarié a 15 mois pour les prendre. Ce délai commence quand l'employeur, dans le mois qui suit la reprise, lui indique le nombre de jours dont il dispose et la date limite pour les prendre.\nConvention Syntec : les congés non pris parce que le salarié était absent à la date de départ prévue, notamment pour maladie, ne sont pas perdus. L'employeur doit lui accorder une nouvelle période de congés, et le salarié a droit à la prise effective de ses congés à son retour. En cas de rupture du contrat, il reçoit l'indemnité compensatrice.",
      refs: ['L3141-19-1', 'L3141-19-3', 'syntec-t5-5-5'],
    },
    {
      kind: 'contradiction',
      question: "Est-ce que j'acquiers des congés pendant un arrêt maladie ou un accident du travail ?",
      answer:
        "Code du travail : oui. Un arrêt pour accident du travail ou maladie professionnelle compte comme du travail effectif, sans limite de durée dans l'article. Un arrêt maladie non professionnel donne 2 jours ouvrables par mois, dans la limite de 24 jours par période de référence.\nConvention Syntec : elle compte comme travail effectif les arrêts pour accident du travail ou maladie professionnelle dans la limite d'un an ininterrompu, et les arrêts maladie pendant lesquels l'employeur maintient le salaire selon la convention, sans dire combien de jours ils ouvrent.\nLa limite d'un an de la convention ne figure plus dans l'article L. 3141-5. La convention s'applique elle-même « sous réserve du respect des dispositions de l'article L. 3141-5 ».",
      refs: ['L3141-5', 'L3141-5-1', 'syntec-t5-5-5'],
    },
    {
      kind: 'difference',
      question: "Comment est calculée mon indemnité de congés ? Y a-t-il une prime de vacances ?",
      answer:
        "Le Code et la convention Syntec disent la même chose pour l'indemnité : le dixième de la rémunération perçue pendant la période de référence, sans pouvoir être inférieure au salaire que le salarié aurait touché en travaillant. Pour le Code, les arrêts maladie non professionnels comptent à 80 % de la rémunération correspondante dans ce calcul.\nPrime de vacances : le Code n'en prévoit pas. La convention Syntec oblige l'employeur à y consacrer chaque année au moins 10 % de la masse globale des indemnités de congés payés. La répartition est libre : égalitaire, au prorata du salaire, ou par une majoration de 10 % de l'indemnité de chacun. Une autre prime peut en tenir lieu si elle atteint ces 10 % et qu'une partie est versée entre le 1er mai et le 31 octobre, mais pas un 13e mois ni une prime d'objectifs.",
      refs: ['L3141-24', 'syntec-t5-5-6', 'syntec-t7-7-3'],
    },
    {
      kind: 'contradiction',
      question: "Combien de jours pour un mariage, une naissance ou un décès ?",
      answer:
        "Le Code fixe des minimums en jours ouvrables ; la convention Syntec compte surtout en jours ouvrés, sans perte de salaire.\nMariage ou PACS : 4 jours dans les deux textes. Mariage d'un enfant : 1 jour. Naissance ou adoption : 3 jours.\nDécès d'un enfant : 12 jours, ou 14 jours si l'enfant avait moins de 25 ans ou était lui-même parent, dans les deux textes. S'y ajoute un congé de deuil de 8 jours, à prendre dans l'année, pour un enfant de moins de 25 ans.\nDécès du conjoint, du partenaire de PACS, du concubin, d'un parent, d'un beau-parent, d'un frère ou d'une sœur : 3 jours. Syntec ajoute 2 jours pour les autres ascendants, comme les grands-parents.\nAnnonce d'un handicap, d'une maladie chronique ou d'un cancer chez un enfant : le Code fixe au moins 10 jours ouvrables, la convention Syntec 5 jours ouvrables. L'article L. 3142-4 précise que la durée fixée par un accord ne peut pas être inférieure à son minimum.\nEnfant malade : 3 jours par an non payés, ou 5 jours si l'enfant a moins d'un an ou si le salarié a la charge de trois enfants de moins de 16 ans, dans les deux textes.",
      refs: ['L3142-4', 'L3142-1-1', 'L1225-61', 'syntec-t5-5-7'],
    },
    {
      question: "Jusqu'à quand puis-je prendre mes congés ?",
      answer:
        "Sans accord, le Code fait commencer la période d'acquisition le 1er juin. La période de prise comprend toujours le 1er mai au 31 octobre.\nConvention Syntec : les congés s'acquièrent du 1er juin au 31 mai. La période de prise commence le 1er mai, sauf autre date, et dure 13 mois au plus. Tout report au-delà nécessite une demande écrite de l'employeur.\nLes congés non pris à cause d'une maladie suivent des règles de report propres (voir plus haut).",
      refs: ['R3141-4', 'L3141-13', 'syntec-t5-5-3'],
    },
  ],
  situations: [
    {
      id: 'cdi-acquisition',
      component: 'conges-acquisition',
      title: 'Salarié en CDI : les congés acquis au fil des mois',
      summary:
        "Un salarié embauché en CDI, à temps plein, sans absence. Choisissez sa date d'embauche, puis faites avancer le temps pour voir ses congés s'acquérir mois après mois, période de référence par période de référence.",
      points: [
        {
          text: "Le salarié acquiert 2,5 jours ouvrables par mois de travail effectif, dans la limite de 30 jours ouvrables. Un résultat non entier est arrondi au jour supérieur.",
          refs: ['L3141-3', 'L3141-7'],
        },
        {
          text: "La période d'acquisition va du 1er juin au 31 mai, dans le Code à défaut d'accord comme dans la convention Syntec. Un salarié embauché en cours de période acquiert des congés au prorata de son temps de présence.",
          refs: ['R3141-4', 'syntec-t5-5-3', 'syntec-t5-5-1'],
        },
        {
          kind: 'difference',
          text: "Unité de décompte. Code : 2,5 jours ouvrables par mois, 30 par an. Convention Syntec : 25 jours ouvrés par an, au prorata pour une année incomplète, présentés comme l'équivalent de 30 jours ouvrables. La situation affiche les deux décomptes.",
          refs: ['L3141-3', 'syntec-t5-5-1'],
        },
        {
          text: "Les congés peuvent être pris dès l'embauche, sans attendre la fin de la période d'acquisition.",
          refs: ['L3141-12', 'syntec-t5-5-1'],
        },
        {
          kind: 'difference',
          text: "Période de prise. Code : elle comprend toujours le 1er mai – 31 octobre, ses bornes sont fixées par accord ou par l'employeur. Convention Syntec : elle démarre le 1er mai, sauf autre date, et dure 13 mois au plus ; un report au-delà suppose une demande écrite de l'employeur. La situation affiche la date limite qui en résulte selon la convention.",
          refs: ['L3141-13', 'L3141-15', 'syntec-t5-5-3'],
        },
        {
          kind: 'difference',
          text: "Congés d'ancienneté. Le Code permet à un accord de majorer les congés selon l'ancienneté sans en fixer. La convention Syntec accorde 1 jour ouvré après 5 ans, 2 après 10 ans, 3 après 15 ans et 4 après 20 ans, l'ancienneté s'appréciant au 1er mai.",
          refs: ['L3141-10', 'syntec-t5-5-1'],
        },
        {
          text: "Si le contrat est rompu, les jours acquis et non pris sont payés sous forme d'indemnité compensatrice, quelle que soit la cause de la rupture.",
          refs: ['L3141-28'],
        },
      ],
    },
    {
      id: 'essai-sans-solde',
      component: 'conges-essai-sans-solde',
      title: "Partir en congé pendant la période d'essai, sans assez de jours acquis",
      summary:
        "Un salarié embauché en CDI part en congé pendant sa période d'essai, pour plus de jours qu'il n'en a acquis. Une partie du congé est payée avec ses congés acquis, le reste ne l'est pas. Réglez les dates pour voir le partage et ses conséquences.",
      points: [
        {
          text: "Durée de la période d'essai d'un CDI. Code : 2 mois au plus pour les ouvriers et employés, 3 mois pour les agents de maîtrise et techniciens, 4 mois pour les cadres. Convention Syntec : 2 mois pour les ETAM des coefficients 240 à 250, 3 mois pour les coefficients 275 à 500, 4 mois pour les ingénieurs et cadres. La période d'essai doit être prévue par écrit.",
          refs: ['L1221-19', 'L1221-23', 'syntec-t3-3-4'],
        },
        {
          text: "Renouvellement. Code : une fois, si un accord de branche étendu le prévoit, sans dépasser 4, 6 ou 8 mois au total. Convention Syntec : une fois, pour la même durée au plus, à titre exceptionnel, par accord écrit des deux parties.",
          refs: ['L1221-21', 'syntec-t3-3-4'],
        },
        {
          text: "Ni le Code ni la convention Syntec ne disent si une absence pendant la période d'essai la prolonge. La situation affiche la date de fin prévue au contrat, sans la décaler.",
          refs: ['L1221-19', 'syntec-t3-3-4'],
        },
        {
          text: "Le salarié peut poser des congés dès l'embauche, mais seulement les jours déjà acquis : 2,5 jours ouvrables par mois de travail selon le Code, 25 jours ouvrés par an au prorata selon la convention Syntec.",
          refs: ['L3141-12', 'L3141-3', 'syntec-t5-5-1'],
        },
        {
          kind: 'difference',
          text: "Congé plus long que les jours acquis. Code : il ne prévoit pas de congé anticipé au-delà des jours acquis. Convention Syntec : un congé supérieur aux jours acquis peut être pris dans la limite des congés payés légaux, la partie en trop n'étant pas payée ; l'employeur ne peut pas imposer un congé non rémunéré.",
          refs: ['L3141-12', 'syntec-t5-5-2'],
        },
        {
          text: "La convention Syntec prévoit aussi un congé sans solde, que l'employeur peut accorder à la demande du salarié, avec une notification écrite préalable de ses modalités. Il suspend le contrat de travail ; à son terme, le salarié retrouve ses droits acquis.",
          refs: ['syntec-t5-5-9'],
        },
        {
          text: "Les jours non payés ne sont pas du travail effectif : ils ne figurent ni dans la liste du Code ni dans celle de la convention. Ils n'ouvrent donc pas de congés, et le salarié acquiert moins de jours sur la période de référence. Les jours de congés payés, eux, comptent comme du travail effectif.",
          refs: ['L3141-5', 'syntec-t5-5-5'],
        },
        {
          text: "Si la période d'essai est rompue, les congés acquis et non pris sont payés en indemnité compensatrice, quelle que soit la partie qui rompt.",
          refs: ['L3141-28'],
        },
      ],
    },
  ],
  articles: {
    'L1221-19':
      "Le contrat de travail à durée indéterminée peut comporter une période d'essai dont la durée maximale est :\n1° Pour les ouvriers et les employés, de deux mois ;\n2° Pour les agents de maîtrise et les techniciens, de trois mois ;\n3° Pour les cadres, de quatre mois.",
    'L1221-21':
      "La période d'essai peut être renouvelée une fois si un accord de branche étendu le prévoit. Cet accord fixe les conditions et les durées de renouvellement.\n\nLa durée de la période d'essai, renouvellement compris, ne peut pas dépasser :\n1° Quatre mois pour les ouvriers et employés ;\n2° Six mois pour les agents de maîtrise et techniciens ;\n3° Huit mois pour les cadres.",
    'L1221-23':
      "La période d'essai et la possibilité de la renouveler ne se présument pas. Elles sont expressément stipulées dans la lettre d'engagement ou le contrat de travail.",
    'L3141-1': "Tout salarié a droit chaque année à un congé payé à la charge de l'employeur.",
    'L3141-3':
      "Le salarié a droit à un congé de deux jours et demi ouvrables par mois de travail effectif chez le même employeur.\n\nLa durée totale du congé exigible ne peut excéder trente jours ouvrables.",
    'L3141-4':
      'Sont assimilées à un mois de travail effectif pour la détermination de la durée du congé les périodes équivalentes à quatre semaines ou vingt-quatre jours de travail.',
    'L3141-5':
      "Sont considérées comme périodes de travail effectif pour la détermination de la durée du congé :\n1° Les périodes de congé payé ;\n2° Les périodes de congé de maternité, de paternité et d'accueil de l'enfant et d'adoption ;\n3° Les contreparties obligatoires sous forme de repos prévues aux articles L. 3121-30, L. 3121-33 et L. 3121-38 ;\n4° Les jours de repos accordés au titre de l'accord collectif conclu en application de l'article L. 3121-44 ;\n5° Les périodes pendant lesquelles l'exécution du contrat de travail est suspendue pour cause d'accident du travail ou de maladie professionnelle ;\n6° Les périodes pendant lesquelles un salarié se trouve maintenu ou rappelé au service national à un titre quelconque ;\n7° Les périodes pendant lesquelles l'exécution du contrat de travail est suspendue pour cause d'arrêt de travail lié à un accident ou une maladie n'ayant pas un caractère professionnel ;\n8° Les périodes, dans les limites fixées au dernier alinéa de l'article L. 3142-88, pendant lesquelles l'exécution du contrat de travail est suspendue pour cause d'exercice d'un mandat électif local dans les conditions prévues aux articles L. 3142-83 à L. 3142-87.",
    'L3141-5-1':
      "Par dérogation au premier alinéa de l'article L. 3141-3, la durée du congé auquel le salarié a droit au titre des périodes mentionnées au 7° de l'article L. 3141-5 est de deux jours ouvrables par mois, dans la limite d'une attribution, à ce titre, de vingt-quatre jours ouvrables par période de référence mentionnée à l'article L. 3141-10.",
    'L3141-7':
      "Lorsque le nombre de jours ouvrables calculé conformément aux articles L. 3141-3 et L. 3141-6 n'est pas un nombre entier, la durée du congé est portée au nombre entier immédiatement supérieur.",
    'L3141-10':
      "Sous réserve de modalités particulières fixées en application de l'article L. 3141-32, un accord d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche peut :\n1° Fixer le début de la période de référence pour l'acquisition des congés ;\n2° Majorer la durée du congé en raison de l'âge, de l'ancienneté ou du handicap.",
    'R3141-4':
      "A défaut d'accord prévu à l'article L. 3141-10, le point de départ de la période prise en compte pour le calcul du droit au congé est fixé au 1er juin de chaque année.\n\nToutefois, dans les professions où en application de l'article L. 3141-32 l'employeur est tenu de s'affilier à une caisse de congé, le point de départ de l'année de référence est fixé au 1er avril.",
    'L3141-12':
      "Les congés peuvent être pris dès l'embauche, sans préjudice des règles de détermination de la période de prise des congés et de l'ordre des départs et des règles de fractionnement du congé fixées dans les conditions prévues à la présente section.",
    'L3141-13':
      'Les congés sont pris dans une période qui comprend dans tous les cas la période du 1er mai au 31 octobre de chaque année.',
    'L3141-15':
      "Un accord d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche fixe :\n1° La période de prise des congés ;\n2° L'ordre des départs pendant cette période ;\n3° Les délais que doit respecter l'employeur s'il entend modifier l'ordre et les dates de départs.",
    'L3141-16':
      "A défaut de stipulation dans la convention ou l'accord conclus en application de l'article L. 3141-15, l'employeur :\n1° Définit après avis, le cas échéant, du comité social et économique :\na) La période de prise des congés ;\nb) L'ordre des départs, en tenant compte des critères suivants :\n-la situation de famille des bénéficiaires, notamment les possibilités de congé, dans le secteur privé ou la fonction publique, du conjoint ou du partenaire lié par un pacte civil de solidarité, ainsi que la présence au sein du foyer d'un enfant ou d'un adulte handicapé ou d'une personne âgée en perte d'autonomie ;\n-la durée de leurs services chez l'employeur ;\n-leur activité chez un ou plusieurs autres employeurs ;\n2° Ne peut, sauf en cas de circonstances exceptionnelles, modifier l'ordre et les dates de départ moins d'un mois avant la date de départ prévue.",
    'L3141-17':
      "La durée des congés pouvant être pris en une seule fois ne peut excéder vingt-quatre jours ouvrables. Il peut être dérogé individuellement à cette limite pour les salariés qui justifient de contraintes géographiques particulières ou de la présence au sein du foyer d'un enfant ou d'un adulte handicapé ou d'une personne âgée en perte d'autonomie.",
    'L3141-18': 'Lorsque le congé ne dépasse pas douze jours ouvrables, il doit être continu.',
    'L3141-19':
      "Lorsque le congé principal est d'une durée supérieure à douze jours ouvrables, il peut être fractionné avec l'accord du salarié. Cet accord n'est pas nécessaire lorsque le congé a lieu pendant la période de fermeture de l'établissement.\n\nUne des fractions est au moins égale à douze jours ouvrables continus compris entre deux jours de repos hebdomadaire.",
    'L3141-19-1':
      "Lorsqu'un salarié est dans l'impossibilité, pour cause de maladie ou d'accident, de prendre au cours de la période de prise de congés tout ou partie des congés qu'il a acquis, il bénéficie d'une période de report de quinze mois afin de pouvoir les utiliser.\n\nCette période débute à la date à laquelle le salarié reçoit, après sa reprise du travail, les informations prévues à l'article L. 3141-19-3.",
    'L3141-19-3':
      "Au terme d'une période d'arrêt de travail pour cause de maladie ou d'accident, l'employeur porte à la connaissance du salarié, dans le mois qui suit la reprise du travail, les informations suivantes, par tout moyen conférant date certaine à leur réception, notamment au moyen du bulletin de paie :\n1° Le nombre de jours de congé dont il dispose ;\n2° La date jusqu'à laquelle ces jours de congé peuvent être pris.",
    'L3141-23':
      "A défaut de stipulation dans la convention ou l'accord conclu en application de l'article L. 3141-22 :\n1° La fraction continue d'au moins douze jours ouvrables est attribuée pendant la période du 1er mai au 31 octobre de chaque année ;\n2° Le fractionnement des congés au delà du douzième jour est effectué dans les conditions suivantes :\na) Les jours restant dus en application du second alinéa de l'article L. 3141-19 peuvent être accordés en une ou plusieurs fois en dehors de la période du 1er mai au 31 octobre de chaque année ;\nb) Deux jours ouvrables de congé supplémentaire sont attribués lorsque le nombre de jours de congé pris en dehors de cette période est au moins égal à six et un seul lorsque ce nombre est compris entre trois et cinq jours. Les jours de congé principal dus au delà de vingt-quatre jours ouvrables ne sont pas pris en compte pour l'ouverture du droit à ce supplément.\n\nIl peut être dérogé au présent article après accord individuel du salarié.",
    'L3141-24':
      "I.-Le congé annuel prévu à l'article L. 3141-3 ouvre droit à une indemnité égale au dixième de la rémunération brute totale perçue par le salarié au cours de la période de référence.\n\nPour la détermination de la rémunération brute totale, il est tenu compte :\n1° De l'indemnité de congé de l'année précédente ;\n2° Des indemnités afférentes à la contrepartie obligatoire sous forme de repos prévues aux articles L. 3121-30, L. 3121-33 et L. 3121-38 ;\n3° Des périodes assimilées à un temps de travail par l'article L. 3141-4 et par les 1° à 6° de l'article L. 3141-5 qui sont considérées comme ayant donné lieu à rémunération en fonction de l'horaire de travail de l'établissement ;\n4° Des périodes assimilées à un temps de travail par le 7° du même article L. 3141-5 qui sont considérées comme ayant donné lieu à rémunération en fonction de l'horaire de travail de l'établissement, dans la limite d'une prise en compte à 80 % de la rémunération associée à ces périodes.\n\nLorsque la durée du congé est différente de celle prévue à l'article L. 3141-3, l'indemnité est calculée selon les règles fixées au présent I et proportionnellement à la durée du congé effectivement dû.\n\nII.-Toutefois, l'indemnité prévue au I du présent article ne peut être inférieure au montant de la rémunération qui aurait été perçue pendant la période de congé si le salarié avait continué à travailler.\n\nCette rémunération, sous réserve du respect des dispositions légales, est calculée en fonction :\n1° Du salaire gagné dû pour la période précédant le congé ;\n2° De la durée du travail effectif de l'établissement.\n\nIII.-Un arrêté du ministre chargé du travail détermine les modalités d'application du présent article dans les professions mentionnées à l'article L. 3141-32.",
    'L3141-28':
      "Lorsque le contrat de travail est rompu avant que le salarié ait pu bénéficier de la totalité du congé auquel il avait droit, il reçoit, pour la fraction de congé dont il n'a pas bénéficié, une indemnité compensatrice de congé déterminée d'après les articles L. 3141-24 à L. 3141-27.\n\nL'indemnité est due que cette rupture résulte du fait du salarié ou du fait de l'employeur.\n\nCette indemnité est également due aux ayants droit du salarié dont le décès survient avant qu'il ait pris son congé annuel payé. L'indemnité est versée à ceux des ayants droit qui auraient qualité pour obtenir le paiement des salaires arriérés.",
    'L3142-4':
      "Pour mettre en œuvre le droit à congé du salarié défini à l'article L. 3142-1, une convention ou un accord collectif d'entreprise ou, à défaut, une convention ou un accord de branche détermine la durée de chacun des congés mentionnés au même article L. 3142-1 qui ne peut être inférieure à :\n1° Quatre jours pour son mariage ou pour la conclusion d'un pacte civil de solidarité ;\n2° Un jour pour le mariage d'un enfant ;\n3° Trois jours, pour chaque naissance. Cette période de congés commence à courir, au choix du salarié, le jour de la naissance de l'enfant ou le premier jour ouvrable qui suit ;\n3° bis Trois jours pour l'arrivée d'un enfant placé en vue de son adoption ;\n4° Douze jours pour le décès d'un enfant ou quatorze jours lorsque l'enfant est âgé de moins de vingt-cinq ans et quel que soit son âge si l'enfant décédé était lui-même parent ou en cas de décès d'une personne âgée de moins de vingt-cinq ans à sa charge effective et permanente ;\n5° Trois jours pour le décès du conjoint, du partenaire lié par un pacte civil de solidarité, du concubin, du père, de la mère, du beau-père, de la belle-mère, d'un frère ou d'une sœur ;\n6° Dix jours pour l'annonce de la survenue d'un handicap, d'une pathologie chronique nécessitant un apprentissage thérapeutique ou d'un cancer chez un enfant.\n\nLes jours de congés mentionnés au présent article sont des jours ouvrables.",
    'L3141-8':
      "Les salariés de moins de vingt et un ans au 30 avril de l'année précédente bénéficient de deux jours de congé supplémentaires par enfant à charge. Ce congé est réduit à un jour si le congé légal n'excède pas six jours.\n\nLes salariés âgés de vingt et un ans au moins à la date précitée bénéficient également de deux jours de congé supplémentaires par enfant à charge, sans que le cumul du nombre des jours de congé supplémentaires et des jours de congé annuel puisse excéder la durée maximale du congé annuel prévu à l'article L. 3141-3.\n\nEst réputé enfant à charge l'enfant qui vit au foyer et est âgé de moins de quinze ans au 30 avril de l'année en cours et tout enfant sans condition d'âge dès lors qu'il vit au foyer et qu'il est en situation de handicap.",
    'L3141-14':
      "Les conjoints et les partenaires liés par un pacte civil de solidarité travaillant dans une même entreprise ont droit à un congé simultané.",
    'L3142-1-1':
      "Sans préjudice du 4° de l'article L. 3142-1, en cas de décès de son enfant âgé de moins de vingt-cinq ans ou d'une personne âgée de moins de vingt-cinq ans à sa charge effective et permanente, le salarié a droit, sur justification, à un congé de deuil de huit jours qui peuvent être fractionnés dans des conditions prévues par décret. Le salarié informe l'employeur vingt-quatre heures au moins avant le début de chaque période d'absence.\n\nLe congé de deuil peut être pris dans un délai d'un an à compter du décès de l'enfant.",
    'L1225-61':
      "Le salarié bénéficie d'un congé non rémunéré en cas de maladie ou d'accident, constatés par certificat médical, d'un enfant de moins de seize ans dont il assume la charge au sens de l'article L. 513-1 du code de la sécurité sociale.\n\nLa durée de ce congé est au maximum de trois jours par an. Elle est portée à cinq jours si l'enfant est âgé de moins d'un an ou si le salarié assume la charge de trois enfants ou plus âgés de moins de seize ans.",
  },
};
