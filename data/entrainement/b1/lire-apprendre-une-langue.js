// « Écouter et lire » (B1) : texte du propriétaire (TXT), paragraphes du PDF, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/b1_lire_apprendre_une_langue.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise de l'A1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Apprendre une langue",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "b1_lire_apprendre_une_langue.mp3",
    phrases: [
      { t: "Apprendre une langue étrangère prend du temps." },
      { t: "Certaines personnes prennent des cours avec un professeur." },
      { t: "D'autres utilisent une application ou regardent des vidéos." },
      { t: "On peut aussi lire des petits textes ou écouter des chansons." },
      { t: "Pour apprendre, il faut pratiquer souvent.", paragraphe: true },
      { t: "Par exemple, on peut apprendre quelques nouveaux mots chaque jour." },
      { t: "Il est aussi important de parler." },
      { t: "Au début, on fait souvent des erreurs." },
      { t: "Ce n'est pas grave." },
      { t: "Avec le temps, on parle de mieux en mieux." },
      { t: "On peut aussi parler avec des personnes étrangères.", paragraphe: true },
      { t: "On peut rencontrer quelqu'un dans un groupe de conversation ou discuter sur Internet." },
      { t: "C'est une bonne façon de pratiquer." },
      { t: "Parfois, apprendre une langue est difficile et on perd sa motivation.", paragraphe: true },
      { t: "Dans ce cas, on peut changer d'activité." },
      { t: "On peut regarder un film, écouter une chanson ou parler avec un ami." },
      { t: "Avec de la pratique, on peut faire de bons progrès.", paragraphe: true }
    ] }
};
