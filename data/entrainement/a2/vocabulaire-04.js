// Série 4 de vocabulaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone.
// Rubrique et consigne reprises telles quelles de vocabulaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase à trou, en dessous.
window.SERIE = {
  rubrique: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
  titre: "L'école et les loisirs",
  consigne: { fr: "Trouvez le bon mot de la vie quotidienne.",
    en: "Find the right everyday word.",
    zh: "找出正确的日常用词。",
    vi: "Tìm từ đúng trong cuộc sống hằng ngày." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Léo va à l'école pour apprendre : c'est ___.",
      choix: ["un élève", "un professeur", "un directeur"], r: 0,
      e: "Un élève apprend à l'école." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le samedi, j'emprunte des livres ___.",
      choix: ["au gymnase", "à la bibliothèque", "à la cantine"], r: 1,
      e: "À la bibliothèque, on emprunte des livres." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Nous marquons des buts avec les pieds : nous jouons ___.",
      choix: ["aux cartes", "aux échecs", "au football"], r: 2,
      e: "Au football, on marque des buts." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Pour écrire mon exercice, je prends ___.",
      choix: ["une règle", "un stylo", "une gomme"], r: 1,
      e: "On écrit avec un stylo." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Elle bouge son corps en musique : elle fait ___.",
      choix: ["de la danse", "du dessin", "de la lecture"], r: 0,
      e: "La danse, ce sont des mouvements en musique." }
  ]
};
