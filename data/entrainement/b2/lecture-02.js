// Série 2 de compréhension écrite B2 (1er PDF, exercice 2 « Compréhension écrite » du propriétaire). Contenu fourni par le propriétaire.
// Texte recopié par script depuis le PDF (titre en première ligne, ligne de source retirée).
// Questions et choix écrits par le propriétaire. Explications écrites par l'IA (citations vérifiées par script) : à relire.
// Dans le texte, chaque \n est un nouveau paragraphe.
// Rubrique et consigne reprises telles quelles du B1 (traduction par l'IA, à faire relire).
// Bonne réponse de la question 1 reformulée (validée par le propriétaire) : elle ne recopie plus le texte. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension écrite", "en": "Reading", "zh": "阅读理解", "vi": "Đọc hiểu"},
  titre: "La semaine de quatre jours",
  consigne: {"fr": "Lisez le texte, puis répondez aux questions.", "en": "Read the text, then answer the questions.", "zh": "阅读短文，然后回答问题。", "vi": "Đọc văn bản, sau đó trả lời các câu hỏi."},
  document: { texte: "Faut-il instaurer une semaine de quatre jours à l'école ?\nLe débat sur l'organisation des rythmes scolaires ressurgit régulièrement en France et en Belgique. Alors que certains spécialistes préconisent un étalement des apprentissages sur quatre jours et demi voire cinq jours, de nombreux parents et élus locaux réclament le maintien ou le retour à la semaine de quatre jours, libérant ainsi le mercredi matin.\nLes défenseurs de la semaine de quatre jours soulignent avant tout le gain de temps de repos pour les enfants, souvent épuisés par des journées trop denses et des trajets quotidiens. Ils ajoutent que cette organisation facilite la vie familiale et permet aux élèves de pratiquer des activités sportives ou culturelles en dehors du cadre scolaire, essentielles à leur épanouissement.\nÀ l'inverse, les chronobiologistes s'opposent fermement à ce modèle. D'après leurs recherches, concentrer l'ensemble du programme sur quatre journées alourdit considérablement la charge cognitive quotidienne des élèves, nuisant à leur capacité de concentration l'après-midi. Par ailleurs, ils alertent sur le creusement des inégalités sociales : tandis que les enfants issus de milieux favorisés profitent du mercredi pour suivre des activités enrichissantes, ceux des familles modestes passent souvent cette journée livrés à eux-mêmes devant les écrans." },
  items: [
    { type: "qcm", question: "Que réclament beaucoup de parents et d'élus ?", choix: ["L'école le samedi", "Cinq jours de classe", "Un mercredi sans école"], r: 2,
      e: "Le texte dit : « de nombreux parents et élus locaux réclament le maintien ou le retour à la semaine de quatre jours »." },
    { type: "qcm", question: "Que pensent les chronobiologistes de ce modèle ?", choix: ["Il nuit à la concentration", "Il réduit la fatigue", "Il ne change rien"], r: 0,
      e: "Selon eux, ce modèle alourdit la charge des élèves, « nuisant à leur capacité de concentration l'après-midi »." },
    { type: "qcm", question: "Quel argument donnent ses défenseurs ?", choix: ["Les notes montent", "Les enfants se reposent plus", "Les écoles dépensent moins"], r: 1,
      e: "Le texte dit : « Les défenseurs de la semaine de quatre jours soulignent avant tout le gain de temps de repos pour les enfants »." },
    { type: "qcm", question: "Pourquoi le mercredi libre peut-il aggraver les inégalités ?", choix: ["L'école devient payante", "Les élèves favorisés ont classe le mercredi", "Tous n'ont pas les mêmes activités"], r: 2,
      e: "Le texte dit : « les enfants issus de milieux favorisés profitent du mercredi pour suivre des activités enrichissantes, ceux des familles modestes passent souvent cette journée livrés à eux-mêmes devant les écrans »." },
    { type: "qcm", question: "Ce débat est totalement nouveau. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 1,
      e: "Le texte dit : « Le débat sur l'organisation des rythmes scolaires ressurgit régulièrement »." },
    { type: "qcm", question: "Cette semaine peut faciliter la vie de famille. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 0,
      e: "Le texte dit : « cette organisation facilite la vie familiale »." },
    { type: "qcm", question: "Que veut dire « préconisent » ?", choix: ["Interdisent", "Recommandent", "Critiquent"], r: 1,
      e: "Dans « certains spécialistes préconisent un étalement des apprentissages », les spécialistes recommandent cette organisation." }
  ]
};
