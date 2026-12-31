// « Écouter et lire » (A2) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a2_lire_des_vacances_a_la_montagne.mp3 (64 kbit/s, mono).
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
      { t: "L'été prochain, Julie va partir une semaine à la montagne avec ses cousins.", debut: 0 },
      { t: "Ils ont déjà réservé un petit appartement dans un village.", debut: 4.19 },
      { t: "Ce sera la première fois que Julie passera des vacances à la montagne.", debut: 7.61 },
      { t: "L'année dernière, elle est allée à la mer avec ses parents.", debut: 11.92, paragraphe: true },
      { t: "Elle a beaucoup aimé les promenades et les longues journées à la plage.", debut: 14.8 },
      { t: "Mais cette année, elle veut découvrir une autre région.", debut: 18.42 },
      { t: "Pendant les vacances, ils vont faire des randonnées, visiter des petits villages et prendre des photos.", debut: 22.33, paragraphe: true },
      { t: "Son cousin connaît déjà la région et il a préparé plusieurs idées de sorties.", debut: 28.08 },
      { t: "Julie espère qu'il fera beau.", debut: 32.54 },
      { t: "Elle aimerait aussi goûter les plats du village.", debut: 34.23 }
    ] }
};
