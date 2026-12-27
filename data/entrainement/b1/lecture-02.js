// Série 2 de compréhension écrite B1 (série 7 du fichier du propriétaire). Contenu fourni par le propriétaire.
// Généré par script à partir du fichier du propriétaire (textes, questions, choix et explications recopiés tels quels).
// Dans le texte, chaque \n est un retour à la ligne (courriers : objet, salutation, signature).
// Rubrique et consigne reprises telles quelles de l'A1 (traduction par l'IA, à faire relire).
// Bonne réponse de la question 3 reformulée (validée par le propriétaire) : elle ne recopie plus le texte. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension écrite", "en": "Reading", "zh": "阅读理解", "vi": "Đọc hiểu"},
  titre: "Report d’une réunion",
  consigne: {"fr": "Lisez le texte, puis répondez aux questions.", "en": "Read the text, then answer the questions.", "zh": "阅读短文，然后回答问题。", "vi": "Đọc văn bản, sau đó trả lời các câu hỏi."},
  document: { texte: "Objet : Report de la réunion de jeudi\nBonjour Thomas,\nJe dois reporter la réunion prévue jeudi à dix heures, car notre client a demandé un échange supplémentaire. Je propose vendredi matin à neuf heures trente, si la salle de réunion est disponible. Merci de vérifier le planning et de prévenir les membres de l’équipe. Si cette heure ne convient pas, nous pourrons choisir un autre moment la semaine prochaine.\nCordialement,\nSophie" },
  items: [
    { type: "qcm", question: "Pourquoi Sophie reporte-t-elle la réunion ?", choix: ["Elle part en vacances cette semaine", "Le client veut un échange en plus", "La salle de réunion est fermée"], r: 1,
      e: "Le courriel indique : « notre client a demandé un échange supplémentaire »." },
    { type: "qcm", question: "Quelle nouvelle heure Sophie propose-t-elle ?", choix: ["Jeudi à neuf heures trente", "Vendredi à onze heures trente", "Vendredi à neuf heures trente"], r: 2,
      e: "Sophie propose : « vendredi matin à neuf heures trente »." },
    { type: "qcm", question: "Que demande Sophie à Thomas ?", choix: ["De consulter l’agenda et d’informer ses collègues", "De téléphoner au client pour s’excuser du retard", "De réserver un restaurant pour toute l’équipe"], r: 0,
      e: "Le courriel précise : « Merci de vérifier le planning et de prévenir les membres de l’équipe »." },
    { type: "qcm", question: "La réunion aura lieu jeudi à dix heures. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 1,
      phrase: "Je dois reporter la réunion prévue jeudi à dix heures, car notre client a demandé un échange supplémentaire.",
      e: "Sophie reporte la réunion prévue jeudi à dix heures." }
  ]
};
