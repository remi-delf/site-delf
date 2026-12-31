// « Écouter et lire » (A2) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a2_lire_mediatheque.mp3 (64 kbit/s, mono).
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire.
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Le répondeur de la médiathèque",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a2_lire_mediatheque.mp3",
    phrases: [
      { t: "Bonjour, vous êtes bien à la médiathèque Victor-Hugo.", debut: 0 },
      { t: "Nous sommes ouverts du mardi au samedi, de dix heures à dix-huit heures.", debut: 2.98 },
      { t: "La médiathèque est fermée le dimanche et le lundi.", debut: 6.74 },
      { t: "Ce mois-ci, il y a une activité pour les enfants : une lecture d'histoires, le mercredi à quinze heures.", debut: 9.54 },
      { t: "L'entrée est gratuite.", debut: 14.84 },
      { t: "Pour emprunter des livres, vous devez avoir une carte.", debut: 16.54 },
      { t: "Elle coûte cinq euros pour un an.", debut: 18.93 },
      { t: "Pour toute question, vous pouvez laisser un message après le bip, ou écrire à l'adresse indiquée sur notre site.", debut: 21.12 },
      { t: "Merci et à bientôt.", debut: 26.04 }
    ] }
};
