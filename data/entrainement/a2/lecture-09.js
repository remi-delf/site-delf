// Série 9 de compréhension écrite. Contenu validé par le propriétaire.
// Généré par script à partir du fichier du propriétaire (textes, questions et explications recopiés tels quels).
// Traduction de la consigne : par l'IA, à faire relire.
window.SERIE = {
  rubrique: { fr: "Compréhension écrite", en: "Reading", zh: "阅读理解", vi: "Đọc hiểu" },
  titre: "Le week-end",
  consigne: { fr: "Lisez le texte, puis répondez aux questions.",
    en: "Read the text, then answer the questions.",
    zh: "阅读短文，然后回答问题。",
    vi: "Đọc văn bản, sau đó trả lời các câu hỏi." },
  document: { texte: "Ce week-end, le temps va changer. Samedi matin, le soleil va rester présent, mais le vent sera assez fort. Dans l’après-midi, des nuages vont arriver. Dimanche, il va pleuvoir pendant une partie de la journée. Julie veut faire une promenade avec son amie, mais elle va rester chez elle dimanche. Samedi soir, elle va préparer un repas avec ses voisins. Ils vont regarder un film après le dîner." },
  items: [
    { type: "qcm", question: "Quel temps est prévu dimanche ?", choix: ["Un temps chaud et ensoleillé", "Un ciel clair avec du vent", "De la pluie dans la journée"], r: 2,
      e: "De la pluie est prévue dimanche : « Dimanche, il va pleuvoir pendant une partie de la journée. »" },
    { type: "qcm", question: "Que va faire Julie dimanche ?", choix: ["Faire une promenade avec son amie", "Rester chez elle pendant la journée", "Préparer un repas avec ses voisins"], r: 1,
      e: "Julie restera chez elle dimanche : « elle va rester chez elle dimanche. »" },
    { type: "qcm", question: "Avec qui Julie va-t-elle préparer un repas ?", choix: ["Avec ses voisins samedi soir", "Avec son amie dimanche matin", "Avec sa famille samedi après-midi"], r: 0,
      e: "Julie prépare le repas avec ses voisins : « elle va préparer un repas avec ses voisins. »" },
    { type: "qcm", question: "Vrai ou faux ? Julie va faire sa promenade dimanche.", choix: ["Vrai", "Faux"], r: 1,
      e: "Elle ne fera pas la promenade : « elle va rester chez elle dimanche. »" }
  ]
};
