// « Apprendre et s'entraîner », niveau C1 : les rubriques et leurs séries (même ordre que l'A1, l'A2, le B1 et le B2).
// Ce fichier est chargé APRÈS les listes A2, A1, B1 et B2 : il AJOUTE le niveau c1 sans effacer les autres.
// Pour ajouter une série : créer data/entrainement/c1/<id>.js, puis l'ajouter ici.
// gris: true + bientotTexte = carte grise « Bientôt disponible », sans lien.
// Traductions des titres de rubriques : les mêmes que pour l'A1, l'A2, le B1 et le B2 (par l'IA, à faire relire).
window.LISTE_ENTRAINEMENT = window.LISTE_ENTRAINEMENT || {};
window.LISTE_ENTRAINEMENT.c1 = [
  { titre: {"fr": "Compréhension écrite", "en": "Reading", "zh": "阅读理解", "vi": "Đọc hiểu"},
    series: [{ id: "lecture-01", titre: "L'économie circulaire, bien plus qu'un geste de recyclage" },
             { id: "lecture-02", titre: "Une vie culturelle ne se décrète pas" },
             { id: "lecture-03", titre: "Densifier sans oublier ceux qui habitent" },
             { id: "lecture-04", titre: "Dormir n'est pas une perte de temps" },
             { id: "lecture-05", titre: "L'attention, nouvelle ressource rare" }] },
  { titre: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Vocabulaire", "en": "Vocabulary", "zh": "词汇", "vi": "Từ vựng"},
    series: [{ id: "vocabulaire-01", titre: "Politique et institutions" },
             { id: "vocabulaire-02", titre: "Économie et travail" },
             { id: "vocabulaire-03", titre: "Sciences et technologies" },
             { id: "vocabulaire-04", titre: "Arts et littérature" },
             { id: "vocabulaire-05", titre: "Environnement et société" }] },
  { titre: {"fr": "Grammaire", "en": "Grammar", "zh": "语法", "vi": "Ngữ pháp"},
    series: [{ id: "grammaire-01", titre: "Subjonctif et nuances" },
             { id: "grammaire-02", titre: "Hypothèse et concession" },
             { id: "grammaire-03", titre: "Discours rapporté et concordance des temps" },
             { id: "grammaire-04", titre: "Nominalisation et passif" },
             { id: "grammaire-05", titre: "Mise en relief et pronoms relatifs" }] },
  { titre: {"fr": "Conjugaison", "en": "Verb conjugation", "zh": "动词变位", "vi": "Chia động từ"},
    series: [{ id: "conjugaison-01", titre: "Subjonctif passé" },
             { id: "conjugaison-02", titre: "Conditionnel passé" },
             { id: "conjugaison-03", titre: "Futur antérieur" },
             { id: "conjugaison-04", titre: "Plus-que-parfait" },
             { id: "conjugaison-05", titre: "Passé simple" }] },
  { titre: {"fr": "Orthographe", "en": "Spelling", "zh": "拼写", "vi": "Chính tả"},
    series: [{ id: "orthographe-01", titre: "Participes passés des verbes pronominaux" },
             { id: "orthographe-02", titre: "Homophones difficiles" },
             { id: "orthographe-03", titre: "Accord avec « tout », « même », « quelque »" },
             { id: "orthographe-04", titre: "Trait d'union et majuscules" },
             { id: "orthographe-05", titre: "Doubles consonnes et accents" }] },
  { titre: {"fr": "Production écrite", "en": "Writing", "zh": "书面表达", "vi": "Viết"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Production orale", "en": "Speaking", "zh": "口语表达", "vi": "Nói"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] }
];
