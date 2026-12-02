// Moteur de la page « DELF B1 – Production écrite (examen blanc) ».
// Sans ?sujet= : liste des sujets (data/b1/liste_ecrite.js).
// Avec ?sujet=1… : charge data/b1/ecrite_01.js… (window.SUJET_B1_ECRITE).
// L'élève lit le courriel, écrit sa réponse (compteur de mots, 160 minimum, brouillon gardé),
// copie le prompt (data/b1/prompt_ecrite.js), le colle dans une IA, puis enregistre sa note sur 25.
// La réponse modèle et les points à vérifier s'affichent seulement après la note.
//
// Stockage : clé « delf-b1 », partie « ecrite » (la partie « orale » n'est jamais modifiée).
// Aucune autre clé n'est écrite ; delf-langue est seulement lue par js/langues.js (avertissement).

(function () {
  var CLE = "delf-b1";
  var DUREE = 45 * 60; // 45 minutes, en secondes
  var MIN = 160, VIDE = 79; // 79 mots ou moins : manque de matière évaluable
  var LISTE = window.LISTE_B1_ECRITE || [];

  // ---------- Stockage (seule la partie « ecrite » de delf-b1 est modifiée) ----------
  function lireTout() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE));
      return d && typeof d === "object" && !Array.isArray(d) ? d : {};
    } catch (e) { return {}; }
  }
  function partieEcrite() {
    var e = lireTout().ecrite;
    return e && typeof e === "object" && !Array.isArray(e) ? e : {};
  }
  function lireSujet(n) { var s = partieEcrite()[n]; return s && typeof s === "object" ? s : {}; }
  function ecrireEcrite(modifier) {
    var d = lireTout();
    if (!d.ecrite || typeof d.ecrite !== "object" || Array.isArray(d.ecrite)) d.ecrite = {};
    modifier(d.ecrite);
    try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) {}
  }
  function ecrireSujet(n, s) { ecrireEcrite(function (e) { e[n] = s; }); }

  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(x) { return String(x).replace(".", ","); }
  // Comme pour l'A2 : un mot = ce qui est entre deux espaces et contient une lettre ou un chiffre.
  function compter(texte) {
    return texte.split(/\s+/).filter(function (m) { return /[0-9A-Za-zÀ-ÿœŒ]/.test(m); }).length;
  }

  var n = parseInt(new URLSearchParams(location.search).get("sujet"), 10);

  // ---------- Vue « liste des sujets » ----------
  if (!n) {
    document.getElementById("vue-liste").hidden = false;
    var dejaFait = false;
    document.getElementById("liste").innerHTML = LISTE.length ? LISTE.map(function (s) {
      var f = lireSujet(s.numero), fait = typeof f.score === "number";
      if (fait) dejaFait = true;
      return '<li><a class="sujet' + (fait ? " fait" : "") + '" href="?sujet=' + s.numero + '">' +
        '<span><span class="nom">Sujet ' + s.numero + "</span>" +
        '<span class="themes">' + esc(s.objet) + " (courriel " + (/^[AEIOUYÀÂÉÈÊËÎÏÔÛÜH]/i.test(s.ami) ? "d'" : "de ") + esc(s.ami) + ")</span></span>" +
        '<span class="etat">' + (fait ? "✔ " + fmt(f.score) + " / 25" : "à faire") + "</span></a></li>";
    }).join("") : '<li class="vide">Aucun sujet pour l\'instant.</li>';
    if (dejaFait) document.getElementById("rappel").open = false;
    return;
  }

  // ---------- Vue « un sujet » ----------
  document.getElementById("vue-sujet").hidden = false;
  document.getElementById("rappel").open = false;
  var retour = document.getElementById("retour");
  retour.href = "production-ecrite.html";
  retour.textContent = "← Liste des sujets";

  var script = document.createElement("script");
  script.src = "../data/b1/ecrite_" + (n < 10 ? "0" : "") + n + ".js";
  script.onload = function () { window.SUJET_B1_ECRITE ? demarrer(window.SUJET_B1_ECRITE) : erreur(); };
  script.onerror = erreur;
  document.head.appendChild(script);

  function erreur() {
    document.getElementById("vue-sujet").innerHTML = '<div class="encadre"><p>Le sujet n° ' + n + " n'existe pas encore.</p></div>";
  }

  function demarrer(S) {
    document.title = "DELF B1 – Production écrite – Sujet " + S.numero;
    document.getElementById("sous-titre").textContent = "Examen blanc · sujet " + S.numero + " · 45 minutes · 25 points";
    var etat = lireSujet(n);
    function sauver() { ecrireSujet(n, etat); }

    var suivant = document.getElementById("suivant");
    if (LISTE.some(function (s) { return s.numero === n + 1; })) suivant.href = "?sujet=" + (n + 1);
    else suivant.hidden = true;

    // ----- Le sujet : courriel de l'ami, puis consigne -----
    document.getElementById("sujet").innerHTML =
      '<p class="consigne">' + esc(S.intro) + "</p>" +
      '<div class="courriel-b1"><p class="objet"><b>Objet :</b> ' + esc(S.objet) + "</p>" +
      S.message.map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div>" +
      '<div class="consigne-b1"><p>' + esc(S.consigne) + '</p><p class="minimum">' + esc(S.minimum) + "</p></div>";

    // ----- Réponse : compteur de mots et brouillon -----
    var zone = document.getElementById("texte"), compteur = document.getElementById("compteur");
    zone.value = typeof etat.brouillon === "string" ? etat.brouillon : "";
    function majCompteur() {
      var m = compter(zone.value);
      compteur.className = "compteur" + (m >= MIN ? " assez" : "");
      compteur.textContent = m + " mot" + (m > 1 ? "s" : "") + (m >= MIN ? " ✔" : " (" + MIN + " minimum)");
    }
    zone.addEventListener("input", function () { majCompteur(); etat.brouillon = zone.value; sauver(); });
    majCompteur();

    // ----- Prompt -----
    function prompt() {
      var t = zone.value.trim();
      var valeurs = {
        "{{INTRO}}": S.intro, "{{OBJET}}": S.objet, "{{MESSAGE}}": S.message.join("\n"),
        "{{CONSIGNE}}": S.consigne, "{{MINIMUM}}": S.minimum,
        "{{MOTS}}": String(compter(t)), "{{TEXTE}}": t,
        "{{BAREME}}": window.BAREME_B1_ECRITE || ""
      };
      // split/join : le texte de l'élève est recopié tel quel, même avec des caractères comme « $ ».
      var r = window.PROMPT_B1_ECRITE || "";
      Object.keys(valeurs).forEach(function (c) { r = r.split(c).join(valeurs[c]); });
      return r;
    }
    var copie = document.getElementById("copie"), voir = document.getElementById("texte-prompt");
    document.getElementById("copier").addEventListener("click", function () {
      var m = compter(zone.value);
      if (!zone.value.trim() || !m) { copie.innerHTML = '<span class="ko">Votre texte est vide : écrivez d\'abord votre réponse.</span>'; return; }
      var alerte = m <= VIDE
        ? '<br><span class="ko">Attention : votre texte a ' + m + " mot" + (m > 1 ? "s" : "") + ". Avec 79 mots ou moins, c'est 0 à tous les critères à l'examen.</span>"
        : m < MIN ? '<br><span class="ko">Attention : votre texte a ' + m + " mots. Il en faut au moins " + MIN + ".</span>" : "";
      var texte = prompt();
      voir.value = texte;
      function ok() { copie.innerHTML = '<span class="ok">✔ Prompt copié !</span> Collez-le maintenant dans Claude ou ChatGPT.' + alerte; }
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
    document.querySelector(".voir-prompt").addEventListener("toggle", function () {
      voir.value = zone.value.trim() ? prompt() : "Écrivez d'abord votre réponse.";
    });

    // ----- Note sur 25 -----
    var note = document.getElementById("note"), msg = document.getElementById("msg-note");
    if (typeof etat.score === "number") note.value = fmt(etat.score);
    document.getElementById("enregistrer").addEventListener("click", function () {
      var v = parseFloat(String(note.value).replace(",", "."));
      if (isNaN(v) || v < 0 || v > 25) { msg.innerHTML = '<span class="ko">Écrivez une note entre 0 et 25.</span>'; return; }
      v = Math.round(v * 2) / 2; // au demi-point
      etat.score = v; etat.date = new Date().toISOString().slice(0, 10); sauver();
      msg.innerHTML = '<span class="ok">✔ Note enregistrée : ' + fmt(v) + " / 25.</span> " +
        (v >= 5 ? "" : "Attention : il faut au moins 5 sur 25 dans chaque épreuve.");
      majModele();
    });

    // ----- Réponse modèle : bouton visible seulement après la note -----
    var zoneModele = document.getElementById("modele");
    function majModele() {
      var ouvert = typeof etat.score === "number";
      document.getElementById("modele-bloque").hidden = ouvert;
      document.getElementById("modele-bouton-zone").hidden = !ouvert || !zoneModele.hidden;
    }
    document.getElementById("voir-modele").addEventListener("click", function () {
      if (typeof etat.score !== "number") return;
      zoneModele.innerHTML =
        '<div class="carte modele-pe-b1"><h3>Réponse modèle</h3>' +
        '<p class="aide">Un exemple possible, pas la seule bonne réponse. ' + esc(S.motsModele) + ".</p>" +
        '<div class="courriel-b1">' + S.modele.map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div>" +
        "<h3>Points à vérifier</h3><ul>" + S.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>";
      zoneModele.hidden = false;
      document.getElementById("modele-bouton-zone").hidden = true;
    });
    majModele();

    // ----- Chronomètre facultatif (45 minutes) -----
    var reste = DUREE, minuterie = null;
    var affichage = document.getElementById("chrono-temps"), bDemarrer = document.getElementById("chrono-demarrer");
    var zoneChrono = document.getElementById("chrono"), zoneMontrer = document.getElementById("chrono-montrer-zone");
    function majChrono() {
      affichage.textContent = reste > 0 ? Math.floor(reste / 60) + ":" + ("0" + reste % 60).slice(-2) : "Temps écoulé";
      zoneChrono.classList.toggle("fini", reste <= 0);
    }
    function arreterChrono() {
      if (minuterie) { clearInterval(minuterie); minuterie = null; }
      bDemarrer.textContent = reste > 0 && reste < DUREE ? "▶ Reprendre" : "▶ Démarrer";
    }
    bDemarrer.addEventListener("click", function () {
      if (minuterie) { arreterChrono(); return; }
      if (reste <= 0) reste = DUREE;
      bDemarrer.textContent = "⏸ Pause";
      minuterie = setInterval(function () { reste--; majChrono(); if (reste <= 0) arreterChrono(); }, 1000);
    });
    document.getElementById("chrono-zero").addEventListener("click", function () { reste = DUREE; arreterChrono(); majChrono(); });
    function montrerChrono(oui) {
      zoneChrono.hidden = !oui; zoneMontrer.hidden = oui;
      ecrireEcrite(function (e) { e.chronoCache = !oui; });
    }
    document.getElementById("chrono-cacher").addEventListener("click", function () { montrerChrono(false); });
    document.getElementById("chrono-montrer").addEventListener("click", function () { montrerChrono(true); });
    if (partieEcrite().chronoCache) { zoneChrono.hidden = true; zoneMontrer.hidden = false; }
    majChrono();
  }
})();
