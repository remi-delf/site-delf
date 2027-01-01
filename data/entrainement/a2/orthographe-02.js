// Série 2 d'orthographe A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone.
// Ici, les accents comptent (accents: true).
// Rubrique et consigne reprises telles quelles d'orthographe-01 (traductions par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
  titre: "Les petits mots qui se ressemblent",
  accents: true,
  consigne: { fr: "Écrivez les mots correctement. Attention : ici, les accents comptent.",
    en: "Write the words correctly. Careful: here, accents count.",
    zh: "正确拼写单词。注意：这里的重音符号也算分。",
    vi: "Viết từ cho đúng. Lưu ý: ở đây, dấu cũng được tính." },
  items: [
    { type: "qcm", question: "Le repas ___ prêt, nous pouvons passer à table.", choix: ["et", "est", "on"], r: 1,
      e: "« Est » est le verbe être au présent. On peut dire : le repas était prêt." },
    { type: "trous", texte: "___ peut prendre le bus pour aller au centre-ville. (on ou ont ?)", reponses: [["On"]],
      e: "« On » est un pronom sujet. Il est suivi d'un verbe au singulier." },
    { type: "qcm", question: "Tu veux manger à la maison ___ au restaurant ?", choix: ["où", "ont", "ou"], r: 2,
      e: "« Ou » exprime un choix entre deux possibilités." },
    { type: "saisie", question: "Écrivez le mot qui convient : « Tu vois ___ chaussures, là, dans la vitrine ? » (ces ou ses ?)", reponses: ["ces"],
      e: "« Ces » sert à montrer : ces chaussures-là." },
    { type: "trous", texte: "Mon frère ___ prépare pour aller travailler. (ce ou se ?)", reponses: [["se"]],
      e: "« Se » accompagne un verbe pronominal : se préparer." }
  ]
};
