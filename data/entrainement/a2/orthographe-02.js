// Série 2 d'orthographe A2. Contenu fourni par le propriétaire.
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
  // Fiche de cours (facultative) : texte du propriétaire, affichée avant les exercices.
  fiche: { titre: "Est ou et, on ou ont, où ou ou, ces ou ses, ce ou se",
    regles: [
      "« Est » est le verbe être, « et » ajoute une information.",
      "« On » est un sujet, « ont » est le verbe avoir.",
      "« Où » indique un lieu, « ou » présente un choix.",
      "« Ces » montre des personnes ou des choses, « ses » veut dire « les siens ».",
      "« Ce » va devant un nom, « se » devant un verbe pronominal."
    ],
    exemples: [
      "Le repas est prêt et la table est mise.",
      "On mange ensemble.",
      "Ils ont faim.",
      "Où vas-tu ?",
      "Du thé ou du café ?",
      "Ces chaussures sont neuves.",
      "Il cherche ses clés.",
      "Ce livre est intéressant.",
      "Elle se prépare."
    ],
    eviter: [
      "Si vous pouvez dire « avaient », écrivez « ont »."
    ] },
  items: [
    { type: "qcm", question: "Le repas ___ prêt, nous pouvons passer à table.", choix: ["et", "est", "on"], r: 1,
      e: "« Est » est le verbe être au présent. On peut dire : le repas était prêt." },
    { type: "trous", question: "Choisissez le mot qui convient : on ou ont ?", texte: "___ peut prendre le bus pour aller au centre-ville.", reponses: [["On"]],
      e: "« On » est un pronom sujet. Il est suivi d'un verbe au singulier." },
    { type: "qcm", question: "Tu veux manger à la maison ___ au restaurant ?", choix: ["où", "ont", "ou"], r: 2,
      e: "« Ou » exprime un choix entre deux possibilités." },
    { type: "trous", question: "Choisissez le mot qui convient : ces ou ses ?", texte: "Tu vois ___ chaussures, là, dans la vitrine ?", reponses: [["ces"]],
      e: "« Ces » sert à montrer : ces chaussures-là." },
    { type: "trous", question: "Choisissez le mot qui convient : ce ou se ?", texte: "Mon frère ___ prépare pour aller travailler.", reponses: [["se"]],
      e: "« Se » accompagne un verbe pronominal : se préparer." }
  ]
};
