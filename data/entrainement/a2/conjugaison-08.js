// Série 8 de conjugaison A2. Contenu fourni par le propriétaire, pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Rubrique et consigne reprises telles quelles de conjugaison-01 (traductions par l'IA, à faire relire).
// « question » : la consigne, en haut. « texte » : la phrase, en dessous.
window.SERIE = {
  rubrique: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
  titre: "Le passé composé des verbes pronominaux",
  consigne: { fr: "Conjuguez les verbes au bon temps.",
    en: "Conjugate the verbs in the correct tense.",
    zh: "把动词变成正确的时态。",
    vi: "Chia động từ ở thì đúng." },
  items: [
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Hier matin, Marie ___ à six heures pour aller travailler.",
      choix: ["s'est réveillée", "a se réveillée", "s'a réveillée"], r: 0,
      e: "Un verbe pronominal se conjugue avec « être ». Ici, « réveillée » s'accorde avec Marie." },
    { type: "trous", question: "Conjuguez « se coucher » au passé composé.", texte: "Après le film, Julie ___ très tard.",
      reponses: [["s'est couchée"]],
      e: "On utilise « être » et on accorde « couchée » avec Julie." },
    { type: "qcm", question: "Choisissez le mot qui convient.", texte: "Paul et Marc ___ avant de partir en voyage.",
      choix: ["se sont habillé", "se sont habillés", "ont se habillés"], r: 1,
      e: "Avec « Paul et Marc », le participe est au masculin pluriel : habillés." },
    { type: "trous", question: "Conjuguez « s'amuser » au passé composé : les filles…", texte: "Les filles ___ pendant la fête.",
      reponses: [["se sont amusées"]],
      e: "Le sujet est féminin pluriel : amusées." },
    { type: "ordre",
      mots: ["Paul", "s'est", "endormi"], solution: "Paul s'est endormi",
      e: "« se » (ici « s' ») se place avant « être », puis vient le participe passé." }
  ]
};
