// « Écouter et lire » (C2) : texte du propriétaire, 4 paragraphes, découpé en phrases par script (mots recopiés tels quels, avec les corrections validées par lui ; apostrophes mises en droites).
// Audio du propriétaire, généré par l'IA (une voix) : audio/entrainement/c2_lire_la_valeur_du_silence.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// « debut » : début de chaque phrase en secondes, trouvé par script (silences de l'audio, vitesse de parole), contrôlé par transcription automatique, pas vérifié à l'oreille.
// Consigne reprise du C1 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "La valeur du silence",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c2_lire_la_valeur_du_silence.mp3",
    phrases: [
      { t: "Le silence est souvent interprété comme une absence.", debut: 0 },
      { t: "Lorsqu'une conversation s'interrompt, nous éprouvons parfois le besoin de combler le vide.", debut: 3.17 },
      { t: "Dans les lieux publics, les sons semblent devoir occuper chaque instant.", debut: 8.01 },
      { t: "Musique, notifications et conversations se superposent, comme si le calme risquait de révéler quelque chose que nous préférerions ne pas entendre.", debut: 12.17 },
      { t: "Pourtant, le silence n'est pas nécessairement un manque.", debut: 20.72 },
      { t: "Il peut constituer une présence à part entière, un espace dans lequel la pensée retrouve son rythme.", debut: 24.36 },
      { t: "Dans une relation, se taire peut parfois exprimer davantage qu'une longue explication.", debut: 29.84, paragraphe: true },
      { t: "Deux personnes qui se connaissent bien n'ont pas toujours besoin de commenter ce qu'elles vivent.", debut: 35.04 },
      { t: "Elles peuvent partager un moment sans chercher à le remplir.", debut: 39.13 },
      { t: "Le silence permet aussi d'accueillir une émotion difficile à formuler.", debut: 42.46 },
      { t: "Face à la peine d'un proche, les mots risquent parfois de paraître maladroits ou insuffisants.", debut: 46.64 },
      { t: "Rester présent, sans imposer de consolation, peut alors être une manière délicate de témoigner son soutien.", debut: 51.54 },
      { t: "Il serait cependant dangereux de faire du silence une valeur absolue.", debut: 57.86, paragraphe: true },
      { t: "Il peut aussi cacher une peur du conflit, une domination ou une souffrance que personne n'ose nommer.", debut: 61.28 },
      { t: "Dans certaines situations, ne pas prendre la parole revient à laisser une injustice se poursuivre.", debut: 67.08 },
      { t: "Le calme n'est donc pas toujours synonyme de sérénité.", debut: 72.34 },
      { t: "Il faut distinguer le silence choisi, qui protège un espace de réflexion, de celui qui est imposé à une personne et la prive de la possibilité de s'exprimer.", debut: 75.47 },
      { t: "La valeur du silence dépend ainsi des circonstances et de la liberté de ceux qui le vivent.", debut: 83.76, paragraphe: true },
      { t: "Il peut apaiser, rapprocher ou permettre une réflexion plus profonde.", debut: 89.66 },
      { t: "Mais il ne doit jamais devenir une obligation de se taire.", debut: 94.99 },
      { t: "Apprendre à apprécier le calme suppose également de savoir quand rompre celui-ci.", debut: 98.75 },
      { t: "La parole et le silence ne sont pas des adversaires.", debut: 103.9 },
      { t: "Ils se donnent mutuellement leur sens, à condition qu'aucun des deux ne soit utilisé pour empêcher l'autre d'exister.", debut: 106.93 }
    ] }
};
