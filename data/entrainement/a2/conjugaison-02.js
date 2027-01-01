// Série 2 de conjugaison A2. Contenu fourni par le propriétaire.
// Rubrique et consigne reprises telles quelles de conjugaison-01 (traductions par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "Le passé composé avec avoir et être",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  items: [
    { type: "qcm", question: "Hier soir, Lina ___ un film avec sa sœur.", choix: ["est regardée", "a regardé", "a regarder"], r: 1,
      e: "Avec « regarder », on utilise avoir : elle a regardé." },
    { type: "trous", question: "Conjuguez « arriver » au passé composé.", texte: "Hier matin, mes amis ___ à la gare.", reponses: [["sont arrivés"]],
      e: "« Arriver » se conjugue avec être. Avec « mes amis », le participe prend un « s » : sont arrivés." },
    { type: "qcm", question: "Dimanche dernier, nous ___ une grande pizza.", choix: ["sommes mangés", "avons manger", "avons mangé"], r: 2,
      e: "Avec « manger », on utilise avoir : nous avons mangé." },
    { type: "saisie", question: "Conjuguez « partir » au passé composé : elles…", reponses: ["elles sont parties", "sont parties"],
      e: "« Partir » se conjugue avec être. Au féminin pluriel : parties." },
    { type: "ordre", mots: ["Thomas", "a", "acheté", "un", "livre"], solution: "Thomas a acheté un livre",
      e: "L'auxiliaire est avant le participe passé : a acheté." }
  ]
};
