// « Écouter et lire » (C2) : texte du propriétaire, 4 paragraphes, découpé en phrases par script (mots recopiés tels quels, avec les corrections validées par lui ; apostrophes mises en droites).
// Audio du propriétaire, généré par l'IA (une voix) : audio/entrainement/c2_lire_l_art_de_la_conversation.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// « debut » : début de chaque phrase en secondes, trouvé par script (silences de l'audio, vitesse de parole), contrôlé par transcription automatique, pas vérifié à l'oreille.
// Consigne reprise du C1 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "L'art de la conversation",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c2_lire_l_art_de_la_conversation.mp3",
    phrases: [
      { t: "Converser semble être l'une des activités les plus ordinaires qui soient.", debut: 0 },
      { t: "Nous échangeons des nouvelles, commentons les événements, partageons des souvenirs ou exprimons nos désaccords.", debut: 3.74 },
      { t: "Pourtant, une conversation réussie ne se réduit pas à une succession de paroles.", debut: 10.12 },
      { t: "Elle suppose une attention particulière à l'autre, une certaine disponibilité et la capacité de suspendre momentanément ses propres préoccupations.", debut: 14.85 },
      { t: "Il ne s'agit pas seulement de parler, mais de construire un espace commun dans lequel chacun peut se faire entendre.", debut: 23.28 },
      { t: "Dans cet exercice, l'écoute joue un rôle aussi important que la parole.", debut: 29.39, paragraphe: true },
      { t: "Écouter ne consiste pas à attendre son tour pour intervenir, ni à préparer mentalement une réponse pendant que l'autre s'exprime.", debut: 33.58 },
      { t: "C'est accepter de ne pas savoir immédiatement ce que l'on pense d'une idée.", debut: 40.73 },
      { t: "C'est parfois renoncer à corriger une imprécision pour mieux comprendre ce que l'interlocuteur cherche à exprimer.", debut: 44.34 },
      { t: "Une conversation prend alors une dimension inattendue : elle peut modifier notre jugement, déplacer nos certitudes et nous faire découvrir une réalité que nous n'avions pas envisagée.", debut: 50.17 },
      { t: "Il serait toutefois naïf de considérer que tout échange mérite d'être prolongé.", debut: 59.86, paragraphe: true },
      { t: "Certaines discussions deviennent stériles lorsque chacun cherche uniquement à convaincre, à dominer ou à obtenir le dernier mot.", debut: 64.03 },
      { t: "D'autres sont rendues impossibles par des rapports de pouvoir trop déséquilibrés.", debut: 70.58 },
      { t: "Savoir converser implique donc également de reconnaître les limites du dialogue.", debut: 74.81 },
      { t: "Il faut parfois savoir interrompre une discussion, poser un désaccord clairement ou refuser une parole qui humilie.", debut: 79.35 },
      { t: "L'art de la conversation repose finalement sur un équilibre délicat.", debut: 85.61, paragraphe: true },
      { t: "Il faut oser exprimer sa pensée sans occuper tout l'espace, écouter sans s'effacer et défendre ses convictions sans enfermer l'autre dans une position définitive.", debut: 89.87 },
      { t: "Une conversation ne garantit ni l'accord ni la compréhension totale.", debut: 101.12 },
      { t: "Sa valeur tient peut-être précisément à cette incertitude : on y entre avec ses idées, mais on accepte d'en ressortir avec une perception légèrement différente du monde.", debut: 106.04 }
    ] }
};
