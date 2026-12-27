// Compréhension orale B2, série 1 : audio « La sobriété numérique » du propriétaire (b2_entr_oral_sobriete_numerique.mp3).
// Texte de l'audio : celui donné par le propriétaire, recopié par script, tel quel.
// Questions, choix et explications écrits par l'IA d'après les PDF du propriétaire (citations vérifiées par script) : à relire.
// Consigne reprise du B1 (« le document » au lieu de « le dialogue ») ; traductions par l'IA, à faire relire.
// Bonnes réponses des questions 1, 2, 3, 4 et 5 reformulées (validées par le propriétaire) : elles ne recopient plus l'audio. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
  titre: "La sobriété numérique",
  consigne: {"fr": "Écoutez le document, puis répondez. Vous pouvez réécouter autant de fois que vous voulez.", "en": "Listen to the recording, then answer. You can listen again as many times as you like.", "zh": "听这段录音，然后回答。你可以随意重复收听。", "vi": "Nghe đoạn ghi âm, sau đó trả lời. Bạn có thể nghe lại bao nhiêu lần tùy thích."},
  audio: { titre: "Interview", fichier: "b2_entr_oral_sobriete_numerique.mp3", script: [
    "Voix 1 : Bonjour. Vous publiez un guide sur la sobriété numérique. On imagine souvent que le virtuel est immatériel, donc sans impact écologique. Est-ce une illusion ?",
    "Voix 2 : Tout à fait. Derrière chaque recherche internet, chaque vidéo regardée en haute définition ou chaque photo stockée sur le cloud, il y a des centres de données gigantesques qui tournent 24 heures sur 24 et consomment énormément d'électricité et d'eau pour leur refroidissement. Aujourd'hui, le secteur numérique représente environ 4 % des émissions mondiales de gaz à effet de serre, une part comparable à celle de l'aviation civile.",
    "Voix 1 : Comment agir à notre échelle ?",
    "Voix 2 : D'abord, en modérant nos usages : éviter la lecture automatique des vidéos, baisser la résolution en streaming ou encore trier régulièrement sa boîte mail et son espace de stockage en ligne. Mais l'enjeu majeur réside dans la fabrication des appareils. Changer de smartphone tous les deux ans est un désastre écologique à cause de l'extraction des métaux rares. Il faut garder ses équipements le plus longtemps possible, les faire réparer, et du côté des entreprises, généraliser l'achat de matériel reconditionné plutôt que neuf." ] },
  items: [
    { type: "qcm", question: "Selon l'invitée, le numérique a-t-il un impact sur l'environnement ?", choix: ["Non, car tout ce qui est virtuel reste immatériel", "Oui, car stocker des données demande de l'énergie", "Oui, mais seulement quand on regarde des vidéos"], r: 1,
      e: "L'invitée parle de « centres de données gigantesques » qui « consomment énormément d'électricité et d'eau pour leur refroidissement »." },
    { type: "qcm", question: "À quoi l'invitée compare-t-elle la part du numérique dans les émissions de gaz à effet de serre ?", choix: ["À celle du transport aérien", "À celle des voitures particulières", "À celle de l'agriculture"], r: 0,
      e: "L'invitée dit : « une part comparable à celle de l'aviation civile »." },
    { type: "qcm", question: "Quel geste simple conseille-t-elle ?", choix: ["Regarder ses vidéos en haute définition", "Changer de téléphone plus souvent qu'avant", "Accepter une image un peu moins nette"], r: 2,
      e: "L'invitée conseille de « baisser la résolution en streaming »." },
    { type: "qcm", question: "Selon elle, quel est l'enjeu le plus important ?", choix: ["La production du matériel", "Le prix de l'électricité à la maison", "La vitesse de la connexion Internet"], r: 0,
      e: "L'invitée dit : « l'enjeu majeur réside dans la fabrication des appareils »." },
    { type: "qcm", question: "Pourquoi changer souvent de smartphone pose-t-il problème ?", choix: ["Cela coûte beaucoup trop cher aux familles", "Les anciens modèles deviennent dangereux", "On doit puiser dans des ressources limitées"], r: 2,
      e: "L'invitée parle d'« un désastre écologique à cause de l'extraction des métaux rares »." },
    { type: "qcm", question: "Que doivent faire les entreprises ?", choix: ["Interdire les téléphones pendant le travail", "Acheter du matériel reconditionné", "Fermer tous leurs sites internet"], r: 1,
      e: "L'invitée dit qu'il faut « généraliser l'achat de matériel reconditionné plutôt que neuf »." }
  ]
};
