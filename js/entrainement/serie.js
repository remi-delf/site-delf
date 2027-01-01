// Page d'une série d'entraînement : entrainement/serie.html?niveau=a2&id=lecture-courses
// Charge data/entrainement/<niveau>/<id>.js (window.SERIE), puis affiche, selon la série :
// - des exercices (items), un par un, avec correction immédiate et explication ;
// - ou une production écrite (SERIE.redaction, ou SERIE.redactionDouble au C1 : synthèse et essai) ;
// - ou une production orale (SERIE.parole) ;
// - ou « Écouter et lire » (SERIE.lecture) : le texte suit l'audio, phrase par phrase.
(function () {
  var E = Entr, esc = E.esc;
  var params = new URLSearchParams(location.search);
  var niveau = params.get("niveau") || "a2";
  var id = params.get("id") || "";
  var app = document.getElementById("app");

  if (!/^[a-z0-9]+$/.test(niveau) || !/^[a-z0-9-]+$/.test(id)) return erreur();
  var script = document.createElement("script");
  script.src = "../data/entrainement/" + niveau + "/" + id + ".js";
  script.onload = function () { window.SERIE ? demarrer(window.SERIE) : erreur(); };
  script.onerror = erreur;
  document.head.appendChild(script);

  function erreur() { app.innerHTML = '<div class="encadre"><p>Cette série n\'existe pas encore.</p></div>'; }
  var cleScore = niveau + "-" + id;
  // Retour : d'abord vers les rubriques du bon niveau (index.html#b1), puis, dès que la série est chargée,
  // vers la liste de sa rubrique (index.html#b1/grammaire, voir retourRubrique).
  var rubriques = "index.html#" + niveau;
  var lienRetour = document.querySelector("a.retour");
  if (lienRetour) lienRetour.href = rubriques;
  // Même nom d'adresse que dans entrainement/index.html : le titre français, sans accents ni espaces.
  function nomAdresse(titre) {
    return String(titre).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  }
  function retourRubrique(S) {
    rubriques = "index.html#" + niveau + "/" + nomAdresse(E.fr(S.rubrique));
    if (lienRetour) { lienRetour.href = rubriques; lienRetour.textContent = "← " + E.fr(S.rubrique); }
  }
  // Bouton de fin de page : le nom de la rubrique, avec sa traduction.
  function boutonRetour(S) {
    var t = E.traduction(S.rubrique);
    return '<a class="bouton" href="' + rubriques + '">← ' + esc(E.fr(S.rubrique)) + (t ? '<span class="tr" lang="' + E.langue() + '">' + esc(t) + "</span>" : "") + "</a>";
  }
  var NOMS_LANGUES = { en: "anglais", zh: "chinois (simplifié)", vi: "vietnamien" };

  // ---------- En-tête commun ----------
  function entete(S) {
    document.title = S.titre + " – Apprendre et s'entraîner";
    var t = E.traduction(S.rubrique);
    return "<h1>" + esc(E.fr(S.rubrique)) + (t ? '<span class="tr" lang="' + E.langue() + '">' + esc(t) + "</span>" : "") + "</h1>" +
      '<p class="sub">Niveau ' + niveau.toUpperCase() + " · " + esc(S.titre) + "</p>" +
      '<div class="encadre consigne-serie"><p>' + esc(E.fr(S.consigne)) + "</p>" + E.spanTraduction(S.consigne) +
      (E.traduction(S.consigne) ? '<p><button type="button" class="lien-traduction" id="basculer">' + esc(E.TEXTES.voir.fr) + "</button></p>" : "") +
      "</div>";
  }
  // « Voir dans ma langue » : montre ou cache toutes les traductions de consignes de la page.
  var traductionsVisibles = false;
  function brancherTraduction() {
    var b = document.getElementById("basculer");
    if (!b) return;
    b.addEventListener("click", function () {
      traductionsVisibles = !traductionsVisibles;
      majTraductions();
      b.textContent = traductionsVisibles ? E.TEXTES.masquer.fr : E.TEXTES.voir.fr;
    });
  }
  function majTraductions() {
    document.querySelectorAll(".traduction-consigne").forEach(function (s) { s.hidden = !traductionsVisibles; });
  }

  // ---------- Démarrage ----------
  function demarrer(S) {
    retourRubrique(S);
    // La série s'est bien ouverte : on la retient pour le bouton « Reprendre » (entrainement/index.html).
    E.garderDerniere(niveau, id);
    if (S.redaction) return redaction(S);
    if (S.redactionDouble) return redactionDouble(S);
    if (S.parole) return parole(S);
    if (S.lecture) return lecture(S);
    exercices(S);
  }

  // ---------- Fiche de cours (facultative) ----------
  // S.fiche = { titre, regles: [...], exemples: [...], eviter: [...] }. Ouverte au début de la série. Sans ce champ, rien ne change.
  function ficheHtml(S) {
    var F = S.fiche;
    if (!F) return "";
    function partie(nom, phrases) {
      return phrases && phrases.length ? "<h3>" + nom + "</h3><ul>" + phrases.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" : "";
    }
    return '<details class="carte fiche-cours" id="fiche-cours" open><summary>Fiche de cours</summary>' +
      '<p class="fiche-titre">' + esc(F.titre) + "</p>" +
      partie("Règles", F.regles) + partie("Exemples", F.exemples) + partie("À éviter", F.eviter) + "</details>";
  }

  // ---------- Exercices un par un ----------
  function exercices(S) {
    // Un type inconnu est simplement sauté.
    var items = (S.items || []).filter(function (it) {
      if (E.types[it.type]) return true;
      if (window.console) console.info("Type d'exercice inconnu, sauté :", it.type);
      return false;
    });
    var accentsSerie = !!S.accents;
    var n = 0, score = 0, max = items.reduce(function (a, it) { return a + (it.p || 1); }, 0);

    app.innerHTML = entete(S) + ficheHtml(S) + documentHtml(S) + '<div id="zone"></div>';
    var fiche = document.getElementById("fiche-cours");
    brancherTraduction();
    brancherAudio(S);
    afficherItem();

    function afficherItem() {
      surligner(S, null);
      montrerTexteAudio(audioAbsent); // le texte se referme à chaque question, sauf si l'audio est introuvable
      var zone = document.getElementById("zone");
      if (n >= items.length) return fin();
      var it = items[n], type = E.types[it.type];
      var numero = " " + (n + 1) + " / " + items.length, etiquette = E.bilingue("exercice");
      etiquette = etiquette.indexOf("<span") >= 0 ? etiquette.replace("<span", numero + "<span") : etiquette + numero;
      // consigneQuestions (facultatif) : sous l'audio (ou le texte), un grand encadré avec cette consigne, la jauge et l'exercice. Sans ce champ, rien ne change.
      zone.innerHTML = (S.consigneQuestions ? '<div class="carte-questions"><div class="encadre consigne-serie"><p>' + esc(E.fr(S.consigneQuestions)) + "</p>" + E.spanTraduction(S.consigneQuestions) + "</div>" : "") +
        '<div class="progres">' + etiquette +
        '<div class="barre"><span style="width:' + Math.round(100 * n / items.length) + '%"></span></div></div>' +
        '<div class="exercice">' +
        (it.question ? '<p class="question">' + esc(it.question) + "</p>" : "") +
        '<p class="type-consigne">' + esc(type.consigne.fr) + " " + E.spanTraduction(type.consigne) + "</p>" +
        '<div class="reponse"></div>' +
        '<div class="actions"><button type="button" id="verifier">' + E.bilingue("verifier") + "</button></div>" +
        '<div class="retour-exercice" aria-live="polite"></div></div>' + (S.consigneQuestions ? "</div>" : "");
      majTraductions();
      var controle = type.afficher(it, zone.querySelector(".reponse"), "q" + n, it.accents !== undefined ? !!it.accents : accentsSerie);
      var retour = zone.querySelector(".retour-exercice");
      document.getElementById("verifier").addEventListener("click", function () {
        var res = controle.verifier();
        if (!res) { retour.innerHTML = '<p class="ko">' + E.bilingue("repondre") + "</p>"; return; }
        if (res.juste) score += it.p || 1;
        var expl = E.fr(it.e), trExpl = E.traduction(it.e);
        retour.innerHTML =
          (res.juste ? '<p class="ok">✔ ' + E.bilingue("bonne") + "</p>"
                     : '<p class="ko">✘ ' + E.bilingue("fausse") + "</p><p>" + esc(E.TEXTES.laBonne.fr) + " <b>" + esc(res.bonne) + "</b></p>") +
          (expl ? "<p>" + esc(expl) + "</p>" : "") +
          (trExpl ? '<p class="tr" lang="' + E.langue() + '">' + esc(trExpl) + "</p>" : "") +
          (surligner(S, it) ? '<p><button type="button" class="secondaire" id="voir-phrase">' + E.bilingue("voirPhrase") + "</button></p>" : "");
        var voirPhrase = document.getElementById("voir-phrase");
        if (voirPhrase) voirPhrase.addEventListener("click", function () {
          montrerTexteAudio(true);
          document.querySelector(".document-entr mark").scrollIntoView({ behavior: "smooth", block: "center" });
        });
        this.parentNode.innerHTML = '<button type="button" id="suivant">' + E.bilingue("suivant") + "</button>";
        var texteAudio = document.getElementById("voir-script");
        if (texteAudio) texteAudio.disabled = false;
        document.getElementById("suivant").addEventListener("click", function () {
          n++;
          if (fiche && n === 1) fiche.open = false; // la fiche se ferme après le premier exercice ; un appui la rouvre
          afficherItem();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }

    function fin() {
      E.garderScore(cleScore, score, max);
      document.getElementById("zone").innerHTML =
        '<div class="encadre fin-serie"><p>' + E.bilingue("fin") + '</p><p class="score-final">' + score + " / " + max + "</p>" +
        '<div class="actions" style="justify-content:center"><button type="button" id="encore">' + E.bilingue("recommencer") + "</button>" +
        boutonRetour(S) + "</div></div>";
      document.getElementById("encore").addEventListener("click", function () { n = 0; score = 0; afficherItem(); });
      montrerTexteAudio(true);
    }
  }

  // ---------- Correction : surligner la phrase qui donne la réponse ----------
  // La phrase est cherchée avec « phrase » (indiquée dans l'exercice), sinon avec les citations
  // « … » de l'explication. On surligne la phrase entière. item = null : on enlève le surlignage.
  // Renvoie true si au moins une phrase est surlignée.
  function surligner(S, item) {
    var lignes = S.document ? S.document.texte.split("\n") : (S.audio && S.audio.script) || [];
    var zones = document.querySelectorAll(S.document ? ".document-entr > p" : ".script-audio > p");
    // Mêmes longueurs avant et après : les positions restent justes.
    function simple(t) { return t.replace(/[’‘]/g, "'").replace(/\s/g, " ").toLowerCase(); }
    var cherches = !item ? [] : item.phrase ? [item.phrase] :
      (E.fr(item.e).match(/«[^»]+»/g) || []).map(function (c) { return c.slice(1, -1); });
    cherches = cherches.map(function (c) { return simple(c).trim().replace(/[.!?…]+$/, "").trim(); }).filter(Boolean);
    var trouve = false;
    lignes.forEach(function (ligne, i) {
      if (!zones[i]) return;
      var phrases = decouper(ligne, !S.document), t = simple(ligne);
      cherches.forEach(function (c) {
        var debut = t.indexOf(c);
        if (debut < 0) return;
        phrases.forEach(function (p) { if (p.debut < debut + c.length && p.fin > debut) p.oui = trouve = true; });
      });
      var html = "", ici = 0;
      phrases.forEach(function (p) {
        if (!p.oui) return;
        html += esc(ligne.slice(ici, p.debut)) + '<mark class="hl">' + esc(ligne.slice(p.debut, p.fin)) + "</mark>";
        ici = p.fin;
      });
      zones[i].innerHTML = html + esc(ligne.slice(ici));
    });
    return trouve;
  }
  // Découpe une ligne en phrases : positions de début et de fin.
  // Dans un dialogue, le nom au début (« Femme : ») n'est pas dans la phrase.
  function decouper(ligne, dialogue) {
    var nom = dialogue && ligne.match(/^[^.!?:]{1,40}\s:\s+/), debut = nom ? nom[0].length : 0;
    var phrases = [], fins = /[.!?…]+(?:\s*»)?(?=\s+[A-ZÀ-ÖØ-ÞŒ0-9«–—])/g, m;
    fins.lastIndex = debut;
    while ((m = fins.exec(ligne))) {
      var fin = m.index + m[0].length;
      if (/(?:^|\s)(?:M|MM|Mme|Mlle|Dr)\.$/.test(ligne.slice(0, fin))) continue;
      phrases.push({ debut: debut, fin: fin });
      debut = fin + ligne.slice(fin).match(/^\s*/)[0].length;
    }
    phrases.push({ debut: debut, fin: ligne.length });
    return phrases;
  }

  // ---------- Document de lecture, ou audio ----------
  function documentHtml(S) {
    if (S.document) {
      // sousTitres (facultatif) : lignes du texte à montrer en gras ; le titre est alors au milieu. Sans ce champ, rien ne change.
      var sous = S.document.sousTitres;
      return '<div class="document-entr' + (sous ? " avec-sous-titres" : "") + '">' + (S.document.titre ? "<h3>" + esc(S.document.titre) + "</h3>" : "") +
        S.document.texte.split("\n").map(function (p) { return (sous && sous.indexOf(p) >= 0 ? '<p class="sous-titre">' : "<p>") + esc(p) + "</p>"; }).join("") + "</div>";
    }
    if (S.audio && S.audio.fichier) {
      // Vrai fichier audio : lecteur du navigateur (lecture, pause, réécoute libre).
      return '<div class="document-entr"><h3>' + esc(S.audio.titre || "Audio") + "</h3>" +
        '<audio class="lecteur-audio" id="lecteur" controls preload="metadata" src="../audio/entrainement/' + esc(S.audio.fichier) + '"></audio>' +
        '<p class="ko" id="audio-erreur" hidden>' + E.bilingue("audioBientot") + "</p>" +
        '<p><button type="button" class="secondaire" id="voir-script" disabled>' + E.bilingue("texteAudio") + "</button></p>" +
        '<div class="script-audio" hidden>' + S.audio.script.map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div></div>";
    }
    if (S.audio) {
      var voix = "speechSynthesis" in window && window.SpeechSynthesisUtterance;
      if (!voix) audioAbsent = true;
      return '<div class="document-entr"><h3>' + esc(S.audio.titre || "Audio") + "</h3>" +
        (voix ? '<p><button type="button" id="ecouter">' + E.bilingue("ecouter") + '</button></p>' +
                '<p class="aide">Voix de synthèse du navigateur, en attendant les vrais enregistrements. Vous pouvez réécouter autant de fois que vous voulez.</p>'
              : '<p class="ko">' + E.bilingue("audioBientot") + "</p>") +
        '<p><button type="button" class="secondaire" id="voir-script"' + (voix ? " disabled" : "") + ">" + E.bilingue("texteAudio") + "</button></p>" +
        '<div class="script-audio"' + (voix ? " hidden" : "") + ">" +
        S.audio.script.map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div></div>";
    }
    return "";
  }
  // Bouton « Voir / Cacher le texte de l'audio » : seule cette fonction ouvre ou ferme le texte,
  // pour que le libellé du bouton soit toujours le bon.
  var audioAbsent = false;
  function montrerTexteAudio(oui) {
    var texte = document.querySelector(".script-audio"), bouton = document.getElementById("voir-script");
    if (!texte || !bouton) return;
    texte.hidden = !oui;
    // Si le navigateur a encore l'ancien moteur.js en mémoire, le libellé « Cacher » n'existe pas : on garde « Voir ».
    bouton.innerHTML = E.bilingue(oui && E.TEXTES.cacherTexteAudio ? "cacherTexteAudio" : "texteAudio");
    bouton.setAttribute("aria-expanded", String(oui));
  }
  function brancherAudio(S) {
    var b = document.getElementById("ecouter");
    if (b) b.addEventListener("click", function () {
      var synth = window.speechSynthesis;
      synth.cancel();
      var voixFr = synth.getVoices().filter(function (v) { return /^fr/i.test(v.lang); })[0];
      S.audio.script.forEach(function (ligne) {
        var u = new SpeechSynthesisUtterance(ligne.replace(/^–\s*[^:]+:\s*/, ""));
        u.lang = "fr-FR"; u.rate = 0.85;
        if (voixFr) u.voice = voixFr;
        synth.speak(u);
      });
    });
    var lecteur = document.getElementById("lecteur");
    if (lecteur) lecteur.addEventListener("error", function () {
      // Fichier introuvable : on prévient et on ouvre le texte tout de suite (il reste ouvert aux questions suivantes).
      audioAbsent = true;
      document.getElementById("audio-erreur").hidden = false;
      document.getElementById("voir-script").disabled = false;
      montrerTexteAudio(true);
    });
    var v = document.getElementById("voir-script");
    if (v) v.addEventListener("click", function () { montrerTexteAudio(document.querySelector(".script-audio").hidden); });
  }

  // ---------- Liste de points à cocher soi-même ----------
  function points(liste) {
    return '<h2>' + E.bilingue("points") + '</h2><ul class="liste-points">' + liste.map(function (p, i) {
      return '<li><label><input type="checkbox"> <span>' + esc(E.fr(p)) + " " + E.spanTraduction(p) + "</span></label></li>";
    }).join("") + "</ul>";
  }

  // ---------- Production écrite ----------
  // Dossier (facultatif, C2) : R.documents = [{ titre, auteur (facultatif, C1), texte }], affichés dans des blocs à ouvrir ou fermer ; R.noteDocuments = phrase au-dessus.
  function dossierHtml(R) {
    if (!R.documents) return "";
    return "<h2>Documents</h2>" + (R.noteDocuments ? '<p class="note-dossier">' + esc(E.fr(R.noteDocuments)) + " " + E.spanTraduction(R.noteDocuments) + "</p>" : "") +
      R.documents.map(function (d, i) {
        return '<details class="carte document-dossier"><summary>Document ' + (i + 1) + " : " + esc(d.titre) + "</summary>" + (d.auteur ? "<p><i>" + esc(d.auteur) + "</i></p>" : "") +
          d.texte.split("\n").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</details>";
      }).join("");
  }
  function compterMots(t) { return t.split(/\s+/).filter(function (w) { return /[0-9A-Za-zÀ-ÿœŒ]/.test(w); }).length; }
  // Brouillon d'une zone de texte : bouton « Sauvegarder », et sauvegarde automatique si auto = true.
  function brancherBrouillon(zone, cle, bouton, msg, auto) {
    bouton.addEventListener("click", function () {
      E.garderBrouillon(cle, zone.value);
      dernier = zone.value; plusLong = dernier.length;
      msg.innerHTML = '<span class="ok">✔ ' + E.bilingue("sauve") + "</span>";
    });

    // ----- Sauvegarde automatique (seulement les sujets avec un dossier : textes longs) -----
    // Même brouillon que le bouton. Elle n'efface jamais un brouillon : rien n'est gardé si la zone est vide,
    // si le texte est devenu beaucoup plus court, ou si le brouillon a changé dans un autre onglet. Dans ces cas, seul le bouton remplace.
    // plusLong : la plus grande longueur gardée depuis l'ouverture ou depuis le dernier appui sur le bouton (suppressions petit à petit).
    var dernier = zone.value, plusLong = dernier.length, attente = null;
    function message(html) { if (msg.dataset.auto !== html || !msg.innerHTML) { msg.innerHTML = html; msg.dataset.auto = html; } }
    function sauverSeul() {
      clearTimeout(attente);
      var v = zone.value;
      if (v === dernier) return;
      var pourquoi = E.lireBrouillon(cle) !== dernier ? "Le brouillon a changé dans un autre onglet."
        : !v.trim() ? "La zone de texte est vide."
        : v.length < plusLong / 2 ? "Votre texte est beaucoup plus court que le brouillon." : "";
      if (pourquoi) return message('<span class="ko">' + pourquoi + " L'ancien brouillon est gardé. Pour le remplacer, touchez « Sauvegarder le brouillon ».</span>");
      E.garderBrouillon(cle, v);
      if (E.lireBrouillon(cle) !== v) return message('<span class="ko">La sauvegarde automatique ne marche pas sur cet appareil. Copiez votre texte ailleurs pour ne pas le perdre.</span>');
      dernier = v;
      plusLong = Math.max(plusLong, v.length);
      message('<span class="ok">✔ ' + E.bilingue("sauve") + "</span>");
    }
    if (auto) {
      zone.addEventListener("input", function () { clearTimeout(attente); attente = setTimeout(sauverSeul, 1000); });
      window.addEventListener("pagehide", sauverSeul);
      document.addEventListener("visibilitychange", function () { if (document.hidden) sauverSeul(); });
    }
  }
  function redaction(S) {
    var R = S.redaction, min = R.minimum || 60;
    app.innerHTML = entete(S) + dossierHtml(R) + (R.documents ? "<h2>Votre texte</h2>" : "") +
      '<div class="carte redaction"><textarea id="texte" rows="' + (R.documents ? 18 : 10) + '" placeholder="Écrivez votre texte ici…"></textarea>' +
      '<p class="compteur-entr" id="compteur"></p>' +
      '<div class="actions"><button type="button" id="sauver">' + E.bilingue("sauver") + '</button></div><p id="msg" aria-live="polite"></p></div>' +
      '<h2>' + E.bilingue("corrigerTitre") + '</h2><div class="carte"><ol class="etapes">' +
      "<li>Cliquez sur « Faire corriger par une IA » : le site copie une consigne toute prête, avec l'exercice et votre texte.</li>" +
      "<li>Ouvrez l'IA de votre choix (Claude, ChatGPT…), collez le texte et envoyez-le.</li>" +
      "<li>L'IA corrige vos erreurs, donne une note d'entraînement par critère, une version améliorée de votre texte et 3 conseils.</li></ol>" +
      '<p class="aide">' + (NOMS_LANGUES[E.langue()]
        ? "L'IA donnera aussi ses explications en <b>" + NOMS_LANGUES[E.langue()] + "</b>. Pour changer de langue, allez sur l'accueil."
        : "Vous pouvez choisir sur l'accueil une langue (anglais, chinois, vietnamien) : l'IA donnera aussi ses explications dans cette langue.") + "</p>" +
      '<p><button type="button" id="copier">' + E.bilingue("corrigerIA") + '</button></p><p id="copie" aria-live="polite"></p>' +
      '<details class="voir-prompt"><summary>Voir le texte copié</summary><textarea id="texte-prompt" readonly rows="14"></textarea></details></div>' +
      points(R.points) +
      '<p class="actions">' + boutonRetour(S) + "</p>";
    brancherTraduction();
    var zone = document.getElementById("texte"), compteur = document.getElementById("compteur");
    zone.value = E.lireBrouillon(cleScore);
    function compter() {
      var m = nbMots();
      compteur.className = "compteur-entr" + (m >= min ? " assez" : "");
      compteur.textContent = m + " " + E.TEXTES.mots.fr + (m >= min ? " ✔" : " (" + min + " minimum)");
    }
    zone.addEventListener("input", compter);
    compter();
    brancherBrouillon(zone, cleScore, document.getElementById("sauver"), document.getElementById("msg"), !!R.documents);

    // ----- Correction par une IA (même mécanisme que l'examen blanc : on copie une consigne) -----
    function nbMots() { return compterMots(zone.value); }
    function prompt() {
      var nom = NOMS_LANGUES[E.langue()];
      var valeurs = {
        "{{DOCUMENTS}}": (R.documents || []).map(function (d, i) { return "Document " + (i + 1) + " : " + d.titre + "\n" + d.texte; }).join("\n\n"),
        "{{CONSIGNE}}": E.fr(S.consigne), "{{MINIMUM}}": String(min),
        "{{MOTS}}": String(nbMots()), "{{TEXTE}}": zone.value.trim(),
        "{{LANGUE}}": nom ? " Pour chaque explication (corrections, notes et conseils), écris d'abord en français, puis donne la même explication en " + nom + ", pour que je comprenne bien." : ""
      };
      // split/join : le texte de l'élève est recopié tel quel, même avec des caractères comme « $ ».
      // Prompt selon le niveau : A1 = PROMPT_REDACTION_ENTR_A1, A2 = PROMPT_REDACTION_ENTR, B1 = PROMPT_REDACTION_ENTR_B1, B2 = PROMPT_REDACTION_ENTR_B2, C2 = PROMPT_REDACTION_ENTR_C2.
      // Autre niveau (C1…) : aucun prompt (message d'erreur, rien n'est copié). Jamais le prompt d'un autre niveau.
      var resultat = niveau === "a1" ? window.PROMPT_REDACTION_ENTR_A1 : niveau === "a2" ? window.PROMPT_REDACTION_ENTR : niveau === "b1" ? window.PROMPT_REDACTION_ENTR_B1 : niveau === "b2" ? window.PROMPT_REDACTION_ENTR_B2 : niveau === "c2" ? window.PROMPT_REDACTION_ENTR_C2 : "";
      if (typeof resultat !== "string" || !resultat) return "";
      Object.keys(valeurs).forEach(function (cle) { resultat = resultat.split(cle).join(valeurs[cle]); });
      return resultat;
    }
    var copie = document.getElementById("copie"), voir = document.getElementById("texte-prompt");
    document.getElementById("copier").addEventListener("click", function () {
      var m = nbMots();
      if (!zone.value.trim()) { copie.innerHTML = '<span class="ko">Votre texte est vide : écrivez d\'abord votre texte.</span>'; return; }
      // Moins de la moitié des mots demandés : trop court pour une correction utile.
      if (m < Math.ceil(min / 2)) {
        copie.innerHTML = '<span class="ko">Votre texte est trop court (' + m + " mot" + (m > 1 ? "s" : "") + "). Écrivez au moins " + Math.ceil(min / 2) + " mots avant de le faire corriger (" + min + " mots demandés).</span>";
        return;
      }
      var alerte = m < min ? '<br><span class="ko">Attention : votre texte a moins de ' + min + " mots. L'IA vous le dira.</span>" : "";
      var texte = prompt();
      voir.value = texte;
      if (!texte) { copie.innerHTML = '<span class="ko">Erreur : la consigne de correction de ce niveau est introuvable. Rien n\'a été copié.</span>'; return; }
      function ok() { copie.innerHTML = '<span class="ok">✔ Consigne copiée !</span> Collez-la maintenant dans l\'IA de votre choix.' + alerte; }
      function secours() {
        voir.closest("details").open = true;
        voir.focus(); voir.select();
        var reussi = false;
        try { reussi = document.execCommand("copy"); } catch (e) {}
        if (reussi) ok();
        else copie.innerHTML = '<span class="ko">La copie automatique ne marche pas ici.</span> Le texte est sélectionné ci-dessous : copiez-le à la main.' + alerte;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).then(ok, secours);
      else secours();
    });
    document.querySelector(".voir-prompt").addEventListener("toggle", function () { voir.value = prompt(); });
  }

  // ---------- Production écrite C1 : synthèse, puis essai argumenté ----------
  // Deux zones, deux brouillons : « <série>-synthese » et « <série>-essai » (dans la clé « delf-entrainement »).
  // Les repères de correction (reperes) vont seulement dans le texte pour l'IA : jamais affichés, sauf si la copie automatique échoue.
  function consigneLignes(c) {
    var lignes = {}, html = "", enListe = false;
    Object.keys(c).forEach(function (l) { lignes[l] = c[l].split("\n"); });
    lignes.fr.forEach(function (ligne, i) {
      var point = ligne.indexOf("- ") === 0, t = {};
      Object.keys(lignes).forEach(function (l) { t[l] = (lignes[l][i] || "").replace(/^- /, ""); });
      if (point !== enListe) { html += point ? "<ul>" : "</ul>"; enListe = point; }
      html += (point ? "<li>" : "<p>") + esc(t.fr) + " " + E.spanTraduction(t) + (point ? "</li>" : "</p>");
    });
    return html + (enListe ? "</ul>" : "");
  }
  function redactionDouble(S) {
    var R = S.redactionDouble, NOMS = ["synthese", "essai"], zones = {};
    app.innerHTML = entete(S) +
      (R.problematique ? '<h2>Problématique</h2><div class="carte"><p>' + esc(R.problematique) + "</p></div>" : "") + dossierHtml(R) +
      NOMS.map(function (n) {
        return '<h2 id="partie-' + n + '">' + E.bilingue(n) + '</h2><div class="carte">' + consigneLignes(R[n].consigne) + "</div>" +
          '<div class="carte redaction"><textarea id="texte-' + n + '" rows="16" aria-label="' + esc(E.TEXTES[n].fr) + '" placeholder="Écrivez votre texte ici…"></textarea>' +
          '<p class="compteur-entr" id="compteur-' + n + '"></p>' +
          '<div class="actions"><button type="button" id="sauver-' + n + '">' + E.bilingue("sauver") + '</button></div><p id="msg-' + n + '" aria-live="polite"></p></div>';
      }).join("") +
      '<h2>' + E.bilingue("corrigerTitres") + '</h2><div class="carte"><ol class="etapes">' +
      "<li>Cliquez sur « Faire corriger par une IA » : le site copie une consigne toute prête, avec les documents et vos deux textes. Si vous avez écrit un seul texte, l'IA corrige seulement ce texte.</li>" +
      "<li>Ouvrez l'IA de votre choix (Claude, ChatGPT…), collez le texte et envoyez-le.</li>" +
      "<li>L'IA corrige vos erreurs, donne une note d'entraînement par critère (non officielle), une version améliorée et 3 conseils.</li></ol>" +
      '<p class="aide">' + (NOMS_LANGUES[E.langue()]
        ? "L'IA donnera aussi ses explications en <b>" + NOMS_LANGUES[E.langue()] + "</b>. Pour changer de langue, allez sur l'accueil."
        : "Vous pouvez choisir sur l'accueil une langue (anglais, chinois, vietnamien) : l'IA donnera aussi ses explications dans cette langue.") + "</p>" +
      '<p><button type="button" id="copier">' + E.bilingue("corrigerIA") + '</button></p><p id="copie" aria-live="polite"></p>' +
      '<textarea id="texte-prompt" readonly rows="14" aria-label="Texte à copier" hidden></textarea></div>' +
      points(R.points) + '<p class="actions">' + boutonRetour(S) + "</p>";
    brancherTraduction();
    NOMS.forEach(function (n) {
      var P = R[n], zone = zones[n] = document.getElementById("texte-" + n), compteur = document.getElementById("compteur-" + n), cle = cleScore + "-" + n;
      zone.value = E.lireBrouillon(cle);
      function compter() {
        var m = compterMots(zone.value), bon = m >= P.minimum && (!P.maximum || m <= P.maximum);
        compteur.className = "compteur-entr" + (bon ? " assez" : "");
        compteur.textContent = m + " " + E.TEXTES.mots.fr + (bon ? " ✔" : P.long && m >= P.long ? " (trop long : " + P.maximum + " maximum)"
          : P.maximum ? " (entre " + P.minimum + " et " + P.maximum + ")" : " (" + P.minimum + " minimum)");
      }
      zone.addEventListener("input", compter);
      compter();
      brancherBrouillon(zone, cle, document.getElementById("sauver-" + n), document.getElementById("msg-" + n), true);
    });

    // envoi = { synthese: true, essai: true } : les parties assez longues. Les blocs [[…]] des autres parties sont retirés.
    function prompt(envoi) {
      var texte = window.PROMPT_REDACTION_ENTR_C1, nom = NOMS_LANGUES[E.langue()];
      if (niveau !== "c1" || typeof texte !== "string" || !texte) return "";
      var garder = { SYNTHESE: envoi.synthese, ESSAI: envoi.essai, DEUX: envoi.synthese && envoi.essai };
      Object.keys(garder).forEach(function (b) {
        texte = texte.replace(new RegExp("\\[\\[" + b + "\\]\\]([\\s\\S]*?)\\[\\[/" + b + "\\]\\]", "g"), garder[b] ? "$1" : "");
      });
      var m = compterMots(zones.synthese.value), Y = R.synthese;
      var valeurs = {
        DOCUMENTS: (R.problematique ? "Problématique : " + R.problematique + "\n\n" : "") +
          R.documents.map(function (d, i) { return "Document " + (i + 1) + " : " + d.titre + "\n" + d.auteur + "\n" + d.texte; }).join("\n\n"),
        CONSIGNE_SYNTHESE: E.fr(Y.consigne), CONSIGNE_ESSAI: E.fr(R.essai.consigne),
        REPERES_SYNTHESE: Y.reperes, REPERES_ESSAI: R.essai.reperes,
        MOTS_SYNTHESE: String(m), MOTS_ESSAI: String(compterMots(zones.essai.value)),
        LONGUEUR: m >= Y.minimum && m <= Y.maximum ? "0,5 sur 0,5 (" + m + " mots, entre " + Y.minimum + " et " + Y.maximum + ")."
          : "0 sur 0,5 (" + m + " mots au lieu de " + Y.minimum + " à " + Y.maximum + ")." + (m >= Y.long ? " Dis clairement que la synthèse est trop longue (" + Y.long + " mots ou plus) et montre quoi raccourcir. Note quand même les autres critères." : ""),
        SYNTHESE: zones.synthese.value.trim(), ESSAI: zones.essai.value.trim(),
        LANGUE: nom ? " Pour chaque explication (corrections, notes et conseils), écris d'abord en français, puis donne la même explication en " + nom + ", pour que je comprenne bien." : ""
      };
      // Un seul passage : le texte de l'élève est recopié tel quel, même avec « $ » ou « {{…}} ».
      return texte.replace(/\{\{([A-Z_]+)\}\}/g, function (tout, cle) { return Object.prototype.hasOwnProperty.call(valeurs, cle) ? valeurs[cle] : tout; });
    }
    var copie = document.getElementById("copie"), voir = document.getElementById("texte-prompt");
    document.getElementById("copier").addEventListener("click", function () {
      var envoi = {}, infos = [], noms = { synthese: "synthèse", essai: "essai" };
      voir.hidden = true; voir.value = "";
      NOMS.forEach(function (n) {
        var P = R[n], m = compterMots(zones[n].value), le = n === "essai" ? "Votre essai" : "Votre synthèse", vide = !zones[n].value.trim();
        envoi[n] = m >= P.zero;
        if (vide) infos.push(le + " est vide : l'IA ne " + (n === "essai" ? "le" : "la") + " corrigera pas.");
        else if (!envoi[n]) infos.push(le + " a moins de " + P.zero + " mots (" + m + ") : la note serait zéro. " + (n === "essai" ? "Il n'est pas envoyé" : "Elle n'est pas envoyée") + " à l'IA.");
        else if (P.long && m >= P.long) infos.push(le + " est trop longue (" + m + " mots, " + P.maximum + " maximum). L'IA vous le dira.");
        else if (m < P.minimum || (P.maximum && m > P.maximum)) infos.push("Attention : " + le.toLowerCase() + " a " + m + " mots (" + (P.maximum ? "entre " + P.minimum + " et " + P.maximum + " demandés" : P.minimum + " minimum") + ").");
      });
      var alerte = infos.map(function (t) { return '<br><span class="ko">' + esc(t) + "</span>"; }).join("");
      if (!envoi.synthese && !envoi.essai) {
        copie.innerHTML = '<span class="ko">Rien n\'a été copié : ' + (zones.synthese.value.trim() || zones.essai.value.trim() ? "vos textes sont trop courts." : "écrivez d'abord vos textes.") + "</span>" + alerte;
        return;
      }
      var texte = prompt(envoi);
      if (!texte) { copie.innerHTML = '<span class="ko">Erreur : la consigne de correction de ce niveau est introuvable. Rien n\'a été copié.</span>'; return; }
      var quoi = envoi.synthese && envoi.essai ? "la synthèse et l'essai" : envoi.synthese ? "la " + noms.synthese + " seulement, sur 12,5" : "l'" + noms.essai + " seulement, sur 12,5";
      function ok() { copie.innerHTML = '<span class="ok">✔ Consigne copiée (' + quoi + ") !</span> Collez-la maintenant dans l'IA de votre choix." + alerte; }
      function secours() {
        voir.value = texte; voir.hidden = false;
        voir.focus(); voir.select();
        var reussi = false;
        try { reussi = document.execCommand("copy"); } catch (e) {}
        if (reussi) { voir.hidden = true; voir.value = ""; ok(); }
        else copie.innerHTML = '<span class="ko">La copie automatique ne marche pas ici.</span> Le texte est sélectionné ci-dessous : copiez-le à la main.' + alerte;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).then(ok, secours);
      else secours();
    });
  }

  // ---------- Écouter et lire ----------
  // L'audio est lu par le lecteur du navigateur. La phrase entendue est mise en gras et soulignée.
  // Moment de chaque phrase : son repère « debut » (en secondes) s'il existe ; sinon, calculé
  // sur la durée de l'audio, selon la longueur de la phrase (nombre de caractères).
  // Rien n'est enregistré dans le navigateur (pas de score, pas de nouvelle clé).
  function lecture(S) {
    var L = S.lecture, ph = L.phrases;
    app.innerHTML = entete(S) +
      // La barre de lecture reste en haut de l'écran quand la page défile.
      '<div class="barre-lecture" id="barre-lecture"><audio class="lecteur-audio" id="lecteur" controls preload="metadata" src="../audio/entrainement/' + esc(L.fichier) + '"></audio></div>' +
      '<div class="carte lecture-entr">' +
      '<p class="ko" id="audio-erreur" hidden>' + E.bilingue("audioBientot") + "</p>" +
      '<div class="modes-lecture" role="group">' +
      '<button type="button" class="secondaire" id="mode-sans" aria-pressed="true">' + E.bilingue("sansTexte") + "</button>" +
      '<button type="button" class="secondaire" id="mode-avec" aria-pressed="false">' + E.bilingue("avecTexte") + "</button>" +
      '<button type="button" class="secondaire" id="ralentir" aria-pressed="false">' + E.bilingue("ralentir") + "</button></div></div>" +
      '<p class="aide" id="texte-cache">' + E.bilingue("texteCache") + "</p>" +
      '<div class="texte-lecture" id="texte-lecture" hidden><div class="aide-phrases" id="aide-phrases">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/><path d="M10 9l5 3-5 3z" class="plein"/></svg>' +
      "<span>" + E.bilingue("reecouterPhrase") + "</span></div><p>" +
      // « paragraphe: true » : la phrase commence un nouveau paragraphe.
      ph.map(function (p, i) { return (p.paragraphe && i > 0 ? "</p><p>" : "") + '<span class="phrase" role="button" tabindex="0" data-i="' + i + '">' + esc(p.t) + "</span> "; }).join("") + "</p></div>" +
      '<p class="actions">' + boutonRetour(S) + "</p>";
    brancherTraduction();

    var audio = document.getElementById("lecteur"), zone = document.getElementById("texte-lecture");
    var spans = zone.querySelectorAll(".phrase"), courante = -1, avecTexte = false;
    var moinsAnimations = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Début de chaque phrase, en secondes : le repère « debut » de l'exercice, sinon un calcul selon la longueur.
    function debuts() {
      var total = 0, cumul = 0, d = audio.duration;
      ph.forEach(function (p) { total += p.t.length; });
      return ph.map(function (p) {
        var debut = typeof p.debut === "number" ? p.debut : (isFinite(d) && total ? d * cumul / total : 0);
        cumul += p.t.length;
        return debut;
      });
    }
    function suivre() {
      if (!avecTexte) return;
      var t = audio.currentTime, deb = debuts(), k = 0;
      for (var i = 0; i < deb.length; i++) if (t + 0.05 >= deb[i]) k = i; // 0,05 s : petite marge après un saut
      if (audio.ended) k = deb.length - 1;
      if (k === courante) return;
      if (courante >= 0) spans[courante].classList.remove("en-cours");
      courante = k;
      spans[k].classList.add("en-cours");
      // Défiler seulement si la phrase sort de l'écran.
      var r = spans[k].getBoundingClientRect();
      if (r.top < document.getElementById("barre-lecture").offsetHeight || r.bottom > window.innerHeight) spans[k].scrollIntoView({ block: "center", behavior: moinsAnimations ? "auto" : "smooth" });
    }
    function mode(avec) {
      avecTexte = avec;
      zone.hidden = !avec;
      document.getElementById("texte-cache").hidden = avec;
      document.getElementById("mode-sans").setAttribute("aria-pressed", String(!avec));
      document.getElementById("mode-avec").setAttribute("aria-pressed", String(avec));
      if (courante >= 0) { spans[courante].classList.remove("en-cours"); courante = -1; }
      if (avec) suivre();
    }
    // Un appui sur une phrase : l'audio repart du début de cette phrase.
    function reecouter(i) {
      function aller() { audio.currentTime = debuts()[i]; suivre(); }
      if (audio.readyState > 0) aller(); else audio.addEventListener("loadedmetadata", aller, { once: true });
      if (audio.paused) { var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
    }
    spans.forEach(function (s, i) {
      s.addEventListener("click", function () {
        if (String(window.getSelection())) return; // l'élève sélectionne du texte
        reecouter(i);
      });
      s.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); reecouter(i); }
      });
    });
    document.getElementById("mode-sans").addEventListener("click", function () { mode(false); });
    document.getElementById("mode-avec").addEventListener("click", function () {
      mode(true);
      if (audio.paused) { audio.currentTime = 0; var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
    });
    document.getElementById("ralentir").addEventListener("click", function () {
      var lent = audio.playbackRate === 1;
      audio.playbackRate = lent ? 0.75 : 1;
      this.setAttribute("aria-pressed", String(lent));
    });
    ["timeupdate", "seeked", "ended", "loadedmetadata"].forEach(function (ev) { audio.addEventListener(ev, suivre); });
    // Pendant la lecture, on suit aussi l'audio à chaque image de l'écran (plus précis que « timeupdate »).
    function boucle() { suivre(); if (!audio.paused && !audio.ended) requestAnimationFrame(boucle); }
    audio.addEventListener("play", function () { requestAnimationFrame(boucle); });
    audio.addEventListener("error", function () {
      // Fichier introuvable : on prévient et on montre le texte.
      document.getElementById("audio-erreur").hidden = false;
      document.getElementById("aide-phrases").hidden = true;
      mode(true);
    });
  }

  // ---------- Débattre avec l'IA (production orale) ----------
  // Affiché seulement si le niveau a un prompt : data/entrainement/<niveau>/prompt_debat.js,
  // chargé par entrainement/serie.html (B2 = window.PROMPT_DEBAT_ENTR_B2, C1 = window.PROMPT_DEBAT_ENTR_C1, C2 = window.PROMPT_DEBAT_ENTR_C2). Sinon, rien ne change sur la page.
  // On copie une consigne, comme pour la production écrite. Aucun score, rien n'est enregistré.
  // Nombre d'objections annoncé sur la page : le même que dans le prompt du niveau.
  var OBJECTIONS_DEBAT = { b2: 8, c1: 12, c2: 8 };
  // Sujet avec « exercice » ("monologue" ou "jeu", A2) : partie « S'entraîner avec l'IA », avec le texte
  // window.PROMPT_PARLER_ENTR_A2_MONOLOGUE ou window.PROMPT_PARLER_ENTR_A2_JEU (data/entrainement/a2/prompt_parler.js).
  function promptDebat(P) {
    var t = window[P.exercice ? "PROMPT_PARLER_ENTR_" + niveau.toUpperCase() + "_" + P.exercice.toUpperCase() : "PROMPT_DEBAT_ENTR_" + niveau.toUpperCase()];
    return typeof t === "string" ? t : "";
  }
  // Étapes affichées pour les sujets avec « exercice » (traductions par l'IA, à faire relire).
  var ETAPE_COPIER = { fr: "Appuyez sur « Copier le prompt », ouvrez l'IA de votre choix, collez le texte et envoyez-le. Si possible, utilisez le mode vocal.", en: "Tap “Copier le prompt”, open the AI of your choice, paste the text and send it. If possible, use voice mode.", zh: "点击“Copier le prompt”，打开你选择的人工智能工具，粘贴文字并发送。如果可以，请使用语音模式。", vi: "Chạm vào “Copier le prompt”, mở AI bạn chọn, dán văn bản rồi gửi. Nếu có thể, hãy dùng chế độ giọng nói." };
  var ETAPES_PARLER = {
    monologue: [ETAPE_COPIER,
      { fr: "Parlez du sujet pendant environ deux minutes, puis dites « J'ai terminé ».", en: "Speak about the topic for about two minutes, then say « J'ai terminé ».", zh: "围绕题目说大约两分钟，然后说 « J'ai terminé »。", vi: "Nói về đề bài khoảng hai phút, rồi nói « J'ai terminé »." },
      { fr: "Répondez aux questions de l'IA. Elle vous donne ensuite un bilan sans note. Pour arrêter plus tôt, dites « fin ».", en: "Answer the AI's questions. It then gives you feedback without a mark. To stop earlier, say « fin ».", zh: "回答人工智能的问题。之后它会给你一份不打分的总结。想提前结束，请说 « fin »。", vi: "Trả lời các câu hỏi của AI. Sau đó AI đưa ra nhận xét, không chấm điểm. Để dừng sớm hơn, hãy nói « fin »." }],
    jeu: [ETAPE_COPIER,
      { fr: "Jouez votre rôle : posez vos questions, une par une. L'IA joue l'autre personne.", en: "Play your role: ask your questions one at a time. The AI plays the other person.", zh: "扮演你的角色：一个一个地提问。人工智能扮演另一个人。", vi: "Đóng vai của bạn: đặt từng câu hỏi một. AI đóng vai người kia." },
      { fr: "À la fin, dites « au revoir ». L'IA vous donne un bilan sans note. Pour arrêter plus tôt, dites « fin ».", en: "At the end, say « au revoir ». The AI gives you feedback without a mark. To stop earlier, say « fin ».", zh: "最后，请说 « au revoir »。人工智能会给你一份不打分的总结。想提前结束，请说 « fin »。", vi: "Cuối cùng, hãy nói « au revoir ». AI đưa ra nhận xét, không chấm điểm. Để dừng sớm hơn, hãy nói « fin »." }]
  };
  function blocCopier() {
    return '<p><button type="button" id="copier-debat">' + E.bilingue("copierPrompt") + '</button></p><p id="copie-debat" aria-live="polite"></p>' +
      '<details class="voir-prompt" id="voir-debat"><summary>Voir le texte copié</summary><textarea id="texte-debat" readonly rows="14" aria-label="Texte copié"></textarea></details></div>';
  }
  function debatHtml(P) {
    if (!promptDebat(P)) return "";
    var nom = NOMS_LANGUES[E.langue()];
    if (P.exercice) {
      var perso = { fr: "Bilan fait par une IA, non officiel. Ne donnez pas d'informations personnelles à l'IA : vous pouvez inventer.", en: "Feedback given by an AI, not official. Do not give the AI any personal information: you can make things up.", zh: "总结由人工智能给出，不是官方评价。不要把个人信息告诉人工智能：你可以编造。", vi: "Nhận xét do AI đưa ra, không chính thức. Đừng cung cấp thông tin cá nhân cho AI: bạn có thể tự nghĩ ra." };
      return '<h2 id="debat">' + E.bilingue("parlerIA") + '</h2><div class="carte"><p>' + E.bilingue(P.exercice === "jeu" ? "aideJeu" : "aideMonologue") + '</p><ol class="etapes">' +
        ETAPES_PARLER[P.exercice].map(function (e) { return "<li>" + esc(e.fr) + " " + E.spanTraduction(e) + "</li>"; }).join("") + "</ol>" +
        '<p class="aide">' + (nom ? "L'IA donnera aussi les explications du bilan en <b>" + nom + "</b>. " : "") + esc(perso.fr) + " " + E.spanTraduction(perso) + "</p>" + blocCopier();
    }
    return '<h2 id="debat">' + E.bilingue("debattre") + '</h2><div class="carte"><p>' + E.bilingue("aideDebat") + '</p><ol class="etapes">' +
      "<li>" + esc("Entraînez-vous d'abord seul(e) avec le minuteur. Il peut s'arrêter si vous quittez cette page.") + "</li>" +
      "<li>" + esc("Appuyez sur « Copier le prompt », puis ouvrez l'IA de votre choix, collez le texte et envoyez-le. Si possible, passez en mode vocal.") + "</li>" +
      "<li>" + esc("Présentez votre point de vue, puis dites « J'ai terminé ». L'IA vous fait environ " + OBJECTIONS_DEBAT[niveau] + " objections, une par une.") + "</li>" +
      "<li>" + esc("À la fin, l'IA vous donne un bilan sans note. Pour arrêter plus tôt, dites « fin ».") + "</li></ol>" +
      '<p class="aide">' + (nom ? "L'IA donnera aussi les explications du bilan en <b>" + nom + "</b>. " : "") +
      esc("Bilan fait par une IA, non officiel. Ne donnez pas d'informations personnelles à l'IA.") + "</p>" +
      blocCopier();
  }
  function brancherDebat(S) {
    var bouton = document.getElementById("copier-debat");
    if (!bouton) return;
    var P = S.parole, copie = document.getElementById("copie-debat"), voir = document.getElementById("texte-debat");
    // Jamais les pistes, les phrases utiles ni un modèle de réponse dans le prompt.
    function prompt() {
      var nom = NOMS_LANGUES[E.langue()], resultat = promptDebat(P);
      var valeurs = {
        "{{TITRE}}": S.titre, "{{SITUATION}}": E.fr(P.situation),
        "{{DOCUMENT}}": P.document || "", "{{PROBLEMATIQUE}}": P.problematique || "",
        "{{ROLE_ELEVE}}": E.fr(P.role || ""), "{{ROLE_IA}}": P.roleIA || "", "{{INFOS}}": P.infosIA || "",
        "{{OBJECTIFS}}": (P.aFaire || []).map(function (a) { return "- " + E.fr(a); }).join("\n"), "{{OBTENIR}}": E.fr(P.obtenir || ""),
        "{{LANGUE}}": nom && P.exercice ? " Pour chaque explication et chaque conseil du bilan, écrivez d'abord en français, puis donnez la même explication en " + nom + ", pour que je comprenne bien." :
          nom ? " Pour chaque explication et chaque conseil du bilan, écris d'abord en français, puis donne la même explication en " + nom + ", pour que je comprenne bien." : ""
      };
      // split/join : les textes sont recopiés tels quels, même avec des caractères comme « $ ».
      Object.keys(valeurs).forEach(function (cle) { resultat = resultat.split(cle).join(valeurs[cle]); });
      return resultat;
    }
    bouton.addEventListener("click", function () {
      var texte = prompt();
      voir.value = texte;
      function ok() { copie.innerHTML = '<span class="ok">✔ Prompt copié !</span> Collez-le maintenant dans l\'IA de votre choix.'; }
      function secours() {
        document.getElementById("voir-debat").open = true;
        voir.focus(); voir.select();
        var reussi = false;
        try { reussi = document.execCommand("copy"); } catch (e) {}
        if (reussi) ok();
        else copie.innerHTML = '<span class="ko">La copie automatique ne marche pas ici.</span> Le texte est sélectionné ci-dessous : copiez-le à la main.';
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).then(ok, secours);
      else secours();
    });
    document.getElementById("voir-debat").addEventListener("toggle", function () { if (!voir.value) voir.value = prompt(); });
  }

  // ---------- Production orale ----------
  // Champs facultatifs (B2), affichés seulement s'ils existent, en français seulement :
  // document (texte déclencheur ; chaque \n est un nouveau paragraphe), problematique, pistes (liste, dans un bloc fermé), conseil (phrase au-dessus du minuteur).
  // Le modèle de réponse (modele) est facultatif : sans lui, le bloc « Voir un modèle de réponse » n'est pas affiché.
  // Champs facultatifs (A2) : exercice ("monologue" ou "jeu"), questions (liste), role, note, aFaire (liste) et obtenir, traduits ;
  // roleIA et infosIA (français) vont seulement dans le texte pour l'IA, pas sur la page.
  function liste(cle, textes) {
    return textes ? "<h2>" + E.bilingue(cle) + '</h2><ul class="phrases-utiles">' + textes.map(function (t) { return "<li>" + esc(E.fr(t)) + " " + E.spanTraduction(t) + "</li>"; }).join("") + "</ul>" : "";
  }
  function texteCarte(cle, t, note) {
    return t ? "<h2>" + E.bilingue(cle) + '</h2><div class="carte"><p>' + esc(E.fr(t)) + "</p>" + E.spanTraduction(t) +
      (note ? "<p><b>" + esc(E.fr(note)) + "</b></p>" + E.spanTraduction(note) : "") + "</div>" : "";
  }
  function parole(S) {
    var P = S.parole, duree = P.duree || 120;
    app.innerHTML = entete(S) +
      '<div class="carte"><h3>' + esc(E.fr(P.situation)) + "</h3>" + E.spanTraduction(P.situation) + "</div>" +
      liste("questionsAide", P.questions) + texteCarte("votreRole", P.role, P.note) + liste("vousDevez", P.aFaire) + texteCarte("vousObtenez", P.obtenir) +
      (P.document ? '<h2>Document</h2><div class="carte">' + P.document.split("\n").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" : "") +
      (P.problematique ? '<h2>Problématique</h2><div class="carte"><p>' + esc(P.problematique) + "</p></div>" : "") +
      (P.pistes ? '<details class="carte"><summary>Voir des pistes</summary><ul>' +
        P.pistes.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></details>" : "") +
      '<h2>' + E.bilingue("phrasesUtiles") + '</h2><ul class="phrases-utiles">' +
      P.phrases.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
      (P.modele ? '<details class="carte"><summary>' + (P.exercice ? E.bilingue(P.exercice === "jeu" ? "exempleDialogue" : "exempleReponse") : esc(E.TEXTES.modele.fr)) + "</summary>" +
      P.modele.split("\n").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</details>" : "") +
      '<h2>' + E.bilingue("minuteur") + '</h2><div class="carte">' + (P.conseil ? "<p>" + esc(P.conseil) + "</p>" : "") +
      '<p class="minuteur" id="chrono"></p>' +
      '<div class="actions" style="justify-content:center"><button type="button" id="chrono-bouton">' + esc(E.TEXTES.demarrer.fr) + "</button></div></div>" +
      debatHtml(P) +
      points(P.points) +
      '<p class="actions">' + boutonRetour(S) + "</p>";
    brancherTraduction();
    brancherDebat(S);
    var reste = duree, minuterie = null, aff = document.getElementById("chrono"), bouton = document.getElementById("chrono-bouton");
    function maj() { aff.textContent = Math.floor(reste / 60) + ":" + ("0" + reste % 60).slice(-2); }
    bouton.addEventListener("click", function () {
      if (minuterie) { clearInterval(minuterie); minuterie = null; reste = duree; maj(); bouton.textContent = E.TEXTES.demarrer.fr; return; }
      bouton.textContent = E.TEXTES.arreter.fr;
      minuterie = setInterval(function () {
        reste--; maj();
        if (reste <= 0) { clearInterval(minuterie); minuterie = null; reste = duree; aff.textContent = "Terminé !"; bouton.textContent = E.TEXTES.demarrer.fr; }
      }, 1000);
    });
    maj();
  }
})();
