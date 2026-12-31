// Série 7 de compréhension écrite. Contenu validé par le propriétaire.
// Généré par script à partir du fichier du propriétaire (textes, questions et explications recopiés tels quels).
// Traduction de la consigne : par l'IA, à faire relire.
window.SERIE = {
  rubrique: { fr: "Compréhension écrite", en: "Reading", zh: "阅读理解", vi: "Đọc hiểu" },
  titre: "Appartement à louer",
  consigne: { fr: "Lisez le texte, puis répondez aux questions.",
    en: "Read the text, then answer the questions.",
    zh: "阅读短文，然后回答问题。",
    vi: "Đọc văn bản, sau đó trả lời các câu hỏi." },
  document: { texte: "Appartement à louer près du centre-ville. Il possède une chambre, une petite cuisine et un salon lumineux. Le logement est au deuxième étage sans ascenseur. Le loyer est de 720 euros par mois, avec les charges. L’appartement sera libre le 1er janvier. Une visite est possible samedi matin. Pour prendre rendez-vous, vous pouvez envoyer un message au propriétaire. Les animaux ne sont pas acceptés." },
  items: [
    { type: "qcm", question: "Combien coûte le logement par mois ?", choix: ["720 euros avec les charges", "720 euros sans les charges", "750 euros avec les charges"], r: 0,
      e: "Le loyer est de 720 euros charges comprises : « Le loyer est de 720 euros par mois, avec les charges. »" },
    { type: "qcm", question: "Quand l’appartement sera-t-il libre ?", choix: ["Le samedi matin prochain", "Le premier samedi du mois", "Le 1er janvier prochain"], r: 2,
      e: "Le logement sera disponible le 1er janvier : « L’appartement sera libre le 1er janvier. »" },
    { type: "qcm", question: "Comment peut-on prendre rendez-vous ?", choix: ["En écrivant au propriétaire", "En appelant une agence immobilière", "En visitant directement le logement"], r: 0,
      e: "Il faut contacter le propriétaire par message : « vous pouvez envoyer un message au propriétaire. »" },
    { type: "qcm", question: "Vrai ou faux ? Les animaux sont acceptés dans l’appartement.", choix: ["Vrai", "Faux"], r: 1,
      e: "Les animaux ne sont pas acceptés : « Les animaux ne sont pas acceptés. »" }
  ]
};
