// Série 7 de grammaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de grammaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
  titre: "Les questions et les mots interrogatifs",
  consigne: { fr: "Choisissez ou écrivez la bonne forme.",
    en: "Choose or write the correct form.",
    zh: "选择或写出正确的形式。",
    vi: "Chọn hoặc viết dạng đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "___ est-ce que le film commence ? À vingt heures.",
      choix: ["Quand", "Où", "Pourquoi"], r: 0,
      e: "« Quand » sert à demander le moment." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "___ est-ce que tu achètes tes légumes ? Au marché.",
      choix: ["Comment", "Pourquoi", "Où"], r: 2,
      e: "« Où » sert à demander un lieu." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "___ coûte ce sandwich ? Trois euros.",
      choix: ["Qui", "Combien", "Quand"], r: 1,
      e: "« Combien » sert à demander une quantité ou un prix." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "___ est-ce que tu ne viens pas à la fête ? Parce que je suis malade.",
      choix: ["Où", "Quand", "Pourquoi"], r: 2,
      e: "« Pourquoi » sert à demander la raison." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "___ de langues parles-tu ? J'en parle deux.",
      choix: ["Combien", "Où", "Comment"], r: 0,
      e: "On utilise « combien de » devant un nom pour demander une quantité." }
  ]
};
