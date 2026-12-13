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
      { t: "Apprendre une langue étrangère demande du temps et de la patience." },
      { t: "Certaines personnes prennent des cours avec un professeur." },
      { t: "D'autres utilisent une application, regardent des vidéos ou lisent des textes simples." },
      { t: "Chacun peut choisir la méthode qui lui convient le mieux." },
      { t: "Pour progresser, il faut pratiquer souvent.", paragraphe: true },
      { t: "Il vaut mieux travailler un peu chaque jour que faire une très longue séance une fois par semaine." },
      { t: "Il est aussi important de parler, même si on fait des erreurs." },
      { t: "Au début, on peut être timide, mais c'est normal." },
      { t: "Parler avec des personnes étrangères est une bonne façon de pratiquer.", paragraphe: true },
      { t: "On peut discuter sur Internet ou rencontrer des personnes dans un groupe de conversation." },
      { t: "On peut aussi voyager dans un pays où la langue est parlée." },
      { t: "Parfois, on perd sa motivation.", paragraphe: true },
      { t: "Dans ce cas, il faut essayer une nouvelle activité." },
      { t: "On peut écouter une chanson, regarder un film ou parler avec un ami." },
      { t: "Avec du temps et de la régularité, apprendre une langue devient plus facile." }
    ] }
};
