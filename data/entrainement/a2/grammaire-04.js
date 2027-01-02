// Série 4 de grammaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de grammaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
  titre: "La comparaison",
  consigne: { fr: "Choisissez ou écrivez la bonne forme.",
    en: "Choose or write the correct form.",
    zh: "选择或写出正确的形式。",
    vi: "Chọn hoặc viết dạng đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le sac rouge pèse cinq kilos et le sac bleu pèse trois kilos. Le sac rouge est ___ que le sac bleu.",
      choix: ["plus lourd", "moins lourd", "aussi lourd"], r: 0,
      e: "On utilise « plus ... que » pour exprimer une supériorité." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Cette rue et la rue voisine ont exactement la même longueur. Cette rue est ___ que la rue voisine.",
      choix: ["plus longue", "aussi longue", "moins longue"], r: 1,
      e: "On utilise « aussi ... que » pour exprimer une égalité." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Mon frère a dix-huit ans et moi, j'en ai douze. Il est ___ que moi.",
      choix: ["moins âgé", "aussi âgé", "plus âgé"], r: 2,
      e: "On utilise « plus ... que » pour comparer deux personnes : ici, le frère a plus d'années." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le train met deux heures pour arriver et le bus met quatre heures. Le trajet en train est ___ que celui en bus.",
      choix: ["aussi long", "moins long", "plus long"], r: 1,
      e: "On utilise « moins ... que » pour exprimer une infériorité." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Dans ce magasin, une pomme coûte un euro et une poire coûte deux euros. La pomme est ___ que la poire.",
      choix: ["moins chère", "aussi chère", "plus chère"], r: 0,
      e: "« Moins ... que » exprime une infériorité. « Chère » s'accorde avec « la pomme »." }
  ]
};
