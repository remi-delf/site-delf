// Moteur de la page « DELF B2 – Production orale (examen blanc) ».
// Sans ?sujet= : tirage de 2 sujets au hasard (l'élève en choisit 1) et liste « Choisir un sujet précis »
// (data/b2/liste_orale.js).
// Avec ?sujet=1… : charge data/b2/orale_01.js… (window.SUJET_B2_ORALE). L'élève lit le document,
// lance les minuteurs (préparation 30 minutes, puis monologue 7 minutes), copie le prompt
// (data/b2/prompt_orale.js), le colle dans une IA, puis enregistre sa note sur 25 (nombre entier).
// Aucune aide sur la page : le problème à dégager, l'exposé modèle et les questions de l'examinateur
// s'affichent seulement après la note. Le problème à dégager et l'exposé modèle ne vont jamais dans le prompt.
//
// Stockage : clé existante « delf-b2 », partie « orale » : { tirage: { sujets: [a, b], choisi: n }, notes: { n: { score, date } } }.
// Les autres parties (« ecrits », « ecrite ») ne sont jamais modifiées. Aucune autre clé n'est écrite ;
// delf-langue est seulement lue par js/langues.js (avertissement).

(function () {
  var CLE = "delf-b2";
  var PREPARATION = 30 * 60, MONOLOGUE = 7 * 60; // en secondes
  var IMPOSSIBLES = [22, 24]; // totaux impossibles avec 5 critères notés 0, 1, 3 ou 5
  var LISTE = window.LISTE_B2_ORALE || [];

  // ---------- Stockage (seule la partie « orale » de delf-b2 est modifiée) ----------
  function lireTout() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE));
      return d && typeof d === "object" && !Array.isArray(d) ? d : {};
    } catch (e) { return {}; }
  }
  function objet(o) { return o && typeof o === "object" && !Array.isArray(o) ? o : {}; }
  function partieOrale() { return objet(lireTout().orale); }
  function ecrireOrale(modifier) {
    var d = lireTout();
    d.orale = objet(d.orale);
    modifier(d.orale);
    try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) {}
  }
  function lireNote(n) { return objet(objet(partieOrale().notes)[n]); }

  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function paragraphes(liste) { return liste.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""); }
  function existe(n) { return LISTE.some(function (s) { return s.numero === n; }); }
  function titreDe(n) { for (var i = 0; i < LISTE.length; i++) if (LISTE[i].numero === n) return LISTE[i].titre; return ""; }

  var n = parseInt(new URLSearchParams(location.search).get("sujet"), 10);
  if (!n) return vueTirage();
  vueSujet();

  // ---------- Vue « tirage et liste des sujets » ----------
  function vueTirage() {
    document.getElementById("vue-tirage").hidden = false;
    var bTirer = document.getElementById("tirer"), zone = document.getElementById("tirage"), msg = document.getElementById("msg-tirage");
    var dejaFait = false;

    document.getElementById("liste").innerHTML = LISTE.length ? LISTE.map(function (s) {
      var f = lireNote(s.numero), fait = typeof f.score === "number";
      if (fait) dejaFait = true;
      return '<li><a class="sujet' + (fait ? " fait" : "") + '" href="?sujet=' + s.numero + '">' +
        '<span><span class="nom">Sujet ' + s.numero + "</span>" +
        '<span class="themes">' + esc(s.titre) + "</span></span>" +
        '<span class="etat">' + (fait ? "✔ " + f.score + " / 25" : "à faire") + "</span></a></li>";
    }).join("") : '<li class="vide">Aucun sujet pour l\'instant.</li>';
    if (dejaFait) document.getElementById("rappel").open = false;

    // Tirage gardé sur cet appareil : seulement s'il contient 2 sujets différents qui existent encore.
    function tirageActuel() {
      var t = objet(partieOrale().tirage), s = t.sujets;
      return Array.isArray(s) && s.length === 2 && s[0] !== s[1] && existe(s[0]) && existe(s[1]) ? t : null;
    }
    function afficher() {
      var t = tirageActuel();
      bTirer.textContent = t ? "↺ Nouveau tirage" : "🎲 Tirer 2 sujets";
      if (!t) { zone.innerHTML = ""; return; }
      var html = "";
      t.sujets.forEach(function (k) {
        html += '<div class="texte-b1" id="sujet-tire-' + k + '"><h3>Sujet ' + k + " : " + esc(titreDe(k)) + "</h3>" +
          '<p class="aide" id="charge-' + k + '">Chargement du document…</p>' +
          '<p class="boutons"><a class="bouton choisir" data-sujet="' + k + '" href="?sujet=' + k + '">Choisir ce sujet</a></p></div>';
      });
      zone.innerHTML = html;
      zone.querySelectorAll("a.choisir").forEach(function (a) {
        a.addEventListener("click", function () { var k = +a.getAttribute("data-sujet"); ecrireOrale(function (o) { o.tirage = { sujets: t.sujets, choisi: k }; }); });
      });
      // Charge les 2 documents l'un après l'autre (chaque fichier remplit window.SUJET_B2_ORALE).
      (function suivant(i) {
        if (i >= t.sujets.length) return;
        var k = t.sujets[i], s = document.createElement("script");
        s.src = "../data/b2/orale_" + (k < 10 ? "0" : "") + k + ".js";
        s.onload = function () {
          var S = window.SUJET_B2_ORALE, p = document.getElementById("charge-" + k);
          if (S && S.numero === k && p) p.outerHTML = paragraphes(S.document);
          suivant(i + 1);
        };
        s.onerror = function () { var p = document.getElementById("charge-" + k); if (p) p.textContent = "Document introuvable."; suivant(i + 1); };
        document.head.appendChild(s);
      })(0);
    }
    bTirer.addEventListener("click", function () {
      var t = tirageActuel();
      if (t && t.choisi && !confirm("Vous avez déjà choisi un sujet dans ce tirage. Faire un nouveau tirage ?")) return;
      if (LISTE.length < 2) { msg.innerHTML = '<span class="ko">Il faut au moins 2 sujets pour faire un tirage.</span>'; return; }
      var nums = LISTE.map(function (s) { return s.numero; });
      var a = nums.splice(Math.floor(Math.random() * nums.length), 1)[0];
      var b = nums[Math.floor(Math.random() * nums.length)];
      ecrireOrale(function (o) { o.tirage = { sujets: [a, b], choisi: null }; });
      msg.textContent = "";
      afficher();
    });
    afficher();
  }

  // ---------- Vue « un sujet » ----------
  function vueSujet() {
    document.getElementById("vue-sujet").hidden = false;
    document.getElementById("rappel").open = false;
    var retour = document.getElementById("retour");
    retour.href = "production-orale.html";
    retour.textContent = "← Tirage et liste des sujets";

    var script = document.createElement("script");
    script.src = "../data/b2/orale_" + (n < 10 ? "0" : "") + n + ".js";
    script.onload = function () { window.SUJET_B2_ORALE ? demarrer(window.SUJET_B2_ORALE) : erreur(); };
    script.onerror = erreur;
    document.head.appendChild(script);
  }

  function erreur() {
    document.getElementById("vue-sujet").innerHTML = '<div class="encadre"><p>Le sujet n° ' + n + " n'existe pas encore.</p></div>";
  }

  // Minuteur réutilisable : affichage, bouton démarrer / pause, bouton remise à zéro.
  function minuteur(duree, idAff, idBouton, idZero, libelle, fin) {
    var reste = duree, minuterie = null;
    var aff = document.getElementById(idAff), b = document.getElementById(idBouton);
    function maj() {
      aff.textContent = reste > 0 ? Math.floor(reste / 60) + ":" + ("0" + reste % 60).slice(-2) : fin;
      aff.classList.toggle("fini", reste <= 0);
    }
    function stop() {
      if (minuterie) { clearInterval(minuterie); minuterie = null; }
      b.textContent = reste > 0 && reste < duree ? "▶ Reprendre" : libelle;
    }
    b.addEventListener("click", function () {
      if (minuterie) { stop(); return; }
      if (reste <= 0) reste = duree;
      b.textContent = "⏸ Pause";
      minuterie = setInterval(function () { reste--; maj(); if (reste <= 0) stop(); }, 1000);
    });
    document.getElementById(idZero).addEventListener("click", function () { reste = duree; stop(); maj(); });
    maj();
  }

  function demarrer(S) {
    document.title = "DELF B2 – Production orale – Sujet " + S.numero;
    document.getElementById("sous-titre").textContent = "Examen blanc · sujet " + S.numero + " · 30 min de préparation · 20 minutes · 25 points";
    var app = document.getElementById("app");

    app.innerHTML =
      "<h2>1. Lisez le document</h2>" +
      '<div class="texte-b1"><h3>' + esc(S.titre) + "</h3>" + paragraphes(S.document) + "</div>" +
      '<p class="consigne">' + esc(S.consigne) + "</p>" +

      "<h2>2. Préparez-vous (30 minutes)</h2>" +
      '<div class="preparation-b1">' +
      '<p class="chrono-b1" id="chrono-prep" aria-live="off">30:00</p>' +
      '<p class="boutons"><button type="button" id="prep-demarrer">▶ Démarrer la préparation (30 minutes)</button>' +
      '<button type="button" class="secondaire" id="prep-zero">↺ Remettre à 30:00</button></p></div>' +

      "<h2>3. Monologue (5 à 7 minutes)</h2>" +
      '<div class="preparation-b1">' +
      '<p class="aide">Lancez ce minuteur quand vous commencez à parler. Ensuite vient le débat (10 à 13 minutes).</p>' +
      '<p class="chrono-b1" id="chrono-mono" aria-live="off">7:00</p>' +
      '<p class="boutons"><button type="button" id="mono-demarrer">▶ Démarrer le monologue (7 minutes)</button>' +
      '<button type="button" class="secondaire" id="mono-zero">↺ Remettre à 7:00</button></p></div>';

    minuteur(PREPARATION, "chrono-prep", "prep-demarrer", "prep-zero", "▶ Démarrer la préparation (30 minutes)", "Préparation terminée");
    minuteur(MONOLOGUE, "chrono-mono", "mono-demarrer", "mono-zero", "▶ Démarrer le monologue (7 minutes)", "7 minutes : passez au débat");

    // ----- Prompt (sans le problème à dégager ni l'exposé modèle) -----
    function prompt() {
      var valeurs = {
        "{{TITRE}}": S.titre,
        "{{DOCUMENT}}": S.document.join("\n"),
        "{{QUESTIONS}}": S.questions.map(function (q, i) { return (i + 1) + ". " + q; }).join("\n"),
        "{{BAREME}}": window.BAREME_B2_ORALE || ""
      };
      // split/join : les textes sont recopiés tels quels, même avec des caractères comme « $ ».
      var r = window.PROMPT_B2_ORALE || "";
      Object.keys(valeurs).forEach(function (c) { r = r.split(c).join(valeurs[c]); });
      return r;
    }
    var copie = document.getElementById("copie"), voir = document.getElementById("texte-prompt");
    document.getElementById("copier").addEventListener("click", function () {
      var texte = prompt();
      voir.value = texte;
      function ok() { copie.innerHTML = '<span class="ok">✔ Prompt copié !</span> Collez-le maintenant dans Claude ou ChatGPT.'; }
      function secours() {
        voir.closest("details").open = true;
        voir.focus(); voir.select();
        var reussi = false;
        try { reussi = document.execCommand("copy"); } catch (e) {}
        if (reussi) ok();
        else copie.innerHTML = '<span class="ko">La copie automatique ne marche pas ici.</span> Le texte est sélectionné ci-dessous : copiez-le à la main.';
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).then(ok, secours);
      else secours();
    });
    document.querySelector(".voir-prompt").addEventListener("toggle", function () { voir.value = prompt(); });

    // ----- Note sur 25 : nombre entier, sans demi-point -----
    var note = document.getElementById("note"), msg = document.getElementById("msg-note");
    var etat = lireNote(n);
    if (typeof etat.score === "number") note.value = etat.score;
    document.getElementById("enregistrer").addEventListener("click", function () {
      var brut = String(note.value).trim();
      if (!/^\d{1,2}$/.test(brut) || +brut > 25) {
        msg.innerHTML = '<span class="ko">Écrivez un nombre entier entre 0 et 25 (pas de demi-point).</span>';
        return;
      }
      var v = +brut, date = new Date().toISOString().slice(0, 10);
      ecrireOrale(function (o) { o.notes = objet(o.notes); o.notes[n] = { score: v, date: date }; });
      etat = { score: v, date: date };
      msg.innerHTML = '<span class="ok">✔ Note enregistrée : ' + v + " / 25.</span> " +
        (IMPOSSIBLES.indexOf(v) >= 0 ? "Attention : " + v + " est impossible avec la grille (chaque critère vaut 0, 1, 3 ou 5 points). Vérifiez la note donnée par l'IA. " : "") +
        (v >= 5 ? "" : "Attention : il faut au moins 5 sur 25 dans chaque épreuve. ") +
        "Le problème à dégager, l'exposé modèle et les questions sont maintenant affichés plus bas.";
      majModeles();
    });

    // ----- Après la note : problème à dégager, exposé modèle, questions -----
    function majModeles() {
      var ouvert = typeof etat.score === "number";
      document.getElementById("modeles-bloque").hidden = ouvert;
      var zone = document.getElementById("modeles");
      zone.hidden = !ouvert;
      if (!ouvert) { zone.innerHTML = ""; return; }
      zone.innerHTML =
        '<p class="aide">Ce sont des exemples possibles, pas les seules bonnes réponses.</p>' +
        '<details class="modele-b1" open><summary>Problème à dégager</summary><div class="expose-b1"><p>' + esc(S.probleme) + "</p></div></details>" +
        '<details class="modele-b1" open><summary>Exposé modèle</summary><div class="expose-b1">' + paragraphes(S.expose) + "</div></details>" +
        '<details class="modele-b1" open><summary>Questions de l\'examinateur pour le débat</summary><div class="expose-b1"><ol>' +
        S.questions.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ol></div></details>";
    }
    majModeles();
  }
})();
