// Série 5 de vocabulaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de vocabulaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
  titre: "Les vêtements et la météo",
  consigne: { fr: "Trouvez le bon mot de la vie quotidienne.",
    en: "Find the right everyday word.",
    zh: "找出正确的日常用词。",
    vi: "Tìm từ đúng trong cuộc sống hằng ngày." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Il pleut beaucoup aujourd'hui. Avant de sortir, prends ton ___ pour ne pas te mouiller.",
      choix: ["ballon", "parapluie", "maillot de bain"], r: 1,
      e: "Un parapluie protège de la pluie." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "En hiver, il fait très froid. Je mets une ___ autour de mon cou.",
      choix: ["jupe", "chemise", "écharpe"], r: 2,
      e: "Une écharpe protège le cou du froid." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le soleil brille et il fait très chaud. Je porte des ___ pour protéger mes yeux.",
      choix: ["lunettes de soleil", "bottes", "gants"], r: 0,
      e: "Les lunettes de soleil protègent les yeux de la lumière." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Il neige depuis ce matin. Les enfants mettent leurs ___ pour marcher dans la neige sans avoir froid aux pieds.",
      choix: ["sandales", "chaussons", "bottes"], r: 2,
      e: "Les bottes protègent les pieds de la neige et du froid." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le vent est très fort. Je mets ma ___ et je ferme tous les boutons.",
      choix: ["casquette", "veste", "ceinture"], r: 1,
      e: "Une veste protège du vent et du froid." }
  ]
};
