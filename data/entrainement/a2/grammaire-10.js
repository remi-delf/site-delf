// Série 10 de grammaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de grammaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
  titre: "Les mots pour relier les idées",
  consigne: { fr: "Choisissez ou écrivez la bonne forme.",
    en: "Choose or write the correct form.",
    zh: "选择或写出正确的形式。",
    vi: "Chọn hoặc viết dạng đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "J'aime beaucoup les fruits ___ les légumes. J'en mange tous les jours.",
      choix: ["et", "mais", "parce que"], r: 0,
      e: "« Et » sert à ajouter une information." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Il voudrait aller à la plage, ___ il pleut beaucoup aujourd'hui.",
      choix: ["donc", "mais", "parce que"], r: 1,
      e: "« Mais » sert à opposer deux idées." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Pour le dîner, tu préfères du riz ___ des pâtes ?",
      choix: ["donc", "parce que", "ou"], r: 2,
      e: "« Ou » sert à proposer un choix." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Je prends mon parapluie ___ la pluie tombe très fort.",
      choix: ["donc", "parce que", "ou"], r: 1,
      e: "« Parce que » sert à donner une raison." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le magasin est fermé, ___ nous reviendrons demain.",
      choix: ["donc", "parce que", "ou"], r: 0,
      e: "« Donc » sert à exprimer une conséquence." }
  ]
};
