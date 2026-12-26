// Compréhension orale C1, série 2 : audio « Débat : évaluer autrement » du propriétaire (c1_entr_oral_evaluer_autrement.mp3).
// Contenu fourni par le propriétaire (fichier C1_comprehension_orale_FINAL.txt). Audio fait par le propriétaire (Google AI Studio),
// écouté par lui ; converti en MP3 64 kbit/s, mono, 24 kHz (le WAV n'est pas dans le dépôt).
// Généré par script (ecoute_c1_gen.py) : texte de l'audio, questions, choix et explications recopiés tels quels,
// sauf les apostrophes, mises en apostrophes droites. Les lignes « Réponse : X — » du fichier ne sont pas recopiées (seule l'explication l'est).
// Texte de l'audio : une ligne par paragraphe, noms des personnes gardés. Question vrai/faux : QCM à 2 choix (comme au B2).
// Citations des explications vérifiées par script. Texte écrit et corrigé par l'IA : à faire relire par un professeur de français.
// Rubrique et consigne reprises telles quelles du B2 (traduction par l'IA, à faire relire).
// Bonnes réponses des questions 1 et 2 reformulées (validées par le propriétaire) : elles ne recopient plus l'audio. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
  titre: "Débat : évaluer autrement",
  consigne: {"fr": "Écoutez le document, puis répondez. Vous pouvez réécouter autant de fois que vous voulez.", "en": "Listen to the recording, then answer. You can listen again as many times as you like.", "zh": "听这段录音，然后回答。你可以随意重复收听。", "vi": "Nghe đoạn ghi âm, sau đó trả lời. Bạn có thể nghe lại bao nhiêu lần tùy thích."},
  audio: { titre: "Débat", fichier: "c1_entr_oral_evaluer_autrement.mp3", script: [
    "Femme : Je ne conteste pas l'utilité des examens. Ils donnent des repères aux familles, aux enseignants et aux élèves. Mais l'évaluation traditionnelle présente surtout l'inconvénient de réduire les apprentissages à la mémorisation de contenus ponctuels. Un élève peut réussir un contrôle sans savoir utiliser ses connaissances dans une situation nouvelle.",
    "Homme : Je comprends cette critique. Cependant, les projets collectifs ne remplacent pas, à eux seuls, les apprentissages fondamentaux. Un élève doit encore maîtriser la lecture, l'écriture, le raisonnement et les bases scientifiques. Les projets permettent plutôt de développer la coopération et l'autonomie chez les apprenants. Lorsqu'ils doivent préparer une enquête ou une présentation, ils apprennent à organiser leur travail, à écouter les autres et à défendre leurs idées.",
    "Femme : D'accord, mais encore faut-il que ces projets soient bien encadrés. Sans méthode claire, certains élèves travaillent beaucoup tandis que d'autres restent en retrait. L'évaluation devient alors peu juste. Il faut des critères précis, des étapes régulières et une place pour l'erreur. Sinon, on remplace une contrainte par une autre.",
    "Homme : Exactement. Le problème n'est pas de choisir entre cours magistral et projet collectif. Les deux formes répondent à des besoins différents. Les cours permettent de transmettre des repères communs ; les projets donnent l'occasion de les mobiliser. Les projets collectifs peuvent donc compléter les cours magistraux.",
    "Femme : Oui. Et cela suppose de soutenir les enseignants. On ne peut pas demander une transformation des pratiques sans temps de préparation, sans formation et sans échanges entre collègues.",
    "Homme : Tout à fait. L'important est de ne pas imposer un modèle unique. Les équipes pédagogiques doivent pouvoir adapter leurs méthodes à leurs élèves, à leur discipline et aux ressources disponibles. L'objectif reste simple : permettre à chacun de comprendre, de raisonner et d'apprendre à apprendre."
  ] },
  items: [
    { type: "qcm", question: "Selon l'intervenante, l'évaluation traditionnelle présente surtout l'inconvénient de :", choix: ["favoriser les élèves qui participent activement aux discussions collectives.", "limiter le savoir à quelques notions apprises par cœur.", "négliger les compétences techniques exigées par les examens nationaux."], r: 1,
      e: "L'intervenante reproche à l'évaluation traditionnelle « de réduire les apprentissages à la mémorisation de contenus ponctuels »." },
    { type: "qcm", question: "Pour l'intervenant, les projets collectifs permettent de :", choix: ["diminuer le temps consacré aux connaissances fondamentales en classe.", "apprendre à travailler ensemble et à se débrouiller seul.", "garantir la réussite des élèves dans l'ensemble des matières."], r: 1,
      e: "L'intervenant indique que les projets « permettent plutôt de développer la coopération et l'autonomie chez les apprenants »." },
    { type: "qcm", question: "Quel accord les deux intervenants finissent-ils par exprimer ?", choix: ["l'importance d'accompagner les enseignants dans l'évolution de leurs pratiques.", "la nécessité d'abandonner les examens dans l'enseignement secondaire général.", "l'urgence de réduire les moyens consacrés à la formation continue des enseignants."], r: 0,
      e: "L'intervenante déclare : « Et cela suppose de soutenir les enseignants », et l'intervenant approuve : « Tout à fait »." },
    { type: "qcm", question: "Les deux intervenants considèrent que les projets collectifs peuvent compléter les cours magistraux.", choix: ["Vrai", "Faux"], r: 0,
      e: "Vrai. L'intervenant déclare que « les projets collectifs peuvent donc compléter les cours magistraux » et l'intervenante répond : « Oui »." }
  ]
};
