// « Écouter et lire » (A2) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a2_lire_le_premier_jour_de_travail.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Le premier jour de travail",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a2_lire_le_premier_jour_de_travail.mp3",
    phrases: [
      { t: "Lundi dernier, Nadia a commencé un nouveau travail dans une petite entreprise.", debut: 0 },
      { t: "Elle avait un peu peur, car elle ne connaissait personne.", debut: 5.46 },
      { t: "Elle est arrivée à huit heures trente et son chef l'a accueillie à l'entrée.", debut: 8.36 },
      { t: "Il lui a présenté ses collègues et lui a montré son bureau.", debut: 12.69, paragraphe: true },
      { t: "Le matin, Nadia a appris à utiliser l'ordinateur et à répondre aux messages des clients.", debut: 16.27 },
      { t: "À midi, elle a déjeuné avec deux collègues dans un restaurant près du bureau.", debut: 21.85 },
      { t: "L'après-midi, elle a participé à une petite réunion.", debut: 26.31, paragraphe: true },
      { t: "Elle n'a pas tout compris, mais ses collègues lui ont expliqué les choses importantes.", debut: 29.68 },
      { t: "En rentrant chez elle, elle était fatiguée, mais contente.", debut: 34.16 },
      { t: "Elle pense que les prochaines journées seront plus faciles.", debut: 37.74 }
    ] }
};
