// Série 9 de vocabulaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de vocabulaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
  titre: "Les voyages et les vacances",
  consigne: { fr: "Trouvez le bon mot de la vie quotidienne.",
    en: "Find the right everyday word.",
    zh: "找出正确的日常用词。",
    vi: "Tìm từ đúng trong cuộc sống hằng ngày." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Avant de partir en vacances, nous choisissons notre ___ : nous avons décidé de visiter le Portugal.",
      choix: ["météo", "bagage", "destination"], r: 2,
      e: "La destination est le lieu où l'on souhaite aller." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "À l'aéroport, avant de monter dans l'avion, les voyageurs doivent présenter leur ___.",
      choix: ["carte postale", "carte d'embarquement", "serviette de plage"], r: 1,
      e: "La carte d'embarquement permet au voyageur de monter dans l'avion." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Pendant notre séjour au camping, nous avons dormi sous une ___.",
      choix: ["tente", "armoire", "baignoire"], r: 0,
      e: "Une tente est un abri que l'on installe pour dormir en camping." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "À l'hôtel, je pose ma valise dans ma ___ avant de visiter la ville.",
      choix: ["pharmacie", "chambre", "boulangerie"], r: 1,
      e: "La chambre est la pièce où l'on dort à l'hôtel." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Pendant la visite de la ville, cette personne nous accompagne et nous explique l'histoire des monuments. C'est un ___.",
      choix: ["passager", "réceptionniste", "guide touristique"], r: 2,
      e: "Un guide touristique accompagne les visiteurs et leur présente les lieux à découvrir." }
  ]
};
