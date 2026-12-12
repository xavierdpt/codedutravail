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
  },
};
