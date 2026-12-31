// Série 8 de compréhension écrite. Contenu validé par le propriétaire.
// Généré par script à partir du fichier du propriétaire (textes, questions et explications recopiés tels quels).
// Traduction de la consigne : par l'IA, à faire relire.
window.SERIE = {
  rubrique: { fr: "Compréhension écrite", en: "Reading", zh: "阅读理解", vi: "Đọc hiểu" },
  titre: "Une journée de travail",
  consigne: { fr: "Lisez le texte, puis répondez aux questions.",
    en: "Read the text, then answer the questions.",
    zh: "阅读短文，然后回答问题。",
    vi: "Đọc văn bản, sau đó trả lời các câu hỏi." },
  document: { texte: "Sophie travaille dans une petite entreprise. Elle commence à 8 heures et termine à 16 heures. Ce matin, elle a répondu à plusieurs courriels et préparé une réunion. À midi, elle a mangé avec deux collègues dans un petit restaurant. Cet après-midi, elle va présenter un nouveau projet à son équipe. Après le travail, Sophie va faire quelques courses, puis elle va rentrer chez elle pour préparer le dîner." },
  items: [
    { type: "qcm", question: "À quelle heure Sophie termine-t-elle son travail ?", choix: ["À quinze heures dans l’après-midi", "À seize heures dans l’après-midi", "À dix-sept heures dans l’après-midi"], r: 1,
      e: "Sophie termine à 16 heures : « Elle commence à 8 heures et termine à 16 heures. »" },
    { type: "qcm", question: "Avec qui Sophie a-t-elle mangé ?", choix: ["Avec deux collègues de travail", "Avec les membres de son équipe", "Avec des amis de son quartier"], r: 0,
      e: "Elle a mangé avec deux collègues : « elle a mangé avec deux collègues dans un petit restaurant. »" },
    { type: "qcm", question: "Que va faire Sophie cet après-midi ?", choix: ["Préparer le dîner avec sa famille", "Répondre aux courriels de son équipe", "Présenter un projet à son équipe"], r: 2,
      e: "Elle va présenter un projet : « elle va présenter un nouveau projet à son équipe. »" },
    { type: "qcm", question: "Vrai ou faux ? Sophie va faire des courses après son travail.", choix: ["Vrai", "Faux"], r: 0,
      e: "Elle fera des courses après le travail : « Après le travail, Sophie va faire quelques courses. »" }
  ]
};
