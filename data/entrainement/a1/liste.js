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
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: { fr: "Production écrite", en: "Writing", zh: "书面表达", vi: "Viết" },
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: { fr: "Production orale", en: "Speaking", zh: "口语表达", vi: "Nói" },
    renvoi: { texte: "Entraînez-vous à l'oral avec les examens blancs A1 :", lien: "../a1/production-orale.html", libelle: "DELF A1 – Production orale (examens blancs)" },
    series: [] }
];
