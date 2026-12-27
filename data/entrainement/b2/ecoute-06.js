// Compréhension orale B2, série 6 : audio « La gratuité des musées » du propriétaire (b2_entr_oral_gratuite_musees.mp3).
// Texte de l'audio : celui donné par le propriétaire, recopié par script, tel quel.
// Questions, choix et explications écrits par l'IA d'après les PDF du propriétaire (citations vérifiées par script) : à relire.
// Consigne reprise du B1 (« le document » au lieu de « le dialogue ») ; traductions par l'IA, à faire relire.
// Bonnes réponses des questions 3, 4, 5 et 6 reformulées (validées par le propriétaire) : elles ne recopient plus l'audio. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
  titre: "La gratuité des musées",
  consigne: {"fr": "Écoutez le document, puis répondez. Vous pouvez réécouter autant de fois que vous voulez.", "en": "Listen to the recording, then answer. You can listen again as many times as you like.", "zh": "听这段录音，然后回答。你可以随意重复收听。", "vi": "Nghe đoạn ghi âm, sau đó trả lời. Bạn có thể nghe lại bao nhiêu lần tùy thích."},
  audio: { titre: "Point de vue", fichier: "b2_entr_oral_gratuite_musees.mp3", script: [
    "Supprimer le billet d'entrée des musées nationaux part d'une intention généreuse : démocratiser l'accès à la culture. Pourtant, certains bilans montrent que cette mesure profite avant tout aux catégories diplômées et aux touristes qui seraient venus de toute façon. Pour les publics éloignés de la culture, la barrière n'est pas uniquement financière ; elle est avant tout symbolique : beaucoup pensent que ces lieux ne sont pas faits pour eux ou qu'ils n'ont pas les codes pour comprendre les œuvres. Plutôt que de renoncer à des recettes précieuses, il vaudrait mieux maintenir la gratuité pour les jeunes et les demandeurs d'emploi, et investir massivement dans la médiation culturelle hors les murs, directement dans les quartiers et les écoles." ] },
  items: [
    { type: "qcm", question: "Quel est le but de la gratuité des musées ?", choix: ["Rendre la culture accessible à tous", "Attirer davantage de touristes étrangers", "Faire des économies sur le personnel"], r: 0,
      e: "L'intervenant dit que l'intention est de « démocratiser l'accès à la culture »." },
    { type: "qcm", question: "Selon l'intervenant, qui profite surtout de la gratuité ?", choix: ["Les familles des quartiers populaires", "Les personnes diplômées et les touristes", "Les élèves des écoles primaires du quartier"], r: 1,
      e: "L'intervenant dit que cette mesure « profite avant tout aux catégories diplômées et aux touristes »." },
    { type: "qcm", question: "Que perdraient les musées avec la gratuité pour tous ?", choix: ["De l'argent dont ils ont besoin", "Une partie de leurs œuvres", "Leurs visiteurs les plus fidèles"], r: 0,
      e: "L'intervenant dit : « Plutôt que de renoncer à des recettes précieuses »." },
    { type: "qcm", question: "Selon lui, quel est le vrai obstacle ?", choix: ["Le prix du billet d'entrée, beaucoup trop élevé", "Des horaires d'ouverture mal adaptés au public", "L'impression de ne pas être à sa place"], r: 2,
      e: "L'intervenant dit : « elle est avant tout symbolique : beaucoup pensent que ces lieux ne sont pas faits pour eux »." },
    { type: "qcm", question: "Pour qui veut-il garder la gratuité ?", choix: ["Pour les touristes venus de l'étranger en groupe", "Pour la jeunesse et les personnes sans emploi", "Pour tous les visiteurs le dimanche"], r: 1,
      e: "L'intervenant veut « maintenir la gratuité pour les jeunes et les demandeurs d'emploi »." },
    { type: "qcm", question: "Que propose-t-il aussi ?", choix: ["Construire de nouveaux musées en centre-ville", "Fermer les musées un jour de plus par semaine", "Apporter la culture au plus près des habitants"], r: 2,
      e: "L'intervenant veut « investir massivement dans la médiation culturelle hors les murs, directement dans les quartiers et les écoles »." }
  ]
};
