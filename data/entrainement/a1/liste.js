// « Apprendre et s'entraîner », niveau A1 : les rubriques et leurs séries (même ordre que l'A2).
// Ce fichier est chargé APRÈS data/entrainement/a2/liste.js : il AJOUTE le niveau a1 sans effacer l'a2.
// Pour ajouter une série : créer data/entrainement/a1/<id>.js, puis l'ajouter ici.
// gris: true + bientotTexte = carte grise « Bientôt disponible », sans lien.
// renvoi = carte avec un lien vers une autre page du site.
// Traductions des titres de rubriques : les mêmes que pour l'A2 (par l'IA, à faire relire).
window.LISTE_ENTRAINEMENT = window.LISTE_ENTRAINEMENT || {};
window.LISTE_ENTRAINEMENT.a1 = [
  { titre: { fr: "Compréhension écrite", en: "Reading", zh: "阅读理解", vi: "Đọc hiểu" },
    series: [{ id: "lecture-01", titre: "Une invitation à un anniversaire" },
             { id: "lecture-02", titre: "Un menu de restaurant" },
             { id: "lecture-03", titre: "Une petite annonce pour vendre un vélo" },
             { id: "lecture-04", titre: "Mon week-end" },
             { id: "lecture-05", titre: "Une carte postale de vacances" }] },
  { titre: { fr: "Compréhension orale", en: "Listening", zh: "听力理解", vi: "Nghe hiểu" },
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
    series: [{ id: "lire-a-la-bibliotheque", titre: "À la bibliothèque", libre: true },
             { id: "lire-preparer-le-diner", titre: "Préparer le dîner", libre: true },
             { id: "lire-un-week-end-a-la-mer", titre: "Un week-end à la mer", libre: true },
             { id: "lire-au-cours-de-francais", titre: "Au cours de français", libre: true },
             { id: "lire-faire-les-courses", titre: "Faire les courses", libre: true }] },
  { titre: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
    series: [{ id: "vocabulaire-01", titre: "La famille et les amis" },
             { id: "vocabulaire-02", titre: "La nourriture et les boissons" },
             { id: "vocabulaire-03", titre: "La maison et les objets" },
             { id: "vocabulaire-04", titre: "Les vêtements et les couleurs" },
             { id: "vocabulaire-05", titre: "La ville et les transports" }] },
  { titre: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
    series: [{ id: "grammaire-01", titre: "Les articles" },
             { id: "grammaire-02", titre: "Le pluriel" },
             { id: "grammaire-03", titre: "Les adjectifs" },
             { id: "grammaire-04", titre: "Les possessifs et la négation" },
             { id: "grammaire-05", titre: "Les questions et les prépositions" }] },
  { titre: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
    series: [{ id: "conjugaison-01", titre: "Être et avoir au présent" },
             { id: "conjugaison-02", titre: "Les verbes en -er au présent" },
             { id: "conjugaison-03", titre: "Aller et faire au présent" },
             { id: "conjugaison-04", titre: "Vouloir, pouvoir et prendre" },
             { id: "conjugaison-05", titre: "Les verbes pronominaux et le futur proche" }] },
  { titre: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
    series: [{ id: "orthographe-01", titre: "Les accents" },
             { id: "orthographe-02", titre: "Le « c », le « ç » et les doubles « s »" },
             { id: "orthographe-03", titre: "Le féminin des adjectifs" },
             { id: "orthographe-04", titre: "A / à et et / est" },
             { id: "orthographe-05", titre: "Ou / où, son / sont et les majuscules" }] },
  { titre: { fr: "Production écrite", en: "Writing", zh: "书面表达", vi: "Viết" },
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: { fr: "Production orale", en: "Speaking", zh: "口语表达", vi: "Nói" },
    renvoi: { texte: "Entraînez-vous à l'oral avec les examens blancs A1 :", lien: "../a1/production-orale.html", libelle: "DELF A1 – Production orale (examens blancs)" },
    series: [] }
];
