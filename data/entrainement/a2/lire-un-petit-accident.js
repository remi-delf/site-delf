// « Écouter et lire » (A2) : texte de Rémi, découpé en phrases par script (mots recopiés tels quels).
// Audio de Rémi : audio/entrainement/a2_lire_un_petit_accident.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Un petit accident",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a2_lire_un_petit_accident.mp3",
    phrases: [
      { t: "Hier matin, Lucas est parti au travail à vélo." },
      { t: "Il faisait beau et les rues étaient encore calmes." },
      { t: "Il roulait tranquillement quand une voiture est sortie d'un parking." },
      { t: "Lucas a freiné rapidement, mais il est tombé sur la route." },
      { t: "Un homme s'est approché pour l'aider.", paragraphe: true },
      { t: "Heureusement, Lucas n'était pas gravement blessé." },
      { t: "Il avait seulement mal au genou et son vélo était un peu cassé." },
      { t: "L'homme lui a proposé d'appeler une ambulance, mais Lucas a préféré rentrer chez lui." },
      { t: "Aujourd'hui, il va mieux.", paragraphe: true },
      { t: "Il a réparé son vélo et il peut marcher normalement." },
      { t: "Demain, il va prendre le bus pour aller travailler." },
      { t: "Il va faire plus attention la prochaine fois." }
    ] }
};
