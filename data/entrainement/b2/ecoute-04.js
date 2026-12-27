// Compréhension orale B2, série 4 : audio « Les cafés des langues » du propriétaire (b2_entr_oral_cafes_des_langues.mp3).
// Texte de l'audio : celui donné par le propriétaire, recopié par script, tel quel.
// Questions, choix et explications écrits par l'IA d'après les PDF du propriétaire (citations vérifiées par script) : à relire.
// Consigne reprise du B1 (« le document » au lieu de « le dialogue ») ; traductions par l'IA, à faire relire.
// Bonnes réponses des questions 3 et 6 reformulées (validées par le propriétaire) : elles ne recopient plus l'audio. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
  titre: "Les cafés des langues",
  consigne: {"fr": "Écoutez le document, puis répondez. Vous pouvez réécouter autant de fois que vous voulez.", "en": "Listen to the recording, then answer. You can listen again as many times as you like.", "zh": "听这段录音，然后回答。你可以随意重复收听。", "vi": "Nghe đoạn ghi âm, sau đó trả lời. Bạn có thể nghe lại bao nhiêu lần tùy thích."},
  audio: { titre: "Interview", fichier: "b2_entr_oral_cafes_des_langues.mp3", script: [
    "Voix 1 : Bonsoir. Vous coordonnez les « Cafés Polyglottes ». De quoi s'agit-il exactement ?",
    "Voix 2 : Bonsoir ! L'idée est très simple : chaque mardi soir, nous réservons un espace dans un café du centre-ville pour permettre à des personnes de toutes nationalités de discuter autour d'un verre. À l'entrée, on vous remet un petit autocollant avec votre prénom et les drapeaux des langues que vous parlez ou que vous souhaitez pratiquer. Ensuite, vous rejoignez la table qui vous intéresse : table anglaise, espagnole, italienne, arabe ou française.",
    "Voix 1 : Est-ce que ce sont des cours structurés avec un enseignant ?",
    "Voix 2 : Pas du tout ! Il n'y a ni professeur ni programme. L'objectif est justement de lever le blocage psychologique lié à la peur de faire des fautes devant une classe. Dans une ambiance détendue et bienveillante, on ose beaucoup plus facilement prendre la parole. L'entrée est entièrement gratuite ; chacun paie simplement sa consommation au bar. Face au succès, notre réseau s'est étendu et nous sommes aujourd'hui présents à Bruxelles, Lille, Nantes et Genève.",
    "Voix 1 : Un conseil pour ceux qui débutent ?",
    "Voix 2 : N'attendez pas d'être bilingue pour venir ! Même avec quelques mots de base, on peut écouter, poser des questions simples et progresser très vite." ] },
  items: [
    { type: "qcm", question: "Que sont les cafés des langues ?", choix: ["Des cours du soir donnés dans une école de langues", "Des rencontres au café pour pratiquer des langues étrangères", "Une application qui met en relation des traducteurs"], r: 1,
      e: "Ce sont des soirées dans un café pour « discuter autour d'un verre », à des tables de langues différentes." },
    { type: "qcm", question: "Que reçoit-on à l'entrée ?", choix: ["Un autocollant avec son prénom et ses langues", "Un petit manuel de grammaire et de vocabulaire", "Un ticket pour obtenir une boisson gratuite"], r: 0,
      e: "L'invitée dit : « on vous remet un petit autocollant avec votre prénom et les drapeaux des langues »." },
    { type: "qcm", question: "Qui anime les tables ?", choix: ["Des professeurs diplômés de l'université", "Des traducteurs professionnels bénévoles", "Personne, car la discussion est libre"], r: 2,
      e: "L'invitée dit : « Il n'y a ni professeur ni programme »." },
    { type: "qcm", question: "Pourquoi ce format aide-t-il les personnes timides ?", choix: ["L'ambiance détendue enlève la peur des fautes", "On a le droit d'écrire au lieu de parler à voix haute", "Les fautes de chacun sont toujours corrigées en privé"], r: 0,
      e: "Le but est de « lever le blocage psychologique lié à la peur de faire des fautes », dans « une ambiance détendue et bienveillante »." },
    { type: "qcm", question: "Combien coûte l'entrée ?", choix: ["Elle est payante, avec une boisson comprise", "Elle est réservée aux membres qui paient une cotisation", "Elle est gratuite : on paie juste sa boisson"], r: 2,
      e: "L'invitée dit : « L'entrée est entièrement gratuite ; chacun paie simplement sa consommation au bar »." },
    { type: "qcm", question: "Quel conseil est donné aux débutants ?", choix: ["Participer tout de suite, même en parlant peu", "Attendre d'avoir un bon niveau avant de venir", "Prendre d'abord quelques cours de langue"], r: 0,
      e: "L'invitée dit : « N'attendez pas d'être bilingue pour venir ! Même avec quelques mots de base, on peut écouter »." }
  ]
};
