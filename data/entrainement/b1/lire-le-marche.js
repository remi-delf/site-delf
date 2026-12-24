// « Écouter et lire » (B1) : texte du propriétaire (TXT), paragraphes du PDF, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/b1_lire_le_marche.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise de l'A1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Le marché",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "b1_lire_le_marche.mp3",
    phrases: [
      { t: "Dans beaucoup de villes, il y a un marché une ou plusieurs fois par semaine.", debut: 0 },
      { t: "On peut y acheter des fruits, des légumes, du pain, du fromage et d'autres produits.", debut: 3.47 },
      { t: "Certaines personnes vont au marché chaque semaine pour faire leurs courses.", debut: 8.2 },
      { t: "Au marché, on peut parler avec les vendeurs.", debut: 11.58, paragraphe: true },
      { t: "On peut leur poser des questions et demander des conseils.", debut: 13.6 },
      { t: "Par exemple, on peut demander comment préparer un légume ou comment conserver un fromage.", debut: 16.29 },
      { t: "Mais le marché n'est pas toujours ouvert.", debut: 20.72, paragraphe: true },
      { t: "Il faut donc regarder le jour et l'heure avant d'y aller.", debut: 22.46 },
      { t: "Certains produits sont aussi plus chers que dans un supermarché.", debut: 25.29 },
      { t: "Malgré cela, beaucoup de personnes aiment le marché.", debut: 28.64, paragraphe: true },
      { t: "Elles peuvent choisir leurs produits tranquillement et parler avec les vendeurs.", debut: 31.38 },
      { t: "Pour certaines personnes, aller au marché est aussi une sortie agréable.", debut: 34.91 },
      { t: "C'est donc un bon endroit pour faire ses courses et rencontrer d'autres personnes.", debut: 38.22, paragraphe: true }
    ] }
};
