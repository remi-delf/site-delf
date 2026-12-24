// « Écouter et lire » (A2) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a2_lire_un_nouveau_travail_a_la_boulangerie.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire (même consigne que les autres textes).
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Un nouveau travail à la boulangerie",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a2_lire_un_nouveau_travail_a_la_boulangerie.mp3",
    phrases: [
      { t: "Depuis deux semaines, Emma travaille dans une boulangerie près de la gare.", debut: 0 },
      { t: "Elle a trouvé ce travail grâce à une amie qui connaît la propriétaire.", debut: 4.13 },
      { t: "Avant, elle était sans emploi et elle voulait trouver une activité pour gagner de l'argent et rencontrer de nouvelles personnes.", debut: 8.36 },
      { t: "Elle commence à six heures du matin et termine à quatorze heures.", debut: 15.25, paragraphe: true },
      { t: "Le matin, elle prépare les tables, sert les clients et met les pains et les croissants dans les vitrines.", debut: 19.33 },
      { t: "Vers midi, elle prend une pause avec les autres employés.", debut: 25.59 },
      { t: "Au début, Emma était fatiguée parce qu'elle n'avait pas l'habitude de se lever si tôt.", debut: 29.12 },
      { t: "Mais ses collègues sont très sympathiques et ils lui expliquent son travail.", debut: 34.23 },
      { t: "Hier, la propriétaire lui a appris à préparer des sandwichs.", debut: 38.52, paragraphe: true },
      { t: "Emma aime beaucoup cette nouvelle expérience.", debut: 42.65 },
      { t: "Elle souhaite rester dans cette boulangerie et apprendre à faire des gâteaux.", debut: 45.11 },
      { t: "Plus tard, elle aimerait peut-être ouvrir son propre commerce.", debut: 48.95 }
    ] }
};
