// Série 6 de grammaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de grammaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
  titre: "Les pronoms relatifs qui, que, où",
  consigne: { fr: "Choisissez ou écrivez la bonne forme.",
    en: "Choose or write the correct form.",
    zh: "选择或写出正确的形式。",
    vi: "Chọn hoặc viết dạng đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "C'est le professeur ___ explique le nouvel exercice à la classe.",
      choix: ["que", "où", "qui"], r: 2,
      e: "« Qui » est le sujet du verbe qui suit." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Voici le gâteau ___ ma sœur a préparé pour son anniversaire.",
      choix: ["qui", "que", "où"], r: 1,
      e: "« Que » est le complément direct du verbe." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "C'est le village ___ mes grands-parents habitent depuis longtemps.",
      choix: ["où", "que", "qui"], r: 0,
      e: "« Où » indique un lieu." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "J'ai retrouvé le livre ___ tu cherchais depuis plusieurs jours.",
      choix: ["qui", "que", "où"], r: 1,
      e: "« Que » est le complément direct du verbe « chercher »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "La femme ___ travaille dans cette pharmacie est très gentille.",
      choix: ["que", "où", "qui"], r: 2,
      e: "« Qui » est le sujet du verbe « travaille »." }
  ]
};
