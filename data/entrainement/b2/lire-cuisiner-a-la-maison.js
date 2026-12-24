// « Écouter et lire » (B2) : texte du propriétaire (PDF), paragraphes du PDF, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/b2a_lire_cuisiner_a_la_maison.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise de l'A1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Cuisiner à la maison",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "b2a_lire_cuisiner_a_la_maison.mp3",
    phrases: [
      { t: "Beaucoup de personnes aiment cuisiner à la maison.", debut: 0 },
      { t: "Elles peuvent choisir les aliments qu'elles veulent et préparer des plats selon leurs goûts.", debut: 2.48 },
      { t: "Certaines personnes cuisinent tous les jours.", debut: 6.9 },
      { t: "D'autres préfèrent préparer plusieurs repas le week-end pour avoir moins de travail pendant la semaine.", debut: 9.3 },
      { t: "Cuisiner à la maison permet aussi de faire des économies.", debut: 14.4, paragraphe: true },
      { t: "Un repas préparé chez soi coûte souvent moins cher qu'un repas au restaurant.", debut: 17.75 },
      { t: "On peut également utiliser les aliments qui restent dans le réfrigérateur.", debut: 21.58 },
      { t: "Cela permet d'éviter de jeter de la nourriture.", debut: 24.95 },
      { t: "Mais cuisiner demande du temps.", debut: 27.61, paragraphe: true },
      { t: "Après une longue journée de travail, on peut être fatigué et ne pas avoir envie de préparer un repas.", debut: 29.9 },
      { t: "Dans ce cas, certaines personnes choisissent un plat simple ou commandent un repas.", debut: 35.36 },
      { t: "Pour moi, cuisiner ne doit pas être une obligation.", debut: 39.59, paragraphe: true },
      { t: "Il faut trouver une organisation qui convient à chacun.", debut: 43.07 },
      { t: "Préparer un repas peut aussi être un moment agréable.", debut: 46.04 },
      { t: "On peut cuisiner avec sa famille ou avec ses amis et ensuite manger tous ensemble.", debut: 48.83 }
    ] }
};
