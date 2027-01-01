// Série 3 d'orthographe A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone.
// Ici, les accents comptent (accents: true).
// Rubrique et consigne reprises telles quelles d'orthographe-01 (traductions par l'IA, à faire relire).
window.SERIE = {
  rubrique: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
  titre: "Les accords : pluriel et féminin",
  accents: true,
  consigne: { fr: "Écrivez les mots correctement. Attention : ici, les accents comptent.",
    en: "Write the words correctly. Careful: here, accents count.",
    zh: "正确拼写单词。注意：这里的重音符号也算分。",
    vi: "Viết từ cho đúng. Lưu ý: ở đây, dấu cũng được tính." },
  items: [
    { type: "qcm", question: "Pour la fête, les filles portent des robes ___.", choix: ["élégantes", "élégante", "élégant"], r: 0,
      e: "« Robes » est féminin pluriel. L'adjectif prend un « e » et un « s »." },
    { type: "trous", question: "Écrivez « neuf » au féminin pluriel.", texte: "Dans le jardin, il y a deux voitures ___.", reponses: [["neuves"]],
      e: "« Voitures » est féminin pluriel : neuves." },
    { type: "qcm", question: "Ma cousine est ___ aujourd'hui.", choix: ["fatigué", "fatigués", "fatiguée"], r: 2,
      e: "« Ma cousine » est féminin singulier. On ajoute un « e » à « fatigué »." },
    { type: "saisie", question: "Écrivez le pluriel de « journal ».", reponses: ["journaux", "des journaux", "les journaux"],
      e: "Beaucoup de noms en « -al » font leur pluriel en « -aux » : des journaux." },
    { type: "trous", question: "Écrivez « blanc » au féminin.", texte: "Pour le mariage, elle porte une chemise ___.", reponses: [["blanche"]],
      e: "« Chemise » est féminin. « Blanc » devient « blanche »." }
  ]
};
