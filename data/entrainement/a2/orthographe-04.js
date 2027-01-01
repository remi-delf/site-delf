// Série 4 d'orthographe A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone.
// Ici, les accents comptent (accents: true).
// Rubrique et consigne reprises telles quelles d'orthographe-01 (traductions par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
  titre: "Les accents et les lettres muettes",
  accents: true,
  consigne: { fr: "Écrivez les mots correctement. Attention : ici, les accents comptent.",
    en: "Write the words correctly. Careful: here, accents count.",
    zh: "正确拼写单词。注意：这里的重音符号也算分。",
    vi: "Viết từ cho đúng. Lưu ý: ở đây, dấu cũng được tính." },
  items: [
    { type: "qcm", question: "Pour son anniversaire, elle prépare un ___ au chocolat.", choix: ["gateau", "gâteâu", "gâteau"], r: 2,
      e: "« Gâteau » prend un accent circonflexe sur le « a »." },
    { type: "trous", question: "Choisissez le mot qui convient : école ou ecole ?", texte: "Les enfants vont à l'___ pour apprendre à lire.", reponses: [["école"]],
      e: "« École » commence par un « é » avec un accent aigu." },
    { type: "qcm", question: "À midi, je prends mon ___ à la cantine.", choix: ["déjeuner", "dejeuner", "déjeuné"], r: 0,
      e: "« Déjeuner » est ici un nom : il finit par « er » et le premier « e » a un accent aigu." },
    { type: "saisie", question: "Corrigez le mot mal écrit : « froi ».", reponses: ["froid"],
      e: "« Froid » a un « d » final qui ne se prononce pas." },
    { type: "trous", question: "Choisissez le mot qui convient : tard ou tar ?", texte: "Il est déjà ___, je vais rentrer à la maison.", reponses: [["tard"]],
      e: "« Tard » a un « d » final muet." }
  ]
};
