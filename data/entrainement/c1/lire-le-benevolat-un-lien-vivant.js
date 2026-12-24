// « Écouter et lire » (C1) : texte du propriétaire (fichier « C1_ecouter_lire_FINAL.txt »), 4 paragraphes, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire, généré dans Google AI Studio (une voix) : audio/entrainement/c1_lire_le_benevolat_un_lien_vivant.mp3 (64 kbit/s, mono, 24 kHz ; WAV non versé au dépôt).
// « paragraphe: true » : cette phrase commence un nouveau paragraphe.
// « debut » : début de chaque phrase en secondes, trouvé par script (silences de l'audio, vitesse de parole), pas vérifié à l'oreille.
// Consigne reprise du B2 (traduction par l'IA, à faire relire). Texte et audio écrits par l'IA, à faire relire.
window.SERIE = {
  rubrique: {"fr": "Écouter et lire", "en": "Listen and read", "zh": "边听边读", "vi": "Nghe và đọc"},
  titre: "Le bénévolat, un lien vivant",
  consigne: {"fr": "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.", "en": "First listen without the text. Then listen with the text: the sentence you hear is in bold.", "zh": "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。", "vi": "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm."},
  lecture: { fichier: "c1_lire_le_benevolat_un_lien_vivant.mp3",
    phrases: [
      { t: "Le bénévolat occupe une place discrète mais essentielle dans la vie collective.", debut: 0 },
      { t: "Il repose sur un engagement libre, par lequel une personne offre du temps et des compétences sans attendre de rémunération.", debut: 3.73 },
      { t: "Dans une association sportive, culturelle ou solidaire, cette contribution permet souvent de faire exister des activités qui ne pourraient fonctionner autrement.", debut: 10.14 },
      { t: "S'engager bénévolement ne signifie pas seulement accomplir une tâche.", debut: 18.2, paragraphe: true },
      { t: "C'est aussi rencontrer des personnes différentes, apprendre à coopérer et découvrir des réalités parfois éloignées de son quotidien.", debut: 21.78 },
      { t: "Un étudiant qui accompagne des enfants dans leurs devoirs peut, par exemple, développer son sens de l'écoute autant que sa capacité à expliquer.", debut: 28.29 },
      { t: "L'expérience transforme ainsi celui qui donne autant que ceux qui reçoivent.", debut: 34.93 },
      { t: "Certes, la générosité individuelle ne saurait remplacer les services professionnels ni compenser toutes les insuffisances collectives.", debut: 39.11, paragraphe: true },
      { t: "Certaines associations dépendent fortement de quelques personnes, au risque de les épuiser.", debut: 46.46 },
      { t: "Il faut donc veiller à répartir les responsabilités, à respecter les disponibilités et à reconnaître les compétences mobilisées.", debut: 51.1 },
      { t: "Un engagement durable suppose un cadre clair et un soutien réel.", debut: 57.66 },
      { t: "La vie associative offre également un espace précieux de participation.", debut: 62.14, paragraphe: true },
      { t: "Elle permet aux habitants de proposer des projets et de prendre part à des décisions concrètes.", debut: 66.76 },
      { t: "Toutefois, elle doit rester ouverte aux nouveaux venus et éviter de réserver ses activités aux personnes déjà familières de ses codes.", debut: 71.32 },
      { t: "Le bénévolat prend toute sa valeur lorsqu'il crée du lien sans exclure.", debut: 77.33 },
      { t: "Il rappelle que la solidarité se construit aussi dans les gestes ordinaires.", debut: 81.14 }
    ] }
};
