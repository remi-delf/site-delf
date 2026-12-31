// « Écouter et lire » (A2) : texte du propriétaire, découpé en phrases par script (mots recopiés tels quels).
// Audio du propriétaire : audio/entrainement/a2_lire_gare.mp3 (64 kbit/s, mono).
// Défilement : calculé sur la durée de l'audio, selon la longueur de chaque phrase.
// Pour caler une phrase plus précisément, ajouter un repère de temps en secondes : { t: "…", debut: 6.5 }.
// Traduction de la consigne : par l'IA, à faire relire.
window.SERIE = {
  rubrique: { fr: "Écouter et lire", en: "Listen and read", zh: "边听边读", vi: "Nghe và đọc" },
  titre: "Une annonce à la gare",
  consigne: { fr: "Écoutez d'abord sans le texte. Ensuite, écoutez avec le texte : la phrase que vous entendez est en gras.",
    en: "First listen without the text. Then listen with the text: the sentence you hear is in bold.",
    zh: "先不看文字听一遍。然后看着文字再听：你听到的句子会以粗体显示。",
    vi: "Trước tiên, hãy nghe mà không xem lời. Sau đó, nghe và xem lời: câu bạn đang nghe được in đậm." },
  lecture: { fichier: "a2_lire_gare.mp3",
    phrases: [
      { t: "Mesdames et messieurs, bonjour.", debut: 0 },
      { t: "Le train pour Lyon, prévu à quatorze heures trente, a vingt minutes de retard.", debut: 2.02 },
      { t: "Il partira à quatorze heures cinquante, de la voie numéro quatre.", debut: 6.5 },
      { t: "Attention : la voie a changé.", debut: 10.28 },
      { t: "Les voyageurs doivent aller au bout du quai, puis descendre l'escalier.", debut: 12.72 },
      { t: "Pour acheter un billet, le guichet est ouvert jusqu'à quinze heures.", debut: 16.37 },
      { t: "Vous pouvez aussi utiliser les machines près de l'entrée.", debut: 19.8 },
      { t: "Nous vous remercions de votre patience et nous vous souhaitons un bon voyage.", debut: 22.89 }
    ] }
};
