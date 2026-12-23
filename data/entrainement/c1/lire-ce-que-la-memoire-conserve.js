// « Écouter et lire » (C1) : texte du propriétaire (fichier « C1_ecouter_lire_FINAL.txt »), 4 paragraphes, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire, généré dans Google AI Studio (une voix) : audio/entrainement/c1_lire_ce_que_la_memoire_conserve.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise du B2 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Ce que la mémoire conserve",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c1_lire_ce_que_la_memoire_conserve.mp3",
    phrases: [
      { t: "La mémoire ne ressemble pas à une archive parfaitement ordonnée." },
      { t: "Elle sélectionne, transforme et relie les événements selon nos émotions, nos besoins et les récits que nous construisons." },
      { t: "Se souvenir ne signifie donc pas retrouver le passé intact." },
      { t: "C'est plutôt lui donner une forme depuis le présent." },
      { t: "Certains souvenirs demeurent avec une netteté étonnante, tandis que d'autres s'effacent malgré leur importance.", paragraphe: true },
      { t: "Une odeur, une chanson ou un lieu familier peut pourtant faire resurgir une scène oubliée." },
      { t: "Ces retours montrent que la mémoire ne dépend pas seulement de la volonté." },
      { t: "Elle s'enracine aussi dans les sensations et dans les associations les plus imprévues." },
      { t: "L'oubli est souvent perçu comme une défaillance.", paragraphe: true },
      { t: "Certes, perdre le souvenir d'une expérience peut susciter un sentiment de rupture." },
      { t: "Mais oublier permet également de prendre de la distance avec certaines douleurs et de ne pas rester prisonnier de chaque détail." },
      { t: "Sans cette capacité de tri, le présent serait constamment encombré par la totalité de nos expériences." },
      { t: "La mémoire collective obéit à des mécanismes comparables.", paragraphe: true },
      { t: "Les familles et les sociétés transmettent certains récits, en atténuent d'autres et réinterprètent leur héritage." },
      { t: "Il importe donc de conserver des traces, tout en reconnaissant que toute transmission implique des choix." },
      { t: "Au fond, se souvenir avec justesse ne consiste pas à tout retenir." },
      { t: "Il s'agit de comprendre ce que nos souvenirs éclairent, ce qu'ils taisent et la manière dont ils orientent notre regard." }
    ] }
};
