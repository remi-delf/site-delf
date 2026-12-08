// « Apprendre et s'entraîner », niveau B1 : les rubriques et leurs séries (même ordre que l'A1 et l'A2).
// Ce fichier est chargé APRÈS data/entrainement/a2/liste.js et a1/liste.js : il AJOUTE le niveau b1 sans effacer les autres.
// Pour ajouter une série : créer data/entrainement/b1/<id>.js, puis l'ajouter ici.
// gris: true + bientotTexte = carte grise « Bientôt disponible », sans lien.
// Traductions des titres de rubriques : les mêmes que pour l'A1 et l'A2 (par l'IA, à faire relire).
window.LISTE_ENTRAINEMENT = window.LISTE_ENTRAINEMENT || {};
window.LISTE_ENTRAINEMENT.b1 = [
  { titre: {"fr": "Compréhension écrite", "en": "Reading", "zh": "阅读理解", "vi": "Đọc hiểu"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
    series: [{ id: "ecoute-01", titre: "Le samedi de Romane" },
             { id: "ecoute-02", titre: "Le week-end de Florian" },
             { id: "ecoute-03", titre: "L'association « Partage Compétences »" },
             { id: "ecoute-04", titre: "Le projet « Toits Verts »" },
             { id: "ecoute-05", titre: "L'association « Échange Livres »" },
             { id: "ecoute-06", titre: "Le projet « Zéro Perte »" },
             { id: "ecoute-07", titre: "L'entreprise « Répare Tech »" }] },
  { titre: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
    series: [{ id: "lire-la-bibliotheque", titre: "La bibliothèque", libre: true },
             { id: "lire-cuisiner-a-la-maison", titre: "Cuisiner à la maison", libre: true },
             { id: "lire-voyager-en-train", titre: "Voyager en train", libre: true },
             { id: "lire-apprendre-une-langue", titre: "Apprendre une langue", libre: true },
             { id: "lire-le-marche", titre: "Le marché", libre: true }] },
  { titre: {"fr": "Vocabulaire", "en": "Vocabulary", "zh": "词汇", "vi": "Từ vựng"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Grammaire", "en": "Grammar", "zh": "语法", "vi": "Ngữ pháp"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Conjugaison", "en": "Verb conjugation", "zh": "动词变位", "vi": "Chia động từ"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Orthographe", "en": "Spelling", "zh": "拼写", "vi": "Chính tả"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Production écrite", "en": "Writing", "zh": "书面表达", "vi": "Viết"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Production orale", "en": "Speaking", "zh": "口语表达", "vi": "Nói"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] }
];
