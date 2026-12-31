// Série 4 de compréhension écrite A1. Contenu validé par le propriétaire.
// Généré par script à partir du fichier du propriétaire (textes, questions et explications recopiés tels quels).
// Consigne reprise de l'A2 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Compréhension écrite", en: "Reading", zh: "阅读理解", vi: "Đọc hiểu" },
  titre: "Mon week-end",
  consigne: { fr: "Lisez le texte, puis répondez aux questions.",
    en: "Read the text, then answer the questions.",
    zh: "阅读短文，然后回答问题。",
    vi: "Đọc văn bản, sau đó trả lời các câu hỏi." },
  document: { texte: "Samedi matin, je fais du sport au parc avec ma sœur. À midi, nous mangeons une pizza. L’après-midi, je lis un livre à la maison. Dimanche, je vais au marché avec ma mère. Nous achetons des fruits et du pain. Le soir, je vais au cinéma avec ma famille." },
  items: [
    { type: "qcm", question: "Avec qui la personne fait-elle du sport ?", choix: ["Avec son frère", "Avec son père", "Avec sa sœur"], r: 2,
      e: "Le texte dit : « je fais du sport au parc avec ma sœur »." },
    { type: "qcm", question: "Que fait la personne l’après-midi du samedi ?", choix: ["Elle va au marché", "Elle va au cinéma", "Elle lit un livre"], r: 2,
      e: "Le texte précise : « L’après-midi, je lis un livre à la maison »." },
    { type: "qcm", question: "Qu’achète la personne au marché ?", choix: ["Des fruits et du pain", "Des légumes et du lait", "Du poisson et du riz"], r: 0,
      e: "Le texte indique : « Nous achetons des fruits et du pain »." },
    { type: "qcm", question: "La personne va au parc le dimanche soir. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 1,
      e: "Le texte dit : « Le soir, je vais au cinéma avec ma famille »." }
  ]
};
