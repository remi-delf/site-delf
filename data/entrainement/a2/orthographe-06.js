// Série 6 d'orthographe A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles d'orthographe-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
// Ici, les accents comptent (accents: true).
window.SERIE = {
  rubrique: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
  titre: "Les terminaisons en é, er, ez",
  accents: true,
  consigne: { fr: "Écrivez les mots correctement. Attention : ici, les accents comptent.",
    en: "Write the words correctly. Careful: here, accents count.",
    zh: "正确拼写单词。注意：这里的重音符号也算分。",
    vi: "Viết từ cho đúng. Lưu ý: ở đây, dấu cũng được tính." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Hier, j'ai ___ un gâteau pour l'anniversaire de ma sœur.",
      choix: ["préparer", "préparez", "préparé"], r: 2,
      e: "Après « avoir », on utilise le participe passé : préparé." },
    { type: "trous", question: "Choisissez le mot qui convient : ranger ou rangé ?", texte: "Je vais ___ ma chambre avant de sortir.",
      reponses: [["ranger"]],
      e: "Après « aller » + un autre verbe, on utilise l'infinitif." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Les enfants, ___ vos affaires avant de partir !",
      choix: ["préparez", "préparer", "préparé"], r: 0,
      e: "Avec « vous », à l'impératif : préparez." },
    { type: "saisie", question: "Corrigez le mot mal écrit.", texte: "« Au restaurant, nous avons commander un café. »",
      reponses: ["commandé", "Au restaurant, nous avons commandé un café."],
      e: "Après « avoir », on utilise le participe passé : commandé." },
    { type: "trous", question: "Écrivez le verbe « regarder » avec la bonne terminaison.", texte: "Vous ___ souvent des films en français ?",
      reponses: [["regardez"]],
      e: "Avec « vous », le verbe se termine par « ez » : vous regardez." }
  ]
};
