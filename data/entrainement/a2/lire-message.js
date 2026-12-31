// « Écouter et lire » (A2) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a2_lire_message.mp3 (64 kbit/s, mono).
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire.
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Le message vocal d'un ami",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a2_lire_message.mp3",
    phrases: [
      { t: "Salut Karim, c'est Paul.", debut: 0 },
      { t: "Samedi, je vais au marché le matin, vers neuf heures.", debut: 1.99 },
      { t: "Ensuite, je prépare un repas pour des amis.", debut: 4.71 },
      { t: "Tu veux venir ?", debut: 7.04 },
      { t: "Nous mangeons à midi et demi, chez moi, rue des Lilas, au numéro douze.", debut: 8.22 },
      { t: "Tu peux apporter un dessert, si tu veux.", debut: 12.2 },
      { t: "Sophie vient aussi, mais elle arrive plus tard, vers deux heures, après son cours de danse.", debut: 14.74 },
      { t: "Rappelle-moi avant jeudi pour me dire si tu viens.", debut: 19.38 },
      { t: "Merci et à samedi !", debut: 21.8 }
    ] }
};
