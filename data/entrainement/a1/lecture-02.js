// Série 2 de compréhension écrite A1. Contenu validé par le propriétaire.
// Généré par script à partir du fichier du propriétaire (textes, questions et explications recopiés tels quels).
// Consigne reprise de l'A2 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Compréhension écrite", en: "Reading", zh: "阅读理解", vi: "Đọc hiểu" },
  titre: "Un menu de restaurant",
  consigne: { fr: "Lisez le texte, puis répondez aux questions.",
    en: "Read the text, then answer the questions.",
    zh: "阅读短文，然后回答问题。",
    vi: "Đọc văn bản, sau đó trả lời các câu hỏi." },
  document: { texte: "Bienvenue au Petit Jardin ! Ce soir, nous proposons une soupe de légumes, un poulet avec du riz ou un poisson avec des pommes de terre. En dessert, vous pouvez choisir une salade de fruits ou une glace au chocolat. Les boissons sont comprises dans le menu. Le restaurant ferme à vingt-deux heures." },
  items: [
    { type: "qcm", question: "Quel plat contient du riz ?", choix: ["Le poulet", "Le poisson", "La soupe"], r: 0,
      e: "Le texte dit : « un poulet avec du riz »." },
    { type: "qcm", question: "Quel dessert est au chocolat ?", choix: ["La salade de fruits", "Le gâteau", "La glace"], r: 2,
      e: "Le texte mentionne : « une glace au chocolat »." },
    { type: "qcm", question: "Quand le restaurant ferme-t-il ?", choix: ["À vingt heures", "À vingt et une heures", "À vingt-deux heures"], r: 2,
      e: "Le texte précise : « Le restaurant ferme à vingt-deux heures »." },
    { type: "qcm", question: "Les boissons sont comprises dans le menu. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 0,
      e: "Le texte dit : « Les boissons sont comprises dans le menu »." }
  ]
};
