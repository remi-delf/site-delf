// « Écouter et lire » (C1) : texte du propriétaire (fichier « C1_ecouter_lire_FINAL.txt »), 4 paragraphes, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire, généré dans Google AI Studio (une voix) : audio/entrainement/c1_lire_traduire_sans_effacer_la_voix.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// « debut » : début de chaque phrase en secondes, trouvé par script (silences de l'audio, vitesse de parole), pas vérifié à l'oreille.
// Consigne reprise du B2 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Traduire sans effacer la voix",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c1_lire_traduire_sans_effacer_la_voix.mp3",
    phrases: [
      { t: "La traduction littéraire ne consiste pas simplement à remplacer des mots par leurs équivalents dans une autre langue.", debut: 0 },
      { t: "Elle suppose de recréer une expérience de lecture, avec son rythme, ses images et ses ambiguïtés.", debut: 5.93 },
      { t: "Le traducteur travaille ainsi dans un espace délicat, entre fidélité au texte et liberté d'interprétation.", debut: 11.97 },
      { t: "Une phrase peut sembler limpide dans sa langue d'origine, puis résister à toute transposition directe.", debut: 18.68, paragraphe: true },
      { t: "Un jeu sonore, une expression familière ou une référence culturelle ne possède pas toujours d'équivalent satisfaisant.", debut: 24.88 },
      { t: "Le traducteur doit alors choisir entre plusieurs solutions imparfaites.", debut: 31.63 },
      { t: "Il peut préserver le sens, restituer l'effet produit ou accepter une légère transformation.", debut: 35.51 },
      { t: "Certes, cette liberté peut inquiéter ceux qui attendent une fidélité absolue.", debut: 41.69, paragraphe: true },
      { t: "Mais traduire mot à mot risque parfois de trahir l'intention profonde de l'auteur.", debut: 46.18 },
      { t: "Une formulation littérale peut devenir artificielle, voire incompréhensible, pour le nouveau lectorat.", debut: 50.68 },
      { t: "À l'inverse, une adaptation trop éloignée peut effacer la singularité du texte et imposer la voix du traducteur.", debut: 56.53 },
      { t: "Ce travail exige donc une écoute attentive et une grande modestie.", debut: 63.2, paragraphe: true },
      { t: "Le traducteur doit connaître les ressources de deux langues, mais aussi leurs silences et leurs résonances.", debut: 67.2 },
      { t: "Son intervention reste souvent discrète, alors qu'elle détermine largement notre accès aux œuvres étrangères.", debut: 72.77 },
      { t: "Une bonne traduction ne supprime pas la distance entre les cultures.", debut: 78.51 },
      { t: "Elle la rend habitable et ouvre un passage vers une autre manière de penser.", debut: 81.85 }
    ] }
};
