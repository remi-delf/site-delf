// Série 4 de compréhension écrite B2 (2e PDF, exercice 2 « Compréhension écrite » du propriétaire). Contenu fourni par le propriétaire.
// Texte recopié par script depuis le PDF (titre en première ligne, ligne de source retirée).
// « contre-productive » : trait d'union du PDF gardé (coupé en fin de ligne dans le PDF).
// Questions et choix écrits par le propriétaire. Explications écrites par l'IA (citations vérifiées par script) : à relire.
// Dans le texte, chaque \n est un nouveau paragraphe.
// Rubrique et consigne reprises telles quelles du B1 (traduction par l'IA, à faire relire).
window.SERIE = {
  rubrique: {"fr": "Compréhension écrite", "en": "Reading", "zh": "阅读理解", "vi": "Đọc hiểu"},
  titre: "Les écrans à l'école",
  consigne: {"fr": "Lisez le texte, puis répondez aux questions.", "en": "Read the text, then answer the questions.", "zh": "阅读短文，然后回答问题。", "vi": "Đọc văn bản, sau đó trả lời các câu hỏi."},
  document: { texte: "Faut-il instaurer des quotas d’écrans dans les écoles primaires et secondaires ?\nAlors que les tablettes numériques et les tableaux interactifs ont massivement investi les salles de classe au cours de la dernière décennie, un mouvement inverse se dessine aujourd’hui dans plusieurs pays européens. De la Suède aux Pays-Bas, des ministères de l’Éducation réintroduisent les manuels papier et limitent strictement l’usage des outils numériques à l’école. Ce revirement relance un débat passionné parmi les pédagogues, les neuroscientifiques et les parents d’élèves.\nPour les partisans d’un encadrement strict, l’omniprésence des écrans nuit gravement aux apprentissages fondamentaux. De nombreuses études en sciences cognitives démontrent que la lecture sur support papier favorise une mémorisation plus profonde et une meilleure compréhension des textes longs que le défilement sur écran, souvent associé à une lecture superficielle. De plus, l’écriture manuscrite active des zones cérébrales essentielles à la structuration de la pensée et à l’acquisition de l’orthographe. À cela s’ajoute la question de l’attention : sollicités en permanence par des interfaces ludiques, les jeunes peinent davantage à maintenir leur concentration sur des tâches exigeantes. Selon eux, l’école doit précisément offrir un sanctuaire préservé de la surexposition numérique domestique.\nÀ l’opposé, les défenseurs du numérique éducatif mettent en garde contre une réaction nostalgique et contre-productive. À leurs yeux, bannir ou rationner drastiquement les écrans creuserait les inégalités sociales : les enfants issus de milieux favorisés continueraient d’acquérir chez eux les compétences informatiques indispensables aux études supérieures et au monde professionnel, tandis que les élèves les plus modestes en seraient privés. Par ailleurs, bien utilisés, les logiciels éducatifs permettent une pédagogie différenciée, adaptée au rythme de chaque élève, notamment pour ceux souffrant de troubles de l’apprentissage comme la dyslexie. Le véritable enjeu ne résiderait donc pas dans le temps d’écran en soi, mais dans la formation des enseignants à un usage raisonné et critique des technologies." },
  items: [
    { type: "qcm", question: "Que voit-on dans certains pays ?", choix: ["Un retour au papier", "La fin des livres scolaires", "L'interdiction d'Internet partout"], r: 0,
      e: "Le texte dit : « des ministères de l’Éducation réintroduisent les manuels papier »." },
    { type: "qcm", question: "Quel est l'avantage de la lecture sur papier ?", choix: ["On lit plus vite", "On apprend l'informatique", "On comprend mieux les textes longs"], r: 2,
      e: "Le texte dit que la lecture sur papier favorise « une meilleure compréhension des textes longs »." },
    { type: "qcm", question: "À quoi sert l'écriture à la main ?", choix: ["À retenir les visages", "À organiser sa pensée", "À remplacer la lecture"], r: 1,
      e: "Le texte dit : « l’écriture manuscrite active des zones cérébrales essentielles à la structuration de la pensée »." },
    { type: "qcm", question: "Pourquoi limiter les écrans serait-il injuste ?", choix: ["Des élèves perdraient un apprentissage", "Les familles paieraient les manuels", "Les écoles riches auraient plus de livres"], r: 0,
      e: "Les élèves favorisés apprendraient l’informatique chez eux, « tandis que les élèves les plus modestes en seraient privés »." },
    { type: "qcm", question: "Des logiciels peuvent aider les élèves dyslexiques. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 0,
      e: "Le texte dit que les logiciels éducatifs s’adaptent à chaque élève, « notamment pour ceux souffrant de troubles de l’apprentissage comme la dyslexie »." },
    { type: "qcm", question: "Pour les défenseurs du numérique, réduire le temps d'écran suffit. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 1,
      e: "Le texte dit : « Le véritable enjeu ne résiderait donc pas dans le temps d’écran en soi »." },
    { type: "qcm", question: "Que veut dire « offrir un sanctuaire » ici ?", choix: ["Créer un musée de l'informatique", "Protéger les élèves de l'excès d'écrans", "Interdire les écrans à la maison"], r: 1,
      e: "L’école doit être un lieu « préservé de la surexposition numérique domestique » : on y protège les élèves des écrans." }
  ]
};
