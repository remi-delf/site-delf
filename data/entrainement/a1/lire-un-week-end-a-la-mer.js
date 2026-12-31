// « Écouter et lire » (A1) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a1_lire_un_week_end_a_la_mer.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Un week-end à la mer",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a1_lire_un_week_end_a_la_mer.mp3",
    phrases: [
      { t: "Lina part à la mer avec son amie Nora.", debut: 0 },
      { t: "Elles prennent le train samedi matin à huit heures.", debut: 2.97 },
      { t: "Le voyage dure deux heures.", debut: 5.96 },
      { t: "À leur arrivée, elles vont directement à leur hôtel.", debut: 8.12 },
      { t: "Il fait beau et il y a du soleil.", debut: 11.52, paragraphe: true },
      { t: "Les deux amies marchent sur la plage et prennent des photos.", debut: 14.44 },
      { t: "À midi, elles mangent dans un petit restaurant.", debut: 17.87 },
      { t: "Lina choisit du poisson avec des pommes de terre.", debut: 20.72 },
      { t: "Nora prend une pizza.", debut: 23.82 },
      { t: "L'après-midi, elles visitent le centre-ville.", debut: 25.92, paragraphe: true },
      { t: "Elles achètent une carte postale et une glace.", debut: 28.9 },
      { t: "Le soir, elles regardent la mer depuis leur chambre.", debut: 31.98 },
      { t: "Le dimanche, elles se promènent encore un peu.", debut: 36.04, paragraphe: true },
      { t: "Puis, elles prennent le train de retour à seize heures.", debut: 39.16 },
      { t: "Elles sont fatiguées, mais très contentes de leur week-end.", debut: 42.61 }
    ] }
};
