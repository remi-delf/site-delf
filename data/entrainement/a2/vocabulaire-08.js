// Série 8 de vocabulaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de vocabulaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
  titre: "La famille et les amis",
  consigne: { fr: "Trouvez le bon mot de la vie quotidienne.",
    en: "Find the right everyday word.",
    zh: "找出正确的日常用词。",
    vi: "Tìm từ đúng trong cuộc sống hằng ngày." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le frère de ma mère est mon ___.",
      choix: ["cousin", "oncle", "neveu"], r: 1,
      e: "Le frère de ta mère est ton oncle." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "La fille de mon frère est ma ___.",
      choix: ["nièce", "tante", "grand-mère"], r: 0,
      e: "La fille de ton frère est ta nièce." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Les parents de mon père sont mes ___.",
      choix: ["cousins", "beaux-parents", "grands-parents"], r: 2,
      e: "Les parents de ton père sont tes grands-parents." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Je connais Sam depuis l'enfance. Nous nous voyons souvent et je lui raconte mes secrets. C'est mon ___.",
      choix: ["ami", "médecin", "directeur"], r: 0,
      e: "Un ami est une personne avec qui on partage une relation d'amitié." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "La femme de mon frère est ma ___.",
      choix: ["belle-mère", "belle-sœur", "belle-fille"], r: 1,
      e: "La femme de ton frère est ta belle-sœur." }
  ]
};
