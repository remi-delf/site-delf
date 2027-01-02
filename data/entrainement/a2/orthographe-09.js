// Série 9 d'orthographe A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles d'orthographe-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
// Ici, les accents comptent (accents: true).
window.SERIE = {
  rubrique: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
  titre: "L'apostrophe",
  accents: true,
  consigne: { fr: "Écrivez les mots correctement. Attention : ici, les accents comptent.",
    en: "Write the words correctly. Careful: here, accents count.",
    zh: "正确拼写单词。注意：这里的重音符号也算分。",
    vi: "Viết từ cho đúng. Lưu ý: ở đây, dấu cũng được tính." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "___ école se trouve près de chez moi.",
      choix: ["Le", "L'", "La"], r: 1,
      e: "« École » commence par une voyelle : on écrit « l'école »." },
    { type: "trous", question: "Choisissez le mot qui convient : j'ai ou je ai ?", texte: "___ un rendez-vous chez le médecin.",
      reponses: [["J'ai", "j'ai"]],
      e: "Devant une voyelle, « je » devient « j' »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Ce sac est neuf : ma sœur ___ acheté hier.",
      choix: ["l'a", "la", "là"], r: 0,
      e: "« L'a » veut dire « elle a acheté le sac »." },
    { type: "saisie", question: "Corrigez le mot mal écrit.", texte: "« Je ne aime pas ce parfum. »",
      reponses: ["n'aime", "n'", "je n'aime", "je n'aime pas", "Je n'aime pas ce parfum."],
      e: "Devant une voyelle, « ne » devient « n' »." },
    { type: "trous", question: "Écrivez correctement « le ami ».", texte: "___ de mon frère habite à Paris.",
      reponses: [["L'ami", "l'ami"]],
      e: "Devant une voyelle, « le » devient « l' »." }
  ]
};
