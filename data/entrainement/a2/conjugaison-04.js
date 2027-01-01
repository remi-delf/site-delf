// Série 4 de conjugaison A2. Contenu fourni par le propriétaire.
// Rubrique et consigne reprises telles quelles de conjugaison-01 (traductions par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "Présent irrégulier, verbes pronominaux et futur proche",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  // Fiche de cours (facultative) : texte du propriétaire, affichée avant les exercices.
  fiche: { titre: "Présent irrégulier, verbes pronominaux et futur proche",
    regles: [
      "Certains verbes changent au présent : je prends, nous prenons.",
      "Un verbe pronominal a un petit mot : me, te, se, nous, vous, se.",
      "Exemple : je me prépare, tu te prépares, nous nous préparons.",
      "Le futur proche : « aller » au présent + un infinitif."
    ],
    exemples: [
      "Je viens en cours à pied.",
      "Nous nous promenons après le repas.",
      "Il va téléphoner à son ami."
    ],
    eviter: [
      "N'oubliez pas le petit mot : « je me repose », et non « je repose »."
    ] },
  items: [
    { type: "qcm", question: "Chaque matin, vous ___ le petit-déjeuner à la maison.", choix: ["prendre", "prenez", "prendrai"], r: 1,
      e: "Au présent, « prendre » est irrégulier : vous prenez." },
    { type: "trous", question: "Conjuguez « se coucher » au présent.", texte: "Tous les soirs, nous ___ vers vingt-deux heures.", reponses: [["nous couchons"]],
      e: "Le premier « nous » est déjà écrit. Il faut compléter avec « nous couchons » : nous nous couchons." },
    { type: "qcm", question: "Demain matin, Paul ___ acheter du pain avant le travail.", choix: ["va", "vais", "allez"], r: 0,
      e: "Futur proche : « aller » au présent et un infinitif. Paul va acheter." },
    { type: "saisie", question: "Conjuguez « venir » au présent : nous…", reponses: ["nous venons", "venons"],
      e: "Au présent : nous venons." },
    { type: "ordre", mots: ["Je", "vais", "me", "reposer"], solution: "Je vais me reposer",
      e: "Au futur proche, « me » se place devant l'infinitif : me reposer." }
  ]
};
