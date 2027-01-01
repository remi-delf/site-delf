// Série 2 de vocabulaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone.
// Rubrique et consigne reprises telles quelles de vocabulaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase à trou, en dessous.
window.SERIE = {
  rubrique: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
  titre: "La nourriture et le restaurant",
  consigne: { fr: "Trouvez le bon mot de la vie quotidienne.",
    en: "Find the right everyday word.",
    zh: "找出正确的日常用词。",
    vi: "Tìm từ đúng trong cuộc sống hằng ngày." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Au restaurant, ___ apporte les plats à notre table.",
      choix: ["le cuisinier", "le serveur", "le boulanger"], r: 1,
      e: "Le serveur apporte les plats aux clients." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le matin, avant les cours, je prends mon ___.",
      choix: ["dîner", "goûter", "petit-déjeuner"], r: 2,
      e: "Le petit-déjeuner est le repas du matin." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "En hiver, ma mère fait cuire des légumes dans de l'eau : elle prépare ___.",
      choix: ["une soupe", "un gâteau", "une glace"], r: 0,
      e: "La soupe est un plat liquide, souvent aux légumes." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Avant de commander, nous lisons ___ pour choisir nos plats.",
      choix: ["la recette", "la cuisine", "le menu"], r: 2,
      e: "Le menu présente les plats du restaurant." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Lina ne mange jamais de viande ni de poisson : elle est ___.",
      choix: ["gourmande", "végétarienne", "pressée"], r: 1,
      e: "Une végétarienne ne mange pas de viande ni de poisson." }
  ]
};
