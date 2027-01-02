// Série 6 de vocabulaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de vocabulaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
  titre: "Le corps et la santé",
  consigne: { fr: "Trouvez le bon mot de la vie quotidienne.",
    en: "Find the right everyday word.",
    zh: "找出正确的日常用词。",
    vi: "Tìm từ đúng trong cuộc sống hằng ngày." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Depuis ce matin, j'ai très mal quand je marche. Je pense que je me suis blessé au ___.",
      choix: ["coude", "front", "genou"], r: 2,
      e: "Le genou se trouve dans la jambe et permet de plier la jambe pour marcher." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le médecin me demande d'ouvrir la bouche pour examiner ma ___.",
      choix: ["gorge", "cheville", "épaule"], r: 0,
      e: "Le médecin peut examiner la gorge en regardant à l'intérieur de la bouche." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "J'ai une forte fièvre et je tousse beaucoup. Je dois rester à la maison pour me ___.",
      choix: ["promener", "reposer", "maquiller"], r: 1,
      e: "Quand on est malade, on se repose pour récupérer." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Pour vérifier si j'ai de la fièvre, le médecin utilise un ___.",
      choix: ["thermomètre", "pansement", "mouchoir"], r: 0,
      e: "Un thermomètre sert à mesurer la température du corps." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Après une chute, le sang coule de mon doigt. Je dois mettre un ___ sur la petite blessure.",
      choix: ["comprimé", "sirop", "pansement"], r: 2,
      e: "Un pansement protège une petite blessure." }
  ]
};
