// Série 4 de conjugaison A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone.
// Rubrique et consigne reprises telles quelles de conjugaison-01 (traductions par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "Présent irrégulier, verbes pronominaux et futur proche",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  items: [
    { type: "qcm", question: "Chaque matin, vous ___ le petit-déjeuner à la maison.", choix: ["prendre", "prenez", "prendrai"], r: 1,
      e: "Au présent, « prendre » est irrégulier : vous prenez." },
    { type: "trous", texte: "Tous les soirs, nous ___ (se coucher) vers vingt-deux heures.", reponses: [["nous couchons"]],
      e: "Le premier « nous » est déjà écrit. Il faut compléter avec « nous couchons » : nous nous couchons." },
    { type: "qcm", question: "Demain matin, Paul ___ acheter du pain avant le travail.", choix: ["va", "vais", "allez"], r: 0,
      e: "Futur proche : « aller » au présent et un infinitif. Paul va acheter." },
    { type: "saisie", question: "Conjuguez « venir » au présent : nous…", reponses: ["nous venons", "venons"],
      e: "Au présent : nous venons." },
    { type: "ordre", mots: ["Je", "vais", "me", "reposer"], solution: "Je vais me reposer",
      e: "Au futur proche, « me » se place devant l'infinitif : me reposer." }
  ]
};
