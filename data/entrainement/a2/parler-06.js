// Production orale A2 (entraînement), jeu de rôle 1. Textes fournis par le propriétaire, recopiés par script, avec les corrections validées par lui.
// Écrits par l'IA : à faire relire par un professeur de français. Traductions (anglais, chinois, vietnamien) écrites par l'IA : à faire relire.
// Phrases utiles et exemple : en français seulement, jamais dans le texte pour l'IA. Dans « modele », chaque \n est une nouvelle ligne.
// « roleIA » et « infosIA » : seulement dans le texte pour l'IA (data/entrainement/a2/prompt_parler.js), pas affichés sur la page.
window.SERIE = {
  rubrique: { fr: "Production orale", en: "Speaking", zh: "口语表达", vi: "Nói" },
  titre: "Au restaurant",
  consigne: { fr: "Lisez la situation et votre rôle, puis préparez vos questions. Jouez ensuite la scène à voix haute, avec une IA ou une autre personne, pendant trois à quatre minutes.", en: "Read the situation and your role, then prepare your questions. Next, act out the scene aloud with an AI or another person for three to four minutes.", zh: "阅读情景和你的角色，然后准备问题。接着和人工智能或另一个人大声演练，时间为三到四分钟。", vi: "Đọc tình huống và vai của bạn, rồi chuẩn bị câu hỏi. Sau đó, đóng vai thành tiếng với AI hoặc một người khác trong ba đến bốn phút." },
  parole: {
    exercice: "jeu",
    situation: { fr: "Vous êtes dans un restaurant. Vous voulez dîner et choisir un repas. Vous demandez des informations au serveur avant de commander.", en: "You are in a restaurant. You want to have dinner and choose a meal. You ask the waiter for information before ordering.", zh: "你在一家餐馆。你想吃晚饭并选择餐点。点餐前，你向服务员询问信息。", vi: "Bạn đang ở nhà hàng. Bạn muốn ăn tối và chọn món. Bạn hỏi người phục vụ thông tin trước khi gọi món." },
    role: { fr: "Vous êtes le client ou la cliente.", en: "You are the customer.", zh: "你是顾客。", vi: "Bạn là khách hàng." },
    aFaire: [
      { fr: "Demander une table et consulter le menu.", en: "Ask for a table and look at the menu.", zh: "要一张桌子并看菜单。", vi: "Hỏi bàn và xem thực đơn." },
      { fr: "Poser des questions sur les plats et les boissons.", en: "Ask questions about the dishes and drinks.", zh: "询问菜品和饮料。", vi: "Đặt câu hỏi về món ăn và đồ uống." },
      { fr: "Commander votre repas et demander l'addition.", en: "Order your meal and ask for the bill.", zh: "点餐并要求结账。", vi: "Gọi món và xin tính tiền." }
    ],
    obtenir: { fr: "Une table, un repas qui vous convient et le prix total de votre commande.", en: "A table, a meal that suits you and the total price of your order.", zh: "一张桌子、一份适合你的餐点，以及点单的总价。", vi: "Một chiếc bàn, một bữa ăn phù hợp với bạn và tổng số tiền của đơn gọi món." },
    roleIA: "Vous êtes le serveur ou la serveuse. Vous présentez le menu et répondez aux questions du client.",
    infosIA: "Horaires :\n- Le restaurant ouvre du mardi au dimanche.\n- Le service du midi commence à midi et se termine à quatorze heures.\n- Le service du soir commence à dix-neuf heures et se termine à vingt-deux heures.\n- Le restaurant est fermé le lundi.\nMenu :\n- Soupe de légumes : six euros.\n- Salade de poulet : douze euros.\n- Poisson avec du riz : seize euros.\n- Pâtes à la tomate : onze euros.\n- Gâteau au chocolat : cinq euros.\n- Eau : deux euros.\n- Jus d'orange : trois euros.\nIngrédients :\n- Soupe de légumes : carottes, poireaux, oignons et pommes de terre.\n- Salade de poulet : poulet, salade verte, tomates et concombre.\n- Poisson avec du riz : poisson, riz, courgettes et citron.\n- Pâtes à la tomate : pâtes, tomates, oignons et huile d'olive.\n- Gâteau au chocolat : chocolat, œufs, farine, beurre et sucre.\nSeule la soupe contient des pommes de terre.",
    phrases: [
      "Bonjour, avez-vous une table pour une personne ?",
      "Est-ce que je peux voir le menu ?",
      "Qu'est-ce que vous conseillez ?",
      "Je voudrais prendre...",
      "L'addition, s'il vous plaît."
    ],
    modele: "Élève : Bonjour, avez-vous une table pour une personne ?\nIA : Bonjour ! Oui, bien sûr. Suivez-moi. Voici le menu.\nÉlève : Merci. Est-ce que le poisson est servi avec des légumes ?\nIA : Oui, il est servi avec du riz et des courgettes. Nous avons aussi une salade de poulet.\nÉlève : Très bien. Je vais prendre le poisson avec du riz et un jus d'orange.\nIA : Très bien. Vous désirez un dessert ?\nÉlève : Oui, un gâteau au chocolat, s'il vous plaît.\nIA : Bien sûr. Cela fait vingt-quatre euros.\nÉlève : Merci beaucoup.",
    duree: 240,
    points: [
      { fr: "J'ai demandé une table et le menu.", en: "I asked for a table and the menu.", zh: "我要了一张桌子和菜单。", vi: "Tôi đã hỏi bàn và thực đơn." },
      { fr: "J'ai posé des questions sur les plats.", en: "I asked questions about the dishes.", zh: "我询问了菜品。", vi: "Tôi đã đặt câu hỏi về các món ăn." },
      { fr: "J'ai commandé un repas et une boisson.", en: "I ordered a meal and a drink.", zh: "我点了一份餐和一杯饮料。", vi: "Tôi đã gọi một bữa ăn và một đồ uống." },
      { fr: "J'ai demandé ou compris le prix total.", en: "I asked for or understood the total price.", zh: "我询问了或听懂了总价。", vi: "Tôi đã hỏi hoặc hiểu tổng số tiền." }
    ]
  }
};
