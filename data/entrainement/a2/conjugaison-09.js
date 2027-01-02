// Série 9 de conjugaison A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de conjugaison-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "Venir de / être en train de",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le repas est prêt. Nous ___ de finir la cuisine.",
      choix: ["sommes", "venons", "allons"], r: 1,
      e: "« Venir de » + infinitif parle d'une action qui vient de se terminer : nous venons de finir." },
    { type: "trous", question: "Conjuguez « être » au présent.", texte: "Le bébé ___ en train de dormir.",
      reponses: [["est"]],
      e: "« Être en train de » + infinitif parle d'une action qui se passe maintenant." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Ne me dérange pas, s'il te plaît : je ___ commencer mon examen.",
      choix: ["suis en train", "vais de", "viens de"], r: 2,
      e: "« Je viens de commencer » veut dire que j'ai commencé il y a très peu de temps." },
    { type: "trous", question: "Conjuguez « être » au présent : nous…", texte: "Nous ___ en train de préparer le repas.",
      reponses: [["sommes", "nous sommes"]],
      e: "Avec « nous » : nous sommes." },
    { type: "ordre",
      mots: ["Elle", "est", "en train de", "lire", "un livre"], solution: "Elle est en train de lire un livre",
      e: "Sujet + « être » + « en train de » + infinitif." }
  ]
};
