// « Écouter et lire » (A1) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a1_lire_au_cours_de_francais.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Au cours de français",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a1_lire_au_cours_de_francais.mp3",
    phrases: [
      { t: "Ahmed apprend le français depuis trois mois.", debut: 0 },
      { t: "Il va à son cours le mardi et le jeudi soir.", debut: 2.26 },
      { t: "La classe commence à dix-huit heures et finit à dix-neuf heures trente.", debut: 5.62 },
      { t: "Dans sa classe, il y a dix élèves.", debut: 9.65, paragraphe: true },
      { t: "Ils viennent de différents pays.", debut: 12.34 },
      { t: "Leur professeur s'appelle Sophie.", debut: 14.5 },
      { t: "Elle parle lentement et explique les nouveaux mots.", debut: 16.6 },
      { t: "Aujourd'hui, les élèves apprennent à parler de leur famille.", debut: 19.64, paragraphe: true },
      { t: "Ahmed présente sa femme et ses deux enfants.", debut: 22.84 },
      { t: "Ensuite, il pose des questions à son voisin.", debut: 25.61 },
      { t: "Ils parlent de leur travail et de leurs loisirs.", debut: 28.09 },
      { t: "À la fin du cours, Sophie donne un petit exercice pour la maison.", debut: 31, paragraphe: true },
      { t: "Ahmed rentre en bus.", debut: 35.45 },
      { t: "Il est content, car il comprend de mieux en mieux le français.", debut: 36.85 }
    ] }
};
