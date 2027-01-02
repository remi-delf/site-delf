// Série 8 de grammaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de grammaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
  titre: "Les quantités",
  consigne: { fr: "Choisissez ou écrivez la bonne forme.",
    en: "Choose or write the correct form.",
    zh: "选择或写出正确的形式。",
    vi: "Chọn hoặc viết dạng đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Pour cette sauce, une petite cuillère suffit : il faut ___ farine.",
      choix: ["beaucoup de", "un peu de", "trop de"], r: 1,
      e: "« Un peu de » indique une petite quantité." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Il y a ___ élèves dans la classe aujourd'hui : presque toutes les chaises sont occupées.",
      choix: ["peu d'", "un peu d'", "beaucoup d'"], r: 2,
      e: "« Beaucoup de » indique une grande quantité." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Je ne peux pas acheter ce téléphone : il coûte ___ cher pour moi.",
      choix: ["trop", "assez de", "beaucoup de"], r: 0,
      e: "« Trop » veut dire plus que ce qui est possible ou voulu. Devant un adjectif comme « cher », on ne met pas « de »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Il reste ___ pommes dans le panier : il n'y en a que deux.",
      choix: ["beaucoup de", "trop de", "peu de"], r: 2,
      e: "« Peu de » indique une petite quantité." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Pour le repas, nous avons acheté ___ légumes pour toute la famille.",
      choix: ["assez", "beaucoup de", "trop"], r: 1,
      e: "Devant un nom, on utilise « beaucoup de » pour indiquer une grande quantité." }
  ]
};
