// « Écouter et lire » (A1) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Audio du propriétaire : audio/entrainement/a1_lire_un_pique_nique_sous_la_pluie.mp3 (64 kbit/s, mono ; volume réglé comme « À la bibliothèque »).
// « debut » : début de la phrase en secondes, trouvé par script (silences de l'audio) et contrôlé par transcription automatique.
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Un pique-nique sous la pluie",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a1_lire_un_pique_nique_sous_la_pluie.mp3",
    phrases: [
      { t: "Dimanche, je prépare un pique-nique avec mes amis.", debut: 0 },
      { t: "Nous mettons des sandwichs, des fruits et des boissons dans un grand sac.", debut: 3.55 },
      { t: "Nous allons dans un parc près de la rivière.", debut: 8.23 },
      { t: "Le soleil brille et il fait bon.", debut: 11.2 },
      { t: "Nous trouvons une place sous un grand arbre.", debut: 13.67, paragraphe: true },
      { t: "Nous sortons la nourriture et nous commençons à manger.", debut: 16.68 },
      { t: "Soudain, le ciel devient gris et la pluie arrive.", debut: 20.15 },
      { t: "Nous rangeons vite nos affaires et nous courons vers un petit abri.", debut: 24.76 },
      { t: "Nous terminons notre repas à l'intérieur.", debut: 28.56, paragraphe: true },
      { t: "Il pleut, mais nous passons un bon après-midi ensemble.", debut: 31.54 }
    ] }
};
