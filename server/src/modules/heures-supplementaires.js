// Contenu tiré du Code du travail, partie 3, livre Ier (LEGITEXT000006072050).
export default {
  id: 'heures-supplementaires',
  title: 'Les heures supplémentaires',
  summary:
    'Quand une heure devient supplémentaire, combien elle est majorée, le contingent annuel et le repos qui compense.',
  calculator: 'heures-supplementaires',
  sections: [
    {
      title: 'Définition',
      points: [
        {
          text: "Toute heure faite au-delà de la durée légale de 35 heures par semaine, ou de la durée équivalente, est une heure supplémentaire. Elle donne droit à une majoration de salaire ou à un repos compensateur équivalent.",
          refs: ['L3121-28', 'L3121-27'],
        },
        {
          text: 'Les heures supplémentaires se comptent par semaine, du lundi 0 h au dimanche 24 h, sauf accord contraire.',
          refs: ['L3121-29', 'L3121-35'],
        },
        {
          text: "Avec des horaires individualisés choisis librement par le salarié, les heures reportées d'une semaine à l'autre ne sont pas des heures supplémentaires.",
          refs: ['L3121-48'],
        },
      ],
    },
    {
      title: 'Majoration de salaire',
      facts: [
        { value: '+25 %', label: 'de la 36e à la 43e heure (sans accord)', ref: 'L3121-36' },
        { value: '+50 %', label: 'à partir de la 44e heure (sans accord)', ref: 'L3121-36' },
        { value: '10 %', label: 'taux minimal fixé par accord', ref: 'L3121-33' },
      ],
      points: [
        {
          text: "Un accord d'entreprise ou, à défaut, de branche fixe le ou les taux de majoration, qui ne peuvent pas être inférieurs à 10 %.",
          refs: ['L3121-33'],
        },
        {
          text: 'Sans accord, les 8 premières heures supplémentaires de la semaine sont majorées de 25 %, les suivantes de 50 %.',
          refs: ['L3121-36'],
        },
        {
          text: "Le paiement des heures et de leurs majorations peut être remplacé, en tout ou partie, par un repos compensateur équivalent. C'est prévu par accord ou, dans une entreprise sans délégué syndical, par l'employeur si le CSE ne s'y oppose pas.",
          refs: ['L3121-33', 'L3121-37'],
        },
      ],
    },
    {
      title: 'Contingent annuel et contrepartie en repos',
      facts: [
        { value: '220 h', label: 'contingent annuel par salarié (sans accord)', ref: 'D3121-24' },
        { value: '50 %', label: 'de repos au-delà du contingent (≤ 20 salariés)', ref: 'L3121-38' },
        { value: '100 %', label: 'de repos au-delà du contingent (> 20 salariés)', ref: 'L3121-38' },
      ],
      points: [
        {
          text: "Les heures supplémentaires se font dans la limite d'un contingent annuel. Au-delà, elles ouvrent droit à une contrepartie obligatoire en repos, en plus de la majoration.",
          refs: ['L3121-30'],
        },
        {
          text: "Les heures déjà compensées par un repos équivalent et celles faites pour des travaux urgents ne s'imputent pas sur le contingent.",
          refs: ['L3121-30'],
        },
        {
          text: "La contrepartie en repos se prend par journée ou demi-journée, au choix du salarié. Elle compte comme du travail effectif et n'entraîne aucune baisse de salaire.",
          refs: ['D3121-19'],
        },
        {
          text: "Le CSE est informé des heures faites dans le contingent et donne son avis sur celles faites au-delà.",
          refs: ['L3121-33', 'L3121-40'],
        },
      ],
    },
    {
      title: 'Forfait jours',
      points: [
        {
          text: "Le salarié en forfait jours n'a pas d'heures supplémentaires. Il peut renoncer à une partie de ses jours de repos contre une majoration d'au moins 10 %, par un avenant écrit valable pour l'année en cours, dans la limite de 235 jours travaillés par an à défaut d'accord.",
          refs: ['L3121-62', 'L3121-59', 'L3121-66'],
        },
      ],
    },
    {
      title: 'Convention Syntec',
      points: [
        {
          text: "Les heures supplémentaires sont payées avec les majorations prévues par la loi, soit 25 % puis 50 % sans accord d'entreprise. Sur ce point, la convention ne change rien au Code.",
          refs: ['syntec-t6-6-2', 'L3121-36'],
        },
        {
          text: "La convention précise que sont des heures supplémentaires celles faites à la demande de l'employeur, avec son accord même implicite, ou rendues nécessaires par les tâches confiées. Avec une annualisation, ce sont les heures au-delà de la durée annuelle applicable.",
          refs: ['syntec-t6-6-2', 'L3121-28'],
        },
        {
          kind: 'difference',
          text: "Contingent annuel. Code : 220 heures à défaut d'accord. Syntec : 130 heures pour les ETAM. Pour les cadres, c'est le contingent du Code qui s'applique.",
          refs: ['syntec-t6-6-2', 'D3121-24'],
        },
        {
          kind: 'contradiction',
          text: "Contingent annuel avec annualisation. L'accord Syntec de 1999 fixe 90 heures par an et par salarié, ou 130 heures par accord d'entreprise, sans distinguer ETAM et cadres. L'article 6.2 de la convention, plus récent, fixe 130 heures pour les ETAM et renvoie au Code pour les cadres. Il se dit « complété » par l'accord de 1999, sans préciser lequel prévaut.",
          refs: ['syntec-c4-a2', 'syntec-t6-6-2'],
        },
        {
          kind: 'difference',
          text: "Repos compensateur de remplacement. Code : dans une entreprise sans délégué syndical, l'employeur peut le mettre en place si le CSE ne s'y oppose pas. Syntec : il faut un accord d'entreprise. À défaut d'organisation syndicale, le CSE est consulté et l'employeur doit obtenir l'accord des salariés concernés.",
          refs: ['syntec-c4-a1', 'L3121-37'],
        },
        {
          kind: 'difference',
          text: "Dimanche et jours fériés : la majoration Syntec, de 100 % pour un travail exceptionnel et de 25 % pour un travail habituel, s'ajoute à celle des heures supplémentaires. Le Code ne prévoit rien de tel, sauf pour le 1er mai.",
          refs: ['syntec-t6-6-3', 'L3133-6'],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'À partir de quand une heure devient-elle supplémentaire ?',
      answer:
        "Toute heure faite au-delà de 35 heures dans la semaine est une heure supplémentaire. Elles se comptent semaine par semaine, du lundi 0 h au dimanche 24 h sauf accord contraire : une semaine courte ne compense pas une semaine longue.\nC'est différent quand un accord répartit le temps de travail sur plus d'une semaine, par exemple sur l'année. Les heures supplémentaires se comptent alors à la fin de la période : sur un an, ce sont les heures au-delà de 1 607 heures. La convention Syntec, elle, fixe l'horaire annuel à 1 610 heures (voir le module RTT, où cette contradiction est détaillée).",
      refs: ['L3121-28', 'L3121-29', 'L3121-35', 'L3121-41', 'syntec-t6-6-2'],
    },
    {
      question: 'Comment sont-elles majorées ?',
      answer:
        "Un accord d'entreprise ou, à défaut, de branche fixe le taux, qui ne peut pas être inférieur à 10 %. Sans accord, les 8 premières heures supplémentaires de la semaine, de la 36e à la 43e heure, sont majorées de 25 %, et les suivantes de 50 %.\nExemple : sur une semaine de 45 heures, 8 heures sont majorées de 25 % et 2 heures de 50 %.\nLa convention Syntec renvoie aux majorations de la loi et ne fixe pas d'autre taux.",
      refs: ['L3121-33', 'L3121-36', 'syntec-t6-6-2'],
    },
    {
      question: "Les heures que mon manager ne m'a pas demandées comptent-elles ?",
      answer:
        "Le Code compte comme supplémentaire toute heure faite au-delà de la durée légale. La convention Syntec précise lesquelles : celles faites à la demande de l'employeur, avec son accord même implicite, ou dont il est établi qu'elles étaient rendues nécessaires par les tâches confiées au salarié.\nEn cas de désaccord sur le nombre d'heures, l'employeur doit fournir au juge les éléments qui justifient les horaires réalisés. La convention Syntec impose un relevé du temps de travail qui fait apparaître les dépassements d'horaire demandés par la hiérarchie.",
      refs: ['L3121-28', 'syntec-t6-6-2', 'L3171-4', 'syntec-c7'],
    },
    {
      kind: 'difference',
      question: "Puis-je être payé en repos plutôt qu'en argent ?",
      answer:
        "Oui, si c'est mis en place dans l'entreprise. Le paiement des heures et de leurs majorations peut être remplacé, en tout ou partie, par un repos équivalent, appelé repos compensateur de remplacement. Ces heures ne s'imputent alors pas sur le contingent annuel.\nCode du travail : c'est prévu par accord. Dans une entreprise sans délégué syndical, l'employeur peut le décider seul si le CSE, s'il existe, ne s'y oppose pas.\nConvention Syntec : il faut un accord d'entreprise. Sans organisation syndicale, le CSE est consulté et l'employeur doit obtenir l'accord des salariés concernés.",
      refs: ['L3121-33', 'L3121-37', 'L3121-30', 'syntec-c4-a1'],
    },
    {
      kind: 'contradiction',
      question: "Y a-t-il un nombre maximal d'heures supplémentaires par an ?",
      answer:
        "Le contingent annuel n'est pas une interdiction. Au-delà, les heures supplémentaires restent possibles après avis du CSE, mais elles donnent droit, en plus de la majoration, à une contrepartie obligatoire en repos : 50 % des heures au-delà du contingent dans une entreprise de 20 salariés au plus, 100 % au-delà de 20 salariés. Les durées maximales de travail, 48 heures sur une semaine et 44 heures en moyenne sur 12 semaines, restent les vraies limites.\nLe montant du contingent varie selon le texte. Code : 220 heures par salarié à défaut d'accord. Convention Syntec, article 6.2 : 130 heures pour les ETAM, et le contingent du Code pour les cadres. Accord Syntec de 1999, en cas d'annualisation : 90 heures, ou 130 heures par accord d'entreprise, sans distinguer ETAM et cadres. L'article 6.2 se dit « complété » par l'accord de 1999, sans dire lequel prévaut.",
      refs: ['L3121-30', 'L3121-33', 'L3121-38', 'L3121-20', 'L3121-22', 'D3121-24', 'syntec-t6-6-2', 'syntec-c4-a2'],
    },
    {
      kind: 'difference',
      question: "Je suis en forfait jours : ai-je droit à des heures supplémentaires ?",
      answer:
        "Non. Le salarié en forfait jours n'est pas soumis à la durée légale de 35 heures, il n'a donc pas d'heures supplémentaires. Il peut en revanche, en accord avec l'employeur, renoncer à des jours de repos contre une majoration de salaire.\nCode du travail : majoration d'au moins 10 %, par avenant écrit valable pour l'année en cours, et 235 jours travaillés au plus si l'accord collectif ne dit rien.\nConvention Syntec : majoration d'au moins 20 % jusqu'à 222 jours travaillés, et d'au moins 35 % au-delà, sans dépasser 230 jours.",
      refs: ['L3121-62', 'L3121-59', 'L3121-66', 'syntec-c2-a4-6'],
    },
    {
      kind: 'contradiction',
      question: "Je suis à temps partiel : comment sont payées les heures au-delà de mon contrat ?",
      answer:
        "Ce sont des heures complémentaires, pas des heures supplémentaires. Sans accord, elles sont limitées au dixième de la durée prévue au contrat. Un accord d'entreprise ou un accord de branche étendu peut aller jusqu'au tiers.\nElles sont majorées de 10 % dans la limite du dixième, et de 25 % entre le dixième et le tiers, sauf si un accord de branche étendu fixe un autre taux, d'au moins 10 %.\nL'accord Syntec de 1999 prévoit jusqu'à 33 % d'heures complémentaires, mais cet alinéa a été exclu de l'extension, alors que le Code exige un accord de branche étendu pour dépasser le dixième. Sans accord d'entreprise, c'est donc la limite du dixième qui s'applique selon le Code.",
      refs: ['L3123-28', 'L3123-20', 'L3123-29', 'L3123-21', 'syntec-c9'],
    },
    {
      kind: 'difference',
      question: 'Un dimanche ou un jour férié travaillé en heures supplémentaires : les majorations se cumulent-elles ?',
      answer:
        "Code du travail : il ne prévoit d'indemnité supplémentaire que pour le 1er mai travaillé, égale au salaire de la journée.\nConvention Syntec : oui, la majoration du dimanche ou du jour férié, de 100 % pour un travail exceptionnel et de 25 % pour un travail habituel, s'applique « indépendamment des majorations résultant des heures supplémentaires ».",
      refs: ['L3133-6', 'syntec-t6-6-3'],
    },
  ],
  situations: [
    {
      id: 'contingent-annee',
      component: 'hs-contingent',
      title: 'Un salarié qui fait le même nombre d\'heures chaque semaine',
      summary:
        "Un salarié à temps plein, sans annualisation, fait chaque semaine le même horaire au-delà de 35 heures. Faites avancer les semaines pour voir les heures supplémentaires s'accumuler, le contingent annuel se remplir, puis la contrepartie en repos apparaître.",
      points: [
        {
          text: "Les heures au-delà de 35 heures par semaine sont des heures supplémentaires. Elles se comptent par semaine, du lundi 0 h au dimanche 24 h, sauf accord contraire.",
          refs: ['L3121-27', 'L3121-28', 'L3121-35'],
        },
        {
          text: "Sans accord, les 8 premières heures supplémentaires de chaque semaine sont majorées de 25 %, les suivantes de 50 %. La convention Syntec renvoie aux majorations de la loi.",
          refs: ['L3121-36', 'syntec-t6-6-2'],
        },
        {
          kind: 'difference',
          text: "Contingent annuel. Code : 220 heures par salarié à défaut d'accord. Convention Syntec : 130 heures pour les ETAM ; pour les ingénieurs et cadres, le contingent réglementaire, soit 220 heures.",
          refs: ['D3121-24', 'syntec-t6-6-2'],
        },
        {
          text: "Les heures au-delà du contingent ouvrent droit, en plus de la majoration, à une contrepartie obligatoire en repos : 50 % de ces heures dans une entreprise de 20 salariés au plus, 100 % au-delà de 20 salariés. Ce repos se prend par journée ou demi-journée et compte comme du travail effectif.",
          refs: ['L3121-30', 'L3121-38', 'D3121-19'],
        },
        {
          text: "Durées maximales : 48 heures sur une même semaine, et 44 heures en moyenne sur 12 semaines consécutives.",
          refs: ['L3121-20', 'L3121-22'],
        },
        {
          kind: 'contradiction',
          text: "Contingent avec annualisation. L'accord Syntec de 1999 fixe 90 heures par an et par salarié, que peut majorer de 40 heures un accord d'entreprise ou, à défaut de délégué syndical, un avis conforme des représentants du personnel, sans distinguer ETAM et cadres. L'article 6.2 de la convention fixe 130 heures pour les ETAM et renvoie au contingent réglementaire pour les cadres. La situation, sans annualisation, ne retient que l'article 6.2.",
          refs: ['syntec-c4-a2', 'syntec-t6-6-2'],
        },
      ],
    },
  ],
  articles: {
    'L3121-27':
      'La durée légale de travail effectif des salariés à temps complet est fixée à trente-cinq heures par semaine.',
    'L3121-28':
      "Toute heure accomplie au delà de la durée légale hebdomadaire ou de la durée considérée comme équivalente est une heure supplémentaire qui ouvre droit à une majoration salariale ou, le cas échéant, à un repos compensateur équivalent.",
    'L3121-29': 'Les heures supplémentaires se décomptent par semaine.',
    'L3121-30':
      "Des heures supplémentaires peuvent être accomplies dans la limite d'un contingent annuel. Les heures effectuées au delà de ce contingent annuel ouvrent droit à une contrepartie obligatoire sous forme de repos.\n\nLes heures prises en compte pour le calcul du contingent annuel d'heures supplémentaires sont celles accomplies au delà de la durée légale.\n\nLes heures supplémentaires ouvrant droit au repos compensateur équivalent mentionné à l'article L. 3121-28 et celles accomplies dans les cas de travaux urgents énumérés à l'article L. 3132-4 ne s'imputent pas sur le contingent annuel d'heures supplémentaires.",
    'L3121-33':
      "I.-Une convention ou un accord collectif d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche :\n1° Prévoit le ou les taux de majoration des heures supplémentaires accomplies au-delà de la durée légale ou de la durée considérée comme équivalente. Ce taux ne peut être inférieur à 10 % ;\n2° Définit le contingent annuel prévu à l'article L. 3121-30 ;\n3° Fixe l'ensemble des conditions d'accomplissement d'heures supplémentaires au-delà du contingent annuel ainsi que la durée, les caractéristiques et les conditions de prise de la contrepartie obligatoire sous forme de repos prévue au même article L. 3121-30. Cette contrepartie obligatoire ne peut être inférieure à 50 % des heures supplémentaires accomplies au-delà du contingent annuel mentionné audit article L. 3121-30 pour les entreprises de vingt salariés au plus, et à 100 % de ces mêmes heures pour les entreprises de plus de vingt salariés. […]\n\nLes heures supplémentaires sont accomplies, dans la limite du contingent annuel applicable dans l'entreprise, après information du comité social et économique.\n\nLes heures supplémentaires sont accomplies, au-delà du contingent annuel applicable dans l'entreprise, après avis du comité social et économique.\n\nII.-Une convention ou un accord collectif d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche peut également :\n1° Prévoir qu'une contrepartie sous forme de repos est accordée au titre des heures supplémentaires accomplies dans la limite du contingent ;\n2° Prévoir le remplacement de tout ou partie du paiement des heures supplémentaires, ainsi que des majorations, par un repos compensateur équivalent.\n\nIII.-Une convention ou un accord d'entreprise peut adapter les conditions et les modalités d'attribution et de prise du repos compensateur de remplacement.",
    'L3121-35':
      "Sauf stipulations contraires dans une convention ou un accord mentionné à l'article L. 3121-32, la semaine débute le lundi à 0 heure et se termine le dimanche à 24 heures.",
    'L3121-36':
      "A défaut d'accord, les heures supplémentaires accomplies au-delà de la durée légale hebdomadaire fixée à l'article L. 3121-27 ou de la durée considérée comme équivalente donnent lieu à une majoration de salaire de 25 % pour chacune des huit premières heures supplémentaires. Les heures suivantes donnent lieu à une majoration de 50 %.",
    'L3121-37':
      "Dans les entreprises dépourvues de délégué syndical, le remplacement de tout ou partie du paiement des heures supplémentaires, ainsi que des majorations, par un repos compensateur équivalent peut être mis en place par l'employeur à condition que le comité social et économique, s'il existe, ne s'y oppose pas.\n\nL'employeur peut également adapter à l'entreprise les conditions et les modalités d'attribution et de prise du repos compensateur de remplacement après avis du comité social et économique.",
    'L3121-38':
      "A défaut d'accord, la contrepartie obligatoire sous forme de repos mentionnée à l'article L. 3121-30 est fixée à 50 % des heures supplémentaires accomplies au-delà du contingent annuel mentionné au même article L. 3121-30 pour les entreprises de vingt salariés au plus, et à 100 % de ces mêmes heures pour les entreprises de plus de vingt salariés.\n\nPour l'application du premier alinéa du présent article, l'effectif salarié et le franchissement du seuil de vingt salariés sont déterminés selon les modalités prévues à l'article L. 130-1 du code de la sécurité sociale.",
    'L3121-40':
      "A défaut d'accord, les modalités d'utilisation du contingent annuel d'heures supplémentaires et de son éventuel dépassement donnent lieu au moins une fois par an à la consultation du comité social et économique.",
    'L3121-48':
      "L'employeur peut, à la demande de certains salariés, mettre en place un dispositif d'horaires individualisés permettant un report d'heures d'une semaine à une autre, dans les limites et selon les modalités définies aux articles L. 3121-51 et L. 3121-52, après avis conforme du comité social et économique. Dans ce cadre, et par dérogation à l'article L. 3121-29, les heures de travail effectuées au cours d'une même semaine au delà de la durée hebdomadaire légale ou conventionnelle ne sont pas considérées comme des heures supplémentaires, pourvu qu'elles résultent d'un libre choix du salarié.\n\nDans les entreprises qui ne disposent pas de représentant du personnel, l'inspecteur du travail autorise la mise en place d'horaires individualisés.",
    'L3121-59':
      "Le salarié qui le souhaite peut, en accord avec son employeur, renoncer à une partie de ses jours de repos en contrepartie d'une majoration de son salaire. L'accord entre le salarié et l'employeur est établi par écrit.\n\nUn avenant à la convention de forfait conclue entre le salarié et l'employeur détermine le taux de la majoration applicable à la rémunération de ce temps de travail supplémentaire, sans qu'il puisse être inférieur à 10 %. Cet avenant est valable pour l'année en cours. Il ne peut être reconduit de manière tacite.",
    'L3121-62':
      "Les salariés ayant conclu une convention de forfait en jours ne sont pas soumis aux dispositions relatives :\n1° A la durée quotidienne maximale de travail effectif prévue à l'article L. 3121-18 ;\n2° Aux durées hebdomadaires maximales de travail prévues aux articles L. 3121-20 et L. 3121-22 ;\n3° A la durée légale hebdomadaire prévue à l'article L. 3121-27.",
    'L3121-66':
      "En cas de renonciation, par le salarié, à des jours de repos en application de l'article L. 3121-59 et à défaut de précision dans l'accord collectif mentionné à l'article L. 3121-64, le nombre maximal de jours travaillés dans l'année est de deux cent trente-cinq.",
    'D3121-19':
      "La contrepartie obligatoire en repos peut être prise par journée entière ou par demi-journée à la convenance du salarié.\n\nElle est assimilée à une période de travail effectif pour le calcul des droits du salarié. Elle donne lieu à une indemnisation qui n'entraîne aucune diminution de rémunération par rapport à celle que le salarié aurait perçue s'il avait accompli son travail.",
    'D3121-24':
      "A défaut d'accord prévu au I de l'article L. 3121-33, le contingent annuel d'heures supplémentaires est fixé à deux cent vingt heures par salarié.\n\nLe premier alinéa ne s'applique pas aux salariés mentionnés à l'article L. 3121-56 qui ont conclu une convention de forfait en heures sur l'année.",
    'L3133-6':
      "Dans les établissements et services qui, en raison de la nature de leur activité, ne peuvent interrompre le travail, les salariés occupés le 1er mai ont droit, en plus du salaire correspondant au travail accompli, à une indemnité égale au montant de ce salaire. Cette indemnité est à la charge de l'employeur.",
    'L3121-20':
      'Au cours d\'une même semaine, la durée maximale hebdomadaire de travail est de quarante-huit heures.',
    'L3121-22':
      'La durée hebdomadaire de travail calculée sur une période quelconque de douze semaines consécutives ne peut dépasser quarante-quatre heures, sauf dans les cas prévus aux articles L. 3121-23 à L. 3121-25.',
    'L3123-20':
      "Une convention ou un accord d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche étendu peut porter la limite dans laquelle peuvent être accomplies des heures complémentaires jusqu'au tiers de la durée hebdomadaire ou mensuelle de travail prévue dans le contrat du salarié à temps partiel et calculée, le cas échéant, sur la période prévue par un accord collectif conclu sur le fondement de l'article L. 3121-44.",
    'L3123-28':
      "A défaut d'accord prévu à l'article L. 3123-20, le nombre d'heures complémentaires accomplies par un salarié à temps partiel au cours d'une même semaine ou d'un même mois ou de la période prévue par un accord collectif conclu sur le fondement de l'article L. 3121-44 ne peut être supérieur au dixième de la durée hebdomadaire ou mensuelle de travail prévue dans son contrat et calculée, le cas échéant, sur la période prévue par un accord collectif conclu sur le fondement du même article L. 3121-44.",
    'L3171-4':
      "En cas de litige relatif à l'existence ou au nombre d'heures de travail accomplies, l'employeur fournit au juge les éléments de nature à justifier les horaires effectivement réalisés par le salarié.\n\nAu vu de ces éléments et de ceux fournis par le salarié à l'appui de sa demande, le juge forme sa conviction après avoir ordonné, en cas de besoin, toutes les mesures d'instruction qu'il estime utiles.\n\nSi le décompte des heures de travail accomplies par chaque salarié est assuré par un système d'enregistrement automatique, celui-ci doit être fiable et infalsifiable.",
    'L3121-41':
      "Lorsqu'est mis en place un dispositif d'aménagement du temps de travail sur une période de référence supérieure à la semaine, les heures supplémentaires sont décomptées à l'issue de cette période de référence.\n\nCette période de référence ne peut dépasser trois ans en cas d'accord collectif et neuf semaines en cas de décision unilatérale de l'employeur.\n\nSi la période de référence est annuelle, constituent des heures supplémentaires les heures effectuées au delà de 1 607 heures.\n\nSi la période de référence est inférieure ou supérieure à un an, constituent des heures supplémentaires les heures effectuées au delà d'une durée hebdomadaire moyenne de trente-cinq heures calculée sur la période de référence.",
    'L3123-21':
      "Une convention ou un accord de branche étendu peut prévoir le taux de majoration de chacune des heures complémentaires accomplies dans la limite fixée à l'article L. 3123-20. Ce taux ne peut être inférieur à 10 %.",
    'L3123-29':
      "A défaut de stipulation conventionnelle prévues à l'article L. 3123-21, le taux de majoration des heures complémentaires est de 10 % pour chacune des heures complémentaires accomplies dans la limite du dixième des heures prévues au contrat de travail et de 25 % pour chacune des heures accomplies entre le dixième et le tiers des heures prévues au contrat de travail.",
  },
};
