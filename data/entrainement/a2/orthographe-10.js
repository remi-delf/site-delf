// Série 10 d'orthographe A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles d'orthographe-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
// Ici, les accents comptent (accents: true).
window.SERIE = {
  rubrique: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
  titre: "Les mots fréquents difficiles à écrire",
  accents: true,
  consigne: { fr: "Écrivez les mots correctement. Attention : ici, les accents comptent.",
    en: "Write the words correctly. Careful: here, accents count.",
    zh: "正确拼写单词。注意：这里的重音符号也算分。",
    vi: "Viết từ cho đúng. Lưu ý: ở đây, dấu cũng được tính." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Je vais ___ au marché le samedi matin.",
      choix: ["toujours", "toujour", "toujourre"], r: 0,
      e: "« Toujours » s'écrit avec un « s » à la fin." },
    { type: "trous", question: "Choisissez le mot qui convient : beaucoup ou beau coup ?", texte: "Il y a ___ de monde dans ce magasin aujourd'hui.",
      reponses: [["beaucoup"]],
      e: "« Beaucoup » s'écrit en un seul mot." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Elle habite dans cette ville depuis ___.",
      choix: ["longtemp", "longtems", "longtemps"], r: 2,
      e: "« Longtemps » s'écrit avec « ps » à la fin." },
    { type: "saisie", question: "Corrigez le mot mal écrit.", texte: "« Nous avons beaucoup de travail, mais nous aurons bientot fini. »",
      reponses: ["bientôt", "Nous avons beaucoup de travail, mais nous aurons bientôt fini."],
      e: "« Bientôt » s'écrit avec un accent circonflexe sur le « o »." },
    { type: "trous", question: "Écrivez correctement le mot « mintenant ».", texte: "Je ne peux pas parler, je travaille ___.",
      reponses: [["maintenant"]],
      e: "« Maintenant » commence par « main » et finit par un « t » qu'on n'entend pas." }
  ]
};
