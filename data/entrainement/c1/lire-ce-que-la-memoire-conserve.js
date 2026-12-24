// « Écouter et lire » (C1) : texte du propriétaire (fichier « C1_ecouter_lire_FINAL.txt »), 4 paragraphes, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire, généré dans Google AI Studio (une voix) : audio/entrainement/c1_lire_ce_que_la_memoire_conserve.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// « debut » : début de chaque phrase en secondes, trouvé par script (silences de l'audio, vitesse de parole), pas vérifié à l'oreille.
// Consigne reprise du B2 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Ce que la mémoire conserve",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c1_lire_ce_que_la_memoire_conserve.mp3",
    phrases: [
      { t: "La mémoire ne ressemble pas à une archive parfaitement ordonnée.", debut: 0 },
      { t: "Elle sélectionne, transforme et relie les événements selon nos émotions, nos besoins et les récits que nous construisons.", debut: 3.42 },
      { t: "Se souvenir ne signifie donc pas retrouver le passé intact.", debut: 10.75 },
      { t: "C'est plutôt lui donner une forme depuis le présent.", debut: 14.03 },
      { t: "Certains souvenirs demeurent avec une netteté étonnante, tandis que d'autres s'effacent malgré leur importance.", debut: 16.56, paragraphe: true },
      { t: "Une odeur, une chanson ou un lieu familier peut pourtant faire resurgir une scène oubliée.", debut: 23.59 },
      { t: "Ces retours montrent que la mémoire ne dépend pas seulement de la volonté.", debut: 28.91 },
      { t: "Elle s'enracine aussi dans les sensations et dans les associations les plus imprévues.", debut: 33.21 },
      { t: "L'oubli est souvent perçu comme une défaillance.", debut: 37.52, paragraphe: true },
      { t: "Certes, perdre le souvenir d'une expérience peut susciter un sentiment de rupture.", debut: 40.62 },
      { t: "Mais oublier permet également de prendre de la distance avec certaines douleurs et de ne pas rester prisonnier de chaque détail.", debut: 44.63 },
      { t: "Sans cette capacité de tri, le présent serait constamment encombré par la totalité de nos expériences.", debut: 51.41 },
      { t: "La mémoire collective obéit à des mécanismes comparables.", debut: 57.15, paragraphe: true },
      { t: "Les familles et les sociétés transmettent certains récits, en atténuent d'autres et réinterprètent leur héritage.", debut: 60.63 },
      { t: "Il importe donc de conserver des traces, tout en reconnaissant que toute transmission implique des choix.", debut: 66.96 },
      { t: "Au fond, se souvenir avec justesse ne consiste pas à tout retenir.", debut: 73.5 },
      { t: "Il s'agit de comprendre ce que nos souvenirs éclairent, ce qu'ils taisent et la manière dont ils orientent notre regard.", debut: 77.78 }
    ] }
};
