// Série 7 de conjugaison A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de conjugaison-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "L'impératif",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Madame, ___ votre nom sur cette feuille, s'il vous plaît.",
      choix: ["écrivent", "écrire", "écrivez"], r: 2,
      e: "L'impératif sert à demander quelque chose. Avec « vous » : écrivez." },
    { type: "trous", question: "Conjuguez « attendre » à l'impératif (vous).", texte: "___ ici, s'il vous plaît !",
      reponses: [["Attendez"]],
      e: "À l'impératif, avec « vous », on dit « attendez », sans écrire le sujet." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Les enfants, ___ vos chaussures avant d'entrer dans la maison !",
      choix: ["enlèvent", "enlevez", "enlever"], r: 1,
      e: "On utilise « enlevez » pour donner un ordre à plusieurs personnes." },
    { type: "trous", question: "Conjuguez « prendre » à l'impératif (tu).", texte: "___ ton manteau !",
      reponses: [["Prends"]],
      e: "À l'impératif, avec « tu » : prends." },
    { type: "ordre",
      mots: ["Ouvrez", "votre", "livre", "de", "français"], solution: "Ouvrez votre livre de français",
      e: "À l'impératif, le verbe vient au début de la phrase." }
  ]
};
