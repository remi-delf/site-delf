// « Écouter et lire » (A1) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a1_lire_preparer_le_diner.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Préparer le dîner",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a1_lire_preparer_le_diner.mp3",
    phrases: [
      { t: "Ce soir, Paul prépare le dîner pour sa famille.", debut: 0 },
      { t: "Il est dix-huit heures.", debut: 3.2 },
      { t: "Il ouvre le réfrigérateur et regarde les aliments.", debut: 4.75 },
      { t: "Il y a des tomates, des œufs, du fromage et du pain.", debut: 7.95 },
      { t: "Paul décide de faire une omelette avec des tomates.", debut: 12.49, paragraphe: true },
      { t: "Il lave les légumes et coupe les tomates.", debut: 15.26 },
      { t: "Ensuite, il prépare les œufs dans un grand bol.", debut: 17.76 },
      { t: "Il ajoute un peu de sel et de fromage.", debut: 20.66 },
      { t: "Sa femme arrive dans la cuisine.", debut: 23.82, paragraphe: true },
      { t: "Elle prépare une salade verte.", debut: 25.82 },
      { t: "Leur fils met les assiettes sur la table et apporte les verres.", debut: 28.14 },
      { t: "À dix-neuf heures, toute la famille mange ensemble.", debut: 31.73, paragraphe: true },
      { t: "Tout le monde aime le repas.", debut: 34.6 },
      { t: "Après le dîner, Paul et son fils font la vaisselle.", debut: 36.8 }
    ] }
};
