// Production orale A2 (entraînement), jeu de rôle 3. Textes fournis par le propriétaire, recopiés par script, avec les corrections validées par lui.
// Écrits par l'IA : à faire relire par un professeur de français. Traductions (anglais, chinois, vietnamien) écrites par l'IA : à faire relire.
// Phrases utiles et exemple : en français seulement, jamais dans le texte pour l'IA. Dans « modele », chaque \n est une nouvelle ligne.
// « roleIA » et « infosIA » : seulement dans le texte pour l'IA (data/entrainement/a2/prompt_parler.js), pas affichés sur la page.
window.SERIE = {
  rubrique: { fr: "Production orale", en: "Speaking", zh: "口语表达", vi: "Nói" },
  titre: "Prendre rendez-vous chez le médecin",
  consigne: { fr: "Lisez la situation et votre rôle, puis préparez vos questions. Jouez ensuite la scène à voix haute, avec une IA ou une autre personne, pendant trois à quatre minutes.", en: "Read the situation and your role, then prepare your questions. Next, act out the scene aloud with an AI or another person for three to four minutes.", zh: "阅读情景和你的角色，然后准备问题。接着和人工智能或另一个人大声演练，时间为三到四分钟。", vi: "Đọc tình huống và vai của bạn, rồi chuẩn bị câu hỏi. Sau đó, đóng vai thành tiếng với AI hoặc một người khác trong ba đến bốn phút." },
  parole: {
    exercice: "jeu",
    situation: { fr: "Vous ne vous sentez pas bien. Vous téléphonez à un cabinet médical pour demander un rendez-vous. Vous expliquez simplement votre problème et choisissez un horaire.", en: "You don't feel well. You phone a medical practice to ask for an appointment. You explain your problem simply and choose a time.", zh: "你感觉不舒服。你打电话给诊所预约。你简单地说明你的问题，并选择一个时间。", vi: "Bạn cảm thấy không khỏe. Bạn gọi điện đến phòng khám để xin một cuộc hẹn. Bạn giải thích đơn giản vấn đề của mình và chọn giờ hẹn." },
    role: { fr: "Vous êtes un patient ou une patiente.", en: "You are a patient.", zh: "你是一位病人。", vi: "Bạn là một bệnh nhân." },
    note: { fr: "Inventez un problème de santé simple. Ne donnez pas de vraies informations sur votre santé à une IA.", en: "Make up a simple health problem. Do not give an AI any real information about your health.", zh: "请编一个简单的健康问题。不要把你真实的健康信息告诉人工智能。", vi: "Hãy tự nghĩ ra một vấn đề sức khỏe đơn giản. Đừng cung cấp cho AI thông tin thật về sức khỏe của bạn." },
    aFaire: [
      { fr: "Expliquer pourquoi vous souhaitez consulter un médecin.", en: "Explain why you want to see a doctor.", zh: "说明你为什么想看医生。", vi: "Giải thích vì sao bạn muốn khám bác sĩ." },
      { fr: "Demander les disponibilités pour un rendez-vous.", en: "Ask what appointment times are available.", zh: "询问可以预约的时间。", vi: "Hỏi những giờ hẹn còn trống." },
      { fr: "Choisir un horaire et demander les informations nécessaires.", en: "Choose a time and ask for the information you need.", zh: "选择一个时间并询问需要的信息。", vi: "Chọn giờ hẹn và hỏi những thông tin cần thiết." }
    ],
    obtenir: { fr: "Un rendez-vous avec le médecin, à une date et à une heure précises, ainsi que l'adresse et le prix de la consultation.", en: "An appointment with the doctor, on a precise date and at a precise time, as well as the address and the price of the consultation.", zh: "一个日期和时间明确的医生预约，以及诊所地址和诊费。", vi: "Một cuộc hẹn với bác sĩ, có ngày và giờ cụ thể, cùng với địa chỉ và giá khám." },
    roleIA: "Vous êtes la personne qui travaille à l'accueil du cabinet médical. Vous proposez des rendez-vous et donnez les informations pratiques.",
    infosIA: "Disponibilités :\n- Mardi à neuf heures.\n- Mardi à quinze heures trente.\n- Mercredi à dix heures.\n- Jeudi à onze heures trente.\n- Vendredi à seize heures.\nInformations pratiques :\n- Le cabinet est ouvert du lundi au vendredi.\n- Le cabinet se trouve au douze, rue des Jardins.\n- La consultation coûte vingt-cinq euros.\n- Il faut apporter sa carte d'identité.\n- Il est préférable d'arriver dix minutes avant le rendez-vous.",
    phrases: [
      "Bonjour, je voudrais prendre rendez-vous.",
      "Je ne me sens pas très bien.",
      "J'ai mal à la tête depuis hier.",
      "Est-ce que vous avez une place mercredi ?",
      "À quelle adresse se trouve le cabinet ?"
    ],
    modele: "Élève : Bonjour, je voudrais prendre rendez-vous avec un médecin.\nIA : Bonjour. Bien sûr. Quel est votre problème ?\nÉlève : J'ai mal à la gorge et j'ai de la fièvre.\nIA : Je comprends. Nous avons une place mercredi à dix heures.\nÉlève : Oui, cela me convient. Combien coûte la consultation ?\nIA : Elle coûte vingt-cinq euros.\nÉlève : Très bien. Quelle est votre adresse ?\nIA : Nous sommes au douze, rue des Jardins. N'oubliez pas votre carte d'identité.\nÉlève : Merci. À mercredi !",
    duree: 240,
    points: [
      { fr: "J'ai expliqué pourquoi je voulais consulter.", en: "I explained why I wanted to see a doctor.", zh: "我说明了为什么想看医生。", vi: "Tôi đã giải thích vì sao tôi muốn đi khám." },
      { fr: "J'ai demandé les disponibilités.", en: "I asked what times were available.", zh: "我询问了可以预约的时间。", vi: "Tôi đã hỏi những giờ còn trống." },
      { fr: "J'ai choisi une date et une heure.", en: "I chose a date and a time.", zh: "我选择了日期和时间。", vi: "Tôi đã chọn ngày và giờ." },
      { fr: "J'ai demandé le prix et l'adresse.", en: "I asked for the price and the address.", zh: "我询问了价格和地址。", vi: "Tôi đã hỏi giá và địa chỉ." }
    ]
  }
};
