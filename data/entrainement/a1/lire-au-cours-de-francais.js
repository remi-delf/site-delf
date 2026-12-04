// « Écouter et lire » (A1) : texte de Rémi, découpé en phrases par script (mots recopiés tels quels).
// Audio de Rémi : audio/entrainement/a1_lire_au_cours_de_francais.mp3 (64 kbit/s, mono).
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
      { t: "Ahmed apprend le français depuis trois mois." },
      { t: "Il va à son cours le mardi et le jeudi soir." },
      { t: "La classe commence à dix-huit heures et finit à dix-neuf heures trente." },
      { t: "Dans sa classe, il y a dix élèves.", paragraphe: true },
      { t: "Ils viennent de différents pays." },
      { t: "Leur professeur s'appelle Sophie." },
      { t: "Elle parle lentement et explique les nouveaux mots." },
      { t: "Aujourd'hui, les élèves apprennent à parler de leur famille.", paragraphe: true },
      { t: "Ahmed présente sa femme et ses deux enfants." },
      { t: "Ensuite, il pose des questions à son voisin." },
      { t: "Ils parlent de leur travail et de leurs loisirs." },
      { t: "À la fin du cours, Sophie donne un petit exercice pour la maison.", paragraphe: true },
      { t: "Ahmed rentre en bus." },
      { t: "Il est content, car il comprend de mieux en mieux le français." }
    ] }
};
