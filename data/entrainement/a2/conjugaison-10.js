// Série 10 de conjugaison A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de conjugaison-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "Le conditionnel de politesse",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Au café, le client dit poliment au serveur : « Je ___ un thé, s'il vous plaît. »",
      choix: ["vouloir", "voudrai", "voudrais"], r: 2,
      e: "« Je voudrais » permet de demander quelque chose poliment." },
    { type: "trous", question: "Conjuguez « pouvoir » au conditionnel.", texte: "Est-ce que tu ___ m'aider à porter ce sac, s'il te plaît ?",
      reponses: [["pourrais"]],
      e: "Le conditionnel sert à demander poliment : tu pourrais." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Je dis poliment à mon ami : « ___ visiter ce musée avec toi. »",
      choix: ["J'aimerais", "J'aimerait", "J'aimer"], r: 0,
      e: "« J'aimerais » exprime un souhait de manière polie." },
    { type: "trous", question: "Conjuguez « vouloir » au conditionnel : vous…", texte: "Est-ce que vous ___ un dessert ?",
      reponses: [["voudriez", "vous voudriez"]],
      e: "Avec « vous » : vous voudriez." },
    { type: "ordre",
      mots: ["Nous", "voudrions", "une", "table"], solution: "Nous voudrions une table",
      e: "Le sujet vient avant le verbe." }
  ]
};
