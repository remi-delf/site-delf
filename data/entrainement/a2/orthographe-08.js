// Série 8 d'orthographe A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles d'orthographe-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
// Ici, les accents comptent (accents: true).
window.SERIE = {
  rubrique: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
  titre: "Écrire les nombres, les jours et les mois",
  accents: true,
  consigne: { fr: "Écrivez les mots correctement. Attention : ici, les accents comptent.",
    en: "Write the words correctly. Careful: here, accents count.",
    zh: "正确拼写单词。注意：这里的重音符号也算分。",
    vi: "Viết từ cho đúng. Lưu ý: ở đây, dấu cũng được tính." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Après le mois d'avril, nous sommes au mois de ___.",
      choix: ["mars", "juin", "mai"], r: 2,
      e: "L'ordre des mois est : mars, avril, mai, juin." },
    { type: "trous", question: "Choisissez le mot qui convient : vingt ou vingts ?", texte: "J'ai ___ ans et mon frère en a dix-huit.",
      reponses: [["vingt"]],
      e: "Seul, « vingt » ne prend pas de « s »." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Le jour après lundi, c'est ___.",
      choix: ["dimanche", "mardi", "jeudi"], r: 1,
      e: "Lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche." },
    { type: "saisie", question: "Corrigez le mot mal écrit.", texte: "« Mon anniversaire est au mois de févrié. »",
      reponses: ["février", "Mon anniversaire est au mois de février."],
      e: "Le nom du mois s'écrit « février », avec « er » à la fin." },
    { type: "trous", question: "Écrivez en lettres : 16.", texte: "Ma cousine a ___ ans.",
      reponses: [["seize"]],
      e: "Seize s'écrit « seize »." }
  ]
};
