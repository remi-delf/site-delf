// « Écouter et lire » (A2) : texte de Rémi, découpé en phrases par script (mots recopiés tels quels).
// Audio de Rémi : audio/entrainement/a2_lire_des_vacances_a_la_montagne.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Des vacances à la montagne",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a2_lire_des_vacances_a_la_montagne.mp3",
    phrases: [
      { t: "L'été prochain, Julie va partir une semaine à la montagne avec ses cousins." },
      { t: "Ils ont déjà réservé un petit appartement dans un village." },
      { t: "Ce sera la première fois que Julie passera des vacances à la montagne." },
      { t: "L'année dernière, elle est allée à la mer avec ses parents.", paragraphe: true },
      { t: "Elle a beaucoup aimé les promenades et les longues journées à la plage." },
      { t: "Mais cette année, elle veut découvrir une autre région." },
      { t: "Pendant les vacances, ils vont faire des randonnées, visiter des petits villages et prendre des photos.", paragraphe: true },
      { t: "Son cousin connaît déjà la région et il a préparé plusieurs idées de sorties." },
      { t: "Julie espère qu'il fera beau." },
      { t: "Elle aimerait aussi goûter les plats du village." }
    ] }
};
