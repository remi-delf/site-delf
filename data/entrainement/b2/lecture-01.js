// Série 1 de compréhension écrite B2 (1er PDF, exercice 1 « Compréhension écrite » du propriétaire). Contenu fourni par le propriétaire.
// Texte recopié par script depuis le PDF (titre en première ligne, ligne de source retirée).
// Questions et choix écrits par le propriétaire. Explications écrites par l'IA (citations vérifiées par script) : à relire.
// Dans le texte, chaque \n est un nouveau paragraphe.
// Rubrique et consigne reprises telles quelles du B1 (traduction par l'IA, à faire relire).
// Bonnes réponses des questions 2 et 6 reformulées (validées par le propriétaire) : elles ne recopient plus le texte. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension écrite", "en": "Reading", "zh": "阅读理解", "vi": "Đọc hiểu"},
  titre: "L'agriculture en ville",
  consigne: {"fr": "Lisez le texte, puis répondez aux questions.", "en": "Read the text, then answer the questions.", "zh": "阅读短文，然后回答问题。", "vi": "Đọc văn bản, sau đó trả lời các câu hỏi."},
  document: { texte: "L'essor de l'agriculture urbaine : entre idéal écologique et limites économiques\nLongtemps cantonnée aux jardins ouvriers en périphérie des villes, l'agriculture urbaine connaît depuis une décennie un engouement spectaculaire au cœur des métropoles francophones. Toits d'immeubles végétalisés, fermes hydroponiques installées dans d'anciens parkings souterrains ou potagers partagés au pied des résidences : les initiatives se multiplient pour réintroduire la nature en milieu urbain.\nLes partisans de ce modèle mettent en avant des bénéfices multiples. Sur le plan environnemental, ces espaces cultivés permettent de lutter contre les îlots de chaleur urbains, de favoriser la biodiversité locale et de réduire l'empreinte carbone liée au transport des denrées alimentaires. Sur le plan social, ils recréent du lien entre des citadins souvent isolés et sensibilisent les plus jeunes aux cycles des saisons.\nToutefois, plusieurs agronomes et économistes invitent à nuancer cet enthousiasme. Selon eux, l'agriculture urbaine reste incapable d'assurer l'autonomie alimentaire d'une grande agglomération : les rendements demeurent modestes et se limitent essentiellement aux herbes aromatiques, aux petits fruits ou aux légumes-feuilles. De plus, le coût élevé du foncier en centre-ville contraint souvent les porteurs de projets à vendre leurs récoltes à des prix prohibitifs, réservant de fait ces produits à une clientèle aisée. Enfin, la question de la pollution des sols et de l'air urbain impose des analyses sanitaires coûteuses avant toute mise en culture." },
  items: [
    { type: "qcm", question: "Quel est le but de l'article ?", choix: ["Montrer l'échec des fermes souterraines", "Prouver que les grandes villes peuvent se nourrir seules", "Présenter les atouts et les limites de l'agriculture en ville"], r: 2,
      e: "Le texte présente d'abord des « bénéfices multiples », puis invite à « nuancer cet enthousiasme »." },
    { type: "qcm", question: "Quel avantage écologique est cité ?", choix: ["Rafraîchir les endroits trop chauds", "Faire baisser le prix des terrains", "Supprimer la pollution des sols"], r: 0,
      e: "Le texte dit : « ces espaces cultivés permettent de lutter contre les îlots de chaleur urbains »." },
    { type: "qcm", question: "Ces espaces créent du lien entre les habitants. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 0,
      e: "Le texte dit : « ils recréent du lien entre des citadins souvent isolés »." },
    { type: "qcm", question: "Les fermes urbaines produisent beaucoup de céréales. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 1,
      e: "Le texte dit : « les rendements demeurent modestes et se limitent essentiellement aux herbes aromatiques, aux petits fruits ou aux légumes-feuilles »." },
    { type: "qcm", question: "Pourquoi les récoltes sont-elles souvent réservées aux personnes aisées ?", choix: ["Elles sont vendues seulement dans des magasins de luxe", "Le prix des terrains oblige à vendre cher", "Elles viennent de très loin"], r: 1,
      e: "Le texte dit : « le coût élevé du foncier en centre-ville contraint souvent les porteurs de projets à vendre leurs récoltes à des prix prohibitifs »." },
    { type: "qcm", question: "Pourquoi la pollution est-elle un obstacle ?", choix: ["Elle empêche toute culture", "Elle fait fuir les insectes", "Elle exige des tests chers"], r: 2,
      e: "Le texte dit : « la question de la pollution des sols et de l'air urbain impose des analyses sanitaires coûteuses avant toute mise en culture »." },
    { type: "qcm", question: "Que signifie « des prix prohibitifs » ?", choix: ["Des prix aidés par la mairie", "Des prix si élevés qu'ils découragent l'achat", "Des prix qui changent selon les saisons"], r: 1,
      e: "Ces prix sont si élevés qu'ils réservent les produits « à une clientèle aisée »." }
  ]
};
