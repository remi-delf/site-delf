// Série 3 de vocabulaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone.
// Rubrique et consigne reprises telles quelles de vocabulaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase à trou, en dessous.
window.SERIE = {
  rubrique: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
  titre: "Les transports et la ville",
  consigne: { fr: "Trouvez le bon mot de la vie quotidienne.",
    en: "Find the right everyday word.",
    zh: "找出正确的日常用词。",
    vi: "Tìm từ đúng trong cuộc sống hằng ngày." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Pour prendre le train, nous allons ___.",
      choix: ["au carrefour", "sur le trottoir", "à la gare"], r: 2,
      e: "On prend le train à la gare." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Avec beaucoup d'autres passagers, je vais à l'université ___.",
      choix: ["en bus", "à vélo", "à moto"], r: 0,
      e: "Le bus transporte beaucoup de personnes." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Ici, deux rues se croisent : c'est un ___.",
      choix: ["parking", "carrefour", "trottoir"], r: 1,
      e: "Au carrefour, les rues se croisent." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Une personne qui marche dans la rue est un ___.",
      choix: ["piéton", "conducteur", "passager"], r: 0,
      e: "Le piéton se déplace à pied." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Je laisse ma voiture ___.",
      choix: ["dans mon sac", "dans ma poche", "au parking"], r: 2,
      e: "Le parking est un endroit pour les voitures." }
  ]
};
