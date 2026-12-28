// « Écouter et lire » (C2) : texte du propriétaire, 4 paragraphes, découpé en phrases par script (mots recopiés tels quels, avec les corrections validées par lui ; apostrophes mises en droites).
// Audio du propriétaire, généré par l'IA (une voix) : audio/entrainement/c2_lire_ce_que_l_attente_nous_apprend.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// « debut » : début de chaque phrase en secondes, trouvé par script (silences de l'audio, vitesse de parole), contrôlé par transcription automatique, pas vérifié à l'oreille.
// Consigne reprise du C1 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Ce que l'attente nous apprend",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c2_lire_ce_que_l_attente_nous_apprend.mp3",
    phrases: [
      { t: "Attendre fait partie de l'existence, même si nous cherchons souvent à réduire cette expérience au minimum.", debut: 0 },
      { t: "Nous attendons une réponse, un rendez-vous, une décision ou le retour d'une personne.", debut: 5.3 },
      { t: "Dans une société qui valorise la rapidité, ces moments sont facilement considérés comme du temps perdu.", debut: 10.46 },
      { t: "Ils semblent nous empêcher d'agir et nous rappellent que tout ne dépend pas de notre volonté.", debut: 16.0 },
      { t: "Pourtant, l'attente révèle une dimension essentielle de notre rapport au temps : nous ne pouvons pas toujours en maîtriser le déroulement.", debut: 20.49 },
      { t: "Lorsqu'un événement tarde à se produire, notre imagination prend parfois le relais.", debut: 27.43, paragraphe: true },
      { t: "Nous envisageons plusieurs scénarios, interprétons le moindre signe et cherchons à anticiper ce qui pourrait arriver.", debut: 31.72 },
      { t: "Cette activité mentale peut être épuisante, mais elle révèle aussi nos espoirs et nos inquiétudes.", debut: 37.7 },
      { t: "Attendre une réponse importante, par exemple, nous oblige à reconnaître que nous dépendons en partie d'une décision extérieure.", debut: 43.03 },
      { t: "Cette situation peut nous apprendre à distinguer ce qui relève de notre responsabilité de ce qui échappe à notre contrôle.", debut: 49.37 },
      { t: "Il ne faudrait pourtant pas présenter toutes les attentes comme des occasions de progresser.", debut: 55.79, paragraphe: true },
      { t: "Une attente interminable dans un service mal organisé, une incertitude administrative ou un retard qui menace une situation fragile peuvent provoquer une véritable détresse.", debut: 59.56 },
      { t: "Le temps imposé n'a rien d'une expérience enrichissante lorsqu'il résulte d'un manque de considération.", debut: 68.81 },
      { t: "Il existe une différence fondamentale entre choisir de patienter et être contraint de le faire sans explication ni perspective.", debut: 73.87 },
      { t: "L'attente peut néanmoins devenir un moment que nous apprenons à habiter plutôt qu'à subir.", debut: 81.02, paragraphe: true },
      { t: "Elle nous invite parfois à ralentir, à observer ce qui nous entoure et à renoncer provisoirement à l'urgence.", debut: 86.75 },
      { t: "Elle rappelle aussi que certaines choses demandent une durée que l'on ne peut supprimer sans les dénaturer.", debut: 93.94 },
      { t: "Comprendre cela ne signifie pas accepter toutes les lenteurs.", debut: 100.38 },
      { t: "Cela consiste plutôt à reconnaître que l'efficacité ne peut pas être notre seul rapport au temps.", debut: 103.63 },
      { t: "Certaines expériences ont besoin de mûrir, et certaines réponses ne deviennent possibles qu'après un cheminement.", debut: 109.88 }
    ] }
};
