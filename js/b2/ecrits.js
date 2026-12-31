// Moteur de la page « DELF B2 – Compréhension des écrits ».
// Sans ?sujet= : liste des sujets (data/b2/liste.js).
// Avec ?sujet=1, ?sujet=2… : charge data/b2/ecrits_01.js… (window.SUJET_B2).
// Ajouter un sujet = ajouter un fichier de données et une ligne dans data/b2/liste.js : le code ne change pas.
//
// Notation : points indiqués pour chaque question dans le fichier du sujet (1 ou 1,5).
// - QCM (A, B, C) : corrigé automatiquement.
// - Vrai / faux : point donné sur « Vrai » ou « Faux » seulement ; la justification attendue
//   s'affiche pour que l'élève compare lui-même.
// - Qui pense cela (« qui ») : un bouton par personne (noms des témoignages du document), corrigé automatiquement.
//   « reponse » = le nom. Ces réponses sont gardées sous « 3-qui-1 », « 3-qui-2 »… : jamais mélangées avec d'anciennes réponses.
// - Réponse courte : la réponse attendue s'affiche ; l'élève coche « J'ai la bonne réponse ».
//
// Champ facultatif « preuve » d'une question : liste des phrases du texte qui donnent la réponse, recopiées telles quelles.
// Elles sont surlignées seulement après la correction ; le bouton « Voir dans le texte » y amène. Rien n'est enregistré.
//
// Si les questions d'un sujet changent : augmenter « version » dans son fichier (1 si absent). Un sujet corrigé dans une
// ancienne version s'ouvre alors non corrigé : l'ancien score reste jusqu'à la prochaine correction, aucune réponse n'est effacée.
//
// Si les questions d'un exercice sont renumérotées : lui donner aussi un nouveau « cle » (exemple : « v3 »). Ses réponses sont
// alors gardées sous « 1-v3-1 »… : une ancienne réponse ne peut pas passer sur une autre question.
//
// Stockage : une seule clé, « delf-b2 » (aucune autre clé n'est lue ni écrite, sauf
// delf-langue, lue par js/langues.js pour le pied de page).

(function () {
  var CLE = "delf-b2";
  var DUREE = 60 * 60; // 1 heure, en secondes
  var LISTE = (window.LISTE_B2 && window.LISTE_B2.ecrits) || [];

  // ---------- Stockage ----------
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
  script.src = "../data/b2/ecrits_" + (n < 10 ? "0" : "") + n + ".js";
  script.onload = function () { window.SUJET_B2 ? demarrer(window.SUJET_B2) : erreur(); };
  script.onerror = erreur;
  document.head.appendChild(script);

  function erreur() {
    app.innerHTML = '<div class="encadre"><p>Le sujet n° ' + n + " n'existe pas encore.</p></div>";
    document.getElementById("fin").hidden = true;
    document.getElementById("chrono").hidden = true;
  }

  function demarrer(S) {
    document.title = "DELF B2 – Compréhension des écrits – Sujet " + S.numero;
    var questions = [];
    S.exercices.forEach(function (e) { e.questions.forEach(function (q) {
      q.id = e.numero + (e.cle ? "-" + e.cle : "") + (q.type === "qui" ? "-qui-" : "-") + q.n;
      if (q.type === "qui") q.noms = e.document.temoignages.map(function (t) { return t.nom; });
      questions.push(q);
    }); });
    var MAX = questions.reduce(function (a, q) { return a + q.points; }, 0);
    document.getElementById("sous-titre").textContent = "Sujet " + S.numero + " · 1 heure · " + MAX + " points";

    var suivant = document.getElementById("suivant");
    var existe = LISTE.some(function (s) { return s.numero === n + 1; });
    if (existe) suivant.href = "?sujet=" + (n + 1); else suivant.hidden = true;

    // ----- Affichage des exercices -----
    app.innerHTML = S.exercices.map(function (e) {
      var d = e.document, texte;
      if (d.temoignages) {
        texte = d.temoignages.map(function (t) {
          return '<div class="temoin"><h4>' + esc(t.nom) + "</h4>" +
            t.paragraphes.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
        }).join("");
      } else {
        texte = d.paragraphes.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
      }
      return '<section class="exercice-b2">' +
        "<h2>" + esc(e.titre) + ' <span class="pts-ex">' + e.points + " points</span></h2>" +
        '<p class="consigne">' + esc(e.consigne) + "</p>" +
        '<details class="texte-b2" open><summary>Le texte (touchez ici pour le replier ou le déplier)</summary>' +
        '<div class="lecture"><h3>' + esc(d.titre) + "</h3>" + texte + "</div></details>" +
        "<h3 class=\"titre-questions\">Questions</h3>" +
        e.questions.map(questionHtml).join("") + "</section>";
    }).join("");

    function questionHtml(q) {
      var id = "q" + q.id, h = '<div class="q" id="' + id + '"><b>' + q.n + ". " + esc(q.enonce) +
        ' <span class="pts">' + fmt(q.points) + " point" + (q.points > 1 ? "s" : "") + "</span></b>";
      if (q.type === "qcm") {
        h += '<div class="choix">' + Object.keys(q.options).map(function (L) {
          return '<label><input type="radio" name="' + id + '" value="' + L + '"> <span><b>' + L + ".</b> " + esc(q.options[L]) + "</span></label>";
        }).join("") + "</div>";
      } else if (q.type === "qui") {
        h += '<div class="choix compacts qui">' + q.noms.map(function (nom) {
          return '<label><input type="radio" name="' + id + '" value="' + esc(nom) + '"> ' + esc(nom) + "</label>";
        }).join("") + "</div>";
      } else if (q.type === "vf") {
        h += '<div class="choix compacts vf">' + ["Vrai", "Faux"].map(function (v) {
          return '<label><input type="radio" name="' + id + '" value="' + v + '"> ' + v + "</label>";
        }).join("") + "</div>" +
          (q.aides || []).map(function (a) { return '<p class="aide">' + esc(a) + "</p>"; }).join("") +
          '<label class="cache" for="' + id + '-t">Votre justification</label>' +
          '<textarea id="' + id + '-t" rows="3" placeholder="Recopiez ici la phrase du texte…"></textarea>';
      } else {
        h += (q.aides || []).map(function (a) { return '<p class="aide">' + esc(a) + "</p>"; }).join("") +
          '<label class="cache" for="' + id + '-t">Votre réponse</label>' +
          '<textarea id="' + id + '-t" rows="3" placeholder="Écrivez votre réponse ici…"></textarea>';
      }
      return h + '<div class="fb" aria-live="polite"></div></div>';
    }

    // ----- Brouillon : réponses gardées à chaque changement -----
    var etat = lireSujet(n);
    if ((etat.version || 1) !== (S.version || 1)) { etat.corrige = false; etat.version = S.version || 1; }
    if (!etat.reponses || typeof etat.reponses !== "object") etat.reponses = {};
    if (!etat.textes || typeof etat.textes !== "object") etat.textes = {};
    if (!etat.coches || typeof etat.coches !== "object") etat.coches = {};
    function sauver() { ecrireSujet(n, etat); }

    questions.forEach(function (q) {
      var bloc = document.getElementById("q" + q.id);
      bloc.querySelectorAll("input[type=radio]").forEach(function (r) {
        if (etat.reponses[q.id] === r.value) r.checked = true;
        r.addEventListener("change", function () { etat.reponses[q.id] = r.value; sauver(); });
      });
      var t = bloc.querySelector("textarea");
      if (t) {
        t.value = typeof etat.textes[q.id] === "string" ? etat.textes[q.id] : "";
        t.addEventListener("input", function () { etat.textes[q.id] = t.value; sauver(); });
      }
    });

    // ----- Correction -----
    var resultat = document.getElementById("resultat"), conseil = document.getElementById("conseil");
    var boutonCorriger = document.getElementById("corriger");

    function score() {
      return questions.reduce(function (a, q) {
        if (q.type === "courte") return a + (etat.coches[q.id] ? q.points : 0);
        return a + (etat.reponses[q.id] === q.reponse ? q.points : 0);
      }, 0);
    }
    function majScore() {
      var s = score();
      etat.score = s; etat.max = MAX; etat.date = new Date().toISOString().slice(0, 10);
      sauver();
      resultat.textContent = "Votre score : " + fmt(s) + " / " + MAX;
      var courtes = questions.filter(function (q) { return q.type === "courte"; }).length;
      conseil.textContent = (courtes ? "Pour la question à réponse courte, comparez votre réponse avec la réponse attendue et cochez la case si elle est juste : le score se met à jour. " : "") +
        (questions.some(function (q) { return q.type === "vf"; }) ? "Pour les vrai/faux, le point compte seulement pour « Vrai » ou « Faux » : comparez vous-même votre justification avec celle du corrigé." : "");
    }

    // ----- Phrases du texte qui donnent la réponse -----
    function surligner() {
      document.querySelectorAll(".exercice-b2").forEach(function (section, k) {
        section.querySelectorAll(".lecture p").forEach(function (p) {
          var t = p.textContent, trouves = [], html = "", ici = 0;
          S.exercices[k].questions.forEach(function (q) {
            (q.preuve || []).forEach(function (ph) {
              var debut = t.indexOf(ph);
              if (ph && debut >= 0) trouves.push({ debut: debut, fin: debut + ph.length, id: q.id });
            });
          });
          trouves.sort(function (a, b) { return a.debut - b.debut; }).forEach(function (x) {
            if (x.debut < ici) return;
            html += esc(t.slice(ici, x.debut)) + '<span class="hl" data-q="' + x.id + '">' + esc(t.slice(x.debut, x.fin)) + "</span>";
            ici = x.fin;
          });
          if (ici) p.innerHTML = html + esc(t.slice(ici));
        });
      });
    }
    function preuves(id) { return app.querySelectorAll('.hl[data-q="' + id + '"]'); }
    // « Voir dans le texte » : ouvre le texte s'il est replié et entoure en bleu la phrase demandée.
    app.addEventListener("click", function (ev) {
      var b = ev.target.closest("button.voir"), liste = b ? preuves(b.dataset.q) : [];
      if (!liste.length) return;
      app.querySelectorAll(".hl.vue").forEach(function (x) { x.classList.remove("vue"); });
      liste.forEach(function (x) { x.classList.add("vue"); });
      liste[0].closest("details").open = true;
      liste[0].scrollIntoView({ behavior: "smooth", block: "center" });
    });

    function corriger() {
      etat.corrige = true;
      surligner();
      questions.forEach(function (q) {
        var bloc = document.getElementById("q" + q.id), fb = bloc.querySelector(".fb");
        bloc.querySelectorAll("input, textarea").forEach(function (x) { x.disabled = true; });
        var rep = etat.reponses[q.id];
        if (q.type !== "courte") {
          bloc.querySelectorAll(".choix label").forEach(function (l) {
            var v = l.querySelector("input").value;
            if (v === q.reponse) l.classList.add("good");
            else if (v === rep) l.classList.add("bad");
          });
          var juste = rep === q.reponse;
          fb.innerHTML = (juste ? '<p class="ok">✔ Bonne réponse (+' + fmt(q.points) + ")</p>"
                                : '<p class="ko">✘ ' + (rep ? "Réponse fausse" : "Pas de réponse") + "</p>") +
            (q.type === "qui"
              ? "<p><b>Réponse : " + esc(q.reponse) + ".</b></p><p>" + esc(q.explication) + "</p>"
              : q.type === "qcm"
              ? "<p><b>Réponse : " + q.reponse + ".</b> " + esc(q.options[q.reponse]) + "</p><p>" + esc(q.explication) + "</p>"
              : "<p><b>Réponse : " + q.reponse + ".</b></p><p><b>Justification attendue :</b> " + esc(q.explication) + "</p>" +
                '<p class="aide">Comparez avec votre justification.</p>');
        } else {
          fb.innerHTML = "<p><b>Réponse attendue :</b> " + esc(q.reponse) + "</p>" +
            '<label class="coche-b2"><input type="checkbox"' + (etat.coches[q.id] ? " checked" : "") + "> J'ai la bonne réponse (+" + fmt(q.points) + " point)</label>";
          fb.querySelector("input").addEventListener("change", function () {
            etat.coches[q.id] = this.checked; majScore();
          });
        }
        if (preuves(q.id).length) fb.insertAdjacentHTML("beforeend", '<p><button type="button" class="secondaire voir" data-q="' + q.id + '">Voir dans le texte</button></p>');
      });
      boutonCorriger.hidden = true;
      majScore();
    }
    boutonCorriger.addEventListener("click", function () {
      var sans = questions.filter(function (q) {
        return q.type === "courte" ? !(etat.textes[q.id] || "").trim() : !etat.reponses[q.id];
      }).length;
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

    // ----- Chronomètre (facultatif, 1 heure) -----
    var reste = DUREE, minuterie = null;
    var affichage = document.getElementById("chrono-temps"), bDemarrer = document.getElementById("chrono-demarrer");
    var zoneChrono = document.getElementById("chrono"), zoneMontrer = document.getElementById("chrono-montrer-zone");
    function maj() {
      affichage.textContent = reste > 0
        ? Math.floor(reste / 60) + ":" + ("0" + reste % 60).slice(-2)
        : "Temps écoulé";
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
      minuterie = setInterval(function () {
        reste--; maj();
        if (reste <= 0) arreterChrono();
      }, 1000);
    });
    document.getElementById("chrono-zero").addEventListener("click", function () { arreterChrono(); reste = DUREE; maj(); arreterChrono(); });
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
