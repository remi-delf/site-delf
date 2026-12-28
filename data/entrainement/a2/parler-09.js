// Production orale A2 (entraînement), jeu de rôle 4. Textes fournis par le propriétaire, recopiés par script, avec les corrections validées par lui.
// Écrits par l'IA : à faire relire par un professeur de français. Traductions (anglais, chinois, vietnamien) écrites par l'IA : à faire relire.
// Phrases utiles et exemple : en français seulement, jamais dans le texte pour l'IA. Dans « modele », chaque \n est une nouvelle ligne.
// « roleIA » et « infosIA » : seulement dans le texte pour l'IA (data/entrainement/a2/prompt_parler.js), pas affichés sur la page.
window.SERIE = {
  rubrique: { fr: "Production orale", en: "Speaking", zh: "口语表达", vi: "Nói" },
  titre: "Chercher un logement",
  consigne: { fr: "Lisez la situation et votre rôle, puis préparez vos questions. Jouez ensuite la scène à voix haute, avec une IA ou une autre personne, pendant trois à quatre minutes.", en: "Read the situation and your role, then prepare your questions. Next, act out the scene aloud with an AI or another person for three to four minutes.", zh: "阅读情景和你的角色，然后准备问题。接着和人工智能或另一个人大声演练，时间为三到四分钟。", vi: "Đọc tình huống và vai của bạn, rồi chuẩn bị câu hỏi. Sau đó, đóng vai thành tiếng với AI hoặc một người khác trong ba đến bốn phút." },
  parole: {
    exercice: "jeu",
    situation: { fr: "Vous êtes étudiant(e) ou vous travaillez. Vous cherchez une chambre à louer. Vous téléphonez à une personne qui propose un logement. Vous voulez connaître les conditions de location.", en: "You are a student or you work. You are looking for a room to rent. You phone a person who is offering accommodation. You want to know the rental conditions.", zh: "你是学生，或者你有工作。你在找一间出租的房间。你打电话给一位出租住房的人。你想了解租房条件。", vi: "Bạn là sinh viên hoặc bạn đi làm. Bạn đang tìm một phòng để thuê. Bạn gọi điện cho một người có chỗ ở cho thuê. Bạn muốn biết các điều kiện thuê." },
    role: { fr: "Vous êtes une personne qui cherche une chambre.", en: "You are a person looking for a room.", zh: "你是一位找房间的人。", vi: "Bạn là người đang tìm phòng." },
    aFaire: [
      { fr: "Demander des informations sur la chambre et les équipements.", en: "Ask for information about the room and the equipment.", zh: "询问房间和设备的信息。", vi: "Hỏi thông tin về căn phòng và trang thiết bị." },
      { fr: "Demander le prix et les charges.", en: "Ask about the price and the extra charges.", zh: "询问租金和附加费用。", vi: "Hỏi giá thuê và các khoản phụ phí." },
      { fr: "Demander si une visite est possible et choisir un rendez-vous.", en: "Ask if a visit is possible and choose an appointment.", zh: "询问是否可以看房，并选择一个时间。", vi: "Hỏi xem có thể đến xem phòng không và chọn một cuộc hẹn." }
    ],
    obtenir: { fr: "Le prix total, les équipements disponibles, les conditions principales et une date de visite.", en: "The total price, the equipment available, the main conditions and a date for the visit.", zh: "总价、可用的设备、主要条件和看房日期。", vi: "Tổng giá tiền, các trang thiết bị có sẵn, những điều kiện chính và ngày đến xem phòng." },
    roleIA: "Vous êtes le propriétaire ou la propriétaire du logement. Vous présentez la chambre et répondez aux questions.",
    infosIA: "Logement :\n- Chambre meublée de quinze mètres carrés.\n- Lit, bureau, armoire et chaise.\n- Cuisine et salle de bains partagées.\n- Internet compris dans le prix.\n- Lave-linge disponible dans le logement.\nPrix :\n- Loyer : quatre cent vingt euros par mois.\n- Charges : cinquante euros par mois.\n- Dépôt de garantie : quatre cent vingt euros.\nDisponibilités pour une visite :\n- Mardi à dix-sept heures.\n- Mercredi à dix-huit heures.\n- Samedi à onze heures.\nConditions :\n- Le logement est disponible à partir du premier du mois prochain.\n- Il est interdit de fumer dans le logement.\n- Les animaux ne sont pas acceptés.",
    phrases: [
      "Bonjour, je vous appelle pour la chambre à louer.",
      "Est-ce que la chambre est meublée ?",
      "Les charges sont-elles comprises ?",
      "Est-ce que je peux visiter le logement ?",
      "Serait-il possible de venir samedi matin ?"
    ],
    modele: "Élève : Bonjour, je vous appelle pour la chambre à louer.\nIA : Bonjour ! Oui, elle est toujours disponible.\nÉlève : Est-ce qu'elle est meublée ?\nIA : Oui, il y a un lit, un bureau, une armoire et une chaise.\nÉlève : Combien coûte le loyer avec les charges ?\nIA : Le loyer est de quatre cent vingt euros et les charges sont de cinquante euros.\nÉlève : Est-ce que je peux visiter le logement samedi ?\nIA : Oui, vous pouvez venir à onze heures.\nÉlève : Très bien. Merci pour les informations. À samedi !",
    duree: 240,
    points: [
      { fr: "J'ai demandé des informations sur la chambre.", en: "I asked for information about the room.", zh: "我询问了房间的信息。", vi: "Tôi đã hỏi thông tin về căn phòng." },
      { fr: "J'ai demandé le prix et les charges.", en: "I asked about the price and the extra charges.", zh: "我询问了租金和附加费用。", vi: "Tôi đã hỏi giá thuê và các khoản phụ phí." },
      { fr: "J'ai posé des questions sur les conditions.", en: "I asked questions about the conditions.", zh: "我询问了租房条件。", vi: "Tôi đã đặt câu hỏi về các điều kiện." },
      { fr: "J'ai choisi une date pour visiter le logement.", en: "I chose a date to visit the accommodation.", zh: "我选择了看房的日期。", vi: "Tôi đã chọn ngày đến xem chỗ ở." }
    ]
  }
};
