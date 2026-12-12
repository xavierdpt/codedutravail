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
  articles: {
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
  },
};
