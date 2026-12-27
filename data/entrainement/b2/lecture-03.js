// Série 3 de compréhension écrite B2 (2e PDF, exercice 1 « Compréhension écrite » du propriétaire). Contenu fourni par le propriétaire.
// Texte recopié par script depuis le PDF (titre en première ligne, ligne de source retirée).
// Changements demandés par le propriétaire : lieu de naissance, nombre de pays et nom de la personne citée remplacés.
// Questions et choix écrits par le propriétaire. Explications écrites par l'IA (citations vérifiées par script) : à relire.
// Dans le texte, chaque \n est un nouveau paragraphe.
// Rubrique et consigne reprises telles quelles du B1 (traduction par l'IA, à faire relire).
// Bonnes réponses des questions 5 et 6 reformulées (validées par le propriétaire) : elles ne recopient plus le texte. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension écrite", "en": "Reading", "zh": "阅读理解", "vi": "Đọc hiểu"},
  titre: "Les bibliothèques humaines",
  consigne: {"fr": "Lisez le texte, puis répondez aux questions.", "en": "Read the text, then answer the questions.", "zh": "阅读短文，然后回答问题。", "vi": "Đọc văn bản, sau đó trả lời các câu hỏi."},
  document: { texte: "Les « bibliothèques humaines » : emprunter une personne plutôt qu’un livre\nNée au Danemark au début des années 2000 lors d’un festival de musique, l’initiative des « bibliothèques humaines » (Human Library) s’est progressivement implantée dans de nombreux pays, dont la France, la Belgique et le Canada. Le principe repose sur une idée simple mais audacieuse : remplacer les ouvrages papier par des êtres humains en chair et en os, afin de lutter contre les préjugés et l’isolement social.\nConcrètement, lors d’un événement organisé dans une médiathèque municipale, une université ou un centre culturel, les visiteurs consultent un catalogue d’un genre particulier. Chaque « livre vivant » porte un titre évocateur qui résume une expérience de vie singulière ou une identité souvent victime de stéréotypes : « Ancien sans-abri », « Mère au foyer reconvertie dans le numérique », « Réfugié politique », « Personne atteinte de bipolarité » ou encore « Pompier volontaire ». Le lecteur choisit un titre, s’installe face à son interlocuteur pendant une trentaine de minutes et engage une conversation libre, fondée sur l’écoute mutuelle et le respect.\nContrairement à une conférence classique où un expert s’adresse à un auditoire passif, le format en tête-à-tête autorise toutes les questions, même les plus maladroites, à condition qu’elles soient posées avec bienveillance. Selon les organisateurs, cette proximité désamorce les peurs liées à l’inconnu. « On ne peut pas détester quelqu’un dont on connaît l’histoire intime », résume une coordinatrice associative.\nSi l’initiative rencontre un vif succès auprès des établissements scolaires et des entreprises soucieuses de sensibiliser leurs équipes à la diversité, certains sociologues soulignent toutefois ses limites. D’une part, le public qui franchit volontairement les portes d’une bibliothèque humaine est souvent déjà ouvert au dialogue, ce qui réduit l’impact auprès des personnes les plus intolérantes. D’autre part, les bénévoles qui acceptent de se livrer s’exposent parfois à une fatigue émotionnelle importante lorsqu’ils doivent répéter des récits douloureux. Pour pallier ces difficultés, les associations forment désormais les « livres vivants » à poser leurs limites et multiplient les interventions directement dans l’espace public." },
  items: [
    { type: "qcm", question: "Quel est leur but ?", choix: ["Faire lire des biographies", "Combattre les préjugés", "Former des conférenciers"], r: 1,
      e: "Le texte dit que le but est de « lutter contre les préjugés et l’isolement social »." },
    { type: "qcm", question: "Qu'est-ce qu'un « livre vivant » ?", choix: ["Un roman lu à voix haute", "Un livre numérique animé", "Une personne qui raconte son vécu"], r: 2,
      e: "Le principe est de « remplacer les ouvrages papier par des êtres humains en chair et en os »." },
    { type: "qcm", question: "Ce projet a été créé par une université française. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 1,
      e: "Le texte dit : « Née au Danemark au début des années 2000 lors d’un festival de musique »." },
    { type: "qcm", question: "On peut poser des questions délicates avec respect. Vrai ou Faux ?", choix: ["Vrai", "Faux"], r: 0,
      e: "Le texte dit que ce format « autorise toutes les questions, même les plus maladroites, à condition qu’elles soient posées avec bienveillance »." },
    { type: "qcm", question: "Quelle différence avec une conférence ?", choix: ["On échange seul à seul", "On regarde un film ensemble", "Les questions sont interdites"], r: 0,
      e: "Dans une conférence, « un expert s’adresse à un auditoire passif » ; ici, le format est « en tête-à-tête »." },
    { type: "qcm", question: "Quelle limite est signalée ?", choix: ["L'entrée coûte trop cher", "Le public est souvent tolérant", "Les écoles refusent de venir"], r: 1,
      e: "Le texte dit : « le public qui franchit volontairement les portes d’une bibliothèque humaine est souvent déjà ouvert au dialogue »." },
    { type: "qcm", question: "Comment protège-t-on les bénévoles ?", choix: ["On les remplace par des experts", "On interdit les questions personnelles", "On leur apprend à poser des limites"], r: 2,
      e: "Le texte dit que les associations les forment désormais « à poser leurs limites »." }
  ]
};
