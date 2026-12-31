// Série 3 de compréhension écrite A1. Contenu validé par le propriétaire.
// Généré par script à partir du fichier du propriétaire (textes, questions et explications recopiés tels quels).
// Consigne reprise de l'A2 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Compréhension écrite", en: "Reading", zh: "阅读理解", vi: "Đọc hiểu" },
  titre: "Une petite annonce pour vendre un vélo",
  consigne: { fr: "Lisez le texte, puis répondez aux questions.",
    en: "Read the text, then answer the questions.",
    zh: "阅读短文，然后回答问题。",
    vi: "Đọc văn bản, sau đó trả lời các câu hỏi." },
  document: { texte: "Je vends mon vélo bleu. Il est en bon état et il a deux roues, une sonnette et un panier. Le prix est de quatre-vingts euros. Je peux le montrer samedi matin dans le parc de la Ville. Contactez-moi par téléphone après dix-huit heures." },
  items: [
    { type: "qcm", question: "Quelle est la couleur du vélo ?", choix: ["Rouge", "Bleu", "Vert"], r: 1,
      e: "Le texte dit : « Je vends mon vélo bleu »." },
    { type: "qcm", question: "Quel est le prix du vélo ?", choix: ["Quatre-vingts euros", "Quatre-vingt-dix euros", "Soixante-dix euros"], r: 0,
      e: "Le texte indique : « Le prix est de quatre-vingts euros »." },
    { type: "qcm", question: "Quand peut-on voir le vélo ?", choix: ["Samedi après-midi", "Dimanche matin", "Samedi matin"], r: 2,
      e: "Le texte précise : « Je peux le montrer samedi matin dans le parc de la Ville »." },
    { type: "qcm", question: "Le vélo a un panier. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 0,
      e: "Le texte mentionne : « un panier »." }
  ]
};
