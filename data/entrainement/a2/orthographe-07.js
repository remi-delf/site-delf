// Série 7 d'orthographe A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles d'orthographe-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
// Ici, les accents comptent (accents: true).
window.SERIE = {
  rubrique: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
  titre: "Les doubles consonnes",
  accents: true,
  consigne: { fr: "Écrivez les mots correctement. Attention : ici, les accents comptent.",
    en: "Write the words correctly. Careful: here, accents count.",
    zh: "正确拼写单词。注意：这里的重音符号也算分。",
    vi: "Viết từ cho đúng. Lưu ý: ở đây, dấu cũng được tính." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "J'ai reçu une ___ de mon ami.",
      choix: ["lettre", "letre", "léttre"], r: 0,
      e: "« Lettre » s'écrit avec deux « t »." },
    { type: "trous", question: "Choisissez le mot qui convient : appeler ou apeler ?", texte: "Je vais ___ ma mère ce soir.",
      reponses: [["appeler"]],
      e: "« Appeler » s'écrit avec deux « p » et un seul « l »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le matin, je bois une ___ de café.",
      choix: ["tase", "tasse", "tassse"], r: 1,
      e: "« Tasse » s'écrit avec deux « s »." },
    { type: "saisie", question: "Corrigez le mot mal écrit.", texte: "« Ma famile habite à la campagne. »",
      reponses: ["famille", "Ma famille habite à la campagne."],
      e: "« Famille » s'écrit avec deux « l »." },
    { type: "trous", question: "Écrivez correctement le mot « apartement ».", texte: "Nous cherchons un ___ près de l'école.",
      reponses: [["appartement"]],
      e: "« Appartement » s'écrit avec deux « p »." }
  ]
};
