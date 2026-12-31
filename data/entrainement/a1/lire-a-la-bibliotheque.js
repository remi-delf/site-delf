// « Écouter et lire » (A1) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a1_lire_a_la_bibliotheque.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "À la bibliothèque",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a1_lire_a_la_bibliotheque.mp3",
    phrases: [
      { t: "Marie aime lire.", debut: 0 },
      { t: "Le samedi matin, elle va à la bibliothèque de sa ville.", debut: 1.61 },
      { t: "Elle prend le bus à neuf heures et arrive dix minutes plus tard.", debut: 5.15 },
      { t: "À la bibliothèque, il y a beaucoup de livres.", debut: 9.07, paragraphe: true },
      { t: "Marie aime les histoires et les livres de cuisine.", debut: 11.76 },
      { t: "Aujourd'hui, elle prend deux livres.", debut: 15.02 },
      { t: "Elle parle aussi avec une employée.", debut: 17.19 },
      { t: "Elle demande : « Je peux garder les livres pendant combien de temps ? »", debut: 19.45 },
      { t: "L'employée répond : « Vous pouvez les garder pendant trois semaines. »", debut: 23.47 },
      { t: "Après la bibliothèque, Marie va dans un petit café.", debut: 27.26, paragraphe: true },
      { t: "Elle prend un thé et un gâteau.", debut: 30.4 },
      { t: "Elle lit quelques pages de son nouveau livre.", debut: 32.58 },
      { t: "À midi, elle rentre chez elle.", debut: 35.07 },
      { t: "Marie aime beaucoup la bibliothèque.", debut: 37.39, paragraphe: true },
      { t: "C'est un endroit calme et agréable.", debut: 39.53 }
    ] }
};
