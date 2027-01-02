// Série 10 de vocabulaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de vocabulaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
  titre: "Le téléphone et Internet",
  consigne: { fr: "Trouvez le bon mot de la vie quotidienne.",
    en: "Find the right everyday word.",
    zh: "找出正确的日常用词。",
    vi: "Tìm từ đúng trong cuộc sống hằng ngày." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Mon téléphone n'a presque plus de batterie. Pour le recharger, je dois utiliser un ___.",
      choix: ["chargeur", "oreiller", "parapluie"], r: 0,
      e: "Un chargeur permet de recharger la batterie d'un téléphone." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Je veux envoyer un message à mon professeur par Internet. J'ouvre ma boîte de ___.",
      choix: ["chaussures", "cuisine", "messagerie"], r: 2,
      e: "Une messagerie permet d'envoyer et de recevoir des messages." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Pour protéger mon compte, je dois choisir un ___ secret que les autres personnes ne connaissent pas.",
      choix: ["numéro de rue", "mot de passe", "billet de train"], r: 1,
      e: "Un mot de passe est un code secret qui protège l'accès à un compte." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Pour lire un message sur mon téléphone, je regarde l'___ et je fais défiler le texte avec mon doigt.",
      choix: ["assiette", "oreille", "écran"], r: 2,
      e: "L'écran est la partie du téléphone où les textes et les images apparaissent." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Je veux consulter la météo sur mon téléphone. Pour cela, j'ouvre une ___ spécialisée.",
      choix: ["application", "valise", "bouteille"], r: 0,
      e: "Une application est un programme que l'on peut utiliser sur un téléphone ou une tablette." }
  ]
};
