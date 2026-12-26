// Compréhension orale C1, série 3 : audio « Reportage : faire revivre les zones humides » du propriétaire (c1_entr_oral_zones_humides.mp3).
// Contenu fourni par le propriétaire (fichier C1_comprehension_orale_FINAL.txt). Audio fait par le propriétaire (Google AI Studio),
// écouté par lui ; converti en MP3 64 kbit/s, mono, 24 kHz (le WAV n'est pas dans le dépôt).
// Généré par script (ecoute_c1_gen.py) : texte de l'audio, questions, choix et explications recopiés tels quels,
// sauf les apostrophes, mises en apostrophes droites. Les lignes « Réponse : X — » du fichier ne sont pas recopiées (seule l'explication l'est).
// Texte de l'audio : une ligne par paragraphe, noms des personnes gardés. Question vrai/faux : QCM à 2 choix (comme au B2).
// Citations des explications vérifiées par script. Texte écrit et corrigé par l'IA : à faire relire par un professeur de français.
// Rubrique et consigne reprises telles quelles du B2 (traduction par l'IA, à faire relire).
// Bonnes réponses des questions 1, 2 et 3 reformulées (validées par le propriétaire) : elles ne recopient plus l'audio. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
  titre: "Reportage : faire revivre les zones humides",
  consigne: {"fr": "Écoutez le document, puis répondez. Vous pouvez réécouter autant de fois que vous voulez.", "en": "Listen to the recording, then answer. You can listen again as many times as you like.", "zh": "听这段录音，然后回答。你可以随意重复收听。", "vi": "Nghe đoạn ghi âm, sau đó trả lời. Bạn có thể nghe lại bao nhiêu lần tùy thích."},
  audio: { titre: "Reportage", fichier: "c1_entr_oral_zones_humides.mp3", script: [
    "Journaliste : Au bord de cette ancienne zone agricole drainée, une équipe restaure des marais, des prairies humides et des cours d'eau. Depuis plusieurs années, ces espaces avaient perdu une partie de leurs fonctions écologiques. Ils retenaient moins bien l'eau, accueillaient moins d'espèces et laissaient passer davantage de pollution vers les rivières.",
    "Scientifique : La restauration des zones humides vise principalement à retrouver des fonctions écologiques essentielles pour les territoires. Ces milieux stockent l'eau lors des fortes pluies, filtrent une partie des polluants et offrent un habitat à de nombreuses espèces. Ils participent aussi à la régulation du climat local, notamment en limitant les effets des périodes de sécheresse.",
    "Journaliste : Les travaux ne consistent pas à reconstruire une nature imaginaire. Les équipes retirent parfois des drains, recreusent des chenaux ou réintroduisent des plantes locales. Elles laissent ensuite le temps faire son œuvre. Cette lenteur des résultats visibles après les travaux entrepris surprend souvent les habitants, qui attendent des changements rapides. Une habitante du village se souvient : « Au début, nous avons eu des doutes. Les travaux semblaient longs, et l'on ne voyait pas immédiatement de résultat. Mais, progressivement, des oiseaux sont revenus, l'eau est restée plus longtemps dans les prairies et les chemins sont devenus plus agréables. » La réussite du projet dépend de la coopération entre collectivités, agriculteurs, scientifiques et habitants. Les agriculteurs doivent pouvoir continuer à exploiter leurs terres, tout en adaptant certaines pratiques. Les collectivités financent les travaux et assurent l'entretien. Les scientifiques suivent l'évolution de la biodiversité et de la qualité de l'eau. Enfin, les habitants participent aux observations et contribuent à la surveillance du site.",
    "Scientifique : Nous ne cherchons pas à transformer les zones humides en espaces réservés aux visiteurs. L'objectif est de concilier les usages agricoles, la biodiversité et la gestion de l'eau. Une zone humide restaurée n'est pas un musée : c'est un milieu vivant, qui évolue avec les saisons et avec les activités humaines."
  ] },
  items: [
    { type: "qcm", question: "Selon le reportage, la restauration des zones humides vise principalement à :", choix: ["développer le tourisme nature dans les régions rurales concernées.", "accroître la production agricole sur les terres anciennement drainées de la région.", "redonner à ces milieux leur rôle naturel, utile à toute une région."], r: 2,
      e: "Le scientifique explique que l'objectif est de « retrouver des fonctions écologiques essentielles pour les territoires »." },
    { type: "qcm", question: "Selon le reportage, qu'est-ce qui étonne souvent les habitants ?", choix: ["l'absence de données scientifiques sur les espèces locales protégées.", "le refus des agriculteurs de participer aux programmes environnementaux.", "le temps qu'il faut avant de constater des changements sur place."], r: 2,
      e: "Le reportage évoque « cette lenteur des résultats visibles après les travaux entrepris »." },
    { type: "qcm", question: "Le reportage souligne que la réussite du projet dépend de :", choix: ["le travail commun de tous ceux qui sont concernés par ce site.", "l'installation rapide de panneaux solaires sur les sites restaurés de la région.", "la transformation des zones humides en espaces réservés aux visiteurs et aux touristes."], r: 0,
      e: "Le reportage indique que la réussite « dépend de la coopération entre collectivités, agriculteurs, scientifiques et habitants »." },
    { type: "qcm", question: "Le reportage présente la restauration des zones humides comme un processus progressif.", choix: ["Vrai", "Faux"], r: 0,
      e: "Vrai. L'habitante, citée par la journaliste, déclare : « progressivement, des oiseaux sont revenus »." }
  ]
};
