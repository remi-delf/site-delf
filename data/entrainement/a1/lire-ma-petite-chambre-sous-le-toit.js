// « Écouter et lire » (A1) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Audio du propriétaire : audio/entrainement/a1_lire_ma_petite_chambre_sous_le_toit.mp3 (64 kbit/s, mono ; volume réglé comme « À la bibliothèque »).
// « debut » : début de la phrase en secondes, trouvé par script (silences de l'audio) et contrôlé par transcription automatique.
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Ma petite chambre sous le toit",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a1_lire_ma_petite_chambre_sous_le_toit.mp3",
    phrases: [
      { t: "Ma chambre se trouve sous le toit de la maison.", debut: 0 },
      { t: "Elle est petite, mais très agréable.", debut: 3.26 },
      { t: "Il y a un lit, une armoire et un bureau près de la fenêtre.", debut: 6.31 },
      { t: "Les murs sont blancs et le sol est en bois.", debut: 11.42 },
      { t: "Le matin, le soleil entre dans ma chambre.", debut: 15, paragraphe: true },
      { t: "J'aime regarder les maisons du quartier par la fenêtre.", debut: 18.47 },
      { t: "Sur mon bureau, je garde mes livres et mes cahiers.", debut: 21.81 },
      { t: "Je range mes vêtements dans l'armoire et je fais mon lit chaque jour.", debut: 25.86 },
      { t: "Le soir, je lis quelques pages avant de dormir.", debut: 30.37, paragraphe: true },
      { t: "C'est mon endroit préféré dans la maison.", debut: 33.75 },
      { t: "Je suis bien et au calme.", debut: 36.35 }
    ] }
};
