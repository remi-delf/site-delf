// DELF B1 – Compréhension des écrits – Sujet 1 (examen blanc).
// 3 exercices : 8 + 8 + 9 = 25 points.
//
// Exercice 1 : généré par script à partir du fichier du propriétaire (B1_CE_exercice1_FINAL_v1.txt), textes recopiés tels quels.
// « format: "tableau" » : 4 critères (« criteres »), et pour chaque annonce un tableau OUI / NON (une question par ligne, 0,5 point).
// Seul ajout : <span data-s="A1">…</span> autour de la justification (annonce A, critère 1), surlignée à la correction.
//
// Exercice 2 : généré par script à partir du fichier du propriétaire (B1_CE_exercice2.txt), textes recopiés tels quels,
// avec un mot ajouté par le propriétaire (« je rentrais parfois tard, après… », texte et preuve de la question 3).
// Consigne validée par le propriétaire (absente du fichier). Vrai / Faux : 2 choix, sans lettres.
//
// Exercice 3 : généré par script à partir du fichier du propriétaire (B1_CE_exercice3.txt), textes recopiés tels quels, sauf
// 3 changements validés par le propriétaire : question 4 reformulée (« À quoi voit-on que… »), titre sans majuscules,
// ligne « Vrai ou faux ? » ajoutée aux questions 5 et 7.
//
// Exercices 2 et 3 :
// Seul ajout : <span data-s="qN">…</span> autour de la preuve de la question N, surlignée à la correction.
// « titreAffiche » : le titre affiché. « consigne » : un paragraphe par ligne. « precision » : ligne sous la question.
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
   "points": 8,
   "consigne": "Vous lisez cet article dans un magazine.\nLisez le texte, puis répondez aux questions.",
   "documents": [
    {
     "id": "d1",
     "titre": "La colocation entre générations : une expérience à partager ?",
     "titreAffiche": "La colocation entre générations : une expérience à partager ?",
     "html": "<p>Face au prix élevé des logements, certains étudiants choisissent une solution différente : vivre chez une personne âgée. Ce type de colocation permet à deux générations de partager un même logement, mais aussi des moments de vie. En échange d’un loyer réduit ou de petits services, le jeune locataire profite d’une chambre chez son hôte. Cette formule attire de plus en plus de personnes, même si elle demande quelques efforts d’adaptation.</p><p>Nora, 22 ans, étudiante en histoire, a découvert cette possibilité grâce à une annonce sur Internet. Elle habite depuis six mois chez Madeleine, une retraitée de 78 ans. « <span data-s=\"q1\">Je ne pouvais pas payer un appartement seule avec mon petit budget.</span> Ici, je verse une somme raisonnable chaque mois et j’ai une chambre agréable. En plus, nous dînons souvent ensemble. Madeleine me raconte sa jeunesse et moi, je lui parle de mes études. <span data-s=\"q2\">J’ai aussi appris à préparer plusieurs recettes qu’elle connaît depuis longtemps.</span> Au départ, j’avais peur de perdre mon indépendance, mais nous avons fixé des règles simples. Je peux recevoir des amis si je la préviens à l’avance. Pour moi, c’est une très bonne expérience. »</p><p>Samir, 24 ans, a vécu une situation moins facile. Il a partagé pendant un an la maison d’un ancien professeur à la retraite. « Au début, tout se passait bien. Je payais moins cher que dans une résidence étudiante et je pouvais travailler dans une pièce calme. Mais nous n’avions pas les mêmes habitudes. <span data-s=\"q3\">Mon hôte se couchait très tôt et n’aimait pas entendre du bruit le soir. De mon côté, je rentrais parfois tard, après mes cours ou mes activités.</span> <span data-s=\"q4\">Nous avons essayé de trouver un accord, mais les désaccords revenaient régulièrement.</span> J’ai finalement préféré chercher un studio. Je pense que cette formule peut fonctionner, mais il faut discuter clairement des horaires et des habitudes avant de commencer. »</p><p>Hélène, 69 ans, accueille une étudiante depuis deux ans. Elle apprécie cette présence au quotidien, surtout depuis qu’elle vit seule. « <span data-s=\"q5\">Cela me fait plaisir d’avoir quelqu’un avec qui échanger quelques mots. La jeune fille m’aide parfois à utiliser mon ordinateur et elle m’accompagne au marché quand elle est disponible.</span> En retour, je lui propose une chambre à un prix accessible. <span data-s=\"q6\">Cependant, je ne considère pas cette jeune personne comme une aide à domicile.</span> Elle a ses études, ses amis et ses projets. Il ne faut donc pas attendre d’elle qu’elle soit toujours présente ou qu’elle s’occupe de toutes les tâches de la maison. Chacun doit garder sa liberté. »</p><p>La colocation entre générations peut donc apporter beaucoup aux deux personnes, à condition de bien préparer la vie commune. <span data-s=\"q7\">Avant de s’engager, il est important de parler des attentes de chacun et de définir quelques règles.</span> Une bonne entente ne dépend pas de l’âge, mais surtout du respect et de la communication.</p>"
    }
   ],
   "questions": [
    {
     "n": 1,
     "doc": "d1",
     "s": "q1",
     "q": "Pourquoi Nora a-t-elle choisi cette forme de logement ?",
     "choix": [
      "Elle voulait surtout éviter de passer ses soirées seule.",
      "Elle cherchait un logement adapté à ses moyens.",
      "Elle voulait apprendre à cuisiner avec une retraitée."
     ],
     "r": 1,
     "p": 1
    },
    {
     "n": 2,
     "doc": "d1",
     "s": "q2",
     "q": "Grâce à Madeleine, Nora a développé un nouveau savoir-faire.",
     "precision": "Vrai ou faux ?",
     "choix": [
      "Vrai",
      "Faux"
     ],
     "r": 0,
     "p": 1
    },
    {
     "n": 3,
     "doc": "d1",
     "s": "q3",
     "q": "Quelle difficulté Samir a-t-il rencontrée pendant cette colocation ?",
     "choix": [
      "Son hôte refusait de partager les dépenses du logement.",
      "Il ne disposait pas d’un endroit suffisamment calme pour étudier.",
      "Leurs rythmes de vie étaient difficiles à concilier."
     ],
     "r": 2,
     "p": 1
    },
    {
     "n": 4,
     "doc": "d1",
     "s": "q4",
     "q": "Après en avoir parlé, Samir et son hôte ont réussi à mieux vivre ensemble.",
     "precision": "Vrai ou faux ?",
     "choix": [
      "Vrai",
      "Faux"
     ],
     "r": 1,
     "p": 1
    },
    {
     "n": 5,
     "doc": "d1",
     "s": "q5",
     "q": "Pourquoi Hélène apprécie-t-elle la présence de son étudiante ?",
     "choix": [
      "Elle aime avoir une personne avec qui parler et partager certaines activités.",
      "Elle est surtout contente de recevoir un revenu en plus chaque mois.",
      "Elle souhaite transmettre son expérience professionnelle à une jeune personne."
     ],
     "r": 0,
     "p": 1
    },
    {
     "n": 6,
     "doc": "d1",
     "s": "q6",
     "q": "Que veut faire comprendre Hélène au sujet de la jeune personne qu’elle accueille ?",
     "choix": [
      "Elle doit s’occuper régulièrement de l’entretien de la maison.",
      "Elle devrait consacrer davantage de temps à la personne âgée.",
      "Son aide est la bienvenue, mais on ne peut pas l’exiger d’elle."
     ],
     "r": 2,
     "p": 1.5
    },
    {
     "n": 7,
     "doc": "d1",
     "s": "q7",
     "q": "Selon l’article, quelle condition favorise la réussite d’une colocation entre générations ?",
     "choix": [
      "Choisir une personne qui possède les mêmes habitudes et le même mode de vie.",
      "Exprimer ses besoins et se mettre d’accord sur le fonctionnement du logement.",
      "Prévoir des activités communes pour éviter que chacun reste de son côté."
     ],
     "r": 1,
     "p": 1.5
    }
   ]
  },
  {
   "titre": "Exercice 3",
   "points": 9,
   "consigne": "Lisez l’article puis répondez aux questions en choisissant la bonne réponse ou en indiquant si les affirmations sont vraies ou fausses.",
   "documents": [
    {
     "id": "d1",
     "titre": "Le télétravail : plus de liberté, mais à quel prix ?",
     "titreAffiche": "Le télétravail : plus de liberté, mais à quel prix ?",
     "html": "<p>Depuis quelques années, le télétravail occupe une place de plus en plus importante dans le monde professionnel. <span data-s=\"q1\">De nombreux salariés peuvent désormais exercer leur activité depuis leur domicile, au lieu de se rendre chaque jour dans les locaux de leur entreprise.</span> Cette organisation, qui s’est développée rapidement, transforme les habitudes de travail. Elle présente des avantages réels, mais elle soulève aussi plusieurs difficultés.</p><p>Le premier avantage souvent cité est le temps gagné sur les déplacements. Dans les grandes villes, certains employés passent parfois plusieurs heures par semaine dans les transports. <span data-s=\"q2\">En travaillant chez eux, ils peuvent utiliser ce temps pour se reposer, préparer les repas ou pratiquer une activité personnelle.</span> Le télétravail permet également une meilleure organisation de la journée. Par exemple, certains salariés peuvent commencer plus tôt et terminer leur travail avant l’heure habituelle, à condition de respecter leurs horaires et leurs missions. Cette souplesse peut améliorer leur qualité de vie.</p><p>Cependant, travailler chez soi ne signifie pas forcément travailler dans de meilleures conditions. <span data-s=\"q3\">Tout le monde ne possède pas une pièce calme ou un bureau adapté.</span> Dans un petit appartement, il peut être difficile de se concentrer lorsque d’autres personnes sont présentes. Les interruptions sont parfois nombreuses, notamment pour les parents qui doivent aussi s’occuper de leurs enfants. De plus, certains employés ont du mal à séparer leur vie professionnelle de leur vie privée. <span data-s=\"q4\">Ils consultent leurs messages après le dîner ou continuent à travailler alors que leur journée devrait être terminée.</span></p><p>Une autre difficulté concerne les relations avec les collègues. Au bureau, les échanges ont souvent lieu naturellement, pendant une pause ou au moment de résoudre un problème. À distance, les contacts passent davantage par les messages et les réunions en ligne. <span data-s=\"q5\">Ces outils sont pratiques, mais ils ne remplacent pas toujours une conversation directe.</span> Certains salariés peuvent alors se sentir isolés ou avoir l’impression de moins participer à la vie de leur équipe.</p><p>Pourtant, il serait injuste de considérer le télétravail comme une mauvaise solution. Son efficacité dépend surtout de la manière dont il est organisé. <span data-s=\"q6\">Les entreprises doivent fixer des règles claires, respecter le temps de repos et maintenir des moments de rencontre entre collègues.</span> De leur côté, les salariés doivent apprendre à organiser leur journée et à s’accorder de vraies pauses.</p><p>Le télétravail n’est donc ni une solution parfaite ni un problème en soi. <span data-s=\"q7\">Il peut être bénéfique lorsqu’il répond aux besoins des salariés et qu’il s’accompagne d’une organisation équilibrée.</span></p>"
    }
   ],
   "questions": [
    {
     "n": 1,
     "doc": "d1",
     "s": "q1",
     "q": "Qu’est-ce qui change pour de nombreux salariés ?",
     "choix": [
      "Leurs entreprises ont fermé la plupart de leurs bureaux.",
      "Ils choisissent désormais eux-mêmes leurs missions.",
      "Ils ne sont plus obligés d’aller chaque jour au bureau."
     ],
     "r": 2,
     "p": 1
    },
    {
     "n": 2,
     "doc": "d1",
     "s": "q2",
     "q": "Quel avantage les salariés peuvent-ils tirer de la réduction des déplacements ?",
     "choix": [
      "Ils disposent de davantage de moments pour eux.",
      "Ils peuvent travailler moins d’heures chaque semaine.",
      "Ils peuvent dépenser moins d’argent pour leurs repas."
     ],
     "r": 0,
     "p": 1.5
    },
    {
     "n": 3,
     "doc": "d1",
     "s": "q3",
     "q": "Quelle difficulté peut rencontrer une personne qui travaille chez elle ?",
     "choix": [
      "Elle se laisse souvent distraire par ses loisirs.",
      "Son logement ne permet pas toujours de travailler tranquillement.",
      "Elle doit commencer plus tôt que ses collègues."
     ],
     "r": 1,
     "p": 1.5
    },
    {
     "n": 4,
     "doc": "d1",
     "s": "q4",
     "q": "À quoi voit-on que certains salariés ont du mal à séparer leur travail de leur vie personnelle ?",
     "choix": [
      "Leurs collègues les appellent souvent pendant leurs congés.",
      "Leur entreprise exige qu’ils restent disponibles le soir.",
      "Leur activité professionnelle déborde sur leurs soirées."
     ],
     "r": 2,
     "p": 1.5
    },
    {
     "n": 5,
     "doc": "d1",
     "s": "q5",
     "q": "Les messages et les réunions en ligne ne permettent pas toujours d’échanger aussi bien qu’en face à face.",
     "precision": "Vrai ou faux ?",
     "choix": [
      "Vrai",
      "Faux"
     ],
     "r": 0,
     "p": 1
    },
    {
     "n": 6,
     "doc": "d1",
     "s": "q6",
     "q": "Selon l’article, que devraient notamment faire les entreprises ?",
     "choix": [
      "Veiller à ce que chacun puisse se reposer et voir son équipe.",
      "Obliger les salariés à prendre leurs pauses au bureau.",
      "Installer un bureau au domicile de chaque salarié."
     ],
     "r": 0,
     "p": 1.5
    },
    {
     "n": 7,
     "doc": "d1",
     "s": "q7",
     "q": "Pour l’auteur, le télétravail pose trop de problèmes pour être une bonne solution.",
     "precision": "Vrai ou faux ?",
     "choix": [
      "Vrai",
      "Faux"
     ],
     "r": 1,
     "p": 1
    }
   ]
  }
 ]
};
