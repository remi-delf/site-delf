// Série 3 de conjugaison A2. Contenu fourni par le propriétaire.
// Rubrique et consigne reprises telles quelles de conjugaison-01 (traductions par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "Passé composé ou imparfait",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  // Fiche de cours (facultative) : texte du propriétaire, affichée avant les exercices.
  fiche: { titre: "Passé composé ou imparfait ?",
    regles: [
      "Le passé composé présente une action terminée.",
      "L'imparfait décrit une situation dans le passé.",
      "L'imparfait sert aussi pour une habitude passée.",
      "Une action au passé composé peut arriver pendant une action à l'imparfait."
    ],
    exemples: [
      "Hier, j'ai rencontré mon voisin.",
      "Avant, nous habitions près de l'école.",
      "Je regardais un film quand le téléphone a sonné."
    ],
    eviter: [
      "Pour une habitude ancienne, n'utilisez pas le passé composé, mais l'imparfait."
    ] },
  items: [
    { type: "qcm", question: "Quand j'étais petit, je ___ souvent chez ma grand-mère.", choix: ["dormais", "ai dormi", "dormirai"], r: 0,
      e: "C'est une habitude dans le passé : on utilise l'imparfait." },
    { type: "trous", question: "Conjuguez « préparer » à l'imparfait.", texte: "Hier, pendant que je ___ le dîner, mon frère a téléphoné.", reponses: [["préparais"]],
      e: "L'action était en cours quand mon frère a téléphoné : imparfait." },
    { type: "qcm", question: "Tous les jours, avant, nous ___ le bus pour aller à l'école.", choix: ["avons pris", "prendrons", "prenions"], r: 2,
      e: "C'est une habitude passée : nous prenions (imparfait)." },
    { type: "saisie", question: "Conjuguez « finir » au passé composé : elles…", reponses: ["elles ont fini", "ont fini"],
      e: "« Finir » se conjugue avec avoir. Ici, « fini » ne s'accorde pas avec le sujet." },
    { type: "ordre", mots: ["Nous", "habitions", "dans", "une", "petite", "maison"], solution: "Nous habitions dans une petite maison",
      e: "L'imparfait décrit une situation dans le passé." }
  ]
};
