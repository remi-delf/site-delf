// « Apprendre et s'entraîner », niveau A2 : les rubriques et leurs séries.
// Pour ajouter une série : créer data/entrainement/a2/<id>.js, puis l'ajouter ici.
// Toutes les séries listées ici sont validées par Rémi (28/11/2026).
// Production orale : mise de côté pour l'instant (bientot: true = carte « Bientôt disponible », sans lien).
// Traductions des titres faites par l'IA : à faire relire.
window.LISTE_ENTRAINEMENT = {
  a2: [
    { titre: { fr: "Compréhension écrite", en: "Reading", zh: "阅读理解", vi: "Đọc hiểu" },
      series: [{ id: "lecture-courses", titre: "Les courses" },
               { id: "lecture-transports", titre: "Le bus 14" },
               { id: "lecture-05", titre: "À la maison de quartier" },
               { id: "lecture-06", titre: "Chez le médecin" },
               { id: "lecture-07", titre: "Appartement à louer" },
               { id: "lecture-08", titre: "Une journée de travail" },
               { id: "lecture-09", titre: "Le week-end" }] },
    { titre: { fr: "Compréhension orale", en: "Listening", zh: "听力理解", vi: "Nghe hiểu" },
      series: [{ id: "ecoute-voisins", titre: "Un service entre voisins" },
               { id: "ecoute-loisirs", titre: "Une sortie au cinéma" }] },
    // « Écouter et lire » : le texte suit l'audio (pas de questions, donc pas de score : libre).
    // Deux groupes : « groupe » affiche un petit titre ; « niveau » (a1) indique où sont les données
    // (data/entrainement/a1/…). Sans « niveau », la série est en A2.
    // Traduction du titre de la rubrique : par l'IA, à faire relire.
    { titre: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
      series: [{ id: "lire-a-la-bibliotheque", titre: "À la bibliothèque", libre: true, niveau: "a1", groupe: "Niveau A1" },
               { id: "lire-preparer-le-diner", titre: "Préparer le dîner", libre: true, niveau: "a1", groupe: "Niveau A1" },
               { id: "lire-un-week-end-a-la-mer", titre: "Un week-end à la mer", libre: true, niveau: "a1", groupe: "Niveau A1" },
               { id: "lire-au-cours-de-francais", titre: "Au cours de français", libre: true, niveau: "a1", groupe: "Niveau A1" },
               { id: "lire-faire-les-courses", titre: "Faire les courses", libre: true, niveau: "a1", groupe: "Niveau A1" },
               { id: "lire-gare", titre: "Une annonce à la gare", libre: true, groupe: "Niveau A2" },
               { id: "lire-message", titre: "Le message vocal d'un ami", libre: true, groupe: "Niveau A2" },
               { id: "lire-mediatheque", titre: "Le répondeur de la médiathèque", libre: true, groupe: "Niveau A2" },
               { id: "lire-un-petit-accident", titre: "Un petit accident", libre: true, groupe: "Niveau A2" },
               { id: "lire-une-nouvelle-voisine", titre: "Une nouvelle voisine", libre: true, groupe: "Niveau A2" },
               { id: "lire-le-portefeuille-perdu", titre: "Le portefeuille perdu", libre: true, groupe: "Niveau A2" },
               { id: "lire-des-vacances-a-la-montagne", titre: "Des vacances à la montagne", libre: true, groupe: "Niveau A2" },
               { id: "lire-le-premier-jour-de-travail", titre: "Le premier jour de travail", libre: true, groupe: "Niveau A2" }] },
    { titre: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
      series: [{ id: "vocabulaire-01", titre: "La maison et les courses" }] },
    { titre: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
      series: [{ id: "grammaire-01", titre: "Articles, prépositions et négation" }] },
    { titre: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
      series: [{ id: "conjugaison-01", titre: "Présent, passé composé, imparfait, futur proche" }] },
    { titre: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
      series: [{ id: "orthographe-01", titre: "Accents, accords et homophones" }] },
    { titre: { fr: "Production écrite", en: "Writing", zh: "书面表达", vi: "Viết" },
      series: [{ id: "ecrire-01", titre: "Inviter un ami à dîner", libre: true }] },
    { titre: { fr: "Production orale", en: "Speaking", zh: "口语表达", vi: "Nói" },
      bientot: true, series: [] }
  ]
};
