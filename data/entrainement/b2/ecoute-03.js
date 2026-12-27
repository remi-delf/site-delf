// Compréhension orale B2, série 3 : audio « Le bénévolat de compétences » du propriétaire (b2_entr_oral_benevolat_competences.mp3).
// Texte de l'audio : celui donné par le propriétaire, recopié par script, tel quel.
// Questions, choix et explications écrits par l'IA d'après les PDF du propriétaire (citations vérifiées par script) : à relire.
// Consigne reprise du B1 (« le document » au lieu de « le dialogue ») ; traductions par l'IA, à faire relire.
// Bonnes réponses des questions 1, 3, 4 et 5 reformulées (validées par le propriétaire) : elles ne recopient plus l'audio. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
  titre: "Le bénévolat de compétences",
  consigne: {"fr": "Écoutez le document, puis répondez. Vous pouvez réécouter autant de fois que vous voulez.", "en": "Listen to the recording, then answer. You can listen again as many times as you like.", "zh": "听这段录音，然后回答。你可以随意重复收听。", "vi": "Nghe đoạn ghi âm, sau đó trả lời. Bạn có thể nghe lại bao nhiêu lần tùy thích."},
  audio: { titre: "Point de vue", fichier: "b2_entr_oral_benevolat_competences.mp3", script: [
    "De plus en plus de cadres et d'employés souhaitent donner du sens à leur métier. C'est là qu'intervient le bénévolat de compétences : au lieu de donner de l'argent ou de distribuer des repas, un professionnel met gratuitement son expertise, en comptabilité, en informatique, en communication ou en droit, au service d'une association qui n'a pas les moyens de s'offrir ces prestations. Pour le salarié, c'est une expérience très enrichissante qui renforce son sentiment d'utilité sociale et valorise ses talents dans un cadre solidaire. Cependant, ce dispositif peine encore à se généraliser car beaucoup de petites entreprises ignorent son existence ou craignent que cela désorganise le travail interne." ] },
  items: [
    { type: "qcm", question: "Que souhaitent de plus en plus de salariés ?", choix: ["Gagner beaucoup plus d'argent", "Faire un travail qui a du sens", "Changer d'entreprise"], r: 1,
      e: "L'intervenant dit qu'ils « souhaitent donner du sens à leur métier »." },
    { type: "qcm", question: "En quoi consiste le bénévolat de compétences ?", choix: ["Offrir gratuitement son savoir-faire à une association", "Donner chaque mois de l'argent à une association", "Distribuer des repas avec une association"], r: 0,
      e: "L'intervenant explique qu'« un professionnel met gratuitement son expertise » au service d'une association." },
    { type: "qcm", question: "Quelles associations en profitent ?", choix: ["Les associations les plus riches du pays", "Celles qui ne peuvent pas payer un expert", "Celles qui vendent des produits en magasin"], r: 1,
      e: "Il s'agit d'une association « qui n'a pas les moyens de s'offrir ces prestations »." },
    { type: "qcm", question: "Qu'apporte ce bénévolat au salarié ?", choix: ["Des jours de congé supplémentaires", "Une augmentation rapide de salaire", "L'impression de servir à quelque chose"], r: 2,
      e: "L'intervenant dit que cette expérience « renforce son sentiment d'utilité sociale »." },
    { type: "qcm", question: "Pourquoi ce dispositif se développe-t-il lentement ?", choix: ["Il reste mal connu de nombreuses petites sociétés", "Les associations refusent souvent de l'utiliser", "Il coûte beaucoup trop cher aux entreprises"], r: 0,
      e: "L'intervenant dit que « beaucoup de petites entreprises ignorent son existence »." },
    { type: "qcm", question: "Que craignent certaines entreprises ?", choix: ["Perdre une partie de leurs clients", "Un travail interne désorganisé", "Payer davantage d'impôts"], r: 1,
      e: "L'intervenant dit que certaines entreprises « craignent que cela désorganise le travail interne »." }
  ]
};
