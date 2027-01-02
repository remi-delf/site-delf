// Série 2 de grammaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de grammaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
  titre: "Les adjectifs possessifs et démonstratifs",
  consigne: { fr: "Choisissez ou écrivez la bonne forme.",
    en: "Choose or write the correct form.",
    zh: "选择或写出正确的形式。",
    vi: "Chọn hoặc viết dạng đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "J'ai oublié mon cahier. Est-ce que tu peux me prêter ___ cahier, s'il te plaît ?",
      choix: ["cette", "ton", "tes"], r: 1,
      e: "On utilise « ton » devant un nom masculin singulier pour parler de ce qui est à la personne à qui on parle." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Regarde ___ fleurs dans le jardin ! Elles sont magnifiques.",
      choix: ["ce", "cet", "ces"], r: 2,
      e: "On utilise « ces » devant un nom pluriel pour montrer des choses." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Marie cherche ___ clés. Elle ne les trouve plus.",
      choix: ["ses", "son", "sa"], r: 0,
      e: "On utilise « ses » devant un nom pluriel pour parler de ce qui appartient à une personne." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Je préfère ___ robe-ci, pas celle qui est dans la vitrine.",
      choix: ["cet", "ces", "cette"], r: 2,
      e: "On utilise « cette » devant un nom féminin singulier pour montrer une chose." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Ma sœur et moi, nous partageons une chambre. ___ chambre est petite.",
      choix: ["Mon", "Notre", "Nos"], r: 1,
      e: "On utilise « notre » devant un nom singulier pour ce qui est à plusieurs personnes, dont moi." }
  ]
};
