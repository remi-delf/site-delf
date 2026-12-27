// Compréhension orale B2, série 5 : audio « Le covoiturage du quotidien » du propriétaire (b2_entr_oral_covoiturage.mp3).
// Texte de l'audio : celui donné par le propriétaire, recopié par script, tel quel.
// Questions, choix et explications écrits par l'IA d'après les PDF du propriétaire (citations vérifiées par script) : à relire.
// Consigne reprise du B1 (« le document » au lieu de « le dialogue ») ; traductions par l'IA, à faire relire.
// Bonnes réponses des questions 2, 4, 5 et 6 reformulées (validées par le propriétaire) : elles ne recopient plus l'audio. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
  titre: "Le covoiturage du quotidien",
  consigne: {"fr": "Écoutez le document, puis répondez. Vous pouvez réécouter autant de fois que vous voulez.", "en": "Listen to the recording, then answer. You can listen again as many times as you like.", "zh": "听这段录音，然后回答。你可以随意重复收听。", "vi": "Nghe đoạn ghi âm, sau đó trả lời. Bạn có thể nghe lại bao nhiêu lần tùy thích."},
  audio: { titre: "Chronique", fichier: "b2_entr_oral_covoiturage.mp3", script: [
    "Si le covoiturage pour partir en week-end ou en vacances est entré dans les mœurs depuis quinze ans, le covoiturage domicile-travail sur des trajets de moins de trente kilomètres connaît aujourd'hui un véritable boom. Pour réduire les embouteillages aux heures de pointe, de nombreuses régions subventionnent désormais les trajets : le passager ne paie presque rien, tandis que le conducteur reçoit une indemnité de deux à trois euros par trajet. Certaines métropoles ont même créé des voies réservées sur les autoroutes et des parkings relais gratuits. Pourtant, beaucoup d'automobilistes hésitent encore à franchir le pas, principalement par peur de perdre leur autonomie : « Et si je finis ma réunion plus tard que prévu ? » Pour lever cette inquiétude, les plateformes intègrent désormais une « garantie retour » : si le conducteur annule au dernier moment, l'application finance un taxi ou un billet de train pour ramener le passager chez lui." ] },
  items: [
    { type: "qcm", question: "De quel covoiturage parle le chroniqueur ?", choix: ["Celui pour partir en week-end ou en vacances", "Celui entre le domicile et le travail", "Celui pour voyager d'un pays à un autre"], r: 1,
      e: "Le chroniqueur parle du « covoiturage domicile-travail »." },
    { type: "qcm", question: "Pourquoi les régions encouragent-elles ce covoiturage ?", choix: ["Pour diminuer les bouchons", "Pour vendre des voitures", "Pour remplacer les trains régionaux"], r: 0,
      e: "Le chroniqueur dit : « Pour réduire les embouteillages aux heures de pointe »." },
    { type: "qcm", question: "Comment les régions aident-elles ?", choix: ["Elles offrent des voitures neuves", "Elles interdisent de rouler seul en voiture", "Elles financent une partie des trajets"], r: 2,
      e: "Le chroniqueur dit : « de nombreuses régions subventionnent désormais les trajets »." },
    { type: "qcm", question: "Qu'ont créé certaines métropoles ?", choix: ["Des péages plus chers pour les voitures seules", "Des voies spéciales et du stationnement gratuit", "Des lignes de bus qui circulent toute la nuit"], r: 1,
      e: "Le chroniqueur cite « des voies réservées sur les autoroutes et des parkings relais gratuits »." },
    { type: "qcm", question: "Pourquoi beaucoup d'automobilistes hésitent-ils encore ?", choix: ["Les applications de covoiturage coûtent cher", "Ils craignent d'être moins libres", "Ils trouvent les voitures des autres peu sûres"], r: 1,
      e: "Le chroniqueur dit : « principalement par peur de perdre leur autonomie »." },
    { type: "qcm", question: "Que propose la « garantie retour » ?", choix: ["Un autre moyen de rentrer, payé par le service", "Le remboursement de l'essence du conducteur", "Une voiture de location pour toute la semaine"], r: 0,
      e: "Le chroniqueur dit : « l'application finance un taxi ou un billet de train pour ramener le passager chez lui »." }
  ]
};
