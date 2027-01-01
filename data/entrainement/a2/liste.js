// « Apprendre et s'entraîner », niveau A2 : les rubriques et leurs séries.
// Pour ajouter une série : créer data/entrainement/a2/<id>.js, puis l'ajouter ici.
// Toutes les séries listées ici sont validées par le propriétaire (28/11/2026).
// Production orale : 5 monologues et 5 jeux de rôle (« groupe » = petit titre dans la liste).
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
    // Les textes A1 sont dans la section A1 (data/entrainement/a1/liste.js).
    // Traduction du titre de la rubrique : par l'IA, à faire relire.
    { titre: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
      series: [{ id: "lire-gare", titre: "Une annonce à la gare", libre: true },
               { id: "lire-message", titre: "Le message vocal d'un ami", libre: true },
               { id: "lire-mediatheque", titre: "Le répondeur de la médiathèque", libre: true },
               { id: "lire-un-petit-accident", titre: "Un petit accident", libre: true },
               { id: "lire-une-nouvelle-voisine", titre: "Une nouvelle voisine", libre: true },
               { id: "lire-le-portefeuille-perdu", titre: "Le portefeuille perdu", libre: true },
               { id: "lire-des-vacances-a-la-montagne", titre: "Des vacances à la montagne", libre: true },
               { id: "lire-le-premier-jour-de-travail", titre: "Le premier jour de travail", libre: true },
               { id: "lire-un-nouveau-travail-a-la-boulangerie", titre: "Un nouveau travail à la boulangerie", libre: true },
               { id: "lire-un-magasin-de-meubles", titre: "Un magasin de meubles", libre: true }] },
    { titre: { fr: "Vocabulaire", en: "Vocabulary", zh: "词汇", vi: "Từ vựng" },
      series: [{ id: "vocabulaire-01", titre: "La maison et les courses" },
               // vocabulaire-02 à 04 : pas encore testées par le propriétaire.
               { id: "vocabulaire-02", titre: "La nourriture et le restaurant" },
               { id: "vocabulaire-03", titre: "Les transports et la ville" },
               { id: "vocabulaire-04", titre: "L'école et les loisirs" }] },
    { titre: { fr: "Grammaire", en: "Grammar", zh: "语法", vi: "Ngữ pháp" },
      series: [{ id: "grammaire-01", titre: "Articles, prépositions et négation" }] },
    { titre: { fr: "Conjugaison", en: "Verb conjugation", zh: "动词变位", vi: "Chia động từ" },
      series: [{ id: "conjugaison-01", titre: "Présent, passé composé, imparfait, futur proche" },
               { id: "conjugaison-02", titre: "Le passé composé avec avoir et être" },
               { id: "conjugaison-03", titre: "Passé composé ou imparfait" },
               { id: "conjugaison-04", titre: "Présent irrégulier, verbes pronominaux et futur proche" }] },
    { titre: { fr: "Orthographe", en: "Spelling", zh: "拼写", vi: "Chính tả" },
      series: [{ id: "orthographe-01", titre: "Accents, accords et homophones" },
               { id: "orthographe-02", titre: "Les petits mots qui se ressemblent" },
               { id: "orthographe-03", titre: "Les accords : pluriel et féminin" },
               { id: "orthographe-04", titre: "Les accents et les lettres muettes" }] },
    { titre: { fr: "Production écrite", en: "Writing", zh: "书面表达", vi: "Viết" },
      series: [{ id: "ecrire-01", titre: "Inviter un ami à dîner", libre: true }] },
    { titre: { fr: "Production orale", en: "Speaking", zh: "口语表达", vi: "Nói" },
      series: [{ id: "parler-01", titre: "Mes loisirs", groupe: "Monologues", libre: true },
               { id: "parler-02", titre: "Mon alimentation", groupe: "Monologues", libre: true },
               { id: "parler-03", titre: "Mon quartier", groupe: "Monologues", libre: true },
               { id: "parler-04", titre: "Un voyage ou un week-end", groupe: "Monologues", libre: true },
               { id: "parler-05", titre: "Mes projets pour l'avenir", groupe: "Monologues", libre: true },
               { id: "parler-06", titre: "Au restaurant", groupe: "Jeux de rôle", libre: true },
               { id: "parler-07", titre: "À la gare", groupe: "Jeux de rôle", libre: true },
               { id: "parler-08", titre: "Prendre rendez-vous chez le médecin", groupe: "Jeux de rôle", libre: true },
               { id: "parler-09", titre: "Chercher un logement", groupe: "Jeux de rôle", libre: true },
               { id: "parler-10", titre: "S'inscrire à un cours de sport", groupe: "Jeux de rôle", libre: true }] }
  ]
};
