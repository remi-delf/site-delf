// « Écouter et lire » (A1) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Audio du propriétaire : audio/entrainement/a1_lire_le_jardin_de_mon_grand_pere.mp3 (64 kbit/s, mono ; volume réglé comme « À la bibliothèque »).
// « debut » : début de la phrase en secondes, trouvé par script (silences de l'audio) et contrôlé par transcription automatique.
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Le jardin de mon grand-père",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a1_lire_le_jardin_de_mon_grand_pere.mp3",
    phrases: [
      { t: "Mon grand-père a un grand jardin derrière sa maison.", debut: 0 },
      { t: "Il y passe beaucoup de temps chaque jour.", debut: 3.93 },
      { t: "Il a des tomates, des carottes et des salades.", debut: 6.83 },
      { t: "Au printemps, il plante aussi des fleurs de toutes les couleurs.", debut: 10.59 },
      { t: "Le matin, il donne de l'eau aux plantes.", debut: 15.28, paragraphe: true },
      { t: "Ensuite, il enlève les mauvaises herbes et coupe les vieilles branches.", debut: 18.39 },
      { t: "Moi, je l'aide le mercredi après-midi.", debut: 23.14 },
      { t: "Je ramasse les légumes et je les mets dans un panier.", debut: 26.28 },
      { t: "En été, nous mangeons souvent dehors.", debut: 29.91, paragraphe: true },
      { t: "Le jardin est calme et agréable.", debut: 32.99 },
      { t: "J'aime beaucoup passer du temps avec mon grand-père.", debut: 35.44 }
    ] }
};
