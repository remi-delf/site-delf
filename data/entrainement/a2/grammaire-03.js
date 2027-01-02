// Série 3 de grammaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de grammaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
  titre: "Les pronoms le, la, les, lui, leur",
  consigne: { fr: "Choisissez ou écrivez la bonne forme.",
    en: "Choose or write the correct form.",
    zh: "选择或写出正确的形式。",
    vi: "Chọn hoặc viết dạng đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Tu chantes cette chanson ? Oui, je ___ chante souvent.",
      choix: ["lui", "leur", "la"], r: 2,
      e: "« La » remplace un nom féminin singulier, ici « cette chanson »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "J'ai acheté des fleurs pour ma mère. Je vais ___ offrir ces fleurs demain.",
      choix: ["lui", "les", "la"], r: 0,
      e: "« Lui » remplace la personne qui reçoit quelque chose : « à ma mère »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Tu as vu mes lunettes ? Oui, je ___ ai vues sur la table.",
      choix: ["lui", "les", "leur"], r: 1,
      e: "« Les » remplace un nom pluriel, ici « mes lunettes »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Nous téléphonons à nos grands-parents chaque dimanche. Nous ___ téléphonons le matin.",
      choix: ["leur", "les", "la"], r: 0,
      e: "« Leur » remplace plusieurs personnes après un verbe construit avec « à »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Tu connais mon frère ? Oui, je ___ connais depuis longtemps.",
      choix: ["lui", "leur", "le"], r: 2,
      e: "« Le » remplace un nom masculin singulier, ici « mon frère »." }
  ]
};
