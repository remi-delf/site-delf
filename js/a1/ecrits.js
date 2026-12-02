// Moteur de la page « DELF A1 – Compréhension des écrits (examen blanc) ».
// Copié du programme B2 (js/b2/ecrits.js, qui n'est pas modifié) puis adapté à l'A1 :
// 4 exercices, 20 QCM A/B/C, 1 / 1,5 / 2 points par question, 30 minutes.
// Sans ?sujet= : liste des sujets (data/a1/liste.js).
// Avec ?sujet=1… : charge data/a1/ecrits_01.js… (window.SUJET_A1).
// Ajouter un sujet = ajouter un fichier de données et une ligne dans data/a1/liste.js : le code ne change pas.
//
// Correction : le corrigé des fichiers donne seulement la bonne lettre (pas d'explication) :
// la page montre la bonne réponse, sans rien inventer.
//
// Stockage : une seule clé, « delf-a1 » (aucune autre clé n'est lue ni écrite, sauf
// delf-langue, lue par js/langues.js pour l'avertissement en bas de page).

(function () {
  var CLE = "delf-a1";
  var DUREE = 30 * 60; // 30 minutes, en secondes
  var LISTE = (window.LISTE_A1 && window.LISTE_A1.ecrits) || [];

  // ---------- Stockage (partie « ecrits » de delf-a1) ----------
  function lireTout() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE));
      return d && typeof d === "object" && !Array.isArray(d) ? d : {};
    } catch (e) { return {}; }
  }
  function ecrireTout(d) { try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) {} }
  function lireSujet(n) {
    var e = lireTout().ecrits;
    var s = e && e[n];
    return s && typeof s === "object" ? s : {};
  }
  function ecrireSujet(n, s) {
    var d = lireTout();
    if (!d.ecrits || typeof d.ecrits !== "object") d.ecrits = {};
    d.ecrits[n] = s;
    ecrireTout(d);
  }

  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(x) { return String(x).replace(".", ","); }
  function points(x) { return fmt(x) + " point" + (x > 1 ? "s" : ""); }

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
        (s.themes ? '<span class="themes">' + esc(s.themes) + "</span>" : "") + "</span>" +
        '<span class="etat">' + (fait ? "✔ " + fmt(f.score) + " / " + f.max : "à faire") + "</span></a></li>";
    }).join("") : '<li class="vide">Aucun sujet pour l\'instant.</li>';
    if (dejaFait) document.getElementById("rappel").open = false;
    return;
  }

  // ---------- Vue « un sujet » ----------
  document.getElementById("vue-sujet").hidden = false;
  document.getElementById("rappel").open = false;
  var retour = document.getElementById("retour");
  retour.href = "comprehension-ecrits.html";
  retour.textContent = "← Liste des sujets";
  var app = document.getElementById("app");

  var script = document.createElement("script");
  script.src = "../data/a1/ecrits_" + (n < 10 ? "0" : "") + n + ".js";
  script.onload = function () { window.SUJET_A1 ? demarrer(window.SUJET_A1) : erreur(); };
  script.onerror = erreur;
  document.head.appendChild(script);

  function erreur() {
    app.innerHTML = '<div class="encadre"><p>Le sujet n° ' + n + " n'existe pas encore.</p></div>";
    document.getElementById("fin").hidden = true;
    document.getElementById("chrono").hidden = true;
  }

  function demarrer(S) {
    document.title = "DELF A1 – Compréhension des écrits – Sujet " + S.numero;
    var questions = [];
    S.exercices.forEach(function (e) { e.questions.forEach(function (q) { q.id = e.numero + "-" + q.n; questions.push(q); }); });
    var MAX = questions.reduce(function (a, q) { return a + q.points; }, 0);
    document.getElementById("sous-titre").textContent = "Sujet " + S.numero + " · 30 minutes · " + fmt(MAX) + " points";

    var suivant = document.getElementById("suivant");
    if (LISTE.some(function (s) { return s.numero === n + 1; })) suivant.href = "?sujet=" + (n + 1);
    else suivant.hidden = true;

    // ----- Affichage des exercices -----
    app.innerHTML = S.exercices.map(function (e) {
      var d = e.document, texte;
      if (d.annonces) {
        texte = '<ul class="annonces-a1">' + d.annonces.map(function (a) {
          var m = a.match(/^(Annonce \d+) : (.*)$/);
          return m ? "<li><b>" + esc(m[1]) + " :</b> " + esc(m[2]) + "</li>" : "<li>" + esc(a) + "</li>";
        }).join("") + "</ul>";
      } else {
        texte = d.lignes.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
      }
      return '<section class="exercice-a1">' +
        "<h2>Exercice " + e.numero + " – " + esc(e.titre) + ' <span class="pts-ex">' + points(e.points) + "</span></h2>" +
        '<p class="consigne">' + esc(e.consigne) + "</p>" +
        '<details class="texte-a1" open><summary>Le document (touchez ici pour le replier ou le déplier)</summary>' +
        '<div class="lecture' + (e.numero === 2 ? " panneau" : "") + '">' + (d.titre ? "<h3>" + esc(d.titre) + "</h3>" : "") + texte + "</div></details>" +
        '<h3 class="titre-questions">Questions</h3>' +
        e.questions.map(questionHtml).join("") + "</section>";
    }).join("");

    function questionHtml(q) {
      var id = "q" + q.id;
      return '<div class="q" id="' + id + '"><b>' + q.n + ". " + esc(q.enonce) +
        ' <span class="pts">' + points(q.points) + "</span></b>" +
        '<div class="choix">' + Object.keys(q.options).map(function (L) {
          return '<label><input type="radio" name="' + id + '" value="' + L + '"> <span><b>' + L + ".</b> " + esc(q.options[L]) + "</span></label>";
        }).join("") + "</div>" +
        '<div class="fb" aria-live="polite"></div></div>';
    }

    // ----- Brouillon : réponses gardées à chaque changement -----
    var etat = lireSujet(n);
    if (!etat.reponses || typeof etat.reponses !== "object") etat.reponses = {};
    function sauver() { ecrireSujet(n, etat); }

    questions.forEach(function (q) {
      document.getElementById("q" + q.id).querySelectorAll("input[type=radio]").forEach(function (r) {
        if (etat.reponses[q.id] === r.value) r.checked = true;
        r.addEventListener("change", function () { etat.reponses[q.id] = r.value; sauver(); });
      });
    });

    // ----- Correction -----
    var resultat = document.getElementById("resultat");
    var boutonCorriger = document.getElementById("corriger");

    function score() {
      return questions.reduce(function (a, q) { return a + (etat.reponses[q.id] === q.reponse ? q.points : 0); }, 0);
    }
    function corriger() {
      etat.corrige = true;
      questions.forEach(function (q) {
        var bloc = document.getElementById("q" + q.id), fb = bloc.querySelector(".fb");
        bloc.querySelectorAll("input").forEach(function (x) { x.disabled = true; });
        var rep = etat.reponses[q.id];
        bloc.querySelectorAll(".choix label").forEach(function (l) {
          var v = l.querySelector("input").value;
          if (v === q.reponse) l.classList.add("good");
          else if (v === rep) l.classList.add("bad");
        });
        fb.innerHTML = (rep === q.reponse
          ? '<p class="ok">✔ Bonne réponse (+' + fmt(q.points) + ")</p>"
          : '<p class="ko">✘ ' + (rep ? "Réponse fausse" : "Pas de réponse") + "</p>" +
            "<p><b>Bonne réponse : " + q.reponse + ".</b> " + esc(q.options[q.reponse]) + "</p>");
      });
      boutonCorriger.hidden = true;
      var s = score();
      etat.score = s; etat.max = MAX; etat.date = new Date().toISOString().slice(0, 10);
      sauver();
      resultat.textContent = "Votre score : " + fmt(s) + " / " + fmt(MAX);
    }
    boutonCorriger.addEventListener("click", function () {
      var sans = questions.filter(function (q) { return !etat.reponses[q.id]; }).length;
      if (sans && !confirm(sans + " question" + (sans > 1 ? "s n'ont" : " n'a") + " pas de réponse. Corriger quand même ?")) return;
      corriger();
      arreterChrono();
      resultat.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    if (etat.corrige) corriger();

    document.getElementById("recommencer").addEventListener("click", function () {
      if (!confirm("Effacer toutes vos réponses de ce sujet et recommencer ?")) return;
      // Le dernier score reste affiché dans la liste des sujets.
      ecrireSujet(n, typeof etat.score === "number" ? { score: etat.score, max: etat.max, date: etat.date } : {});
      location.reload();
    });

    // ----- Chronomètre (facultatif, 30 minutes) -----
    var reste = DUREE, minuterie = null;
    var affichage = document.getElementById("chrono-temps"), bDemarrer = document.getElementById("chrono-demarrer");
    var zoneChrono = document.getElementById("chrono"), zoneMontrer = document.getElementById("chrono-montrer-zone");
    function maj() {
      affichage.textContent = reste > 0 ? Math.floor(reste / 60) + ":" + ("0" + reste % 60).slice(-2) : "Temps écoulé";
      zoneChrono.classList.toggle("fini", reste <= 0);
    }
    function arreterChrono() {
      if (minuterie) { clearInterval(minuterie); minuterie = null; }
      bDemarrer.textContent = reste < DUREE && reste > 0 ? "▶ Reprendre" : "▶ Démarrer";
    }
    bDemarrer.addEventListener("click", function () {
      if (minuterie) { arreterChrono(); return; }
      if (reste <= 0) reste = DUREE;
      bDemarrer.textContent = "⏸ Pause";
      minuterie = setInterval(function () { reste--; maj(); if (reste <= 0) arreterChrono(); }, 1000);
    });
    document.getElementById("chrono-zero").addEventListener("click", function () { reste = DUREE; arreterChrono(); maj(); });
    function montrerChrono(oui) {
      zoneChrono.hidden = !oui; zoneMontrer.hidden = oui;
      var d = lireTout(); d.chronoCache = !oui; ecrireTout(d);
    }
    document.getElementById("chrono-cacher").addEventListener("click", function () { montrerChrono(false); });
    document.getElementById("chrono-montrer").addEventListener("click", function () { montrerChrono(true); });
    if (lireTout().chronoCache) { zoneChrono.hidden = true; zoneMontrer.hidden = false; }
    maj();
  }
})();
