// « Écouter et lire » (B2) : texte du propriétaire (PDF), paragraphes du PDF, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/b2a_lire_apprendre_une_langue_etrangere.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise de l'A1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Apprendre une langue étrangère",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "b2a_lire_apprendre_une_langue_etrangere.mp3",
    phrases: [
      { t: "Apprendre une langue étrangère demande du temps et de la patience.", debut: 0 },
      { t: "Certaines personnes prennent des cours avec un professeur.", debut: 3.66 },
      { t: "D'autres utilisent une application, regardent des vidéos ou lisent des textes simples.", debut: 6.51 },
      { t: "Chacun peut choisir la méthode qui lui convient le mieux.", debut: 11.41 },
      { t: "Pour progresser, il faut pratiquer souvent.", debut: 14.6, paragraphe: true },
      { t: "Il vaut mieux travailler un peu chaque jour que faire une très longue séance une fois par semaine.", debut: 17.25 },
      { t: "Il est aussi important de parler, même si on fait des erreurs.", debut: 22.04 },
      { t: "Au début, on peut être timide, mais c'est normal.", debut: 25.45 },
      { t: "Parler avec des personnes étrangères est une bonne façon de pratiquer.", debut: 29.09, paragraphe: true },
      { t: "On peut discuter sur Internet ou rencontrer des personnes dans un groupe de conversation.", debut: 32.7 },
      { t: "On peut aussi voyager dans un pays où la langue est parlée.", debut: 37.38 },
      { t: "Parfois, on perd sa motivation.", debut: 40.75, paragraphe: true },
      { t: "Dans ce cas, il faut essayer une nouvelle activité.", debut: 43.28 },
      { t: "On peut écouter une chanson, regarder un film ou parler avec un ami.", debut: 45.9 },
      { t: "Avec du temps et de la régularité, apprendre une langue devient plus facile.", debut: 50.18 }
    ] }
};
