// « Écouter et lire » (A1) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Audio du propriétaire : audio/entrainement/a1_lire_le_chat_de_lea.mp3 (64 kbit/s, mono ; volume réglé comme « À la bibliothèque »).
// « debut » : début de la phrase en secondes, trouvé par script (silences de l'audio) et contrôlé par transcription automatique.
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Le chat de Léa",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a1_lire_le_chat_de_lea.mp3",
    phrases: [
      { t: "Léa a un chat qui s'appelle Milo.", debut: 0 },
      { t: "Il est gris et blanc, avec de grands yeux verts.", debut: 3.89 },
      { t: "Il a trois ans et il aime beaucoup dormir.", debut: 8.28 },
      { t: "Le matin, il attend Léa devant la porte de sa chambre.", debut: 12.09 },
      { t: "Après le petit-déjeuner, Milo mange dans la cuisine.", debut: 16.47, paragraphe: true },
      { t: "Puis, il va dans le jardin et regarde les oiseaux.", debut: 20.54 },
      { t: "Il aime aussi jouer avec une petite balle rouge.", debut: 24.37 },
      { t: "Quand Léa rentre de l'école, le chat court vers elle.", debut: 27.69 },
      { t: "Le soir, Milo dort sur le canapé.", debut: 31.41, paragraphe: true },
      { t: "Léa lui fait des caresses avant de se coucher.", debut: 34.45 },
      { t: "Elle est très heureuse d'avoir un animal à la maison.", debut: 37.16 }
    ] }
};
