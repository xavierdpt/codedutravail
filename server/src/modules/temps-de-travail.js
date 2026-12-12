// Contenu tiré du Code du travail (LEGITEXT000006072050) et de la convention Syntec (sources/syntec.js).
export default {
  id: 'temps-de-travail',
  title: 'Le temps de travail',
  summary:
    "Ce qui compte comme du travail effectif, les durées maximales, les pauses et les repos obligatoires, avec les différences prévues par la convention Syntec.",
  sections: [
    {
      title: 'Travail effectif',
      points: [
        {
          text: "Le travail effectif est le temps pendant lequel le salarié est à la disposition de l'employeur et suit ses directives, sans pouvoir vaquer librement à des occupations personnelles.",
          refs: ['L3121-1'],
        },
        {
          text: "Les repas et les pauses ne comptent comme du travail effectif que si ces critères sont réunis.",
          refs: ['L3121-2'],
        },
        {
          text: "Le trajet domicile – lieu de travail n'est pas du travail effectif. S'il dépasse le temps normal de trajet, il donne droit à une contrepartie, en repos ou en argent.",
          refs: ['L3121-4'],
        },
      ],
    },
    {
      title: 'Durées de référence et maximales',
      facts: [
        { value: '35 h', label: 'durée légale par semaine', ref: 'L3121-27' },
        { value: '1 607 h', label: 'durée légale annuelle', ref: 'L3123-1' },
        { value: '10 h', label: 'maximum par jour (12 h par accord)', ref: 'L3121-18' },
        { value: '48 h', label: 'maximum sur une semaine', ref: 'L3121-20' },
        { value: '44 h', label: 'moyenne max. sur 12 semaines (46 h par accord)', ref: 'L3121-22' },
      ],
      points: [
        {
          text: "Le maximum de 10 heures par jour peut être porté à 12 heures par un accord d'entreprise ou de branche, en cas d'activité accrue ou pour des raisons d'organisation.",
          refs: ['L3121-18', 'L3121-19'],
        },
        {
          text: "En cas de circonstances exceptionnelles, l'administration peut autoriser à dépasser 48 heures, sans jamais aller au-delà de 60 heures par semaine.",
          refs: ['L3121-21'],
        },
        {
          text: "Sauf accord contraire, la semaine commence le lundi à 0 h et finit le dimanche à 24 h.",
          refs: ['L3121-35'],
        },
      ],
    },
    {
      title: 'Pauses et repos',
      facts: [
        { value: '20 min', label: 'de pause dès 6 h de travail', ref: 'L3121-16' },
        { value: '11 h', label: 'de repos quotidien consécutif', ref: 'L3131-1' },
        { value: '24 h + 11 h', label: 'de repos hebdomadaire', ref: 'L3132-2' },
        { value: '6 jours', label: 'de travail au plus par semaine', ref: 'L3132-1' },
      ],
      points: [
        {
          text: "Dès que le travail quotidien atteint six heures, le salarié a droit à une pause d'au moins vingt minutes consécutives. Un accord peut prévoir plus.",
          refs: ['L3121-16', 'L3121-17'],
        },
        {
          text: "Le repos hebdomadaire est en principe donné le dimanche.",
          refs: ['L3132-3'],
        },
      ],
    },
    {
      title: 'Jours fériés',
      points: [
        {
          text: "Onze jours sont fériés : 1er janvier, lundi de Pâques, 1er mai, 8 mai, Ascension, lundi de Pentecôte, 14 juillet, Assomption, Toussaint, 11 novembre et Noël.",
          refs: ['L3133-1'],
        },
        {
          text: "Le 1er mai est férié et chômé. Le salarié qui travaille ce jour-là parce que l'activité ne peut pas s'interrompre perçoit, en plus de son salaire, une indemnité du même montant.",
          refs: ['L3133-4', 'L3133-6'],
        },
        {
          text: "La journée de solidarité est une journée de travail supplémentaire non rémunérée, dans la limite de 7 heures, réduite au prorata pour les temps partiels.",
          refs: ['L3133-7', 'L3133-8'],
        },
      ],
    },
    {
      title: 'Forfait en jours et preuve des horaires',
      points: [
        {
          text: "Les cadres autonomes et les salariés dont la durée du travail ne peut pas être prédéterminée peuvent conclure un forfait en jours, dans la limite de 218 jours par an.",
          refs: ['L3121-58', 'L3121-64'],
        },
        {
          text: "Les salariés en forfait jours ne sont soumis ni aux 35 heures, ni aux durées maximales de 10 h par jour, 48 h et 44 h par semaine. Ils gardent les repos quotidien et hebdomadaire, et l'employeur doit vérifier que leur charge de travail reste raisonnable.",
          refs: ['L3121-62', 'L3121-60'],
        },
        {
          text: "En cas de litige sur les heures travaillées, l'employeur doit fournir au juge les éléments justifiant les horaires réalisés. Un système d'enregistrement automatique doit être fiable et infalsifiable.",
          refs: ['L3171-4'],
        },
      ],
    },
    {
      title: 'Convention Syntec : ce qui est identique au Code',
      points: [
        {
          text: "La durée conventionnelle est de 35 heures par semaine, comme la durée légale.",
          refs: ['syntec-c1-a2', 'L3121-27'],
        },
        {
          text: "La convention rappelle les règles légales : 6 jours de travail au plus par semaine, et un repos hebdomadaire de 24 heures auquel s'ajoutent les 11 heures de repos quotidien.",
          refs: ['syntec-t6-6-3', 'L3132-1', 'L3132-2'],
        },
        {
          text: "Une intervention pendant une astreinte est du travail effectif, à domicile comme sur le lieu du projet. Le Code dit la même chose.",
          refs: ['syntec-c1-a1', 'L3121-9'],
        },
        {
          text: "La convention ne dit rien de la pause de 20 minutes, du maximum de 10 heures par jour ou du repos quotidien de 11 heures : ce sont les règles du Code qui s'appliquent.",
          refs: ['L3121-16', 'L3121-18', 'L3131-1'],
        },
      ],
    },
    {
      title: 'Convention Syntec : différences avec le Code',
      points: [
        {
          kind: 'difference',
          text: "Jours fériés. Code : seul le 1er mai est obligatoirement chômé, les autres jours fériés ne le sont que si un accord ou l'employeur le prévoit. Syntec : les 11 jours fériés légaux sont « non travaillés et payés », et ceux qui sont travaillés sont récupérés.",
          refs: ['syntec-c2-a1-feries', 'L3133-1', 'L3133-4'],
        },
        {
          kind: 'difference',
          text: "Dimanche et jours fériés travaillés. Code : seul le 1er mai travaillé donne droit à une indemnité égale au salaire. Syntec : majoration de 100 % pour un travail exceptionnel, et de 25 % pour un travail habituel, c'est-à-dire à partir du 16e dimanche ou jour férié travaillé dans l'année civile. Ces majorations s'ajoutent à celles des heures supplémentaires, et s'appliquent au salaire journalier en forfait jours. Un jour férié tombant un dimanche ne double pas la majoration.",
          refs: ['syntec-t6-6-3', 'L3133-6'],
        },
        {
          kind: 'difference',
          text: "Durées maximales en cas de modulation sur l'année (modalité standard). Code : 48 heures sur une semaine et 44 heures en moyenne sur 12 semaines. Syntec : 46 heures sur une semaine, 43 heures en moyenne sur 12 semaines, et au moins 28 heures par semaine, sauf accord d'entreprise.",
          refs: ['syntec-c3-a1', 'L3121-20', 'L3121-22'],
        },
        {
          kind: 'difference',
          text: "Forfait jours. Le Code demande un suivi de la charge de travail sans fixer de chiffres. Syntec fixe une amplitude maximale de 13 heures par jour, un outil de suivi des repos, une alerte écrite à laquelle l'employeur répond sous 8 jours, et au moins un entretien par an.",
          refs: ['syntec-c2-a4-8-1', 'syntec-c2-a4-8-2', 'syntec-c2-a4-8-3', 'L3121-60', 'L3121-64'],
        },
        {
          kind: 'difference',
          text: "Travail de nuit des ETAM. Code : à défaut d'accord, le travail de nuit va de 21 heures à 6 heures, et aucune majoration n'est fixée. Syntec : de 21 heures à 7 heures, ce qui reste dans les limites légales, avec une majoration de 25 % si ces heures font partie d'une période d'au moins 6 heures consécutives. La convention présente cette plage comme conforme « aux dispositions légales », alors que la plage légale par défaut s'arrête à 6 heures.",
          refs: ['syntec-t6-6-4', 'L3122-2', 'L3122-20'],
        },
        {
          kind: 'difference',
          text: "Grossesse. Syntec ajoute une réduction d'horaire payée de 20 minutes par jour à partir du 3e mois, puis de 30 minutes à partir du 5e mois. En forfait jours, l'employeur adapte par écrit l'amplitude et la charge de travail.",
          refs: ['syntec-t9-maternite'],
        },
        {
          kind: 'difference',
          text: "Temps partiel. Code : à défaut d'accord, au plus une interruption par jour, ou une interruption de deux heures au plus. Syntec : au plus une interruption, d'une heure au maximum.",
          refs: ['syntec-c9', 'L3123-30'],
        },
        {
          kind: 'contradiction',
          text: "Temps partiel, délai de prévenance et heures complémentaires. L'accord Syntec prévoit 3 jours de prévenance et jusqu'à 33 % d'heures complémentaires. Mais cet alinéa a été exclu de l'extension, et le Code n'autorise ces dérogations que par un accord de branche étendu. Les règles par défaut du Code sont 7 jours ouvrés de prévenance et 10 % d'heures complémentaires.",
          refs: ['syntec-c9', 'L3123-20', 'L3123-24', 'L3123-28', 'L3123-31'],
        },
        {
          text: "Mesure du temps de travail : l'entreprise doit tenir un relevé rigoureux, déclaratif et visé par la hiérarchie, ou par pointage, qui fait apparaître les dépassements d'horaire demandés.",
          refs: ['syntec-c7', 'L3171-4'],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Le trajet entre mon domicile et mon lieu de travail compte-t-il comme du temps de travail ?',
      answer:
        "Non. Le temps de déplacement pour se rendre sur le lieu de travail n'est pas du travail effectif.\nS'il dépasse le temps normal de trajet entre le domicile et le lieu habituel de travail, par exemple pour se rendre chez un client éloigné, il donne droit à une contrepartie, en repos ou en argent. La part de ce trajet qui tombe pendant l'horaire de travail n'entraîne aucune perte de salaire.",
      refs: ['L3121-4'],
    },
    {
      question: 'Ai-je droit à une pause, et est-elle payée ?',
      answer:
        "Dès que le travail de la journée atteint six heures, le salarié a droit à une pause d'au moins vingt minutes consécutives. Un accord d'entreprise ou de branche peut prévoir plus.\nLa pause, comme le repas, ne compte comme du temps de travail effectif que si le salarié reste à la disposition de l'employeur, suit ses directives et ne peut pas vaquer librement à ses occupations. La convention Syntec ne dit rien de la pause : ce sont les règles du Code qui s'appliquent.",
      refs: ['L3121-16', 'L3121-17', 'L3121-2', 'L3121-1'],
    },
    {
      kind: 'difference',
      question: "Combien d'heures puis-je travailler au maximum ?",
      answer:
        "Code du travail : 10 heures par jour, ou 12 heures si un accord le prévoit ; 48 heures sur une semaine ; 44 heures en moyenne sur 12 semaines consécutives. En cas de circonstances exceptionnelles, l'administration peut autoriser jusqu'à 60 heures par semaine.\nConvention Syntec : quand l'horaire est modulé sur l'année (modalité standard), le plafond est plus bas, avec 46 heures sur une semaine et 43 heures en moyenne sur 12 semaines.\nEn forfait jours, ces plafonds horaires ne s'appliquent pas. Les repos restent dus, et Syntec fixe une amplitude maximale de 13 heures par jour.",
      refs: ['L3121-18', 'L3121-19', 'L3121-20', 'L3121-21', 'L3121-22', 'syntec-c3-a1', 'L3121-62', 'syntec-c2-a4-8-1'],
    },
    {
      question: 'Combien de temps de repos entre deux journées et chaque semaine ?',
      answer:
        "Au moins 11 heures consécutives entre deux journées de travail. Chaque semaine, un repos d'au moins 24 heures consécutives, auxquelles s'ajoutent les 11 heures de repos quotidien, soit 35 heures d'affilée. On ne peut pas travailler plus de 6 jours par semaine, et le repos hebdomadaire est en principe donné le dimanche.\nUne période d'astreinte sans intervention compte comme du repos pour ce calcul. La durée d'une intervention, elle, n'en fait pas partie. La convention Syntec reprend ces règles sans les modifier.",
      refs: ['L3131-1', 'L3132-2', 'L3132-1', 'L3132-3', 'L3121-10', 'syntec-t6-6-3'],
    },
    {
      kind: 'difference',
      question: 'Les jours fériés sont-ils chômés et payés ?',
      answer:
        "Code du travail : il y a onze jours fériés, mais seul le 1er mai est obligatoirement chômé. Quand un jour férié est chômé, le salarié qui a au moins trois mois d'ancienneté ne perd pas de salaire.\nConvention Syntec : les onze jours fériés légaux sont « non travaillés et payés », sans condition d'ancienneté dans le texte. Un jour férié travaillé est récupéré.",
      refs: ['L3133-1', 'L3133-4', 'L3133-3', 'syntec-c2-a1-feries'],
    },
    {
      kind: 'difference',
      question: 'Suis-je payé davantage si je travaille un dimanche ou un jour férié ?',
      answer:
        "Code du travail : pour les jours fériés, seul le 1er mai travaillé donne droit à une indemnité, égale au salaire de la journée, en plus de ce salaire.\nConvention Syntec : majoration de 100 % pour un travail exceptionnel le dimanche ou un jour férié, et de 25 % pour un travail habituel, c'est-à-dire à partir du 16e dimanche ou jour férié travaillé dans l'année civile. Ces majorations s'ajoutent à celles des heures supplémentaires. En forfait jours, elles s'appliquent au salaire journalier. Un jour férié qui tombe un dimanche ne double pas la majoration.",
      refs: ['L3133-6', 'syntec-t6-6-3'],
    },
    {
      question: "Qu'est-ce que la journée de solidarité, et est-elle payée ?",
      answer:
        "C'est une journée de travail en plus, non payée dans la limite de 7 heures. Pour un temps partiel, cette limite est réduite au prorata de la durée du contrat. En forfait jours, la limite est la valeur d'une journée de travail.\nUn accord d'entreprise ou de branche fixe la façon de l'accomplir : travailler un jour férié jusque-là chômé (sauf le 1er mai), travailler un jour de RTT, ou toute autre façon de faire 7 heures de plus. Sans accord, l'employeur décide après consultation du CSE.\nDans la convention Syntec, le plafond de 218 jours du forfait jours inclut la journée de solidarité.",
      refs: ['L3133-7', 'L3133-8', 'L3133-11', 'L3133-12', 'syntec-c2-a4-3'],
    },
    {
      question: "Pendant une astreinte, suis-je en train de travailler ?",
      answer:
        "Pas pendant toute l'astreinte. L'astreinte est une période où le salarié n'est pas sur son lieu de travail ni à la disposition permanente de l'employeur, mais doit pouvoir intervenir. Seule la durée de l'intervention est du travail effectif. L'astreinte elle-même donne droit à une contrepartie, en argent ou en repos, et le salarié doit connaître son planning d'astreinte dans un délai raisonnable.\nLa convention Syntec dit la même chose : une intervention est du travail effectif, qu'elle ait lieu à domicile ou sur le lieu du projet.",
      refs: ['L3121-9', 'L3121-10', 'syntec-c1-a1'],
    },
    {
      kind: 'difference',
      question: 'Je suis enceinte : mes horaires sont-ils aménagés ?',
      answer:
        "Code du travail : la salariée enceinte a droit à des autorisations d'absence pour les examens médicaux obligatoires, sans perte de salaire. Le Code ne prévoit pas de réduction de l'horaire quotidien.\nConvention Syntec : en plus des absences pour examens, la salariée qui a déclaré sa grossesse a droit à une réduction d'horaire payée de 20 minutes par jour à partir du 3e mois, puis de 30 minutes à partir du 5e mois. En forfait jours, l'employeur adapte l'amplitude et la charge de travail, et le formalise par écrit.",
      refs: ['L1225-16', 'syntec-t9-maternite'],
    },
    {
      question: "Qui doit prouver les heures que j'ai faites ?",
      answer:
        "En cas de litige, l'employeur doit fournir au juge les éléments qui justifient les horaires réellement faits. Le salarié apporte aussi les siens, et le juge tranche au vu des deux. Un système d'enregistrement automatique doit être fiable et infalsifiable.\nLa convention Syntec impose à l'entreprise un relevé rigoureux du temps de travail : un document déclaratif rédigé par le salarié et visé par sa hiérarchie, ou un pointage, qui fait apparaître les dépassements d'horaire demandés.",
      refs: ['L3171-4', 'syntec-c7'],
    },
  ],
  situations: [
    {
      id: 'semaine-chargee',
      component: 'semaine-type',
      title: 'Une semaine chargée : quelles limites sont dépassées ?',
      summary:
        "Un salarié à temps plein, décompté en heures, enchaîne des journées longues pour boucler un projet. Saisissez ses horaires de la semaine : la situation vérifie les durées maximales, les pauses et les repos, et compte les heures au-delà de 35 heures.",
      points: [
        {
          text: "Durée quotidienne : 10 heures de travail effectif au plus, sauf dérogation, urgence ou accord qui la porte à 12 heures.",
          refs: ['L3121-18', 'L3121-19'],
        },
        {
          text: "Pause : dès que le travail quotidien atteint 6 heures, au moins 20 minutes consécutives. La convention Syntec ne prévoit rien de différent.",
          refs: ['L3121-16'],
        },
        {
          text: "Repos quotidien : au moins 11 heures consécutives entre deux journées. Repos hebdomadaire : 24 heures consécutives, auxquelles s'ajoutent les 11 heures de repos quotidien, soit 35 heures. Six jours de travail au plus par semaine. La convention Syntec rappelle ces règles.",
          refs: ['L3131-1', 'L3132-2', 'L3132-1', 'syntec-t6-6-3'],
        },
        {
          text: "Durée hebdomadaire : 48 heures au plus sur une même semaine, et 44 heures en moyenne sur 12 semaines consécutives. Les heures au-delà de 35 heures sont des heures supplémentaires, la semaine allant du lundi 0 h au dimanche 24 h.",
          refs: ['L3121-20', 'L3121-22', 'L3121-27', 'L3121-35'],
        },
        {
          text: "Un salarié au forfait jours n'est soumis ni aux 10 heures par jour, ni aux 48 et 44 heures par semaine, ni aux 35 heures. Il garde les repos de 11 heures et de 35 heures. La convention Syntec lui fixe en plus une amplitude de 13 heures par jour au plus.",
          refs: ['L3121-62', 'syntec-c2-a4-8-1'],
        },
      ],
    },
  ],
  articles: {
    'L3121-1':
      "La durée du travail effectif est le temps pendant lequel le salarié est à la disposition de l'employeur et se conforme à ses directives sans pouvoir vaquer librement à des occupations personnelles.",
    'L3121-2':
      "Le temps nécessaire à la restauration ainsi que les temps consacrés aux pauses sont considérés comme du temps de travail effectif lorsque les critères définis à l'article L. 3121-1 sont réunis.",
    'L3121-4':
      "Le temps de déplacement professionnel pour se rendre sur le lieu d'exécution du contrat de travail n'est pas un temps de travail effectif.\n\nToutefois, s'il dépasse le temps normal de trajet entre le domicile et le lieu habituel de travail, il fait l'objet d'une contrepartie soit sous forme de repos, soit sous forme financière. La part de ce temps de déplacement professionnel coïncidant avec l'horaire de travail n'entraîne aucune perte de salaire.",
    'L3121-16':
      'Dès que le temps de travail quotidien atteint six heures, le salarié bénéficie d\'un temps de pause d\'une durée minimale de vingt minutes consécutives.',
    'L3121-17':
      "Une convention ou un accord d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche peut fixer un temps de pause supérieur.",
    'L3121-18':
      "La durée quotidienne de travail effectif par salarié ne peut excéder dix heures, sauf :\n1° En cas de dérogation accordée par l'inspecteur du travail dans des conditions déterminées par décret ;\n2° En cas d'urgence, dans des conditions déterminées par décret ;\n3° Dans les cas prévus à l'article L. 3121-19.",
    'L3121-19':
      "Une convention ou un accord d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche peut prévoir le dépassement de la durée maximale quotidienne de travail effectif, en cas d'activité accrue ou pour des motifs liés à l'organisation de l'entreprise, à condition que ce dépassement n'ait pas pour effet de porter cette durée à plus de douze heures.",
    'L3121-20':
      'Au cours d\'une même semaine, la durée maximale hebdomadaire de travail est de quarante-huit heures.',
    'L3121-21':
      "En cas de circonstances exceptionnelles et pour la durée de celles-ci, le dépassement de la durée maximale définie à l'article L. 3121-20 peut être autorisé par l'autorité administrative, dans des conditions déterminées par décret en Conseil d'Etat, sans toutefois que ce dépassement puisse avoir pour effet de porter la durée du travail à plus de soixante heures par semaine. Le comité social et économique donne son avis sur les demandes d'autorisation formulées à ce titre. Cet avis est transmis à l'agent de contrôle de l'inspection du travail.",
    'L3121-22':
      'La durée hebdomadaire de travail calculée sur une période quelconque de douze semaines consécutives ne peut dépasser quarante-quatre heures, sauf dans les cas prévus aux articles L. 3121-23 à L. 3121-25.',
    'L3121-27':
      'La durée légale de travail effectif des salariés à temps complet est fixée à trente-cinq heures par semaine.',
    'L3121-35':
      "Sauf stipulations contraires dans une convention ou un accord mentionné à l'article L. 3121-32, la semaine débute le lundi à 0 heure et se termine le dimanche à 24 heures.",
    'L3121-58':
      "Peuvent conclure une convention individuelle de forfait en jours sur l'année, dans la limite du nombre de jours fixé en application du 3° du I de l'article L. 3121-64 :\n1° Les cadres qui disposent d'une autonomie dans l'organisation de leur emploi du temps et dont la nature des fonctions ne les conduit pas à suivre l'horaire collectif applicable au sein de l'atelier, du service ou de l'équipe auquel ils sont intégrés ;\n2° Les salariés dont la durée du temps de travail ne peut être prédéterminée et qui disposent d'une réelle autonomie dans l'organisation de leur emploi du temps pour l'exercice des responsabilités qui leur sont confiées.",
    'L3121-60':
      "L'employeur s'assure régulièrement que la charge de travail du salarié est raisonnable et permet une bonne répartition dans le temps de son travail.",
    'L3121-62':
      "Les salariés ayant conclu une convention de forfait en jours ne sont pas soumis aux dispositions relatives :\n1° A la durée quotidienne maximale de travail effectif prévue à l'article L. 3121-18 ;\n2° Aux durées hebdomadaires maximales de travail prévues aux articles L. 3121-20 et L. 3121-22 ;\n3° A la durée légale hebdomadaire prévue à l'article L. 3121-27.",
    'L3121-64':
      "I.-L'accord prévoyant la conclusion de conventions individuelles de forfait en heures ou en jours sur l'année détermine : […]\n3° Le nombre d'heures ou de jours compris dans le forfait, dans la limite de deux cent dix-huit jours s'agissant du forfait en jours ; […]",
    'L3123-1':
      "Est considéré comme salarié à temps partiel le salarié dont la durée du travail est inférieure : […]\n3° A la durée de travail annuelle résultant de l'application durant cette période de la durée légale du travail, soit 1 607 heures, […]",
    'L3131-1':
      'Tout salarié bénéficie d\'un repos quotidien d\'une durée minimale de onze heures consécutives, sauf dans les cas prévus aux articles L. 3131-2 et L. 3131-3 ou en cas d\'urgence, dans des conditions déterminées par décret.',
    'L3132-1': 'Il est interdit de faire travailler un même salarié plus de six jours par semaine.',
    'L3132-2':
      'Le repos hebdomadaire a une durée minimale de vingt-quatre heures consécutives auxquelles s\'ajoutent les heures consécutives de repos quotidien prévu au chapitre Ier.',
    'L3132-3': "Dans l'intérêt des salariés, le repos hebdomadaire est donné le dimanche.",
    'L3133-1':
      "Les fêtes légales ci-après désignées sont des jours fériés :\n1° Le 1er janvier ;\n2° Le lundi de Pâques ;\n3° Le 1er mai ;\n4° Le 8 mai ;\n5° L'Ascension ;\n6° Le lundi de Pentecôte ;\n7° Le 14 juillet ;\n8° L'Assomption ;\n9° La Toussaint ;\n10° Le 11 novembre ;\n11° Le jour de Noël.",
    'L3133-4': 'Le 1er mai est jour férié et chômé.',
    'L3133-6':
      "Dans les établissements et services qui, en raison de la nature de leur activité, ne peuvent interrompre le travail, les salariés occupés le 1er mai ont droit, en plus du salaire correspondant au travail accompli, à une indemnité égale au montant de ce salaire. Cette indemnité est à la charge de l'employeur.",
    'L3133-7':
      "La journée de solidarité instituée en vue d'assurer le financement des actions en faveur de l'autonomie des personnes âgées ou handicapées prend la forme :\n1° D'une journée supplémentaire de travail non rémunérée pour les salariés ;\n2° De la contribution prévue au 1° de l'article L. 14-10-4 du code de l'action sociale et des familles pour les employeurs.",
    'L3133-8':
      "Le travail accompli, dans la limite de sept heures, durant la journée de solidarité ne donne pas lieu à rémunération :\n1° Pour les salariés mensualisés, dans cette limite de sept heures ;\n2° Pour les salariés dont la rémunération est calculée par référence à un nombre annuel de jours de travail conformément à l'article L. 3121-58, dans la limite de la valeur d'une journée de travail.\nPour les salariés à temps partiel, la limite de sept heures prévue au 1° du présent article est réduite proportionnellement à la durée contractuelle.",
    'L3171-4':
      "En cas de litige relatif à l'existence ou au nombre d'heures de travail accomplies, l'employeur fournit au juge les éléments de nature à justifier les horaires effectivement réalisés par le salarié.\n\nAu vu de ces éléments et de ceux fournis par le salarié à l'appui de sa demande, le juge forme sa conviction après avoir ordonné, en cas de besoin, toutes les mesures d'instruction qu'il estime utiles.\n\nSi le décompte des heures de travail accomplies par chaque salarié est assuré par un système d'enregistrement automatique, celui-ci doit être fiable et infalsifiable.",
    'L3121-9':
      "Une période d'astreinte s'entend comme une période pendant laquelle le salarié, sans être sur son lieu de travail et sans être à la disposition permanente et immédiate de l'employeur, doit être en mesure d'intervenir pour accomplir un travail au service de l'entreprise.\n\nLa durée de cette intervention est considérée comme un temps de travail effectif.\n\nLa période d'astreinte fait l'objet d'une contrepartie, soit sous forme financière, soit sous forme de repos.\n\nLes salariés concernés par des périodes d'astreinte sont informés de leur programmation individuelle dans un délai raisonnable.",
    'L3122-2':
      "Tout travail effectué au cours d'une période d'au moins neuf heures consécutives comprenant l'intervalle entre minuit et 5 heures est considéré comme du travail de nuit.\n\nLa période de travail de nuit commence au plus tôt à 21 heures et s'achève au plus tard à 7 heures.",
    'L3122-20':
      "A défaut de convention ou d'accord collectif, tout travail accompli entre 21 heures et 6 heures est considéré comme du travail de nuit et, pour les activités mentionnées à l'article L. 3122-3, tout travail accompli entre minuit et 7 heures est considéré comme du travail de nuit.",
    'L3123-20':
      "Une convention ou un accord d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche étendu peut porter la limite dans laquelle peuvent être accomplies des heures complémentaires jusqu'au tiers de la durée hebdomadaire ou mensuelle de travail prévue dans le contrat du salarié à temps partiel et calculée, le cas échéant, sur la période prévue par un accord collectif conclu sur le fondement de l'article L. 3121-44.",
    'L3123-24':
      "Une convention ou un accord d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche étendu peut déterminer le délai dans lequel la modification de la répartition de la durée du travail est notifiée au salarié.\n\nCe délai ne peut être inférieur à trois jours ouvrés. Dans les associations et entreprises d'aide à domicile, ce délai peut être inférieur pour les cas d'urgence définis par convention ou accord de branche étendu ou par convention ou accord d'entreprise ou d'établissement.\n\nLa convention ou l'accord d'entreprise ou d'établissement ou, à défaut, la convention ou l'accord de branche étendu prévoit les contreparties apportées au salarié lorsque le délai de prévenance est inférieur à sept jours ouvrés.",
    'L3123-28':
      "A défaut d'accord prévu à l'article L. 3123-20, le nombre d'heures complémentaires accomplies par un salarié à temps partiel au cours d'une même semaine ou d'un même mois ou de la période prévue par un accord collectif conclu sur le fondement de l'article L. 3121-44 ne peut être supérieur au dixième de la durée hebdomadaire ou mensuelle de travail prévue dans son contrat et calculée, le cas échéant, sur la période prévue par un accord collectif conclu sur le fondement du même article L. 3121-44.",
    'L3123-30':
      "A défaut d'accord prévu à l'article L. 3123-23, l'horaire de travail du salarié à temps partiel ne peut comporter, au cours d'une même journée, plus d'une interruption d'activité ou une interruption supérieure à deux heures.",
    'L3123-31':
      "A défaut d'accord prévu à l'article L. 3123-24, toute modification de la répartition de la durée du travail entre les jours de la semaine ou les semaines du mois est notifiée au salarié au moins sept jours ouvrés avant la date à laquelle elle doit avoir lieu.",
    'L3121-10':
      "Exception faite de la durée d'intervention, la période d'astreinte est prise en compte pour le calcul de la durée minimale de repos quotidien prévue à l'article L. 3131-1 et des durées de repos hebdomadaire prévues aux articles L. 3132-2 et L. 3164-2.",
    'L3133-3':
      "Le chômage des jours fériés ne peut entraîner aucune perte de salaire pour les salariés totalisant au moins trois mois d'ancienneté dans l'entreprise ou l'établissement.\n\nCes dispositions s'appliquent aux salariés saisonniers si, du fait de divers contrats successifs ou non, ils cumulent une ancienneté totale d'au moins trois mois dans l'entreprise.\n\nCes dispositions ne s'appliquent ni aux personnes travaillant à domicile, ni aux salariés intermittents, ni aux salariés temporaires.",
    'L3133-11':
      "Un accord d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche fixe les modalités d'accomplissement de la journée de solidarité.\n\nCet accord peut prévoir :\n1° Soit le travail d'un jour férié précédemment chômé autre que le 1er mai ;\n2° Soit le travail d'un jour de repos accordé au titre de l'accord collectif conclu en application de l'article L. 3121-44 ;\n3° Soit toute autre modalité permettant le travail de sept heures précédemment non travaillées en application de stipulations conventionnelles ou des modalités d'organisation des entreprises.",
    'L3133-12':
      "A défaut de stipulation dans la convention ou l'accord conclu en application de l'article L. 3133-11, les modalités d'accomplissement de la journée de solidarité sont définies par l'employeur, après consultation du comité social et économique.",
    'L1225-16':
      "La salariée bénéficie d'une autorisation d'absence pour se rendre aux examens médicaux obligatoires prévus par l'article L. 2122-1 du code de la santé publique dans le cadre de la surveillance médicale de la grossesse et des suites de l'accouchement. […]\n\nCes absences n'entraînent aucune diminution de la rémunération et sont assimilées à une période de travail effectif pour la détermination de la durée des congés payés ainsi que pour les droits légaux ou conventionnels acquis par la salariée au titre de son ancienneté dans l'entreprise.",
  },
};
