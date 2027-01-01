// Écrit par l'IA, vérifié et validé par le propriétaire après test sur téléphone (28/11/2026). Traductions par l'IA, à faire relire.
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "Présent, passé composé, imparfait, futur proche",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  // Fiche de cours (facultative) : texte du propriétaire, affichée avant les exercices.
  fiche: { titre: "Présent, passé composé, imparfait, futur proche",
    regles: [
      "Le présent parle de maintenant ou d'une habitude.",
      "Le passé composé parle d'une action terminée.",
      "L'imparfait parle d'une habitude ou d'une situation dans le passé.",
      "Le futur proche : « aller » au présent + un verbe à l'infinitif."
    ],
    exemples: [
      "Chaque matin, je prends le bus.",
      "Hier, nous avons préparé un gâteau.",
      "Quand j'étais petit, je jouais dans le jardin.",
      "Demain, elle va visiter le musée."
    ],
    eviter: [
      "Ne confondez pas : une action terminée est souvent au passé composé, une habitude passée souvent à l'imparfait."
    ] },
  items: [
    { type: "trous", question: "Conjuguez « aller » au passé composé.", texte: "Hier, nous ___ au marché.", reponses: [["sommes allés", "sommes allées"]],
      e: "Passé composé avec « être » : nous sommes allés (ou allées)." },
    { type: "qcm", question: "Demain, je ___ mes parents.", choix: ["visitais", "vais visiter", "ai visité"], r: 1,
      e: "Pour une action future proche : aller + infinitif. « Je vais visiter »." },
    { type: "saisie", question: "Conjuguez « faire » au présent : vous…", reponses: ["faites"],
      e: "« Faire » est irrégulier : vous faites." },
    { type: "qcm", question: "Quand j'étais petit, je ___ au football tous les samedis.", choix: ["jouais", "ai joué", "jouerai"], r: 0,
      e: "Pour une habitude dans le passé, on utilise l'imparfait : je jouais." },
    { type: "ordre", mots: ["Elle", "s'est", "levée", "à", "sept", "heures"], solution: "Elle s'est levée à sept heures",
      e: "Verbe pronominal au passé composé : elle s'est levée (avec « être »)." }
  ]
};
