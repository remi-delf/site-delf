// « Écouter et lire » (A1) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Pas encore testé par lui sur téléphone. À faire relire par un professeur.
// Audio du propriétaire : audio/entrainement/a1_lire_karim_chauffeur_de_bus.mp3 (64 kbit/s, mono ; volume réglé comme « À la bibliothèque »).
// « debut » : début de la phrase en secondes, trouvé par script (silences de l'audio) et contrôlé par transcription automatique.
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Karim, chauffeur de bus",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a1_lire_karim_chauffeur_de_bus.mp3",
    phrases: [
      { t: "Karim est chauffeur de bus dans sa ville.", debut: 0 },
      { t: "Il commence son travail tôt le matin.", debut: 3.42 },
      { t: "Il conduit le même bus chaque jour.", debut: 6.1 },
      { t: "Il passe devant les écoles, les magasins et la gare.", debut: 9.14 },
      { t: "Beaucoup de personnes prennent son bus pour aller travailler.", debut: 13.81 },
      { t: "Karim aime son métier parce qu'il rencontre des gens différents.", debut: 17.12, paragraphe: true },
      { t: "Il connaît bien les rues et les arrêts.", debut: 21.35 },
      { t: "À midi, il fait une pause et mange un sandwich.", debut: 23.99 },
      { t: "Ensuite, il reprend son travail jusqu'au soir.", debut: 27.76 },
      { t: "Quand il termine sa journée, il rentre chez lui.", debut: 31.05, paragraphe: true },
      { t: "Il prépare le dîner et se repose devant la télévision.", debut: 34.33 },
      { t: "Il aime aussi lire un peu avant de dormir.", debut: 38.33 }
    ] }
};
