// Série 7 de vocabulaire A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de vocabulaire-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
  titre: "Les métiers et le travail",
  consigne: { fr: "Trouvez le bon mot de la vie quotidienne.",
    en: "Find the right everyday word.",
    zh: "找出正确的日常用词。",
    vi: "Tìm từ đúng trong cuộc sống hằng ngày." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Quand une personne a mal aux dents, elle prend rendez-vous chez le ___.",
      choix: ["dentiste", "boulanger", "mécanicien"], r: 0,
      e: "Le dentiste soigne les dents." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Cette personne apporte les lettres et les colis dans les maisons. C'est le ___.",
      choix: ["serveur", "facteur", "jardinier"], r: 1,
      e: "Le facteur distribue le courrier." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Cette personne éteint les incendies et aide les habitants pendant les urgences. C'est un ___.",
      choix: ["coiffeur", "cuisinier", "pompier"], r: 2,
      e: "Le pompier intervient pour combattre les incendies et porter secours." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Dans une école, cette personne explique les leçons et corrige les exercices des élèves. C'est un ___.",
      choix: ["pharmacien", "enseignant", "chauffeur"], r: 1,
      e: "L'enseignant donne des cours aux élèves." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Cette personne conduit un bus et transporte les voyageurs dans la ville. C'est un ___.",
      choix: ["conducteur", "vendeur", "infirmier"], r: 0,
      e: "Le conducteur conduit le bus et transporte les passagers." }
  ]
};
