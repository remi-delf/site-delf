// Série 9 de grammaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de grammaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
  titre: "Les prépositions de lieu et de temps",
  consigne: { fr: "Choisissez ou écrivez la bonne forme.",
    en: "Choose or write the correct form.",
    zh: "选择或写出正确的形式。",
    vi: "Chọn hoặc viết dạng đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Les enfants jouent dans le jardin. Leur ballon est resté ___ l'arbre, à l'ombre des branches.",
      choix: ["entre", "pendant", "sous"], r: 2,
      e: "« Sous » indique une position en dessous de quelque chose." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le cours de français commence ___ neuf heures précises.",
      choix: ["à", "dans", "depuis"], r: 0,
      e: "On utilise « à » pour indiquer une heure précise." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Nous sommes lundi. Le rendez-vous est prévu mercredi. Nous avons rendez-vous ___ deux jours.",
      choix: ["pendant", "dans", "depuis"], r: 1,
      e: "« Dans » sert à parler d'un événement qui aura lieu après une certaine durée." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "La boulangerie se trouve ___ la pharmacie et la banque.",
      choix: ["entre", "depuis", "pendant"], r: 0,
      e: "« Entre » indique une position au milieu de deux lieux ou de deux choses." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "J'habite dans cet appartement ___ septembre dernier.",
      choix: ["pendant", "jusqu'à", "depuis"], r: 2,
      e: "« Depuis » indique le début d'une situation qui continue dans le présent." }
  ]
};
