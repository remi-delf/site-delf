// « Écouter et lire » (C1) : texte du propriétaire (fichier « C1_ecouter_lire_FINAL.txt »), 4 paragraphes, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire, généré dans Google AI Studio (une voix) : audio/entrainement/c1_lire_rehabiliter_le_temps_lent.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise du B2 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Réhabiliter le temps lent",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c1_lire_rehabiliter_le_temps_lent.mp3",
    phrases: [
      { t: "Dans de nombreuses villes, la rapidité semble être devenue une exigence permanente." },
      { t: "Les déplacements s'accélèrent, les services se numérisent et les espaces publics sont souvent conçus pour optimiser les flux." },
      { t: "Pourtant, une ville ne se résume pas à son efficacité." },
      { t: "Elle est aussi un lieu où l'on habite, où l'on rencontre et où l'on prend le temps de vivre." },
      { t: "Le mouvement des villes lentes défend une autre manière d'organiser le quotidien.", paragraphe: true },
      { t: "Il encourage les déplacements à pied, les commerces de proximité et les espaces où les habitants peuvent se retrouver." },
      { t: "Une place accueillante ou un marché accessible favorise des échanges que les trajets précipités rendent plus rares." },
      { t: "La lenteur devient alors une qualité urbaine, et non un simple ralentissement." },
      { t: "Certes, tout ne peut pas fonctionner au rythme de la promenade.", paragraphe: true },
      { t: "Les personnes qui travaillent loin de leur domicile ou qui disposent de peu de temps ont besoin de transports fiables." },
      { t: "Mais cette contrainte ne justifie pas que chaque espace soit soumis à la vitesse." },
      { t: "Une ville équilibrée doit permettre plusieurs rythmes et respecter les besoins de chacun." },
      { t: "Le droit à la lenteur suppose donc des choix d'aménagement.", paragraphe: true },
      { t: "Il faut des trottoirs confortables, des bancs, des services proches et des lieux accessibles à tous." },
      { t: "Il ne s'agit pas de refuser la modernité, mais de mesurer ses effets sur la qualité de vie." },
      { t: "Une ville réussie n'est pas celle où tout va vite." },
      { t: "C'est celle où chacun peut choisir son propre rythme." }
    ] }
};
