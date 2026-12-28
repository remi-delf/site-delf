// « Écouter et lire » (C2) : texte du propriétaire, 4 paragraphes, découpé en phrases par script (mots recopiés tels quels, avec les corrections validées par lui ; apostrophes mises en droites).
// Audio du propriétaire, généré par l'IA (une voix) : audio/entrainement/c2_lire_eloge_et_limites_de_l_ennui.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// « debut » : début de chaque phrase en secondes, trouvé par script (silences de l'audio, vitesse de parole), contrôlé par transcription automatique, pas vérifié à l'oreille.
// Consigne reprise du C1 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Éloge et limites de l'ennui",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c2_lire_eloge_et_limites_de_l_ennui.mp3",
    phrases: [
      { t: "L'ennui possède une réputation peu enviable.", debut: 0 },
      { t: "Il est associé à l'inactivité, au manque d'imagination et à l'absence d'intérêt.", debut: 2.69 },
      { t: "Dès qu'un moment semble vide, nous cherchons spontanément à le remplir.", debut: 8.14 },
      { t: "Nous consultons un écran, lançons une vidéo ou entreprenons une tâche, parfois sans même nous demander si nous en avons réellement envie.", debut: 12.09 },
      { t: "Cette réaction traduit une difficulté croissante à rester disponibles à un instant qui ne nous propose rien de précis.", debut: 20.87 },
      { t: "Pourtant, l'ennui peut avoir une fonction inattendue : il ouvre un espace dans lequel l'esprit n'est plus entièrement dirigé vers un objectif extérieur.", debut: 27.82 },
      { t: "Lorsque nous cessons de solliciter constamment notre attention, les pensées peuvent suivre des chemins moins prévisibles.", debut: 37.55, paragraphe: true },
      { t: "Un souvenir revient, une idée se précise ou une question jusque-là négligée prend de l'importance.", debut: 44.6 },
      { t: "L'ennui peut ainsi favoriser une forme de créativité, non parce qu'il produit automatiquement des idées nouvelles, mais parce qu'il laisse à l'esprit le temps d'établir des liens inattendus.", debut: 50.77 },
      { t: "Il nous apprend également à supporter des moments sans récompense immédiate.", debut: 61.26 },
      { t: "Cette capacité est précieuse dans un environnement où chaque instant semble devoir être utile ou divertissant.", debut: 65.93 },
      { t: "Il serait toutefois excessif de célébrer l'ennui sans distinction.", debut: 72.6, paragraphe: true },
      { t: "Celui qui apparaît pendant une activité répétitive et sans intérêt n'a pas nécessairement la même valeur que celui que l'on choisit de laisser venir.", debut: 76.48 },
      { t: "Un ennui prolongé peut révéler un isolement, un manque de perspectives ou une situation dans laquelle une personne ne trouve plus sa place.", debut: 84.81 },
      { t: "Dire à quelqu'un qui souffre de son quotidien qu'il devrait simplement apprendre à s'ennuyer serait une manière de minimiser ses difficultés.", debut: 92.93 },
      { t: "Il existe donc des formes d'ennui qui ne sont ni fécondes ni souhaitables.", debut: 101.1 },
      { t: "L'enjeu consiste plutôt à retrouver une certaine liberté face à nos occupations.", debut: 106.02, paragraphe: true },
      { t: "Nous n'avons pas besoin de transformer chaque pause en exercice de développement personnel, ni de faire de l'ennui une nouvelle performance.", debut: 110.7 },
      { t: "Il peut suffire de laisser un moment se dérouler sans chercher immédiatement à le rentabiliser.", debut: 117.96 },
      { t: "Accepter de ne rien faire pendant un instant, c'est parfois redécouvrir le plaisir de penser sans contrainte et de regarder le monde sans attendre qu'il nous divertisse.", debut: 122.93 },
      { t: "L'ennui n'est pas toujours une richesse, mais notre incapacité à lui laisser une place peut nous priver d'une forme précieuse de disponibilité.", debut: 132.26 }
    ] }
};
