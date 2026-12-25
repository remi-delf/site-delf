// DELF B1 – Compréhension des écrits – Sujet 1 (examen blanc).
// EN COURS (branche de test) : l'exercice 1 est au nouveau format (8 points) ; l'exercice 2 est encore l'ancien (15 points).
// Le total (23) reviendra à 25 quand les exercices 2 et 3 seront refaits (8 et 9 points).
//
// Exercice 1 : généré par script à partir du fichier du propriétaire (B1_CE_exercice1_FINAL_v1.txt), textes recopiés tels quels.
// « format: "tableau" » : 4 critères (« criteres »), et pour chaque annonce un tableau OUI / NON (une question par ligne, 0,5 point).
// Seul ajout : <span data-s="A1">…</span> autour de la justification (annonce A, critère 1), surlignée à la correction.
//
// Exercice 2 : généré par script à partir du fichier du propriétaire (B1_comprehension_ecrits_examen_corrige.txt) :
// consignes, documents, questions, choix et corrigé recopiés tels quels.
// Seul ajout : <span data-s="qN">…</span> autour de la preuve de la question N, surlignée à la correction.
// Pas d'explication à la correction (choix du propriétaire) : bonne réponse et preuve.
// « titre » : titre du fichier, tel quel. « titreAffiche » : le même, avec une majuscule au début seulement
// (choix du propriétaire), c'est lui qui est affiché.
// « consigne » : un paragraphe par ligne.
window.SUJET_B1_COMPREHENSION_ECRITS = {
 "numero": 1,
 "exercices": [
  {
   "titre": "Exercice 1",
   "format": "tableau",
   "points": 8,
   "bareme": "0,5 point par réponse",
   "consigne": "Vous cherchez un atelier pour le week-end. Il doit correspondre à ces critères :",
   "criteres": [
    "Activité en plein air",
    "Ouvert aux débutants",
    "Matériel fourni",
    "Rencontre avec des personnes d'autres pays"
   ],
   "consigneFin": "Pour chaque annonce, cochez OUI si elle correspond au critère ou NON si elle ne correspond pas.",
   "documents": [
    {
     "id": "A",
     "titre": "ANNONCE A - La photographie nature",
     "titreAffiche": "ANNONCE A - La photographie nature",
     "html": "<p>Vous aimez observer les paysages et garder de beaux souvenirs de vos promenades ? Notre association organise un atelier de photographie <span data-s=\"A1\">dans les collines</span>, le samedi matin. Pendant trois heures, vous photographierez les arbres, les animaux et les villages avec les conseils d'un photographe expérimenté. Attention : cette activité s'adresse aux personnes <span data-s=\"A2\">qui maîtrisent déjà les principales techniques</span> de prise de vue. <span data-s=\"A3\">Vous n'avez rien à apporter</span> : des appareils photo et leurs accessoires vous attendent au point de départ. Les participants sont des habitants des villages voisins, <span data-s=\"A4\">tous nés dans la région</span>.</p>"
    },
    {
     "id": "B",
     "titre": "ANNONCE B - Cuisine du monde : un voyage gourmand",
     "titreAffiche": "ANNONCE B - Cuisine du monde : un voyage gourmand",
     "html": "<p>Vous souhaitez découvrir de nouvelles saveurs sans quitter votre ville ? Rejoignez notre atelier du dimanche après-midi ! <span data-s=\"B1\">Dans une cuisine professionnelle</span>, vous préparerez plusieurs spécialités venues des quatre coins du monde. <span data-s=\"B2\">Aucune expérience derrière les fourneaux n'est nécessaire</span> : notre chef vous accompagnera étape par étape. En revanche, <span data-s=\"B3\">chacun doit venir avec son couteau, son tablier et ses boîtes</span>. Notre groupe accueille régulièrement <span data-s=\"B4\">des personnes arrivées de différents continents</span> et installées depuis peu dans la ville. C'est une belle occasion de découvrir leurs traditions et de partager un repas dans une ambiance conviviale.</p>"
    },
    {
     "id": "C",
     "titre": "ANNONCE C - Les mains dans la terre",
     "titreAffiche": "ANNONCE C - Les mains dans la terre",
     "html": "<p>Envie de passer votre samedi au contact de la nature et de faire de nouvelles connaissances ? <span data-s=\"C1\">Notre jardin partagé</span> vous accueille pour une journée consacrée à la culture des légumes et des plantes aromatiques. <span data-s=\"C2\">Que vous n'ayez jamais touché une pelle</span> ou que vous souhaitiez simplement progresser, nos animateurs vous guideront à chaque étape. Venez les mains vides : <span data-s=\"C3\">gants, outils et graines vous seront prêtés gratuitement</span>. Notre association réunit des jardiniers <span data-s=\"C4\">originaires du Sénégal, du Vietnam, du Pérou</span> et de bien d'autres endroits du globe. Vous pourrez apprendre avec eux de nouvelles façons de cultiver un potager.</p>"
    },
    {
     "id": "D",
     "titre": "ANNONCE D - Le plaisir de la poterie",
     "titreAffiche": "ANNONCE D - Le plaisir de la poterie",
     "html": "<p>Venez façonner l'argile et créer vos propres objets décoratifs ! Notre atelier a lieu chaque dimanche après-midi <span data-s=\"D1\">dans la grande salle d'un ancien bâtiment rénové</span>. La séance est <span data-s=\"D2\">réservée aux personnes qui ont déjà suivi au moins un stage</span> de poterie, car une bonne connaissance des gestes de base est indispensable. L'argile, les instruments de sculpture et les tabliers sont <span data-s=\"D3\">compris dans le prix</span>. Les membres du groupe <span data-s=\"D4\">ont tous grandi dans la commune</span> et se connaissent souvent depuis l'enfance. Ils aiment partager leur passion et leurs expériences. Chacun repart avec sa création après la cuisson.</p>"
    }
   ],
   "questions": [
    {
     "n": "A1",
     "doc": "A",
     "s": "A1",
     "q": "1. Activité en plein air",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 0,
     "p": 0.5
    },
    {
     "n": "A2",
     "doc": "A",
     "s": "A2",
     "q": "2. Ouvert aux débutants",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 1,
     "p": 0.5
    },
    {
     "n": "A3",
     "doc": "A",
     "s": "A3",
     "q": "3. Matériel fourni",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 0,
     "p": 0.5
    },
    {
     "n": "A4",
     "doc": "A",
     "s": "A4",
     "q": "4. Rencontre avec des personnes d'autres pays",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 1,
     "p": 0.5
    },
    {
     "n": "B1",
     "doc": "B",
     "s": "B1",
     "q": "1. Activité en plein air",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 1,
     "p": 0.5
    },
    {
     "n": "B2",
     "doc": "B",
     "s": "B2",
     "q": "2. Ouvert aux débutants",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 0,
     "p": 0.5
    },
    {
     "n": "B3",
     "doc": "B",
     "s": "B3",
     "q": "3. Matériel fourni",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 1,
     "p": 0.5
    },
    {
     "n": "B4",
     "doc": "B",
     "s": "B4",
     "q": "4. Rencontre avec des personnes d'autres pays",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 0,
     "p": 0.5
    },
    {
     "n": "C1",
     "doc": "C",
     "s": "C1",
     "q": "1. Activité en plein air",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 0,
     "p": 0.5
    },
    {
     "n": "C2",
     "doc": "C",
     "s": "C2",
     "q": "2. Ouvert aux débutants",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 0,
     "p": 0.5
    },
    {
     "n": "C3",
     "doc": "C",
     "s": "C3",
     "q": "3. Matériel fourni",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 0,
     "p": 0.5
    },
    {
     "n": "C4",
     "doc": "C",
     "s": "C4",
     "q": "4. Rencontre avec des personnes d'autres pays",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 0,
     "p": 0.5
    },
    {
     "n": "D1",
     "doc": "D",
     "s": "D1",
     "q": "1. Activité en plein air",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 1,
     "p": 0.5
    },
    {
     "n": "D2",
     "doc": "D",
     "s": "D2",
     "q": "2. Ouvert aux débutants",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 1,
     "p": 0.5
    },
    {
     "n": "D3",
     "doc": "D",
     "s": "D3",
     "q": "3. Matériel fourni",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 0,
     "p": 0.5
    },
    {
     "n": "D4",
     "doc": "D",
     "s": "D4",
     "q": "4. Rencontre avec des personnes d'autres pays",
     "choix": [
      "OUI",
      "NON"
     ],
     "r": 1,
     "p": 0.5
    }
   ]
  },
  {
   "titre": "Exercice 2",
   "points": 15,
   "consigne": "Vous lisez un article dans un magazine consacré à la vie quotidienne et aux loisirs.\nLisez le texte, puis répondez aux quinze questions.",
   "documents": [
    {
     "id": "d1",
     "titre": "APPRENDRE À NAGER À L’ÂGE ADULTE : UN NOUVEAU DÉPART",
     "titreAffiche": "Texte – Apprendre à nager à l’âge adulte : un nouveau départ",
     "html": "<p>Pendant longtemps, beaucoup d’adultes qui ne savent pas nager évitent les piscines et les plages. <span data-s=\"q11\">Certains ont peur de l’eau, tandis que d’autres n’ont jamais eu l’occasion d’apprendre.</span> <span data-s=\"q12\">Pourtant, de plus en plus de centres sportifs proposent aujourd’hui des cours spécialement conçus pour eux.</span> Cette évolution rappelle que l’apprentissage n’est pas réservé aux enfants.</p><p><span data-s=\"q13\">Dans la ville de Val-des-Sources, la piscine municipale a ouvert un groupe pour débutants adultes il y a deux ans.</span> Au départ, seulement six personnes se sont inscrites. <span data-s=\"q14\">Aujourd’hui, le groupe accueille près de vingt-cinq participants chaque trimestre.</span> <span data-s=\"q15\">Les demandes viennent de jeunes parents, de nouveaux habitants et de retraités.</span> Certains veulent accompagner leurs enfants dans l’eau sans inquiétude.</p><p>Les premières séances ne ressemblent pas à un cours de natation classique. <span data-s=\"q16\">Avant d’apprendre à avancer, les participants prennent le temps de se familiariser avec l’eau.</span> <span data-s=\"q17\">Ils apprennent à mettre le visage dans l’eau, à souffler doucement et à retrouver leur équilibre.</span> <span data-s=\"q18\">Le professeur propose ensuite de petits exercices près du bord, puis dans une partie moins profonde du bassin.</span> Chacun avance à son rythme ; personne n’est obligé de faire un exercice qui lui semble trop difficile.</p><p>L’ambiance joue également un rôle important. <span data-s=\"q19\">Dans un cours pour enfants, les jeux et les déplacements rapides occupent souvent une grande place, alors que les adultes ont parfois besoin de comprendre chaque étape avant d’essayer.</span> <span data-s=\"q20\">C’est pourquoi les groupes restent petits et le professeur encourage les participants à parler de leurs difficultés.</span> Plusieurs élèves disent que cette expérience partagée les aide à continuer.</p><p>Les progrès ne sont pas toujours réguliers. <span data-s=\"q21\">Une personne peut réussir un exercice un jour, puis retrouver sa peur à la séance suivante.</span> La responsable explique que ce n’est pas un échec. <span data-s=\"q22\">Il faut parfois plusieurs semaines pour accepter de mettre la tête sous l’eau, et davantage de temps pour traverser le bassin sans aide.</span> <span data-s=\"q23\">Comparés aux cours intensifs, qui cherchent à obtenir des résultats rapides, ces cours prennent donc plus de temps. En revanche, ils permettent de construire une confiance plus solide et de respecter les besoins de chacun.</span></p><p>Le prix peut cependant représenter un obstacle. <span data-s=\"q24\">À Val-des-Sources, un trimestre coûte cent huit euros, sans compter le transport pour les habitants des villages voisins.</span> La municipalité propose quelques réductions aux personnes qui disposent de revenus modestes, mais elles ne couvrent pas toutes les demandes. Plusieurs associations souhaitent donc financer des places supplémentaires. Elles estiment que savoir nager est une compétence utile pour la sécurité, et pas simplement une activité de loisir.</p><p><span data-s=\"q25\">À mon avis, ces cours devraient être proposés dans davantage de villes.</span> Le but n’est pas de faire de chacun un excellent nageur, mais de permettre à tous de se sentir en sécurité. Bien sûr, les piscines doivent trouver des professeurs disponibles et des horaires adaptés aux personnes qui travaillent. Pourtant, les résultats observés à Val-des-Sources montrent qu’un apprentissage patient peut changer le rapport à l’eau. Pour certains participants, le plus grand succès n’est pas de parcourir une longue distance : c’est simplement d’oser entrer dans le bassin.</p>"
    }
   ],
   "questions": [
    {
     "n": 11,
     "doc": "d1",
     "s": "q11",
     "q": "Pourquoi certains adultes évitent-ils les piscines et les plages ?",
     "choix": [
      "Ils préfèrent pratiquer d'autres sports.",
      "Ils ont peur de l'eau ou n'ont jamais appris à nager.",
      "Ils trouvent les installations trop éloignées de chez eux."
     ],
     "r": 1,
     "p": 1
    },
    {
     "n": 12,
     "doc": "d1",
     "s": "q12",
     "q": "Quelle évolution observe-t-on dans les centres sportifs ?",
     "choix": [
      "Ils proposent davantage de cours pour les adultes débutants.",
      "Ils remplacent les cours de natation par des activités sportives.",
      "Ils réservent les piscines aux enfants pendant les vacances."
     ],
     "r": 0,
     "p": 1
    },
    {
     "n": 13,
     "doc": "d1",
     "s": "q13",
     "q": "Depuis quand le groupe pour adultes existe-t-il à Val-des-Sources ?",
     "choix": [
      "Depuis six mois.",
      "Depuis cinq ans.",
      "Depuis deux ans."
     ],
     "r": 2,
     "p": 1
    },
    {
     "n": 14,
     "doc": "d1",
     "s": "q14",
     "q": "Combien de personnes participent aujourd'hui à ce groupe chaque trimestre ?",
     "choix": [
      "Près de quinze personnes.",
      "Près de vingt-cinq personnes.",
      "Près de quarante-cinq personnes."
     ],
     "r": 1,
     "p": 1
    },
    {
     "n": 15,
     "doc": "d1",
     "s": "q15",
     "q": "Quels types de personnes souhaitent apprendre à nager ?",
     "choix": [
      "Des parents, de nouveaux habitants et des retraités.",
      "Des sportifs de haut niveau et des entraîneurs de club.",
      "Des enfants, des étudiants et des touristes."
     ],
     "r": 0,
     "p": 1
    },
    {
     "n": 16,
     "doc": "d1",
     "s": "q16",
     "q": "Comment se déroulent les premières séances ?",
     "choix": [
      "Les participants commencent par traverser le bassin.",
      "Ils apprennent immédiatement plusieurs styles de nage.",
      "Ils découvrent progressivement le contact avec l'eau."
     ],
     "r": 2,
     "p": 1
    },
    {
     "n": 17,
     "doc": "d1",
     "s": "q17",
     "q": "Que doivent apprendre les participants au début ?",
     "choix": [
      "À plonger et à nager très vite.",
      "À mettre le visage dans l'eau et à souffler.",
      "À utiliser du matériel pour avancer dans le bassin."
     ],
     "r": 1,
     "p": 1
    },
    {
     "n": 18,
     "doc": "d1",
     "s": "q18",
     "q": "Comment le professeur organise-t-il les exercices après cette première étape ?",
     "choix": [
      "Il propose des exercices près du bord, puis en eau peu profonde.",
      "Il demande aux participants de nager seuls dans le grand bassin.",
      "Il organise directement des courses entre les participants."
     ],
     "r": 0,
     "p": 1
    },
    {
     "n": 19,
     "doc": "d1",
     "s": "q19",
     "q": "Quelle différence existe entre les cours pour enfants et ceux pour adultes ?",
     "choix": [
      "Les adultes apprennent uniquement grâce à des jeux.",
      "Les enfants prennent davantage de temps pour comprendre.",
      "Les adultes veulent parfois comprendre avant d'essayer."
     ],
     "r": 2,
     "p": 1
    },
    {
     "n": 20,
     "doc": "d1",
     "s": "q20",
     "q": "Pourquoi les groupes restent-ils petits ?",
     "choix": [
      "Pour réduire le prix des inscriptions.",
      "Pour que chacun puisse parler de ses difficultés.",
      "Pour réserver davantage de place aux professeurs du centre."
     ],
     "r": 1,
     "p": 1
    },
    {
     "n": 21,
     "doc": "d1",
     "s": "q21",
     "q": "Que peut-il arriver pendant l'apprentissage ?",
     "choix": [
      "Une personne peut retrouver sa peur après un succès.",
      "Tous les participants progressent toujours à la même vitesse.",
      "Les difficultés disparaissent après deux séances."
     ],
     "r": 0,
     "p": 1
    },
    {
     "n": 22,
     "doc": "d1",
     "s": "q22",
     "q": "Combien de temps peut-il parfois falloir pour accepter de mettre la tête sous l'eau ?",
     "choix": [
      "Quelques jours seulement.",
      "Au moins six mois.",
      "Plusieurs semaines."
     ],
     "r": 2,
     "p": 1
    },
    {
     "n": 23,
     "doc": "d1",
     "s": "q23",
     "q": "Quelle est la différence entre ces cours et les cours intensifs ?",
     "choix": [
      "Les cours intensifs sont réservés aux adultes expérimentés.",
      "Ils prennent plus de temps, mais renforcent la confiance.",
      "Les cours pour débutants demandent davantage d'efforts physiques."
     ],
     "r": 1,
     "p": 1
    },
    {
     "n": 24,
     "doc": "d1",
     "s": "q24",
     "q": "Pourquoi le prix des cours peut-il poser problème ?",
     "choix": [
      "Le trimestre et le transport peuvent coûter cher.",
      "Les réductions sont réservées aux personnes qui travaillent.",
      "Les participants doivent acheter leur propre matériel."
     ],
     "r": 0,
     "p": 1
    },
    {
     "n": 25,
     "doc": "d1",
     "s": "q25",
     "q": "Quelle est l'opinion de l'auteur sur ces cours ?",
     "choix": [
      "Ils devraient être remplacés par des cours pour enfants.",
      "Ils devraient être réservés aux personnes qui partent en vacances.",
      "Ils devraient être proposés dans davantage de villes."
     ],
     "r": 2,
     "p": 1
    }
   ]
  }
 ]
};
