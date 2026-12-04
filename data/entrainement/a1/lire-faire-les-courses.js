// « Écouter et lire » (A1) : texte de Rémi, découpé en phrases par script (mots recopiés tels quels).
// Audio de Rémi : audio/entrainement/a1_lire_faire_les_courses.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Faire les courses",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a1_lire_faire_les_courses.mp3",
    phrases: [
      { t: "Samedi matin, Julie va au supermarché avec son frère." },
      { t: "Ils ont besoin de nourriture pour la semaine." },
      { t: "Julie prend un panier et regarde sa liste." },
      { t: "Elle achète du lait, du pain, six pommes et un kilo de pommes de terre.", paragraphe: true },
      { t: "Son frère choisit du poulet et du riz." },
      { t: "Ils prennent aussi du jus d'orange pour le petit-déjeuner." },
      { t: "À la caisse, Julie paie avec sa carte bancaire.", paragraphe: true },
      { t: "Les courses coûtent quarante-deux euros." },
      { t: "Son frère porte les sacs jusqu'à la voiture." },
      { t: "Sur le chemin du retour, ils passent à la boulangerie.", paragraphe: true },
      { t: "Julie achète deux croissants pour le dimanche matin." },
      { t: "À la maison, ils rangent les courses dans la cuisine.", paragraphe: true },
      { t: "Ensuite, ils préparent le déjeuner ensemble." }
    ] }
};
