// « Écouter et lire » (B1) : texte du propriétaire (TXT), paragraphes du PDF, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/b1_lire_voyager_en_train.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise de l'A1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Voyager en train",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "b1_lire_voyager_en_train.mp3",
    phrases: [
      { t: "Le train est un moyen de transport très pratique.", debut: 0 },
      { t: "Beaucoup de personnes prennent le train pour aller dans une autre ville ou pour partir en vacances.", debut: 2.9 },
      { t: "Dans le train, on peut lire, écouter de la musique ou regarder le paysage.", debut: 7.42 },
      { t: "Le train est aussi pratique pour visiter une grande ville.", debut: 11.96, paragraphe: true },
      { t: "Quand on arrive, on peut prendre le bus ou le métro.", debut: 14.74 },
      { t: "On peut aussi marcher.", debut: 17.63 },
      { t: "On n'a donc pas besoin de prendre sa voiture.", debut: 19.14 },
      { t: "Mais le train a aussi quelques problèmes.", debut: 21.63, paragraphe: true },
      { t: "Dans certaines villes, il n'y a pas beaucoup de trains.", debut: 23.8 },
      { t: "Il faut parfois attendre longtemps.", debut: 26.56 },
      { t: "Les billets peuvent aussi être chers, surtout pendant les vacances.", debut: 28.42 },
      { t: "Malgré cela, j'aime voyager en train.", debut: 32.04, paragraphe: true },
      { t: "Je trouve ce moyen de transport agréable.", debut: 34.43 },
      { t: "Je peux me reposer pendant le trajet et regarder les paysages.", debut: 36.61 },
      { t: "Quand j'arrive, je suis souvent moins fatigué qu'après un long trajet en voiture.", debut: 39.69 }
    ] }
};
