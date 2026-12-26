// « Apprendre et s'entraîner », niveau C2 : les rubriques et leurs séries (même ordre que les autres niveaux).
// Ce fichier est chargé APRÈS les listes A2, A1, B1, B2 et C1 : il AJOUTE le niveau c2 sans effacer les autres.
// Pour ajouter une série : créer data/entrainement/c2/<id>.js, puis l'ajouter ici.
// gris: true + bientotTexte = carte grise « Bientôt disponible », sans lien.
// Traductions des titres de rubriques : les mêmes que pour les autres niveaux (par l'IA, à faire relire).
window.LISTE_ENTRAINEMENT = window.LISTE_ENTRAINEMENT || {};
window.LISTE_ENTRAINEMENT.c2 = [
  { titre: {"fr": "Compréhension écrite", "en": "Reading", "zh": "阅读理解", "vi": "Đọc hiểu"},
    series: [{ id: "lecture-01", titre: "Le paradoxe de la vitrine patrimoniale" },
             { id: "lecture-02", titre: "Réécrire le code du vivant" },
             { id: "lecture-03", titre: "L'obsolescence programmée des savoirs" },
             { id: "lecture-04", titre: "Les droits de la nature" }] },
  { titre: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
    series: [{ id: "ecoute-01", titre: "Conférence : le travail à l'épreuve du management algorithmique" },
             { id: "ecoute-02", titre: "Débat : faut-il limiter le tourisme dans les centres-villes ?" },
             { id: "ecoute-03", titre: "Interview : peut-on encore faire confiance aux images ?" },
             { id: "ecoute-04", titre: "Chronique : le prix de la disponibilité permanente" }] },
  { titre: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Vocabulaire", "en": "Vocabulary", "zh": "词汇", "vi": "Từ vựng"},
    series: [{ id: "vocabulaire-01", titre: "Nuancer un jugement" },
             { id: "vocabulaire-02", titre: "Argumenter et réfuter" },
             { id: "vocabulaire-03", titre: "Expressions idiomatiques soutenues" },
             { id: "vocabulaire-04", titre: "Paronymes et faux synonymes" },
             { id: "vocabulaire-05", titre: "Registre littéraire et soutenu" }] },
  { titre: {"fr": "Grammaire", "en": "Grammar", "zh": "语法", "vi": "Ngữ pháp"},
    series: [{ id: "grammaire-01", titre: "Connecteurs logiques nuancés" },
             { id: "grammaire-02", titre: "Locutions prépositionnelles soutenues" },
             { id: "grammaire-03", titre: "Négation et restriction" },
             { id: "grammaire-04", titre: "Pronoms et reprises" },
             { id: "grammaire-05", titre: "Déterminants et pronoms indéfinis" }] },
  { titre: {"fr": "Conjugaison", "en": "Verb conjugation", "zh": "动词变位", "vi": "Chia động từ"},
    series: [{ id: "conjugaison-01", titre: "Subjonctif imparfait et plus-que-parfait" },
             { id: "conjugaison-02", titre: "Passé simple et passé antérieur" },
             { id: "conjugaison-03", titre: "Concordance des temps" },
             { id: "conjugaison-04", titre: "Participe présent, gérondif et participe composé" },
             { id: "conjugaison-05", titre: "Conditionnel et hypothèse en langue soutenue" }] },
  { titre: {"fr": "Orthographe", "en": "Spelling", "zh": "拼写", "vi": "Chính tả"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Production écrite", "en": "Writing", "zh": "书面表达", "vi": "Viết"},
    gris: true, bientotTexte: "Bientôt disponible.", series: [] },
  { titre: {"fr": "Production orale", "en": "Speaking", "zh": "口语表达", "vi": "Nói"},
    series: [{ id: "parler-01", titre: "La culture à l'épreuve de la rentabilité", libre: true },
             { id: "parler-02", titre: "Faut-il réhabiliter le droit à l'erreur ?", libre: true },
             { id: "parler-03", titre: "L'école doit-elle enseigner à débattre ?", libre: true },
             { id: "parler-04", titre: "Faut-il garantir un accès non numérique aux services ?", libre: true },
             { id: "parler-05", titre: "Peut-on tout transformer en espace de travail ?", libre: true },
             { id: "parler-06", titre: "La mémoire collective doit-elle être préservée à tout prix ?", libre: true }] }
];
