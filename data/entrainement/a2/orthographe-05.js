// Série 5 d'orthographe A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles d'orthographe-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
// Ici, les accents comptent (accents: true).
window.SERIE = {
  rubrique: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
  titre: "D'autres mots qui se ressemblent",
  accents: true,
  consigne: { fr: "Écrivez les mots correctement. Attention : ici, les accents comptent.",
    en: "Write the words correctly. Careful: here, accents count.",
    zh: "正确拼写单词。注意：这里的重音符号也算分。",
    vi: "Viết từ cho đúng. Lưu ý: ở đây, dấu cũng được tính." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "___ mon frère qui prépare le dîner ce soir.",
      choix: ["S'est", "C'est", "Ses"], r: 1,
      e: "« C'est » sert à présenter une personne ou une chose." },
    { type: "trous", question: "Choisissez le mot qui convient : mais ou mes ?", texte: "J'ai oublié ___ clés à la maison.",
      reponses: [["mes"]],
      e: "« Mes » montre que les clés sont à moi. « Mais » sert à opposer deux idées." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Il y a ___ de sucre dans le pot : il est presque vide.",
      choix: ["peux", "peut", "peu"], r: 2,
      e: "« Peu » indique une petite quantité." },
    { type: "saisie", question: "Corrigez le mot mal écrit.", texte: "« S'est mon anniversaire aujourd'hui ! »",
      reponses: ["C'est", "c'est", "C'est mon anniversaire aujourd'hui !"],
      e: "On écrit « c'est » pour présenter quelque chose. « S'est » s'utilise avec un verbe pronominal." },
    { type: "trous", question: "Choisissez le mot qui convient : la ou là ?", texte: "Pose ton sac ___, près de la porte.",
      reponses: [["là"]],
      e: "« Là » indique un lieu. « La » est un article ou un pronom." }
  ]
};
