// « Écouter et lire » (B2) : texte du propriétaire (PDF), paragraphes du PDF, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/b2a_lire_voyager_en_train.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise de l'A1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Voyager en train",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "b2a_lire_voyager_en_train.mp3",
    phrases: [
      { t: "Le train est un moyen de transport utilisé par beaucoup de personnes pour voyager.", debut: 0 },
      { t: "Il permet de faire de longs trajets sans conduire.", debut: 3.94 },
      { t: "Pendant le voyage, on peut lire, écouter de la musique ou regarder le paysage.", debut: 6.88 },
      { t: "C'est aussi un bon moyen de se reposer.", debut: 11.32 },
      { t: "Le train peut être pratique pour visiter une grande ville.", debut: 13.95, paragraphe: true },
      { t: "Une fois arrivé, on peut prendre le bus, le métro ou marcher.", debut: 16.75 },
      { t: "Il n'est donc pas nécessaire d'avoir une voiture pour tout le séjour.", debut: 20.74 },
      { t: "Cependant, voyager en train présente aussi quelques problèmes.", debut: 24.18, paragraphe: true },
      { t: "Dans certaines régions, il y a peu de trains.", debut: 27.55 },
      { t: "Il faut parfois attendre longtemps ou changer plusieurs fois.", debut: 29.74 },
      { t: "Les billets peuvent aussi être chers à certaines périodes.", debut: 33.3 },
      { t: "Malgré ces difficultés, j'aime voyager en train.", debut: 36.4, paragraphe: true },
      { t: "Je trouve le voyage plus calme que la voiture.", debut: 39.35 },
      { t: "On peut profiter du temps pour lire ou discuter avec les autres passagers.", debut: 41.98 },
      { t: "Pour certaines personnes, le trajet fait donc déjà partie des vacances.", debut: 46.09 }
    ] }
};
