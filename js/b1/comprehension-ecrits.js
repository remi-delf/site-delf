// Moteur de la page « DELF B1 – Compréhension des écrits (examen blanc) ».
// Écrit à partir des moteurs A2 écrits (js/ecrits.js : phrase surlignée dans le texte, note dans
// delf-progression) et A1 écrits (js/a1/ecrits.js : un seul bouton « Corriger », chronomètre).
// Ces deux fichiers ne sont pas modifiés.
// 45 minutes. Deux formats d'exercice :
// - questions à 3 choix (A, B, C) ou Vrai / Faux (sans lettres) ;
// - « format: "tableau" » : des critères, et sous chaque annonce un tableau OUI / NON (une question par ligne).
// Sans ?sujet= : liste des sujets (data/b1/liste_comprehension_ecrits.js).
// Avec ?sujet=1… : charge data/b1/comprehension_ecrits_01.js… (window.SUJET_B1_COMPREHENSION_ECRITS).
// Ajouter un sujet = ajouter un fichier de données et son numéro dans la liste : le code ne change pas.
//
// Correction (bouton « Corriger ») : bonne réponse et preuve (la phrase du texte entourée de
// <span data-s="…"> dans le fichier), surlignée dans le texte. Pas d'explication (choix du propriétaire).
// Chronomètre : affichage seulement, il ne bloque rien. Le choix « Cacher » n'est pas gardé.
//
// Stockage : clé « delf-progression » (js/progression.js), partie « b1-ecrits », écrite seulement
// à la correction. Aucune autre clé n'est écrite. Les réponses ne sont pas gardées si on ferme la page.

(function () {
  var EPREUVE = "b1-ecrits";
  var DUREE = 45 * 60; // 45 minutes, en secondes
  var NB_SUJETS = (window.LISTE_B1_COMPREHENSION_ECRITS || []).length;
  var LETTRES = "ABCDEFGH";
  var fmt = Progression.fmt;

  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  // Espace insécable avant ? ! : ; (à l'affichage seulement) : le signe ne part pas seul à la ligne.
  function fine(t) { return String(t).replace(/ ([?!:;])/g, " $1"); }

  var n = parseInt(new URLSearchParams(location.search).get("sujet"), 10);

  if (!n) {
    // ----- Vue « liste des sujets » -----
    document.getElementById("vue-liste").hidden = false;
    if (Object.keys(Progression.lire(EPREUVE)).length) document.getElementById("rappel").open = false;
    Progression.afficherListe(document.getElementById("liste"), EPREUVE, NB_SUJETS);
    return;
  }

  // ----- Vue « un sujet » -----
  document.getElementById("vue-sujet").hidden = false;
  document.getElementById("rappel").open = false;
  var retour = document.getElementById("retour");
  retour.href = "comprehension-ecrits.html";
  retour.textContent = "← Liste des sujets";
  var app = document.getElementById("app");

  var script = document.createElement("script");
  script.src = "../data/b1/comprehension_ecrits_" + (n < 10 ? "0" : "") + n + ".js";
  script.onload = function () { if (window.SUJET_B1_COMPREHENSION_ECRITS) demarrer(window.SUJET_B1_COMPREHENSION_ECRITS); else erreur(); };
  script.onerror = erreur;
  document.head.appendChild(script);

  function erreur() {
    app.innerHTML = '<div class="encadre"><p>Le sujet n° ' + n + " n'existe pas encore.</p></div>";
    document.getElementById("fin").hidden = true;
    document.getElementById("chrono").hidden = true;
  }

  function demarrer(S) {
    var questions = [];
    S.exercices.forEach(function (x, k) { x.questions.forEach(function (q) { q.k = k; q.id = "e" + k + "q" + q.n; questions.push(q); }); });
    var MAX = questions.reduce(function (a, q) { return a + q.p; }, 0);
    document.title = "DELF B1 – Compréhension des écrits – Sujet " + S.numero;
    document.getElementById("sous-titre").textContent = "Examen blanc · sujet n° " + S.numero + " · 45 minutes · " + fmt(MAX) + " points";
    var suivant = document.getElementById("suivant");
    if (n < NB_SUJETS) suivant.href = "?sujet=" + (n + 1);
    else { suivant.hidden = true; document.getElementById("dernier").hidden = false; }

    var boutonCorriger = document.getElementById("corriger");
    var resultat = document.getElementById("resultat");

    // ----- Affichage : chaque document (repliable), puis ses questions -----
    function afficher() {
      app.innerHTML = S.exercices.map(function (x, k) {
        var blocs = x.documents.map(function (d) {
          var qs = x.questions.filter(function (q) { return q.doc === d.id; });
          return '<details class="texte-b1" open id="e' + k + "-" + d.id + '"><summary>' + esc(fine(d.titreAffiche)) + "</summary>" +
            '<div class="lecture">' + fine(d.html) + "</div></details>" +
            (x.format === "tableau" ? tableauHtml(d, qs) : qs.map(questionHtml).join(""));
        }).join("");
        return '<section class="exercice-b1"><h2>' + esc(x.titre) + ' <span class="pts-ex">' + x.points + " points" + (x.bareme ? ", " + esc(x.bareme) : "") + "</span></h2>" +
          '<div class="consigne">' + paragraphes(x.consigne) +
          (x.criteres ? "<ol>" + x.criteres.map(function (c) { return "<li>" + esc(fine(c)) + "</li>"; }).join("") + "</ol>" : "") +
          (x.consigneFin ? paragraphes(x.consigneFin) : "") + "</div>" +
          blocs + "</section>";
      }).join("");
      boutonCorriger.hidden = false;
      resultat.textContent = "";
    }

    function paragraphes(t) { return t.split("\n").map(function (p) { return "<p>" + esc(fine(p)) + "</p>"; }).join(""); }

    // Tableau OUI / NON d'une annonce : une ligne par critère, un seul choix par ligne (boutons radio).
    // Chaque ligne est un <tbody> : la ligne du critère, puis la ligne de la correction (cachée avant « Corriger »).
    function tableauHtml(d, qs) {
      return '<table class="tableau-b1" aria-label="' + esc(d.titreAffiche) + '"><thead><tr><th scope="col">Critère</th>' +
        qs[0].choix.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr></thead>" +
        qs.map(function (q) {
          var id = q.id;
          return '<tbody id="' + id + '"><tr><th scope="row">' + esc(fine(q.q)) + "</th>" + q.choix.map(function (c, j) {
            return '<td class="choix"><label><input type="radio" autocomplete="off" name="' + id + '" value="' + j + '" aria-label="' + esc(q.q + " : " + c) + '"></label></td>';
          }).join("") + '</tr><tr class="ligne-fb"><td colspan="' + (q.choix.length + 1) + '"><div class="fb" aria-live="polite"></div></td></tr></tbody>';
        }).join("") + "</table>";
    }

    // OUI / NON et Vrai / Faux (2 choix) : pas de lettre devant la réponse.
    function lettre(q, j) { return q.choix.length > 2 ? "<b>" + LETTRES[j] + ".</b> " : ""; }

    function questionHtml(q) {
      var id = q.id;
      return '<div class="q" id="' + id + '"><b>' + q.n + ". " + esc(fine(q.q)) + ' <span class="pts">' + fmt(q.p) + " point</span></b>" +
        (q.precision ? "<p>" + esc(fine(q.precision)) + "</p>" : "") +
        '<div class="choix">' + q.choix.map(function (c, j) {
          return '<label><input type="radio" autocomplete="off" name="' + id + '" value="' + j + '"> <span>' + lettre(q, j) + esc(fine(c)) + "</span></label>";
        }).join("") + "</div>" +
        '<div class="fb" aria-live="polite"></div></div>';
    }

    function preuve(q) { return document.querySelector("#e" + q.k + "-" + q.doc + ' [data-s="' + q.s + '"]'); }
    function reponse(q) {
      var v = document.querySelector("#" + q.id + " input:checked");
      return v ? +v.value : null;
    }

    // ----- Correction -----
    function corriger() {
      var score = 0;
      questions.forEach(function (q) {
        var bloc = document.getElementById(q.id), rep = reponse(q), p = preuve(q);
        bloc.querySelectorAll("input").forEach(function (x) { x.disabled = true; });
        var labels = bloc.querySelectorAll(".choix label");
        labels[q.r].classList.add("good");
        if (rep !== null && rep !== q.r) labels[rep].classList.add("bad");
        if (rep === q.r) score += q.p;
        if (p) p.classList.add("hl");
        var tableau = S.exercices[q.k].format === "tableau";
        bloc.classList.add("corrige");
        bloc.querySelector(".fb").innerHTML = (rep === q.r
          ? '<p class="ok">✔ Bonne réponse</p>'
          : '<p class="ko">✘ ' + (rep === null ? "Pas de réponse" : "Réponse fausse") + "</p>" +
            "<p><b>Bonne réponse :</b> " + lettre(q, q.r) + esc(fine(q.choix[q.r])) + "</p>") +
          (p ? '<p class="preuve">' + (tableau ? "Justification" : "Preuve") + ' : « ' + esc(fine(p.textContent)) + " »</p>" +
            '<p><button type="button" class="secondaire voir" data-q="' + q.id + '">Voir dans le texte</button></p>' : "");
      });
      boutonCorriger.hidden = true;
      Progression.enregistrer(EPREUVE, n, score, MAX);
      resultat.textContent = "Votre note : " + fmt(score) + " / " + fmt(MAX);
    }

    boutonCorriger.addEventListener("click", function () {
      var sans = questions.filter(function (q) { return reponse(q) === null; }).length;
      if (sans && !confirm(sans + " question" + (sans > 1 ? "s n'ont" : " n'a") + " pas de réponse. Corriger quand même ?")) return;
      corriger();
      arreterChrono();
      resultat.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    // « Voir dans le texte » : ouvre le document s'il est replié et montre la preuve.
    app.addEventListener("click", function (ev) {
      var b = ev.target.closest("button.voir");
      if (!b) return;
      var q = questions.filter(function (x) { return x.id === b.dataset.q; })[0], p = q && preuve(q);
      if (!p) return;
      // Cadre bleu autour de la preuve demandée (les preuves voisines restent distinctes)
      app.querySelectorAll(".hl.vue").forEach(function (x) { x.classList.remove("vue"); });
      p.classList.add("vue");
      p.closest("details").open = true;
      p.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    document.getElementById("recommencer").addEventListener("click", function () {
      if (!confirm("Effacer toutes vos réponses de ce sujet et recommencer ?")) return;
      // La dernière note reste dans la liste des sujets.
      afficher();
      arreterChrono(); reste = DUREE; maj();
      scrollTo({ top: 0, behavior: "smooth" });
    });

    // ----- Chronomètre (affichage seulement, 45 minutes) -----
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
    // Cacher / afficher : rien n'est gardé (pas de nouvelle clé).
    function montrerChrono(oui) { zoneChrono.hidden = !oui; zoneMontrer.hidden = oui; }
    document.getElementById("chrono-cacher").addEventListener("click", function () { montrerChrono(false); });
    document.getElementById("chrono-montrer").addEventListener("click", function () { montrerChrono(true); });

    afficher();
    maj();
  }
})();
