// « Apprendre et s'entraîner », niveau B2 : les rubriques et leurs séries (même ordre que l'A1, l'A2 et le B1).
// Ce fichier est chargé APRÈS les listes A2, A1 et B1 : il AJOUTE le niveau b2 sans effacer les autres.
// Pour ajouter une série : créer data/entrainement/b2/<id>.js, puis l'ajouter ici.
// gris: true + bientotTexte = carte grise « Bientôt disponible », sans lien.
// « Écouter et lire » : le texte suit l'audio (pas de questions, donc pas de score : libre).
// Traductions des titres de rubriques : les mêmes que pour l'A1, l'A2 et le B1 (par l'IA, à faire relire).
window.LISTE_ENTRAINEMENT = window.LISTE_ENTRAINEMENT || {};
window.LISTE_ENTRAINEMENT.b2 = [
  { titre: {"fr": "Compréhension écrite", "en": "Reading", "zh": "阅读理解", "vi": "Đọc hiểu"},
    series: [{ id: "lecture-01", titre: "L'agriculture en ville" },
             { id: "lecture-02", titre: "La semaine de quatre jours" },
             { id: "lecture-03", titre: "Les bibliothèques humaines" },
             { id: "lecture-04", titre: "Les écrans à l'école" }] },
  { titre: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
    series: [{ id: "ecoute-01", titre: "La sobriété numérique" },
             { id: "ecoute-02", titre: "Le retour du train de nuit" },
             { id: "ecoute-03", titre: "Le bénévolat de compétences" },
             { id: "ecoute-04", titre: "Les cafés des langues" },
             { id: "ecoute-05", titre: "Le covoiturage du quotidien" },
             { id: "ecoute-06", titre: "La gratuité des musées" }] },
  { titre: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
    series: [{ id: "lire-les-bibliotheques", titre: "Les bibliothèques", libre: true },
             { id: "lire-cuisiner-a-la-maison", titre: "Cuisiner à la maison", libre: true },
             { id: "lire-voyager-en-train", titre: "Voyager en train", libre: true },
             { id: "lire-apprendre-une-langue-etrangere", titre: "Apprendre une langue étrangère", libre: true },
             { id: "lire-les-marches-locaux", titre: "Les marchés locaux", libre: true }] },
  { titre: {"fr": "Vocabulaire", "en": "Vocabulary", "zh": "词汇", "vi": "Từ vựng"},
    series: [{ id: "vocabulaire-01", titre: "Le travail et l'économie" },
             { id: "vocabulaire-02", titre: "L'environnement et l'énergie" },
             { id: "vocabulaire-03", titre: "La ville, les transports et la consommation" },
             { id: "vocabulaire-04", titre: "Les médias et le numérique" },
             { id: "vocabulaire-05", titre: "La société, l'éducation et la santé" }] },
  { titre: {"fr": "Grammaire", "en": "Grammar", "zh": "语法", "vi": "Ngữ pháp"},
    series: [{ id: "grammaire-01", titre: "Les pronoms relatifs composés" },
             { id: "grammaire-02", titre: "La cause et la conséquence" },
             { id: "grammaire-03", titre: "L'opposition et la concession" },
             { id: "grammaire-04", titre: "Les pronoms en et les pronoms doubles" },
             { id: "grammaire-05", titre: "La mise en relief" }] },
  { titre: {"fr": "Conjugaison", "en": "Verb conjugation", "zh": "动词变位", "vi": "Chia động từ"},
    series: [{ id: "conjugaison-01", titre: "Le subjonctif présent" },
             { id: "conjugaison-02", titre: "Le subjonctif passé et le choix subjonctif / indicatif" },
             { id: "conjugaison-03", titre: "Le conditionnel passé et l'hypothèse" },
             { id: "conjugaison-04", titre: "La voix passive" },
             { id: "conjugaison-05", titre: "Le discours rapporté et la concordance des temps" },
             { id: "conjugaison-06", titre: "Le participe présent et le gérondif" }] },
  { titre: {"fr": "Orthographe", "en": "Spelling", "zh": "拼写", "vi": "Chính tả"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Production écrite", "en": "Writing", "zh": "书面表达", "vi": "Viết"},
    series: [{ id: "ecrire-01", titre: "La cantine d'entreprise", libre: true },
             { id: "ecrire-02", titre: "Les vols courts", libre: true },
             { id: "ecrire-03", titre: "L'éclairage public la nuit", libre: true }] },
  { titre: {"fr": "Production orale", "en": "Speaking", "zh": "口语表达", "vi": "Nói"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] }
];
