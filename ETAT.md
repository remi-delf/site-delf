# État du projet — mis à jour le 24/12/2026

## En ligne (branche main)
### Accueil
- Deux rubriques : « Apprendre et s'entraîner » et « Préparer le DELF ».
- Niveaux disponibles dans « Préparer le DELF » : A1, A2, B1, B2. C1 et C2 : « bientôt » (bouton C1 grisé). Dans « Apprendre et s'entraîner » : A1, A2, B1, B2 et C1 (C1 : Vocabulaire, Conjugaison, Grammaire, Compréhension écrite, Compréhension orale, Écouter et lire, Orthographe et Production orale).
- Langues d'aide de l'accueil : français, anglais, chinois, vietnamien.

- Nouvelle apparence depuis le 23/12/2026 (style d'après le modèle Figma du propriétaire, sans ses textes ni ses chiffres) : couleurs et cartes dans css/style.css (commun à tout le site, examens blancs compris), barre du haut sur l'accueil et la page de l'entraînement, illustration images/accueil-livre-tour-eiffel.webp.
- 6 niveaux avec un bleu de plus en plus foncé (A1 #E6F0FF, A2 #C3D8FF, B1 #3B69C9, B2 #23468C, C1 #182F66, C2 #08112B), 3 colonnes et 2 lignes sur téléphone. Mode sombre : contour bleu clair #7AA2FF. Niveau vide : « Bientôt » (C1 et C2 dans « Préparer le DELF », C2 dans l'entraînement).

### Préparer le DELF (examens blancs)
| Niveau | Compréhension de l'oral | Compréhension des écrits | Production écrite | Production orale |
|---|---|---|---|---|
| A1 | 3 sujets (24 audios) | 3 sujets | 5 sujets | 5 sujets |
| A2 | 2 sujets | 9 sujets | 10 sujets | 10 sujets |
| B1 | 1 sujet (5 audios) | 1 sujet | 5 sujets | 5 sujets |
| B2 | 1 sujet (5 audios) | 5 sujets | 3 sujets | 5 sujets |

Les productions écrites et orales se corrigent avec une IA (bouton « Copier le prompt »).

Compréhension de l'oral A1 : 3 examens blancs (a1/comprehension-oral.html), scores dans
delf-progression « a1-oral ».

Production écrite A1 : 5 sujets d'examen blanc (a1/production-ecrite.html), en ligne depuis le 20/12/2026. 30 minutes, 2 exercices : une fiche de 10 cases (10 points, « Nom » déjà rempli) et un message de 40 mots minimum (15 points). Correction par IA (bouton « Copier le prompt », explications aussi dans la langue choisie, comme en A2). Note en 2 champs (exercice 1 sur 10, exercice 2 sur 15), total calculé par la page, enregistré dans delf-a1 partie « ecrite ». L'exemple de réponse et les éléments attendus s'affichent seulement après la note. Barème d'entraînement de l'exercice 2, non officiel, inspiré de la grille officielle. Les 4 épreuves A1 sont maintenant en examen blanc (compréhension de l'oral, compréhension des écrits, production écrite, production orale).

Compréhension de l'oral B1 : 1 examen blanc (b1/comprehension-oral.html), scores dans
delf-progression « b1-oral ».

Compréhension des écrits B1 : 1 examen blanc (b1/comprehension-ecrits.html), 25 questions, scores dans delf-progression « b1-ecrits ».

Compréhension de l'oral B2 : 1 examen blanc (b2/comprehension-oral.html), en ligne depuis le 20/12/2026. 3 exercices, 5 audios MP3 (audio/b2_oral01_…), 20 questions, 25 points (questions de 0,5 à 2,5 points). Deux écoutes aux exercices 1 et 2, une seule écoute par document à l'exercice 3. Temps d'attente estimés, non officiels (90 / 30 / 90 s, puis 45 / 60 s) : environ 24 minutes sur le site. Notes dans delf-b2 partie « oral ». Les 4 épreuves B2 sont maintenant en examen blanc.

Production écrite B2 : 3 examens blancs (b2/production-ecrite.html, sujets du PDF 1 « Production_Ecrite »), 1 heure, 250 mots minimum, notes dans delf-b2 partie « ecrite ». Barème et prompt d'entraînement, non officiels, reformulés d'après la grille officielle B2.

Production orale B2 : 5 examens blancs (b2/production-orale.html). Tirage de 2 sujets au hasard, le candidat en choisit 1. Minuteur de préparation de 30 minutes, puis minuteur du monologue de 7 minutes (étape 3, épreuve avec une IA). Note entière sur 25, enregistrée dans delf-b2 partie « orale ». Les modèles (problème, exposé, questions) s'affichent seulement après la note. Barème d'entraînement d'après la grille officielle B2 (non officiel) et prompt de correction par IA (bouton « Copier le prompt »).

### Apprendre et s'entraîner (entrainement/index.html, #a1, #a2, #b1, #b2 ou #c1 ; A2 par défaut)
Navigation depuis le 23/12/2026 : la page d'un niveau (#b1) montre seulement les 9 rubriques en cartes (icône grise, titre bleu, courte phrase). Un clic ouvre la liste des exercices de la rubrique (adresse #b1/grammaire, faite avec le titre français de la rubrique). La page d'un exercice garde son adresse ; son lien de retour mène à la liste de sa rubrique. Rubrique sans exercice : carte grise « Bientôt » (production orale A2, avec un lien vers « Préparer le DELF » ; écouter et lire C1 ; production écrite C1). Production orale A1 : carte active, avec le lien vers les examens blancs A1. Les 9 phrases et les icônes sont dans entrainement/index.html.

Correction depuis le 23/12/2026 : dans la compréhension écrite et orale, la phrase qui donne la réponse est surlignée en jaune après « Vérifier », et le bouton « Voir la phrase dans le texte » y mène (en oral, il ouvre aussi le texte de l'audio). Le surlignage s'efface à la question suivante. La phrase est trouvée grâce aux citations « … » de l'explication : il faut donc citer le texte exact dans les nouvelles explications. Sinon, indiquer la phrase dans l'exercice avec le champ « phrase » (27 questions, phrases validées par le propriétaire). Une question sans surlignage : le parapluie (A1, objets-02, question 4), car il n'est pas cité dans l'audio. Code dans js/entrainement/serie.js.

« Écouter et lire » depuis le 24/12/2026 : avec le texte affiché, un appui sur une phrase fait repartir l'audio au début de cette phrase (aussi au clavier). La barre de lecture reste visible en haut de l'écran. Une phrase d'aide est affichée dans un encadré bleu clair. Le début de chaque phrase est noté en secondes dans les 30 textes (champ « debut »), trouvé par script (silences de l'audio et voix de synthèse), pas vérifié à l'oreille pour toutes les phrases. Pour les 5 textes C1 : trouvé par script (silences de l'audio, vitesse de parole de chaque phrase ; méthode vérifiée sur les 25 autres textes : même valeur à 0,06 s près pour 298 phrases sur 322), pas vérifié à l'oreille pour toutes les phrases, sauf les passages testés par le propriétaire. Pour un nouveau texte : ajouter « debut » à chaque phrase ; sinon le site le calcule selon la longueur, moins précis. Code dans js/entrainement/serie.js.

| # | Rubrique | A1 | A2 | B1 | B2 | C1 |
|---|---|---|---|---|---|---|
| 1 | Compréhension écrite | 5 séries | 7 séries | 5 séries | 4 séries | 5 séries |
| 2 | Compréhension orale | 5 séries + 3 objets cités (audios) | 2 séries (audios) | 7 dialogues (audios) | 6 séries (audios) | 5 séries (audios) |
| 3 | Écouter et lire | 5 textes | 10 textes | 5 textes | 5 textes | 5 textes |
| 4 | Vocabulaire | 5 séries | 1 série | 5 séries | 5 séries | 5 séries |
| 5 | Grammaire | 5 séries | 1 série | 5 séries | 5 séries | 5 séries |
| 6 | Conjugaison | 5 séries | 1 série | 7 séries | 6 séries | 5 séries |
| 7 | Orthographe | 5 séries | 1 série | 5 séries | 5 séries | 5 séries |
| 8 | Production écrite | 5 sujets (bouton IA) | 1 sujet (bouton IA) | 5 sujets (bouton IA) | 3 séries | bientôt |
| 9 | Production orale | lien vers les examens blancs A1 | bientôt | 5 sujets (minuteur) | 6 sujets (minuteur) | 6 sujets (minuteur) |

B1 : les 9 rubriques sont ouvertes (plus de carte grise). Scores dans delf-entrainement (« b1-ecoute-01 », « b1-vocabulaire-01 », « b1-lecture-01 »…) ; brouillons de production écrite aussi (« b1-ecrire-01 »…). La production orale n'enregistre rien.

B1 Grammaire : négation, comparaison, pronoms compléments, pronoms relatifs, connecteurs logiques. B1 Conjugaison : 7 séries, dont grammaire-02 et grammaire-05 (déplacées de la grammaire ; noms de fichiers gardés pour garder les scores des élèves).

B2 : les 9 rubriques sont ouvertes (plus de carte grise) : « Compréhension écrite » (4 séries : lecture-01 à lecture-04, scores dans delf-entrainement « b2-lecture-01 »…), « Compréhension orale » (6 séries : ecoute-01 à ecoute-06, audios audio/entrainement/b2_entr_oral_…, scores dans delf-entrainement « b2-ecoute-01 »…), « Vocabulaire » (5 séries : vocabulaire-01 à vocabulaire-05, scores dans delf-entrainement « b2-vocabulaire-01 »…), « Grammaire » (5 séries : grammaire-01 à grammaire-05, scores dans delf-entrainement « b2-grammaire-01 »…), « Conjugaison » (6 séries : conjugaison-01 à conjugaison-06, scores dans delf-entrainement « b2-conjugaison-01 »…), « Orthographe » (5 séries : orthographe-01 à orthographe-05, scores dans delf-entrainement « b2-orthographe-01 »…), « Écouter et lire » (5 textes « série a », audios audio/entrainement/b2a_lire_…, pas de score) et « Production écrite » (3 séries : ecrire-01 à ecrire-03, sujets du PDF 2 « Production_Ecrite », bouton IA avec un prompt B2, brouillons dans delf-entrainement « b2-ecrire-01 »…), « Production orale » (6 sujets : parler-01 à parler-06, textes des 2 PDF « Production_Orale » ; document, problématique, pistes ; minuteur de 7 minutes, durée conseillée non officielle ; pas de prompt ni de barème ; n'enregistre rien).

C1 : le niveau est ouvert dans « Apprendre et s'entraîner » depuis le 21/12/2026, avec huit rubriques sur neuf, « Vocabulaire », « Conjugaison », « Grammaire », « Compréhension écrite », « Compréhension orale », « Écouter et lire », « Orthographe » et « Production orale ». « Vocabulaire » : 5 séries (vocabulaire-01 à vocabulaire-05), 30 QCM à 3 choix, scores dans delf-entrainement « c1-vocabulaire-01 »…. Textes du fichier du propriétaire « C1_lexique_FINAL.txt », recopiés par script (apostrophes mises en droites). Consigne « Trouvez le mot juste. », avec ses traductions anglais, chinois et vietnamien écrites par l'IA, à faire relire. « Conjugaison » : 5 séries (conjugaison-01 à conjugaison-05), 30 QCM à 3 choix, scores dans delf-entrainement « c1-conjugaison-01 »…. Textes du fichier du propriétaire « C1_conjugaison_FINAL_v2.txt », recopiés par script ; seules les 24 apostrophes ont été mises en droites, le verbe entre parenthèses reste en fin de phrase. Consigne « Conjuguez les verbes au bon temps. », reprise du B2, traductions par l'IA. « Grammaire » : 5 séries (grammaire-01 à grammaire-05), 30 QCM à 3 choix, scores dans delf-entrainement « c1-grammaire-01 »…. Textes du fichier du propriétaire « C1_grammaire_FINAL_v3.txt », recopiés par script ; seules les 34 apostrophes ont été mises en droites, le verbe entre parenthèses reste en fin de phrase (5 questions), le caractère « … » est gardé. Consigne « Choisissez ou écrivez la bonne forme. », reprise du B2, traductions par l'IA. « Compréhension écrite » : 5 séries (lecture-01 à lecture-05), chacune avec 1 texte de 430 à 470 mots et 4 questions (3 QCM à 3 choix et 1 vrai/faux, écrit comme un QCM à 2 choix « Vrai » / « Faux », comme au B2), scores dans delf-entrainement « c1-lecture-01 »…. Textes du fichier du propriétaire « C1_comprehension_ecrite_FINAL_v2.txt », recopiés par script ; seules les 163 apostrophes ont été mises en droites ; titre de la série en première ligne du texte, comme au B2 ; les 21 citations des explications ont été vérifiées dans le texte par script. Consigne « Lisez le texte, puis répondez aux questions. », reprise du B2, traductions par l'IA. Aucun changement du code du site. « Compréhension orale » : 5 séries (ecoute-01 à ecoute-05), chacune avec 1 audio et 4 questions (3 QCM à 3 choix et 1 vrai/faux, écrit comme un QCM à 2 choix « Vrai » / « Faux », comme au B2), scores dans delf-entrainement « c1-ecoute-01 »…. 5 audios MP3 (audio/entrainement/c1_entr_oral_…, 64 kbit/s, mono, 24 kHz, de 1 min 37 à 2 min 03, 4,44 Mo en tout), convertis depuis les WAV du propriétaire (pas de WAV dans le dépôt). Les 5 audios ont été générés par le propriétaire dans Google AI Studio : un bloc par réplique, avec 2 voix (Fola et Rami) pour les dialogues (séries 2, 3 et 4) ; écoutés par le propriétaire, voix conformes aux questions (femme ou homme). Textes du fichier du propriétaire « C1_comprehension_orale_FINAL.txt », recopiés par script (série 3, question 2 reformulée ensuite par le propriétaire) ; seules les 118 apostrophes ont été mises en droites ; texte de l'audio : une ligne par paragraphe, noms des personnes gardés ; les 22 citations des explications ont été vérifiées dans le texte par script. Consigne « Écoutez le document, puis répondez. Vous pouvez réécouter autant de fois que vous voulez. », reprise du B2, traductions par l'IA. Aucun changement du code du site. « Orthographe » : 5 séries (orthographe-01 à orthographe-05), 30 QCM à 3 choix, scores dans delf-entrainement « c1-orthographe-01 »…. Textes du fichier du propriétaire « C1_orthographe_FINAL.txt », recopiés par script ; seules les 55 apostrophes ont été mises en droites, les majuscules et les traits d'union sont gardés tels quels. Consigne « Choisissez la bonne orthographe. », reprise du B2, traductions par l'IA. « Production orale » : 6 sujets libres, sans score (parler-01 à parler-06), même format que le B2 : situation, document (145 à 155 mots), problématique, pistes dans un bloc fermé (« Arguments POUR : » et « Arguments CONTRE / Nuances : »), 15 phrases utiles, conseil « Durée conseillée : 10 minutes pour l'exposé. Préparez-vous environ 1 heure, puis présentez votre point de vue. Ensuite, si possible, débattez avec un partenaire. » (durées déclarées vérifiées par le propriétaire), minuteur de 10 minutes, 7 points d'auto-évaluation (la liste du B2, avec « J'ai défendu un point de vue personnel clair… » à la place de « J'ai donné des arguments… », et « J'ai répondu à une objection… » en plus). Textes du fichier du propriétaire « C1_production_orale_FINAL.txt », version 2 (3 corrections faites par le propriétaire), recopiés par script sans aucun changement (149 apostrophes droites et 16 « ... » gardés tels quels). Consigne reprise du B2, traductions par l'IA. N'enregistre rien (seulement « derniere », pour le bouton Reprendre). Aucun changement du code du site. « Écouter et lire » : 5 textes libres, sans score (lire-le-patrimoine-vivant-des-gestes, lire-ce-que-la-memoire-conserve, lire-traduire-sans-effacer-la-voix, lire-rehabiliter-le-temps-lent, lire-le-benevolat-un-lien-vivant), 83 phrases en tout, 4 paragraphes par texte. 5 audios MP3 (audio/entrainement/c1_lire_…, 64 kbit/s, mono, 24 kHz, de 1 min 16 à 1 min 27, 3 342 177 octets en tout), convertis depuis les WAV du propriétaire (pas de WAV dans le dépôt). Les 5 audios ont été générés par le propriétaire dans Google AI Studio, une voix par texte (Fola pour les textes 1, 3 et 5, Rami pour les textes 2 et 4) ; écoutés en entier par le propriétaire (prononciation, aucun mot sauté). Un « debut » sur chacune des 83 phrases, trouvé par script (silences de l'audio), pas vérifié à l'oreille pour toutes les phrases, sauf les passages testés par le propriétaire. Textes du fichier du propriétaire « C1_ecouter_lire_FINAL.txt », découpés en phrases par script, mots recopiés tels quels (33 apostrophes droites). Consigne reprise du B2, traductions par l'IA. N'enregistre rien (seulement « derniere », pour le bouton Reprendre). Aucun changement du code du site. La dernière rubrique C1 (Production écrite) reste en carte grise « Bientôt disponible ». « Préparer le DELF » C1 reste « bientôt ».

A2 « Écouter et lire » : 10 textes (ajout de « Un nouveau travail à la boulangerie » et « Un magasin de meubles »).

A1 Grammaire « Le pluriel » (grammaire-02) : 6 nouvelles questions (journaux, gâteaux, cheveux noirs, yeux, animaux, prix). Les mots inventés (chatx, livrex…) ont disparu. Le fichier d'origine du propriétaire, hors du site, a encore les anciennes questions.

### Outils
- Skill ajouter-sujets (étapes pour ajouter des sujets d'examen blanc).
- Page de vérification des exercices : outils/verifier.html (lecture seule, sans lien
  depuis l'accueil, aucune clé localStorage). Ne vérifie pas le français, le niveau,
  le sens des réponses, les audios eux-mêmes ni les traductions.
- Affichage : espace insécable avant ? ; : ! et à l'intérieur des « » (à l'affichage seulement, les fichiers de données ne changent pas).
- Bouton « Reprendre » : page de l'entraînement, partie « derniere » dans la clé delf-entrainement, sans nouvelle clé.

### Clés localStorage utilisées (ne pas renommer)
delf-progression, delf-langue, delf-brouillon-a2-ecrite-N-i, delf-entrainement,
delf-a1, delf-a1-orale, delf-b1, delf-b2.

## En test (pas en ligne)
- Branche preferences-reprendre (novembre, jamais validée, pas en ligne) : ancienne idée de bouton « Reprendre » sur l'accueil, avec une clé delf-preferences. Remplacée par le bouton « Reprendre » de la page de l'entraînement. À garder pour mémoire ou à supprimer plus tard, seulement avec l'accord écrit du propriétaire.
- Les autres branches sur GitHub sont déjà en ligne. Ne rien supprimer sans l'accord
  écrit du propriétaire.

## Reste à faire
- Espaces insécables : la phrase « Faire corriger par une IA » (js/entrainement/serie.js) reste à corriger, avec l'accueil et les examens blancs.
- Examens blancs manquants : C1 et C2.
- Bouton « Reprendre » sur l'accueil : à décider plus tard (la page de l'entraînement l'a déjà).
- Traductions de la phrase d'aide à relire : « Pour réécouter une phrase, appuyez dessus. » en anglais, chinois et vietnamien (js/entrainement/moteur.js), écrites par l'IA.
- 3 traductions du bouton à relire : « Voir la phrase dans le texte » en anglais, chinois et vietnamien (js/entrainement/moteur.js), écrites par l'IA.
- Traductions des 9 phrases à relire : anglais, chinois et vietnamien des courtes phrases des rubriques (entrainement/index.html), écrites par l'IA.
- Relecture des traductions anglais, chinois, vietnamien par des locuteurs ; traductions de « Reprendre » (en, zh, vi) à faire relire.
- Relire les traductions de la production écrite A1 (entraînement, 5 sujets).
- Relire les traductions et le prompt de la production écrite B1 (entraînement, 5 sujets).
- Relire les traductions de la production orale B1 (entraînement, 5 sujets : consigne, situations et points).
- Relire les traductions des consignes de la compréhension orale A1 (entraînement, 2 consignes).
- Relire les consignes et traductions déjà signalées « à relire » (commentaires des fichiers), y compris celles reprises dans l'entraînement B1.
- Relire le barème et le prompt de la production écrite B2 (examen blanc : data/b2/bareme_ecrite.js et prompt_ecrite.js), écrits par l'IA.
- Relire les 28 explications de la compréhension écrite B2 (entraînement, 4 séries), écrites par l'IA.
- Relire les traductions (consignes et points à cocher) et le prompt de la production écrite B2 de l'entraînement (3 séries, data/entrainement/b2/), écrits par l'IA.
- Relire les 36 questions, les explications et la traduction de la consigne de la compréhension orale B2 (entraînement, 6 séries), écrites par l'IA. Les 6 audios ont déjà été vérifiés à l'oreille par le propriétaire.
- Relire la consigne du vocabulaire B2 (entraînement, 5 séries), reprise du B1, traduction par l'IA.
- Relire la consigne de la conjugaison B2 (entraînement, 6 séries), reprise du B1, traduction par l'IA.
- Relire la consigne de la grammaire B2 (entraînement, 5 séries), reprise du B1, traduction par l'IA.
- Relire la consigne de l'orthographe B2 (entraînement, 5 séries), reprise du B1, traduction par l'IA.
- Relire la consigne de la production orale B2 (entraînement, 6 sujets), reprise du B1, traduction par l'IA.
- Relire les 5 sujets, le barème et le prompt de la production orale B2 (examen blanc : data/b2/orale_01.js à orale_05.js, bareme_orale.js et prompt_orale.js), écrits par l'IA.
- Faire relire par un professeur de français les 20 questions et les 5 textes de la compréhension de l'oral B2 (examen blanc, data/b2/comprehension_oral_01.js), écrits par l'IA. À noter : les 5 audios sont générés par l'IA.
- Faire relire par un professeur de français les 5 sujets de la production écrite A1 (examen blanc, data/a1/ecrite_01.js à ecrite_05.js), écrits par l'IA.
- Faire relire par un professeur de français les 30 questions de vocabulaire C1 (entraînement, data/entrainement/c1/vocabulaire-01.js à 05.js) et la consigne traduite (« Trouvez le mot juste. » en anglais, chinois et vietnamien), écrites par l'IA.
- Faire relire par un professeur de français les 30 questions d'orthographe C1 (entraînement, data/entrainement/c1/orthographe-01.js à 05.js) et la consigne reprise du B2 (traduction par l'IA). Points à trancher : « contrats-cadres », « Premier ministre », « Les porte-parole », et les explications « se est COD » (série 1, questions 3, 4 et 5).
- Faire relire par un professeur de français les 30 questions de conjugaison C1 (entraînement, data/entrainement/c1/conjugaison-01.js à 05.js) et la consigne reprise du B2 (traduction par l'IA). Points à trancher : série 4, question 6 (« avait dû vérifier », alors que le sens fait penser à « aurait dû vérifier ») ; titre de la série 2 « Conditionnel passé » (3 bonnes réponses sur 6 sont au plus-que-parfait après « si » : questions 3, 4 et 6) ; série 4, question 3 (« Après que les travaux avaient été achevés », avec un passé composé ensuite) ; série 4, question 4 (« avait été suspendu depuis plusieurs mois », « était suspendu » est plus courant).
- Faire relire par un professeur de français les 30 questions de grammaire C1 (entraînement, data/entrainement/c1/grammaire-01.js à 05.js) et la consigne reprise du B2 (traduction par l'IA). Points à trancher : série 2, question 3 (« sans que les habitants soient consultés au préalable » : « aient été consultés » marquerait mieux l'antériorité) ; série 2, question 6 (« quoique plusieurs de ses membres y soient favorables », avec un verbe principal au passé) ; titre de la série 2 « Hypothèse et concession » (« sans que », question 3, n'est ni une hypothèse ni une concession). Consigne « Choisissez ou écrivez la bonne forme. » : « ou écrivez » ne correspond pas à des QCM ; à revoir pour les 3 niveaux (B1, B2, C1).
- Faire relire par un professeur de français les 5 textes et les 20 questions de compréhension écrite C1 (entraînement, data/entrainement/c1/lecture-01.js à 05.js) et la consigne reprise du B2 (traduction par l'IA). Point à trancher : série 1, texte, « Recycler constitue certes une étape nécessaire, mais il intervient… » (le « il » renvoie à un verbe à l'infinitif). Amélioration à faire plus tard : 8 bonnes réponses de QCM sur 15 sont recopiées mot pour mot du texte (série 2 Q1 ; série 3 Q2, Q3 ; série 4 Q2, Q3 ; série 5 Q1, Q2, Q3), et on peut donc les trouver sans comprendre le texte.
- Faire relire par un professeur de français les 5 textes et les 20 questions de compréhension orale C1 (entraînement, data/entrainement/c1/ecoute-01.js à 05.js) et la consigne reprise du B2 (traduction par l'IA). À noter : les 5 audios sont générés par l'IA (Google AI Studio). Points à trancher : série 5, la chronique dit « La chroniqueuse estime que… » (elle parle d'elle-même à la troisième personne ; changer ce texte demanderait de refaire l'audio) ; série 1, « Une facture, un plan ou un rapport municipal décrit une décision » (une facture ne décrit pas vraiment une décision). Amélioration à faire plus tard : 13 bonnes réponses de QCM sur 15 sont recopiées mot pour mot du texte.
- Faire relire par un professeur de français les 6 sujets de production orale C1 (entraînement, data/entrainement/c1/parler-01.js à 06.js) et la consigne reprise du B2 (traduction par l'IA). Points à trancher : à l'examen, l'exposé C1 part d'un dossier de plusieurs documents, alors qu'ici chaque sujet n'a qu'un document d'environ 150 mots (simplification d'entraînement, à valider) ; les durées du conseil (10 minutes d'exposé, 1 heure de préparation) et les 2 nouveaux points d'auto-évaluation. À noter : 3 corrections faites par le propriétaire avant la mise en ligne (sujet 3 « toutes les régions ont les mêmes besoins », sujet 4 « versé à chaque personne », sujet 6 « distinguer l'accès aux plateformes de la manière dont elles sont utilisées »).
- Faire relire par un professeur de français les 5 textes « Écouter et lire » C1 (entraînement, data/entrainement/c1/lire-*.js), écrits par l'IA, et la consigne reprise du B2 (traduction par l'IA). À noter : les 5 audios sont générés par l'IA (Google AI Studio, Fola pour les textes 1, 3 et 5, Rami pour les textes 2 et 4). Points à trancher : même plan dans les 5 textes (4 paragraphes, « Certes… » au 3e paragraphe, suivi de « Mais… » dans 4 textes) ; textes plus longs que ceux du B2 (environ 235 mots et 85 s, contre environ 50 s au B2).
- Nouveau chantier, à analyser avant tout code : bouton « Débattre avec l'IA » dans l'entraînement de production orale. Aujourd'hui, l'entraînement n'a aucun prompt, alors que les examens blancs A1 à B2 en ont un. Idée : réutiliser le mécanisme du prompt examinateur, avec le sujet choisi, d'abord pour le B2, puis pour le C1.
- Relire la traduction anglaise des 2 textes A2 « Un nouveau travail à la boulangerie » et « Un magasin de meubles » (non affichée sur le site, gardée par le propriétaire).
- Compréhension des écrits A1 (examens) : le corrigé n'a pas d'explications
  (à ajouter si les explications sont fournies).
- Explications A2 (examens, compréhension des écrits) : 3 citations résumées, pas exactes
  (sujet 1 ex. 1 q. 4, sujet 2 ex. 1 q. 1, sujet 8 ex. 1 q. 2) : à rendre exactes ou à laisser.
- Entraînement A2 : data/entrainement/a2/parler-01.js existe mais n'est cité dans aucune
  liste (production orale A2 « bientôt »).
- Prénom encore présent dans les commentaires de 116 fichiers (data/) : à retirer ou à laisser.

## Contenus prêts hors du dépôt (déclarés par le propriétaire, non vérifiés par Claude)
- Production orale B2 : 5 sujets d'examen blanc, en ligne depuis le 19/12/2026 (b2/production-orale.html).
- Écouter et lire : B2 série a en ligne (5 textes). Autres textes B1 ou B2 éventuels à confirmer.
- Entraînement B2 : compréhension écrite en ligne (4 séries, textes des 2 PDF « Comprehension_Ecrite ») ; compréhension orale en ligne (6 séries, 6 audios du propriétaire) ; production orale en ligne (6 sujets, textes des 2 PDF « Production_Orale »). Fichiers hors du site : PDF de production écrite, production orale et fiches mémo (2 séries de chaque) ; lexique, grammaire, conjugaison à retrouver ; QCM à corriger (bonne réponse toujours la 2e).

## Prochaine étape
Étape 2, plus tard : réécouter une phrase en appuyant dessus dans la compréhension orale de l'entraînement, en B1, B2 et C1 (18 audios). Il faudra noter le début de chaque phrase. Pas commencée, à faire seulement avec l'accord écrit du propriétaire. A1 et A2 non prévus (audios de moins de 20 secondes).
À corriger avec l'étape 2 : petit défaut rare dans « Écouter et lire ». Si on appuie sur une phrase puis qu'on déplace le curseur tout de suite, pendant que la page défile encore, la nouvelle phrase est bien surlignée mais peut être coupée en bas de l'écran. L'audio et le surlignage restent justes. Cause : dans js/entrainement/serie.js (fonction suivre), la position de la phrase est mesurée avant la fin du défilement précédent.
Les 3 étapes de la nouvelle apparence sont en ligne. À décider plus tard : surligner aussi la phrase dans les examens blancs de compréhension des écrits A1 et B2 (les autres examens de compréhension l'ont déjà ; le corrigé A1 n'a pas d'explications).
Plus tard : informations légales.
Prochain choix : Production écrite C1 (entraînement), examens blancs C1 et C2, le chantier « Débattre avec l'IA », et l'étape 2 des repères (réécouter une phrase en compréhension orale). Plus tard : enlever le prénom du dépôt public, relire les traductions.
