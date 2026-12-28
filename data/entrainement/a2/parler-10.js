// Production orale A2 (entraînement), jeu de rôle 5. Textes fournis par le propriétaire, recopiés par script, avec les corrections validées par lui.
// Écrits par l'IA : à faire relire par un professeur de français. Traductions (anglais, chinois, vietnamien) écrites par l'IA : à faire relire.
// Phrases utiles et exemple : en français seulement, jamais dans le texte pour l'IA. Dans « modele », chaque \n est une nouvelle ligne.
// « roleIA » et « infosIA » : seulement dans le texte pour l'IA (data/entrainement/a2/prompt_parler.js), pas affichés sur la page.
window.SERIE = {
  rubrique: { fr: "Production orale", en: "Speaking", zh: "口语表达", vi: "Nói" },
  titre: "S'inscrire à un cours de sport",
  consigne: { fr: "Lisez la situation et votre rôle, puis préparez vos questions. Jouez ensuite la scène à voix haute, avec une IA ou une autre personne, pendant trois à quatre minutes.", en: "Read the situation and your role, then prepare your questions. Next, act out the scene aloud with an AI or another person for three to four minutes.", zh: "阅读情景和你的角色，然后准备问题。接着和人工智能或另一个人大声演练，时间为三到四分钟。", vi: "Đọc tình huống và vai của bạn, rồi chuẩn bị câu hỏi. Sau đó, đóng vai thành tiếng với AI hoặc một người khác trong ba đến bốn phút." },
  parole: {
    exercice: "jeu",
    situation: { fr: "Vous souhaitez faire du sport près de chez vous. Vous allez dans un centre sportif pour demander des informations et vous inscrire à une activité.", en: "You would like to do sport near your home. You go to a sports centre to ask for information and sign up for an activity.", zh: "你想在家附近做运动。你去体育中心询问信息并报名参加一项活动。", vi: "Bạn muốn chơi thể thao gần nhà. Bạn đến một trung tâm thể thao để hỏi thông tin và đăng ký một hoạt động." },
    role: { fr: "Vous êtes une personne qui souhaite commencer une activité sportive.", en: "You are a person who would like to start a sports activity.", zh: "你是一位想开始做运动的人。", vi: "Bạn là người muốn bắt đầu một hoạt động thể thao." },
    aFaire: [
      { fr: "Demander quelles activités sont proposées.", en: "Ask which activities are offered.", zh: "询问有哪些活动。", vi: "Hỏi xem có những hoạt động nào." },
      { fr: "Demander les horaires et les prix.", en: "Ask about the times and prices.", zh: "询问时间和价格。", vi: "Hỏi giờ học và giá." },
      { fr: "Choisir une activité et vous inscrire à un cours.", en: "Choose an activity and sign up for a class.", zh: "选择一项活动并报名上课。", vi: "Chọn một hoạt động và đăng ký một lớp." }
    ],
    obtenir: { fr: "Le nom d'une activité, son horaire, son prix et la confirmation de votre inscription.", en: "The name of an activity, its time, its price and confirmation that you are signed up.", zh: "一项活动的名称、时间、价格，以及报名确认。", vi: "Tên một hoạt động, giờ học, giá và xác nhận đăng ký của bạn." },
    roleIA: "Vous êtes un employé ou une employée de l'accueil du centre sportif. Vous présentez les activités, les horaires et les prix.",
    infosIA: "Activités et horaires :\n- Yoga : lundi et mercredi à dix-huit heures.\n- Natation : mardi et jeudi à dix-neuf heures.\n- Danse : mercredi à dix-sept heures trente.\n- Musculation : du lundi au vendredi, de huit heures à vingt heures.\nPrix :\n- Yoga : trente euros par mois.\n- Natation : trente-cinq euros par mois.\n- Danse : vingt-cinq euros par mois.\n- Musculation : quarante euros par mois.\nInformations supplémentaires :\n- Une séance d'essai est possible.\n- La séance d'essai coûte cinq euros.\n- L'inscription est gratuite.\n- Il faut apporter une tenue de sport et une bouteille d'eau.\n- Les cours commencent la semaine prochaine.",
    phrases: [
      "Bonjour, je voudrais avoir des informations sur vos activités.",
      "Quels cours proposez-vous ?",
      "Quels jours ont lieu les cours ?",
      "Combien coûte l'inscription ?",
      "Je voudrais essayer le cours de..."
    ],
    modele: "Élève : Bonjour, je voudrais commencer une activité sportive.\nIA : Bonjour ! Quel type de sport vous intéresse ?\nÉlève : J'aime bien la danse. Est-ce que vous proposez des cours ?\nIA : Oui, le mercredi à dix-sept heures trente.\nÉlève : Combien coûte le cours ?\nIA : Vingt-cinq euros par mois.\nÉlève : Est-ce que je peux essayer avant de m'inscrire ?\nIA : Oui, une séance d'essai coûte cinq euros.\nÉlève : Très bien. Je voudrais essayer mercredi prochain.\nIA : Parfait. Je vous inscris pour la séance d'essai.",
    duree: 240,
    points: [
      { fr: "J'ai demandé quelles activités étaient proposées.", en: "I asked which activities were offered.", zh: "我询问了有哪些活动。", vi: "Tôi đã hỏi xem có những hoạt động nào." },
      { fr: "J'ai demandé les jours et les heures des cours.", en: "I asked about the days and times of the classes.", zh: "我询问了上课的日期和时间。", vi: "Tôi đã hỏi ngày và giờ của các lớp." },
      { fr: "J'ai demandé les prix.", en: "I asked about the prices.", zh: "我询问了价格。", vi: "Tôi đã hỏi giá." },
      { fr: "J'ai choisi une activité et demandé mon inscription.", en: "I chose an activity and asked to sign up.", zh: "我选择了一项活动并要求报名。", vi: "Tôi đã chọn một hoạt động và xin đăng ký." }
    ]
  }
};
