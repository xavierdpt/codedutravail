// Contenu tiré du Code du travail, partie 3, livre Ier (LEGITEXT000006072050),
// et de la convention collective Syntec (IDCC 1486) : accord du 22 juin 1999 relatif à la durée
// du travail, modifié par les avenants du 1er avril 2014 et du 13 décembre 2022
// (voir accord-1999-duree-du-travail.txt). Les textes Syntec cités sont dans sources/syntec.js.

export default {
  id: 'rtt',
  title: 'Les RTT',
  summary:
    "Les jours de « réduction du temps de travail » : leur base dans le Code, et les règles concrètes de la convention Syntec (bureaux d'études, ingénierie, numérique, conseil).",
  calculator: 'rtt',
  sections: [
    {
      title: "D'où viennent les RTT",
      points: [
        {
          text: "Le mot « RTT » n'apparaît pas dans le Code du travail. Les jours de RTT sont des jours de repos accordés par un accord collectif, de branche ou d'entreprise, qui répartit le temps de travail sur plus d'une semaine, souvent sur l'année. Leur nombre dépend donc de cet accord.",
          refs: ['L3121-44', 'L3141-5'],
        },
        {
          text: "Dans la branche Syntec, c'est l'accord du 22 juin 1999 qui fixe ces règles. Il vise à faire bénéficier « l'ensemble des salariés d'une réduction réelle du temps de travail », en réduisant l'horaire hebdomadaire puis le nombre de jours travaillés dans l'année, par l'octroi de jours disponibles pris de façon individuelle ou collective.",
          refs: ['syntec-c2-a1'],
        },
        {
          text: "Les règles Syntec ci-dessous s'appliquent aux entreprises de la convention (IDCC 1486). Un accord d'entreprise peut prévoir des règles différentes.",
          refs: ['syntec-c2-a1'],
        },
      ],
    },
    {
      title: 'Syntec : trois modalités de temps de travail',
      facts: [
        { value: '35 h', label: 'Modalité 1 « standard » : 1 610 h par an au plus', ref: 'syntec-c2-a2' },
        { value: '219 jours', label: 'Modalité 2 « réalisation de missions » : maximum par an', ref: 'syntec-c2-a3' },
        { value: '218 jours', label: 'Modalité 3 « forfait jours » : maximum par an', ref: 'syntec-c2-a4-3' },
      ],
      points: [
        {
          text: "Modalité 1, standard : surtout pour les ETAM, les cadres peuvent aussi en relever. 35 heures par semaine en moyenne, sans dépasser 1 610 heures par an pour un temps plein. Un accord d'entreprise peut prévoir moins.",
          refs: ['syntec-c2-a2'],
        },
        {
          kind: 'contradiction',
          text: "Horaire annuel. L'accord Syntec fixe l'horaire annuel normal à 1 610 heures. Le Code compte comme supplémentaires les heures au-delà de 1 607 heures sur une année. Les deux chiffres ne concordent pas : les heures entre 1 607 et 1 610 sont normales selon l'accord, mais supplémentaires selon le Code.",
          refs: ['syntec-c2-a2', 'L3121-41'],
        },
        {
          text: "Modalité 2, réalisation de missions : pour les cadres dont la rémunération atteint au moins le plafond de la Sécurité sociale. Le salaire couvre des variations d'horaire jusqu'à 10 % au-delà de 35 heures, soit jusqu'à 38 h 30 par semaine. En contrepartie, ils ne peuvent pas travailler plus de 219 jours par an, jours d'ancienneté conventionnels non comptés. La rémunération annuelle doit atteindre au moins 115 % du minimum conventionnel.",
          refs: ['syntec-c2-a3'],
        },
        {
          text: "Modalité 3, forfait annuel en jours : au plus 218 jours travaillés par an, journée de solidarité incluse, pour une année complète avec des droits à congés complets. Elle est réservée aux salariés très autonomes, à partir de la position 2.3 des cadres, ou payés plus de 2 fois le plafond annuel de la Sécurité sociale, ou mandataires sociaux.",
          refs: ['syntec-c2-a4-1', 'syntec-c2-a4-3'],
        },
        {
          text: "La rémunération en forfait jours doit atteindre au moins 120 % du minimum conventionnel, et 122 % en position 2.3. L'employeur le vérifie chaque année. La convention de forfait doit être écrite, et un refus de la signer n'est pas une faute.",
          refs: ['syntec-c2-a4-4', 'syntec-c2-a4-2'],
        },
        {
          text: "Passer à une autre modalité ne peut pas faire baisser le salaire brut de base.",
          refs: ['syntec-c2-a3', 'syntec-c2-a4-4'],
        },
      ],
    },
    {
      title: 'Syntec : nombre et prise des jours de repos',
      facts: [
        { value: '1/3', label: 'des jours du compte de temps disponible posés au choix du salarié', ref: 'syntec-c5' },
        { value: '+3 mois', label: 'délai max. après la période de référence pour les prendre', ref: 'syntec-c5' },
        { value: '12 jours', label: 'de repos complémentaires sur demande individuelle', ref: 'syntec-c2-a5' },
      ],
      points: [
        {
          text: "En forfait jours, le nombre de jours de repos varie d'une année à l'autre, selon les jours fériés notamment, pour ne pas dépasser 218 jours travaillés. Le salarié les pose par journée entière, à son choix, en concertation avec sa hiérarchie.",
          refs: ['syntec-c2-a4-6'],
        },
        {
          text: "En accord avec l'employeur, le salarié en forfait jours peut renoncer à des jours de repos contre une majoration d'au moins 20 % jusqu'à 222 jours travaillés, et d'au moins 35 % au-delà, sans jamais dépasser 230 jours. La majoration est fixée par avenant au contrat.",
          refs: ['syntec-c2-a4-6'],
        },
        {
          text: "Les jours de RTT peuvent être gérés dans un compte de temps disponible (CTD), sur 12 mois consécutifs. Selon l'accord de 1999, un tiers des jours est posé à l'initiative du salarié. Le reste l'est à l'initiative de l'employeur, par exemple en période d'intercontrat ou pour récupérer une suractivité.",
          refs: ['syntec-c5'],
        },
        {
          text: "Les jours du CTD doivent être pris dans la période de référence ou au plus 3 mois après. Au-delà de 15 jours sur le compte, l'entreprise veille à ce que 5 jours soient pris dans les 2 mois. Un solde positif peut alimenter un compte épargne-temps, et un solde négatif est remis à zéro en fin de période.",
          refs: ['syntec-c5'],
        },
        {
          text: "Un salarié en mission chez un client où l'horaire est strictement de 35 heures par semaine n'acquiert pas de jours disponibles en plus pendant cette période.",
          refs: ['syntec-c5'],
        },
        {
          text: "Tout salarié peut demander jusqu'à 12 jours de repos complémentaires, qu'il récupère selon les modalités fixées par l'entreprise. L'employeur répond par écrit, accord ou refus motivé.",
          refs: ['syntec-c2-a5'],
        },
        {
          text: "Arrivée en cours d'année : le plafond de 219 jours de la modalité 2 ne s'applique qu'après un an de présence. En forfait jours, le nombre de jours dus est proratisé : 218 × semaines travaillées / 47.",
          refs: ['syntec-c2-a6', 'syntec-c2-a4-3-1'],
        },
      ],
    },
    {
      title: 'Syntec : modulation sur l\'année (modalité standard)',
      facts: [
        { value: '46 h', label: 'maximum sur une semaine', ref: 'syntec-c3-a1' },
        { value: '43 h', label: 'en moyenne sur 12 semaines', ref: 'syntec-c3-a1' },
        { value: '28 h', label: 'minimum par semaine', ref: 'syntec-c3-a1' },
        { value: '8 jours', label: 'délai de prévenance', ref: 'syntec-c3-a1' },
      ],
      points: [
        {
          kind: 'difference',
          text: "Délai de prévenance. L'horaire varie autour de 35 heures, et les semaines hautes et basses se compensent sur 12 mois. Un programme indicatif est communiqué chaque trimestre, et tout changement d'horaire est annoncé 8 jours à l'avance, contre 7 jours dans le Code à défaut d'accord.",
          refs: ['syntec-c3-a1', 'L3121-47'],
        },
        {
          text: "Seules les heures faites au-delà de l'horaire annuel sont des heures supplémentaires. Le salaire mensuel est lissé sur l'année, quel que soit l'horaire réel.",
          refs: ['syntec-c3-a1'],
        },
        {
          kind: 'contradiction',
          text: "Contingent d'heures supplémentaires. Selon l'accord de 1999, en cas d'annualisation, il est de 90 heures par an et par salarié, ou 130 heures par accord d'entreprise. Selon l'article 6.2 de la convention, plus récent, il est de 130 heures pour les ETAM, et c'est celui du Code (220 heures) qui s'applique aux cadres. L'article 6.2 se dit « complété » par l'accord de 1999, sans préciser lequel prévaut. Le Code prévoit 220 heures à défaut d'accord.",
          refs: ['syntec-c4-a2', 'syntec-t6-6-2', 'D3121-24'],
        },
      ],
    },
    {
      title: 'Syntec : repos, charge de travail et déconnexion',
      points: [
        {
          text: "Les salariés en forfait jours ont droit à 11 heures de repos quotidien et 35 heures de repos hebdomadaire consécutives. L'amplitude d'une journée ne peut pas dépasser 13 heures. L'employeur met en place un outil de suivi du respect de ces repos.",
          refs: ['syntec-c2-a4-8-1'],
        },
        {
          text: "Le salarié peut lancer une alerte écrite sur sa charge de travail. L'employeur doit le recevoir dans les 8 jours et répondre par écrit. Un entretien individuel sur la charge de travail a lieu au moins une fois par an.",
          refs: ['syntec-c2-a4-8-2', 'syntec-c2-a4-8-3'],
        },
        {
          text: "Tous les salariés ont un droit à la déconnexion : pas de sollicitation pendant les repos, pas d'obligation de répondre, et aucune sanction pour une absence de réponse. Au-delà de 250 salariés, l'entreprise nomme un référent à la déconnexion.",
          refs: ['syntec-c10'],
        },
      ],
    },
    {
      title: 'Ce que prévoit le Code du travail',
      facts: [
        { value: '1 607 h', label: 'seuil annuel légal des heures supplémentaires', ref: 'L3121-41' },
        { value: '218 jours', label: 'maximum légal du forfait jours', ref: 'L3121-64' },
        { value: '7 jours', label: 'délai de prévenance légal à défaut d\'accord', ref: 'L3121-47' },
      ],
      points: [
        {
          text: "Avec une répartition sur plus d'une semaine, les heures supplémentaires se comptent en fin de période. Sur un an, ce sont les heures au-delà de 1 607 heures, ou d'une limite plus basse fixée par l'accord.",
          refs: ['L3121-41', 'L3121-44'],
        },
        {
          text: "Sans accord, l'employeur peut répartir la durée du travail sur 9 semaines au plus s'il a moins de 50 salariés, sur 4 semaines sinon, avec un délai de prévenance de 7 jours.",
          refs: ['L3121-45', 'L3121-47', 'D3121-27'],
        },
        {
          kind: 'difference',
          text: "Rachat de jours de repos. Le Code autorise la renonciation à des jours de repos en forfait jours avec une majoration d'au moins 10 %, et jusqu'à 235 jours sans précision de l'accord. La convention Syntec est plus protectrice : au moins 20 % puis 35 %, et 230 jours au plus.",
          refs: ['L3121-59', 'L3121-66', 'syntec-c2-a4-6'],
        },
        {
          text: "Les jours de RTT comptent comme du travail effectif pour l'acquisition des congés payés.",
          refs: ['L3141-5'],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Combien de jours de RTT vais-je avoir cette année ?",
      answer:
        "Le Code du travail ne fixe aucun nombre de jours de RTT : ils viennent d'un accord qui répartit le temps de travail sur plus d'une semaine. Dans la branche Syntec, cela dépend de votre modalité.\nForfait jours : vous travaillez au plus 218 jours par an, journée de solidarité incluse. Le nombre de jours de repos varie donc d'une année à l'autre, selon notamment les jours fériés qui tombent en semaine.\nRéalisation de missions : au plus 219 jours travaillés par an, sans compter les jours d'ancienneté conventionnels.\nModalité standard : 35 heures en moyenne, et au plus 1 610 heures par an.\nUn accord d'entreprise peut prévoir mieux. Le calculateur de la fiche fait le compte pour une année donnée.",
      refs: ['L3121-44', 'syntec-c2-a4-3', 'syntec-c2-a4-6', 'syntec-c2-a3', 'syntec-c2-a2'],
    },
    {
      question: 'Qui choisit les dates de mes jours de RTT ?',
      answer:
        "Le Code laisse la question à l'accord collectif. Dans la branche Syntec :\nForfait jours : vous posez vos jours de repos par journée entière, à votre choix, en concertation avec votre hiérarchie et dans le respect du bon fonctionnement du service.\nCompte de temps disponible (CTD) : un tiers des jours est pris à votre initiative. Les autres le sont à l'initiative de l'employeur, par exemple pendant un intercontrat, si vous n'êtes pas présent dans l'entreprise, ou pour récupérer une période de suractivité.",
      refs: ['L3121-44', 'syntec-c2-a4-6', 'syntec-c5'],
    },
    {
      question: 'Mes jours de RTT non pris sont-ils perdus ?',
      answer:
        "Le Code du travail ne fixe pas de règle : c'est l'accord qui organise la prise des jours. Pour le compte de temps disponible Syntec, les jours doivent être pris pendant la période de référence de 12 mois ou au plus tard 3 mois après, et cette prise est obligatoire. Si le compte dépasse 15 jours, l'entreprise veille à ce que 5 jours soient pris dans les 2 mois. Un solde positif peut alimenter un compte épargne-temps, s'il en existe un. Un solde négatif est remis à zéro.\nPour les jours de repos du forfait jours, l'accord Syntec ne prévoit pas de report : renseignez-vous sur l'accord de votre entreprise.",
      refs: ['syntec-c5'],
    },
    {
      kind: 'difference',
      question: 'Puis-je me faire payer des jours de RTT au lieu de les prendre ?',
      answer:
        "En forfait jours, oui, si l'employeur est d'accord : vous renoncez à des jours de repos contre une majoration de salaire, fixée par un avenant écrit.\nCode du travail : majoration d'au moins 10 %, avenant valable pour l'année en cours et non reconduit tacitement, et 235 jours travaillés au plus si l'accord collectif ne dit rien.\nConvention Syntec : majoration d'au moins 20 % jusqu'à 222 jours travaillés et d'au moins 35 % au-delà, sans jamais dépasser 230 jours.",
      refs: ['L3121-59', 'L3121-66', 'syntec-c2-a4-6'],
    },
    {
      question: 'Les jours de RTT comptent-ils pour acquérir des congés payés ?',
      answer:
        "Oui. Les jours de repos accordés par un accord qui répartit le temps de travail sur plus d'une semaine comptent comme du travail effectif pour calculer les congés payés. La convention Syntec dit la même chose.",
      refs: ['L3141-5', 'syntec-t5-5-5'],
    },
    {
      question: "J'arrive en cours d'année : combien de jours dois-je travailler ?",
      answer:
        "Forfait jours Syntec : le nombre de jours est calculé au prorata, 218 × nombre de semaines travaillées / 47.\nRéalisation de missions : le plafond de 219 jours ne s'applique qu'après un an de présence dans l'entreprise.",
      refs: ['syntec-c2-a4-3-1', 'syntec-c2-a6'],
    },
    {
      kind: 'contradiction',
      question: 'Pourquoi parle-t-on de 1 607 heures et de 1 610 heures ?',
      answer:
        "Le Code du travail compte comme supplémentaires les heures faites au-delà de 1 607 heures sur une année, quand le temps de travail est réparti sur l'année. L'accord Syntec fixe l'horaire annuel de la modalité standard à 1 610 heures au plus. Les heures entre 1 607 et 1 610 sont donc normales selon l'accord, et supplémentaires selon le Code. Aucun des deux textes ne règle cet écart.",
      refs: ['L3121-41', 'syntec-c2-a2'],
    },
    {
      question: 'Puis-je demander des jours de repos en plus de mes RTT ?',
      answer:
        "Dans la branche Syntec, chaque salarié peut demander jusqu'à 12 jours de repos complémentaires. Ce ne sont pas des jours offerts : vous récupérez le temps correspondant selon les modalités fixées par l'entreprise, et ces heures récupérées ne sont pas des heures supplémentaires. L'employeur répond par écrit, par un accord ou un refus motivé.",
      refs: ['syntec-c2-a5'],
    },
  ],
  situations: [
    {
      id: 'forfait-arrivee',
      component: 'rtt-forfait-arrivee',
      title: "Cadre au forfait jours qui arrive en cours d'année",
      summary:
        "Un cadre Syntec au forfait annuel de 218 jours est embauché en cours d'année. Faites glisser sa date d'arrivée pour voir combien de jours il doit travailler jusqu'au 31 décembre, et combien de jours de repos il lui reste.",
      points: [
        {
          text: "Le forfait Syntec compte au plus 218 jours de travail par an, journée de solidarité incluse, pour un salarié présent toute l'année avec des droits à congés payés complets. L'année va du 1er janvier au 31 décembre.",
          refs: ['syntec-c2-a4-3', 'syntec-c2-a4-3-1'],
        },
        {
          text: "Année incomplète : nombre de jours à travailler = 218 × semaines travaillées / 47, 47 semaines étant 52 semaines moins 5 semaines de congés payés. L'entreprise fixe ensuite le nombre de jours de repos de la période.",
          refs: ['syntec-c2-a4-3-1'],
        },
        {
          text: "Le texte parle d'abord de la « durée en semaines restant à courir jusqu'à la fin de l'année », puis de « semaines travaillées » dans la formule. Il ne dit pas si les semaines de congé payé prises après l'arrivée sont à retirer. La situation calcule les deux lectures.",
          refs: ['syntec-c2-a4-3-1'],
        },
        {
          text: "Le nombre de jours de repos varie d'une année à l'autre, notamment selon les jours fériés. Le salarié les pose par journée entière, à son choix, en concertation avec sa hiérarchie.",
          refs: ['syntec-c2-a4-6'],
        },
        {
          text: "Le Code fixe la limite du forfait en jours à 218 jours par an, sans formule pour une année incomplète.",
          refs: ['L3121-64'],
        },
      ],
    },
    {
      id: 'forfait-rachat',
      component: 'rtt-rachat',
      title: 'Renoncer à des jours de repos en forfait jours',
      summary:
        "Un cadre au forfait jours accepte de travailler au-delà de 218 jours contre une majoration de salaire. Faites varier le nombre de jours travaillés pour comparer le minimum du Code et celui de la convention Syntec.",
      points: [
        {
          text: "Le salarié qui le souhaite peut, en accord avec l'employeur et par écrit, renoncer à des jours de repos contre une majoration de salaire. Un avenant à la convention de forfait fixe le taux, valable pour l'année en cours et sans reconduction tacite.",
          refs: ['L3121-59', 'syntec-c2-a4-6'],
        },
        {
          kind: 'difference',
          text: "Taux de majoration. Code : au moins 10 %. Convention Syntec : au moins 20 % jusqu'à 222 jours travaillés, et au moins 35 % au-delà.",
          refs: ['L3121-59', 'syntec-c2-a4-6'],
        },
        {
          kind: 'difference',
          text: "Nombre maximal de jours. Code : 235 jours, mais seulement à défaut de précision dans l'accord collectif, qui peut fixer ce maximum. Convention Syntec : le rachat ne peut pas porter le nombre de jours travaillés au-delà de 230.",
          refs: ['L3121-66', 'L3121-64', 'syntec-c2-a4-6'],
        },
        {
          text: "Aucun des deux textes ne dit sur quelle base calculer le salaire d'une journée. La situation l'estime à salaire annuel / 218.",
          refs: ['L3121-59', 'syntec-c2-a4-6'],
        },
      ],
    },
  ],
  articles: {
    'L3121-41':
      "Lorsqu'est mis en place un dispositif d'aménagement du temps de travail sur une période de référence supérieure à la semaine, les heures supplémentaires sont décomptées à l'issue de cette période de référence.\n\nCette période de référence ne peut dépasser trois ans en cas d'accord collectif et neuf semaines en cas de décision unilatérale de l'employeur.\n\nSi la période de référence est annuelle, constituent des heures supplémentaires les heures effectuées au delà de 1 607 heures.\n\nSi la période de référence est inférieure ou supérieure à un an, constituent des heures supplémentaires les heures effectuées au delà d'une durée hebdomadaire moyenne de trente-cinq heures calculée sur la période de référence.",
    'L3121-44':
      "En application de l'article L. 3121-41, un accord d'entreprise ou d'établissement ou, à défaut, une convention ou un accord de branche peut définir les modalités d'aménagement du temps de travail et organiser la répartition de la durée du travail sur une période supérieure à la semaine. Il prévoit :\n1° La période de référence, qui ne peut excéder un an ou, si un accord de branche l'autorise, trois ans ;\n2° Les conditions et délais de prévenance des changements de durée ou d'horaires de travail ;\n3° Les conditions de prise en compte, pour la rémunération des salariés, des absences ainsi que des arrivées et des départs en cours de période de référence.\n\nLorsque l'accord s'applique aux salariés à temps partiel, il prévoit les modalités de communication et de modification de la répartition de la durée et des horaires de travail.\n\nL'accord peut prévoir une limite annuelle inférieure à 1 607 heures pour le décompte des heures supplémentaires.\n\nSi la période de référence est supérieure à un an, l'accord prévoit une limite hebdomadaire, supérieure à trente-cinq heures, au delà de laquelle les heures de travail effectuées au cours d'une même semaine constituent en tout état de cause des heures supplémentaires dont la rémunération est payée avec le salaire du mois considéré. Si la période de référence est inférieure ou égale à un an, l'accord peut prévoir cette même limite hebdomadaire. Les heures supplémentaires résultant de l'application du présent alinéa n'entrent pas dans le décompte des heures travaillées opéré à l'issue de la période de référence mentionnée au 1°.\n\nL'accord peut prévoir que la rémunération mensuelle des salariés est indépendante de l'horaire réel et détermine alors les conditions dans lesquelles cette rémunération est calculée, dans le respect de l'avant-dernier alinéa.",
    'L3121-45':
      "A défaut d'accord mentionné à l'article L. 3121-44, l'employeur peut, dans des conditions fixées par décret, mettre en place une répartition sur plusieurs semaines de la durée du travail, dans la limite de neuf semaines pour les entreprises employant moins de cinquante salariés et dans la limite de quatre semaines pour les entreprises de cinquante salariés et plus.",
    'L3121-47':
      "A défaut de stipulations dans l'accord mentionné à l'article L. 3121-44, le délai de prévenance des salariés en cas de changement de durée ou d'horaires de travail est fixé à sept jours.",
    'D3121-24':
      "A défaut d'accord prévu au I de l'article L. 3121-33, le contingent annuel d'heures supplémentaires est fixé à deux cent vingt heures par salarié.\n\nLe premier alinéa ne s'applique pas aux salariés mentionnés à l'article L. 3121-56 qui ont conclu une convention de forfait en heures sur l'année.",
    'D3121-27':
      "A défaut d'accord prévu à l'article L. 3121-44, la durée du travail de l'entreprise ou de l'établissement peut être organisée sous forme de périodes de travail, chacune d'une durée au plus égale aux durées fixées à l'article L. 3121-45.\n\nL'employeur établit le programme indicatif de la variation de la durée du travail. Ce programme est soumis pour avis, avant sa première mise en œuvre, au comité social et économique, s'il existe.\n\nLes modifications du programme de la variation font également l'objet d'une consultation du comité social et économique, s'il existe.\n\nL'employeur communique au moins une fois par an au comité social et économique un bilan de la mise en œuvre du programme indicatif de la variation de la durée du travail.\n\nLes salariés sont prévenus des changements de leurs horaires de travail dans un délai de sept jours ouvrés au moins avant la date à laquelle ce changement intervient.",
    'L3121-59':
      "Le salarié qui le souhaite peut, en accord avec son employeur, renoncer à une partie de ses jours de repos en contrepartie d'une majoration de son salaire. L'accord entre le salarié et l'employeur est établi par écrit.\n\nUn avenant à la convention de forfait conclue entre le salarié et l'employeur détermine le taux de la majoration applicable à la rémunération de ce temps de travail supplémentaire, sans qu'il puisse être inférieur à 10 %. Cet avenant est valable pour l'année en cours. Il ne peut être reconduit de manière tacite.",
    'L3121-64':
      "I.-L'accord prévoyant la conclusion de conventions individuelles de forfait en heures ou en jours sur l'année détermine : […]\n3° Le nombre d'heures ou de jours compris dans le forfait, dans la limite de deux cent dix-huit jours s'agissant du forfait en jours ; […]\n\nL'accord peut fixer le nombre maximal de jours travaillés dans l'année lorsque le salarié renonce à une partie de ses jours de repos en application de l'article L. 3121-59. Ce nombre de jours doit être compatible avec les dispositions du titre III du présent livre relatives au repos quotidien, au repos hebdomadaire et aux jours fériés chômés dans l'entreprise et avec celles du titre IV relatives aux congés payés.",
    'L3121-66':
      "En cas de renonciation, par le salarié, à des jours de repos en application de l'article L. 3121-59 et à défaut de précision dans l'accord collectif mentionné à l'article L. 3121-64, le nombre maximal de jours travaillés dans l'année est de deux cent trente-cinq.",
    'L3141-5':
      "Sont considérées comme périodes de travail effectif pour la détermination de la durée du congé : […]\n4° Les jours de repos accordés au titre de l'accord collectif conclu en application de l'article L. 3121-44 ; […]",
  },
};
