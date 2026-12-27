// Compréhension orale B2, série 2 : audio « Le retour du train de nuit » du propriétaire (b2_entr_oral_train_de_nuit.mp3).
// Texte de l'audio : celui donné par le propriétaire, recopié par script, tel quel.
// Questions, choix et explications écrits par l'IA d'après les PDF du propriétaire (citations vérifiées par script) : à relire.
// Consigne reprise du B1 (« le document » au lieu de « le dialogue ») ; traductions par l'IA, à faire relire.
// Bonnes réponses des questions 1, 4 et 5 reformulées (validées par le propriétaire) : elles ne recopient plus l'audio. À faire relire.
window.SERIE = {
  rubrique: {"fr": "Compréhension orale", "en": "Listening", "zh": "听力理解", "vi": "Nghe hiểu"},
  titre: "Le retour du train de nuit",
  consigne: {"fr": "Écoutez le document, puis répondez. Vous pouvez réécouter autant de fois que vous voulez.", "en": "Listen to the recording, then answer. You can listen again as many times as you like.", "zh": "听这段录音，然后回答。你可以随意重复收听。", "vi": "Nghe đoạn ghi âm, sau đó trả lời. Bạn có thể nghe lại bao nhiêu lần tùy thích."},
  audio: { titre: "Chronique", fichier: "b2_entr_oral_train_de_nuit.mp3", script: [
    "Longtemps jugés ringards et déficitaires, les trains de nuit avaient été massivement abandonnés au début des années 2000 face à la concurrence féroce des compagnies aériennes à bas prix et au développement des TGV. Pourtant, depuis quelques années, ils opèrent un retour spectaculaire sur le continent européen. Portée par l'urgence climatique et le souhait de nombreux citoyens de réduire leur empreinte carbone en évitant l'avion sur les distances moyennes, cette renaissance a d'abord été impulsée par les chemins de fer autrichiens, avant d'être suivie par la France, l'Allemagne ou la Belgique. Au-delà de l'aspect écologique, le train de nuit séduit par son côté pratique : on s'endort en centre-ville à Paris ou Bruxelles et on se réveille au cœur de Vienne ou de Berlin, économisant ainsi une nuit d'hôtel. Les compagnies investissent désormais dans des rames modernes avec des cabines individuelles plus confortables. Néanmoins, le secteur se heurte encore à une pénurie de wagons adaptés et à des tarifs parfois supérieurs à ceux des vols low-cost." ] },
  items: [
    { type: "qcm", question: "Pourquoi les trains de nuit avaient-ils été abandonnés ?", choix: ["Parce que l'avion et le TGV attiraient leurs clients", "Parce que les voyageurs y dormaient vraiment très mal", "Parce que la plupart des gares fermaient la nuit"], r: 0,
      e: "Le chroniqueur dit qu'ils ont été abandonnés « face à la concurrence féroce des compagnies aériennes à bas prix »." },
    { type: "qcm", question: "Pourquoi reviennent-ils aujourd'hui ?", choix: ["Les billets d'avion sont devenus beaucoup plus chers", "Beaucoup de voyageurs veulent éviter l'avion pour le climat", "Les grandes villes ont interdit les voitures"], r: 1,
      e: "Le chroniqueur parle du « souhait de nombreux citoyens de réduire leur empreinte carbone en évitant l'avion »." },
    { type: "qcm", question: "Quel pays a lancé ce renouveau ?", choix: ["La France", "La Belgique", "L'Autriche"], r: 2,
      e: "Le renouveau a été « impulsée par les chemins de fer autrichiens »." },
    { type: "qcm", question: "Quel avantage pratique le chroniqueur cite-t-il ?", choix: ["On arrive directement à l'aéroport", "On peut travailler dans un vrai bureau", "On n'a pas à payer de chambre"], r: 2,
      e: "Le chroniqueur dit : « économisant ainsi une nuit d'hôtel »." },
    { type: "qcm", question: "Comment sont les nouveaux trains ?", choix: ["Plus agréables, avec de petits espaces privés", "Plus bruyants et moins confortables qu'autrefois", "Sans lits ni cabines, avec seulement des sièges"], r: 0,
      e: "Le chroniqueur parle de « cabines individuelles plus confortables »." },
    { type: "qcm", question: "Quel problème reste-t-il ?", choix: ["Les trains roulent beaucoup trop vite", "Il manque des wagons adaptés", "Personne ne veut plus voyager la nuit"], r: 1,
      e: "Le chroniqueur parle d'« une pénurie de wagons adaptés »." }
  ]
};
