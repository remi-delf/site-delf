// « Écouter et lire » (C2) : texte du propriétaire, 4 paragraphes, découpé en phrases par script (mots recopiés tels quels, avec les corrections validées par lui ; apostrophes mises en droites).
// Audio du propriétaire, généré par l'IA (une voix) : audio/entrainement/c2_lire_s_orienter_sans_ecran.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// « debut » : début de chaque phrase en secondes, trouvé par script (silences de l'audio, vitesse de parole), contrôlé par transcription automatique, pas vérifié à l'oreille.
// Consigne reprise du C1 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "S'orienter sans écran",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c2_lire_s_orienter_sans_ecran.mp3",
    phrases: [
      { t: "Se déplacer sans consulter un écran demande aujourd'hui un effort auquel nous sommes moins habitués.", debut: 0 },
      { t: "Les applications indiquent la direction, calculent les trajets et signalent les changements d'itinéraire.", debut: 5.13 },
      { t: "Elles nous évitent bien des hésitations et facilitent les déplacements dans des lieux inconnus.", debut: 10.41 },
      { t: "Mais cette assistance permanente peut aussi transformer notre manière d'habiter l'espace.", debut: 15.12 },
      { t: "Nous suivons un parcours déjà calculé sans toujours prêter attention aux rues que nous traversons.", debut: 19.5 },
      { t: "S'orienter par soi-même suppose une autre forme d'attention.", debut: 24.81, paragraphe: true },
      { t: "Il faut observer la disposition des bâtiments, reconnaître une place, mémoriser un carrefour ou remarquer la direction d'une rue.", debut: 28.02 },
      { t: "Peu à peu, les lieux cessent d'être de simples étapes sur un trajet.", debut: 35.02 },
      { t: "Ils deviennent des repères que l'on relie entre eux.", debut: 38.28 },
      { t: "Une boulangerie, un clocher ou un alignement d'arbres peuvent alors jouer le rôle d'une carte vivante.", debut: 40.5 },
      { t: "L'erreur fait également partie de l'expérience.", debut: 46.3 },
      { t: "Prendre une mauvaise direction oblige à examiner son environnement et parfois à demander son chemin.", debut: 48.69 },
      { t: "On découvre ainsi des endroits que l'itinéraire le plus rapide aurait ignorés.", debut: 53.41 },
      { t: "Cette manière de se déplacer ne doit pourtant pas être idéalisée.", debut: 57.53, paragraphe: true },
      { t: "Pour une personne ayant des difficultés à marcher, pour quelqu'un qui découvre une ville à la nuit tombée ou pour un voyageur pressé, les outils numériques représentent une aide précieuse.", debut: 60.59 },
      { t: "Ils peuvent même renforcer l'autonomie de ceux qui auraient autrement besoin d'être accompagnés.", debut: 69.36 },
      { t: "Le problème n'est donc pas l'existence de ces outils, mais la dépendance qui peut s'installer lorsque nous ne savons plus nous déplacer sans eux.", debut: 73.27 },
      { t: "Retrouver le sens de l'orientation ne signifie pas rejeter la technologie.", debut: 80.11, paragraphe: true },
      { t: "Il s'agit plutôt de conserver la capacité de regarder autour de soi, de mémoriser un lieu et de prendre une décision sans attendre une instruction.", debut: 84.47 },
      { t: "Un trajet peut alors devenir davantage qu'un déplacement efficace.", debut: 93.92 },
      { t: "Il devient une expérience de l'espace, faite d'observation, de mémoire et de curiosité.", debut: 97.51 },
      { t: "Nous ne cherchons plus seulement à arriver quelque part.", debut: 103.78 },
      { t: "Nous apprenons aussi à comprendre où nous sommes.", debut: 106.59 }
    ] }
};
