// Production orale A2 (entraînement), jeu de rôle 2. Textes fournis par le propriétaire, recopiés par script, avec les corrections validées par lui.
// Écrits par l'IA : à faire relire par un professeur de français. Traductions (anglais, chinois, vietnamien) écrites par l'IA : à faire relire.
// Phrases utiles et exemple : en français seulement, jamais dans le texte pour l'IA. Dans « modele », chaque \n est une nouvelle ligne.
// « roleIA » et « infosIA » : seulement dans le texte pour l'IA (data/entrainement/a2/prompt_parler.js), pas affichés sur la page.
window.SERIE = {
  rubrique: { fr: "Production orale", en: "Speaking", zh: "口语表达", vi: "Nói" },
  titre: "À la gare",
  consigne: { fr: "Lisez la situation et votre rôle, puis préparez vos questions. Jouez ensuite la scène à voix haute, avec une IA ou une autre personne, pendant trois à quatre minutes.", en: "Read the situation and your role, then prepare your questions. Next, act out the scene aloud with an AI or another person for three to four minutes.", zh: "阅读情景和你的角色，然后准备问题。接着和人工智能或另一个人大声演练，时间为三到四分钟。", vi: "Đọc tình huống và vai của bạn, rồi chuẩn bị câu hỏi. Sau đó, đóng vai thành tiếng với AI hoặc một người khác trong ba đến bốn phút." },
  parole: {
    exercice: "jeu",
    situation: { fr: "Vous êtes à la gare. Vous voulez acheter un billet pour aller à Valmont. Vous demandez les horaires et les prix.", en: "You are at the train station. You want to buy a ticket to Valmont. You ask about the times and prices.", zh: "你在火车站。你想买一张去 Valmont 的车票。你询问时刻和票价。", vi: "Bạn đang ở nhà ga. Bạn muốn mua vé đi Valmont. Bạn hỏi giờ tàu và giá vé." },
    role: { fr: "Vous êtes un voyageur ou une voyageuse.", en: "You are a traveller.", zh: "你是一位旅客。", vi: "Bạn là một hành khách." },
    aFaire: [
      { fr: "Demander un billet pour une destination.", en: "Ask for a ticket to a destination.", zh: "购买去某个目的地的车票。", vi: "Hỏi mua vé đến một điểm đến." },
      { fr: "Demander les horaires et la durée du trajet.", en: "Ask about the times and the length of the journey.", zh: "询问时刻和路程所需时间。", vi: "Hỏi giờ tàu và thời gian đi." },
      { fr: "Choisir un départ et acheter votre billet.", en: "Choose a departure and buy your ticket.", zh: "选择一个班次并买票。", vi: "Chọn một chuyến và mua vé." }
    ],
    obtenir: { fr: "Un billet pour la bonne destination, à l'heure qui vous convient, avec le prix et la durée du voyage.", en: "A ticket to the right destination, at a time that suits you, with the price and the length of the journey.", zh: "一张目的地正确、时间适合你的车票，并知道票价和路程所需时间。", vi: "Một vé đến đúng điểm đến, vào giờ phù hợp với bạn, cùng với giá vé và thời gian đi." },
    roleIA: "Vous êtes un employé ou une employée au guichet. Vous donnez les informations sur les trains et les billets.",
    infosIA: "Destination : Valmont.\nHoraires des trains :\n- Départ à huit heures quinze, arrivée à neuf heures.\n- Départ à dix heures trente, arrivée à onze heures quinze.\n- Départ à quatorze heures, arrivée à quatorze heures quarante-cinq.\n- Départ à dix-huit heures, arrivée à dix-huit heures quarante-cinq.\nPrix :\n- Billet simple : douze euros.\n- Billet aller-retour : vingt euros.\n- Tarif réduit pour les jeunes : neuf euros pour un billet simple et seize euros pour un aller-retour.\nInformations supplémentaires :\n- Les billets sont valables uniquement pour le jour choisi.\n- Il faut présenter le billet avant de monter dans le train.",
    phrases: [
      "Bonjour, je voudrais un billet pour...",
      "À quelle heure part le prochain train ?",
      "Combien de temps dure le voyage ?",
      "Est-ce qu'il existe un tarif réduit ?",
      "Je voudrais un aller-retour, s'il vous plaît."
    ],
    modele: "Élève : Bonjour, je voudrais un billet pour Valmont.\nIA : Bonjour ! Pour quel jour ?\nÉlève : Pour aujourd'hui, s'il vous plaît.\nIA : Nous avons un train à dix heures trente. Il arrive à onze heures quinze.\nÉlève : Combien de temps dure le voyage ?\nIA : Quarante-cinq minutes.\nÉlève : Combien coûte le billet ?\nIA : Le billet simple coûte douze euros. Pour les jeunes, il coûte neuf euros.\nÉlève : J'ai droit au tarif jeune. Je voudrais un aller-retour.\nIA : Très bien, cela fait seize euros.\nÉlève : Merci. Je prends ce billet.",
    duree: 240,
    points: [
      { fr: "J'ai demandé un billet pour une destination.", en: "I asked for a ticket to a destination.", zh: "我要了一张去某个目的地的车票。", vi: "Tôi đã hỏi mua vé đến một điểm đến." },
      { fr: "J'ai demandé les horaires et la durée du trajet.", en: "I asked about the times and the length of the journey.", zh: "我询问了时刻和路程所需时间。", vi: "Tôi đã hỏi giờ tàu và thời gian đi." },
      { fr: "J'ai choisi un tarif et un horaire.", en: "I chose a fare and a time.", zh: "我选择了票价类型和时间。", vi: "Tôi đã chọn loại vé và giờ đi." },
      { fr: "J'ai vérifié le prix de mon billet.", en: "I checked the price of my ticket.", zh: "我确认了车票的价格。", vi: "Tôi đã kiểm tra giá vé của mình." }
    ]
  }
};
