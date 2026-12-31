// « Écouter et lire » (A2) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a2_lire_une_nouvelle_voisine.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Une nouvelle voisine",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a2_lire_une_nouvelle_voisine.mp3",
    phrases: [
      { t: "Depuis deux semaines, une nouvelle famille habite dans l'appartement à côté de chez Emma.", debut: 0 },
      { t: "Ils sont arrivés un samedi matin avec plusieurs cartons et des meubles.", debut: 3.93 },
      { t: "Emma les a vus dans l'escalier, mais elle ne leur a pas parlé.", debut: 7.89 },
      { t: "Quelques jours plus tard, elle a rencontré leur fille devant l'immeuble.", debut: 11.21, paragraphe: true },
      { t: "La jeune fille s'appelle Inès et elle a le même âge qu'Emma.", debut: 14.76 },
      { t: "Elles ont commencé à discuter et elles ont découvert qu'elles aiment toutes les deux la musique et le cinéma.", debut: 18.13 },
      { t: "Hier, Inès est venue prendre un goûter chez Emma.", debut: 23.15, paragraphe: true },
      { t: "Elles ont beaucoup parlé et ont décidé de se revoir samedi prochain.", debut: 26.11 },
      { t: "Elles vont peut-être aller au cinéma ensemble.", debut: 29.55 }
    ] }
};
