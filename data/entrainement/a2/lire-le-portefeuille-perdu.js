// « Écouter et lire » (A2) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a2_lire_le_portefeuille_perdu.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Le portefeuille perdu",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a2_lire_le_portefeuille_perdu.mp3",
    phrases: [
      { t: "Vendredi dernier, Thomas est allé au centre-ville pour acheter un cadeau à sa mère.", debut: 0 },
      { t: "Il y avait beaucoup de monde dans les magasins.", debut: 4.76 },
      { t: "Après ses achats, il est entré dans un café pour boire un chocolat chaud.", debut: 7.3 },
      { t: "Quand il a voulu payer, il a remarqué que son portefeuille n'était plus dans sa poche.", debut: 12.2, paragraphe: true },
      { t: "Il a regardé dans son sac et sous la table, mais il ne l'a pas trouvé.", debut: 16.92 },
      { t: "Il était inquiet, car il y avait ses papiers et sa carte bancaire.", debut: 21.33 },
      { t: "Il est retourné dans les magasins.", debut: 24.6, paragraphe: true },
      { t: "Finalement, une vendeuse a trouvé son portefeuille près d'une caisse.", debut: 26.56 },
      { t: "Thomas l'a remerciée et il est rentré chez lui, très content.", debut: 30.91 },
      { t: "Maintenant, il fait plus attention à ses affaires.", debut: 34.52 }
    ] }
};
