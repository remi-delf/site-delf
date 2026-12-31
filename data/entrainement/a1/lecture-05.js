// Série 5 de compréhension écrite A1. Contenu validé par le propriétaire.
// Généré par script à partir du fichier du propriétaire (textes, questions et explications recopiés tels quels).
// Consigne reprise de l'A2 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Compréhension écrite", en: "Reading", zh: "阅读理解", vi: "Đọc hiểu" },
  titre: "Une carte postale de vacances",
  consigne: { fr: "Lisez le texte, puis répondez aux questions.",
    en: "Read the text, then answer the questions.",
    zh: "阅读短文，然后回答问题。",
    vi: "Đọc văn bản, sau đó trả lời các câu hỏi." },
  document: { texte: "Bonjour Marie ! Je suis en vacances à Nice avec ma famille. Il fait très beau et nous allons souvent à la plage. Hier, nous avons visité le vieux Nice et nous avons mangé une glace. Demain, nous prenons le train pour Cannes. Je t’envoie cette carte depuis la plage. À bientôt !" },
  items: [
    { type: "qcm", question: "Où la personne passe-t-elle ses vacances ?", choix: ["À Cannes", "À Nice", "À Paris"], r: 1,
      e: "Le texte dit : « Je suis en vacances à Nice »." },
    { type: "qcm", question: "Qu’a fait la famille hier ?", choix: ["Elle a visité Nice", "Elle a pris le train", "Elle a fait du sport"], r: 0,
      e: "Le texte précise : « Hier, nous avons visité le vieux Nice »." },
    { type: "qcm", question: "Où la famille va-t-elle demain ?", choix: ["À Paris", "À Cannes", "À Nice"], r: 1,
      e: "Le texte indique : « Demain, nous prenons le train pour Cannes »." },
    { type: "qcm", question: "La personne envoie la carte depuis l’hôtel. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 1,
      e: "Le texte dit : « Je t’envoie cette carte depuis la plage »." }
  ]
};
