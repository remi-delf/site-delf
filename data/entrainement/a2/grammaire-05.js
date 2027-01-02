// Série 5 de grammaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de grammaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
  titre: "Les pronoms y et en",
  consigne: { fr: "Choisissez ou écrivez la bonne forme.",
    en: "Choose or write the correct form.",
    zh: "选择或写出正确的形式。",
    vi: "Chọn hoặc viết dạng đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Tu vas souvent à la bibliothèque ? Oui, j'___ vais tous les mercredis.",
      choix: ["en", "y", "le"], r: 1,
      e: "« Y » remplace un lieu introduit par « à »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Tu as du lait dans le réfrigérateur ? Oui, j'___ ai encore.",
      choix: ["en", "y", "lui"], r: 0,
      e: "« En » remplace une quantité ou un nom introduit par « de »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Elle pense souvent à son examen. Elle ___ pense même pendant la nuit.",
      choix: ["en", "le", "y"], r: 2,
      e: "« Y » remplace une chose introduite par « à »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Tu veux des biscuits ? Oui, j'___ veux deux, s'il te plaît.",
      choix: ["en", "y", "les"], r: 0,
      e: "« En » remplace un nom accompagné d'une quantité." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Nous sommes arrivés à Bruxelles hier et nous ___ restons toute la semaine.",
      choix: ["en", "y", "leur"], r: 1,
      e: "« Y » remplace un lieu introduit par « à »." }
  ]
};
