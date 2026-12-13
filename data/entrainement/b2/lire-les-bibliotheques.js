// « Écouter et lire » (B2) : texte du propriétaire (PDF), paragraphes du PDF, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/b2a_lire_les_bibliotheques.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise de l'A1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Les bibliothèques",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "b2a_lire_les_bibliotheques.mp3",
    phrases: [
      { t: "Les bibliothèques sont présentes dans beaucoup de villes." },
      { t: "On peut y emprunter des livres, lire tranquillement ou travailler sur un ordinateur." },
      { t: "Certaines bibliothèques proposent aussi des activités pour les enfants et les adultes." },
      { t: "Par exemple, elles peuvent organiser des ateliers de lecture ou des rencontres." },
      { t: "L'entrée est souvent gratuite.", paragraphe: true },
      { t: "C'est pratique pour les personnes qui aiment lire mais qui ne veulent pas acheter beaucoup de livres." },
      { t: "Les étudiants peuvent aussi venir travailler dans un endroit calme, surtout quand leur logement est petit ou bruyant." },
      { t: "Aujourd'hui, les habitudes changent.", paragraphe: true },
      { t: "Beaucoup de personnes lisent sur leur téléphone ou leur tablette." },
      { t: "Elles trouvent aussi des informations sur Internet." },
      { t: "Pour cette raison, certaines bibliothèques proposent maintenant des livres numériques et des ordinateurs." },
      { t: "Malgré ces changements, les bibliothèques restent utiles.", paragraphe: true },
      { t: "Elles permettent de lire, d'apprendre et de travailler au calme." },
      { t: "Elles sont aussi un endroit où l'on peut rencontrer d'autres personnes." },
      { t: "Pour moi, une bonne bibliothèque doit donc être ouverte à tous." }
    ] }
};
