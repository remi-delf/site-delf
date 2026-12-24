// « Écouter et lire » (A2) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a2_lire_un_magasin_de_meubles.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Un magasin de meubles",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a2_lire_un_magasin_de_meubles.mp3",
    phrases: [
      { t: "Depuis quelques mois, Thomas prépare un petit projet avec sa sœur.", debut: 0 },
      { t: "Ils veulent ouvrir un magasin de meubles d'occasion dans leur quartier.", debut: 3.75 },
      { t: "Thomas a trouvé un local grâce à un propriétaire qui habite près de chez lui.", debut: 7.57 },
      { t: "Avant, il travaillait dans une entreprise de nettoyage, mais il voulait changer de travail et gagner un peu plus d'argent.", debut: 11.62 },
      { t: "Chaque matin, il doit se lever tôt pour aller chercher des meubles chez les habitants.", debut: 17.44, paragraphe: true },
      { t: "Ensuite, il les transporte au magasin, les nettoie et les prépare pour la vente.", debut: 21.45 },
      { t: "Sa sœur s'occupe des clients et de l'argent.", debut: 26.11 },
      { t: "Au début, Thomas avait peur de ne pas réussir, car il n'avait jamais travaillé dans le commerce.", debut: 28.76 },
      { t: "La semaine dernière, ils ont vendu leur première table et quatre chaises.", debut: 33.45, paragraphe: true },
      { t: "Thomas était très content de cette réussite.", debut: 37.33 },
      { t: "Pour lui, cette activité est une expérience intéressante.", debut: 39.98 },
      { t: "Il espère développer leur magasin et proposer de nouveaux meubles dans les prochains mois.", debut: 42.98 }
    ] }
};
