// « Écouter et lire » (B2) : texte du propriétaire (PDF), paragraphes du PDF, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/b2a_lire_les_marches_locaux.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise de l'A1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Les marchés locaux",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "b2a_lire_les_marches_locaux.mp3",
    phrases: [
      { t: "Dans beaucoup de villes, les habitants vont encore au marché pour faire leurs courses.", debut: 0 },
      { t: "On peut y acheter des fruits, des légumes, du pain, du fromage et d'autres produits.", debut: 3.87 },
      { t: "Certaines personnes aiment aussi parler avec les vendeurs et demander des conseils.", debut: 8.93 },
      { t: "Le marché permet de voir les produits avant de les acheter.", debut: 13.36, paragraphe: true },
      { t: "On peut choisir ses fruits et ses légumes et poser des questions sur leur origine.", debut: 16.51 },
      { t: "Certaines personnes aiment acheter directement aux petits producteurs de la région.", debut: 20.87 },
      { t: "Mais aller au marché n'est pas toujours facile.", debut: 25.19, paragraphe: true },
      { t: "Les marchés ne sont pas ouverts tous les jours.", debut: 27.68 },
      { t: "Il faut donc choisir un jour précis pour y aller.", debut: 29.98 },
      { t: "Certains produits peuvent aussi être plus chers que dans un supermarché.", debut: 32.88 },
      { t: "Malgré cela, beaucoup de personnes apprécient cette façon de faire les courses.", debut: 36.6, paragraphe: true },
      { t: "Elles prennent leur temps et découvrent parfois de nouveaux produits.", debut: 40.28 },
      { t: "Pour moi, le marché est aussi un lieu agréable, car on peut faire ses courses tout en rencontrant d'autres personnes.", debut: 43.7 }
    ] }
};
