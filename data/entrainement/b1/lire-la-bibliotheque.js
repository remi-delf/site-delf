// « Écouter et lire » (B1) : texte du propriétaire (TXT), paragraphes du PDF, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/b1_lire_la_bibliotheque.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise de l'A1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "La bibliothèque",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "b1_lire_la_bibliotheque.mp3",
    phrases: [
      { t: "Dans beaucoup de villes, il y a une bibliothèque.", debut: 0 },
      { t: "C'est un endroit où l'on peut lire et emprunter des livres.", debut: 2.5 },
      { t: "On peut aussi travailler ou utiliser un ordinateur.", debut: 5.45 },
      { t: "Certaines bibliothèques proposent des activités pour les enfants.", debut: 9.45 },
      { t: "Par exemple, elles organisent des heures de lecture ou des petits ateliers.", debut: 12.8 },
      { t: "La bibliothèque est souvent gratuite.", debut: 17.3, paragraphe: true },
      { t: "C'est pratique pour les personnes qui aiment lire.", debut: 19.4 },
      { t: "Elles peuvent prendre plusieurs livres sans les acheter.", debut: 21.92 },
      { t: "Les étudiants peuvent aussi venir travailler dans un endroit calme.", debut: 24.98 },
      { t: "À la maison, il y a parfois trop de bruit pour bien travailler.", debut: 27.99 },
      { t: "Aujourd'hui, beaucoup de personnes lisent aussi sur leur téléphone ou leur tablette.", debut: 31.5, paragraphe: true },
      { t: "Elles utilisent Internet pour chercher des informations.", debut: 35.91 },
      { t: "Mais les bibliothèques restent utiles.", debut: 39.36 },
      { t: "On peut y trouver des livres, travailler tranquillement et rencontrer d'autres personnes.", debut: 41.75 },
      { t: "Pour moi, la bibliothèque est donc un endroit important.", debut: 46.36, paragraphe: true },
      { t: "Elle permet de lire, d'apprendre et de passer un bon moment.", debut: 49.52 }
    ] }
};
