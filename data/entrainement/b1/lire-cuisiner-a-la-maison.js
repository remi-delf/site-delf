// « Écouter et lire » (B1) : texte du propriétaire (TXT), paragraphes du PDF, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/b1_lire_cuisiner_a_la_maison.mp3 (64 kbit/s, mono).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Consigne reprise de l'A1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Cuisiner à la maison",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "b1_lire_cuisiner_a_la_maison.mp3",
    phrases: [
      { t: "Beaucoup de personnes aiment cuisiner à la maison." },
      { t: "Elles peuvent choisir les aliments et préparer les plats qu'elles aiment." },
      { t: "Certaines personnes cuisinent tous les jours." },
      { t: "D'autres préparent plusieurs repas le week-end pour avoir plus de temps pendant la semaine." },
      { t: "Cuisiner à la maison permet aussi de faire des économies.", paragraphe: true },
      { t: "Un repas fait à la maison coûte souvent moins cher qu'un repas au restaurant." },
      { t: "On peut aussi utiliser les aliments qui sont dans le réfrigérateur." },
      { t: "Ainsi, on jette moins de nourriture." },
      { t: "Mais cuisiner demande du temps.", paragraphe: true },
      { t: "Après une journée de travail, on peut être fatigué." },
      { t: "On préfère parfois manger quelque chose de simple." },
      { t: "Certaines personnes préparent donc leur repas à l'avance." },
      { t: "Pour moi, cuisiner peut être une activité agréable.", paragraphe: true },
      { t: "On peut préparer un repas avec sa famille ou avec ses amis." },
      { t: "Ensuite, on peut manger ensemble." },
      { t: "C'est un bon moment pour parler et se détendre." }
    ] }
};
