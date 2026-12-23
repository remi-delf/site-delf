// « Écouter et lire » (C1) : texte du propriétaire (fichier « C1_ecouter_lire_FINAL.txt »), 4 paragraphes, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire, généré dans Google AI Studio (une voix) : audio/entrainement/c1_lire_le_patrimoine_vivant_des_gestes.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise du B2 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Le patrimoine vivant des gestes",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c1_lire_le_patrimoine_vivant_des_gestes.mp3",
    phrases: [
      { t: "Le patrimoine immatériel ne se laisse pas enfermer dans un monument ou une vitrine." },
      { t: "Il existe dans des gestes transmis, des récits partagés et des pratiques qui donnent sens à la vie collective." },
      { t: "Les savoir-faire artisanaux en sont une expression particulièrement éloquente." },
      { t: "Ils associent une connaissance de la matière, une précision du mouvement et une sensibilité acquise avec le temps." },
      { t: "Un potier ne façonne pas seulement l'argile selon une méthode apprise.", paragraphe: true },
      { t: "Il observe son humidité, anticipe la réaction de la matière et ajuste sa pression au moindre changement." },
      { t: "De même, une dentellière mobilise une mémoire des doigts que les explications théoriques ne suffisent pas à transmettre." },
      { t: "Dans ces pratiques, le savoir réside autant dans le corps que dans les mots." },
      { t: "Certes, préserver ces métiers peut sembler essentiel à la continuité culturelle.", paragraphe: true },
      { t: "Mais une tradition ne demeure vivante que si elle accepte d'évoluer." },
      { t: "Les artisans adaptent leurs outils, leurs formes et parfois leurs usages aux attentes contemporaines." },
      { t: "Cette transformation ne constitue pas nécessairement une trahison." },
      { t: "Elle peut, au contraire, empêcher un savoir de devenir une simple curiosité destinée aux visiteurs." },
      { t: "La transmission exige toutefois des conditions concrètes.", paragraphe: true },
      { t: "Il faut du temps pour apprendre, des lieux pour pratiquer et une reconnaissance suffisante du travail accompli." },
      { t: "Les formations, les ateliers partagés et les échanges entre générations peuvent soutenir cette continuité." },
      { t: "Finalement, protéger un savoir-faire ne consiste pas à le figer, mais à lui permettre de circuler et de se renouveler." }
    ] }
};
