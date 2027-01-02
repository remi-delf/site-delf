// Série 6 de conjugaison A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de conjugaison-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "L'imparfait",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Quand elle était petite, Léa ___ souvent à la piscine.",
      choix: ["va", "allait", "ira"], r: 1,
      e: "L'imparfait exprime une habitude dans le passé : elle allait." },
    { type: "trous", question: "Conjuguez « jouer » à l'imparfait.", texte: "Chaque mercredi, les enfants ___ dans le jardin après l'école.",
      reponses: [["jouaient"]],
      e: "Avec « les enfants », on utilise la troisième personne du pluriel : ils jouaient." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Avant, ma sœur ___ les cheveux très longs.",
      choix: ["avait", "a", "aura"], r: 0,
      e: "L'imparfait décrit une situation dans le passé : elle avait." },
    { type: "trous", question: "Conjuguez « être » à l'imparfait : nous…", texte: "L'été dernier, nous ___ très contents de notre voyage.",
      reponses: [["étions", "nous étions"]],
      e: "À l'imparfait, « être » devient « ét- » : nous étions." },
    { type: "ordre",
      mots: ["Mon", "père", "lisait", "le", "journal"], solution: "Mon père lisait le journal",
      e: "Le sujet vient avant le verbe." }
  ]
};
