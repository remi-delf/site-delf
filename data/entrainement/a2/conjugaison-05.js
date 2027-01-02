// Série 5 de conjugaison A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de conjugaison-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "Le futur simple",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Demain, nous ___ nos amis pour leur anniversaire.",
      choix: ["inviterons", "invitions", "avons invité"], r: 0,
      e: "Le futur simple exprime une action qui aura lieu plus tard : nous inviterons." },
    { type: "trous", question: "Conjuguez « partir » au futur simple.", texte: "La semaine prochaine, mes parents ___ en vacances à la montagne.",
      reponses: [["partiront"]],
      e: "Avec « mes parents », on utilise la troisième personne du pluriel : ils partiront." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Dans quelques jours, tu ___ ton nouvel appartement.",
      choix: ["visitais", "as visité", "visiteras"], r: 2,
      e: "« Dans quelques jours » indique une action future. Avec « tu » : tu visiteras." },
    { type: "saisie", question: "Conjuguez « avoir » au futur simple.", texte: "vous…",
      reponses: ["vous aurez", "aurez"],
      e: "Au futur simple, « avoir » devient « aur- » : vous aurez." },
    { type: "ordre",
      mots: ["Sophie", "préparera", "le", "dîner"], solution: "Sophie préparera le dîner",
      e: "Le sujet vient avant le verbe." }
  ]
};
