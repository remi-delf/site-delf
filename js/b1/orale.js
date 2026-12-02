// Moteur de la page « DELF B1 – Production orale (examen blanc) ».
// Sans ?sujet= : liste des sujets (data/b1/liste.js).
// Avec ?sujet=1… : charge data/b1/orale_01.js… (window.SUJET_B1).
// L'élève choisit une situation (partie 2) et un texte (partie 3), peut lancer les 10 minutes
// de préparation, copie le prompt (data/b1/prompt_orale.js), le colle dans une IA,
// puis enregistre sa note sur 25. Les modèles s'affichent seulement après la note.
//
// Stockage : une seule clé, « delf-b1 » (aucune autre clé n'est lue ni écrite, sauf
// delf-langue, lue par js/langues.js pour l'avertissement en bas de page).

(function () {
  var CLE = "delf-b1";
  var PREPARATION = 10 * 60; // 10 minutes, en secondes
  var LISTE = (window.LISTE_B1 && window.LISTE_B1.orale) || [];

  // ---------- Stockage ----------
  function lireTout() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE));
      return d && typeof d === "object" && !Array.isArray(d) ? d : {};
    } catch (e) { return {}; }
  }
  function lireSujet(n) {
    var o = lireTout().orale, s = o && o[n];
    return s && typeof s === "object" ? s : {};
  }
  function ecrireSujet(n, s) {
    var d = lireTout();
    if (!d.orale || typeof d.orale !== "object") d.orale = {};
    d.orale[n] = s;
    try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) {}
  }

  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(x) { return String(x).replace(".", ","); }
  function paragraphes(liste) { return liste.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""); }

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
        '<span class="etat">' + (fait ? "✔ " + fmt(f.score) + " / 25" : "à faire") + "</span></a></li>";
    }).join("") : '<li class="vide">Aucun sujet pour l\'instant.</li>';
    if (dejaFait) document.getElementById("rappel").open = false;
    return;
  }

  // ---------- Vue « un sujet » ----------
  document.getElementById("vue-sujet").hidden = false;
  document.getElementById("rappel").open = false;
  var retour = document.getElementById("retour");
  retour.href = "production-orale.html";
  retour.textContent = "← Liste des sujets";
  var app = document.getElementById("app");

  var script = document.createElement("script");
  script.src = "../data/b1/orale_" + (n < 10 ? "0" : "") + n + ".js";
  script.onload = function () { window.SUJET_B1 ? demarrer(window.SUJET_B1) : erreur(); };
  script.onerror = erreur;
  document.head.appendChild(script);

  function erreur() {
    document.getElementById("vue-sujet").innerHTML = '<div class="encadre"><p>Le sujet n° ' + n + " n'existe pas encore.</p></div>";
  }

  function demarrer(S) {
    document.title = "DELF B1 – Production orale – Sujet " + S.numero;
    document.getElementById("sous-titre").textContent = "Examen blanc · sujet " + S.numero + " · 10 à 15 minutes · 25 points";
    var P1 = S.parties[0], P2 = S.parties[1], P3 = S.parties[2];
    var etat = lireSujet(n);
    function sauver() { ecrireSujet(n, etat); }

    var suivant = document.getElementById("suivant");
    if (LISTE.some(function (s) { return s.numero === n + 1; })) suivant.href = "?sujet=" + (n + 1);
    else suivant.hidden = true;

    // ----- Les trois parties -----
    app.innerHTML =
      '<h2>1. Entretien dirigé <span class="pts-partie">3 points</span></h2>' +
      '<div class="carte"><p class="aide">' + esc(P1.infos.join(" · ")) + "</p>" +
      "<p>L'examinateur vous pose des questions sur vous : votre famille, votre enfance, votre vie de tous les jours, vos projets, vos loisirs. Les questions ne sont pas affichées : c'est l'IA qui vous les pose, une par une.</p></div>" +

      '<h2>2. Exercice en interaction <span class="pts-partie">5 points</span></h2>' +
      '<p class="aide">' + esc(P2.infos.join(" · ")) + "</p>" +
      '<p class="consigne">' + esc(P2.consigne) + "</p>" +
      '<div class="choix-b1" id="choix-situation">' + P2.situations.map(function (s, i) {
        return '<label class="option-b1"><input type="radio" name="situation" value="' + i + '">' +
          '<span><b>Situation ' + (i + 1) + " : " + esc(s.titre) + "</b>" + paragraphes(s.texte) +
          '<span class="role">' + esc(s.role) + "</span></span></label>";
      }).join("") + "</div>" +

      '<h2>3. Expression d\'un point de vue <span class="pts-partie">5 points</span></h2>' +
      '<p class="aide">' + esc(P3.infos.join(" · ")) + "</p>" +
      '<p class="consigne">' + esc(P3.consigne) + "</p>" +
      '<div class="choix-b1" id="choix-texte">' + P3.textes.map(function (t, i) {
        return '<label class="option-b1 court"><input type="radio" name="texte" value="' + i + '">' +
          "<span><b>Texte " + (i + 1) + " : " + esc(t.titre) + "</b></span></label>";
      }).join("") + "</div>" +
      '<div class="texte-b1" id="texte-choisi" hidden></div>' +
      '<div class="preparation-b1" id="preparation" hidden>' +
      '<p class="chrono-b1" id="chrono" aria-live="off">10:00</p>' +
      '<p class="boutons"><button type="button" id="chrono-demarrer">▶ Démarrer la préparation (10 minutes)</button>' +
      '<button type="button" class="secondaire" id="chrono-zero">↺ Remettre à 10:00</button></p>' +
      '<p class="aide">Notez des mots-clés et le plan de votre exposé, pas des phrases entières.</p></div>';

    // ----- Choix de la situation et du texte (gardés sur cet appareil) -----
    var radiosSituation = app.querySelectorAll('input[name="situation"]');
    var radiosTexte = app.querySelectorAll('input[name="texte"]');
    function choisi(radios) { for (var i = 0; i < radios.length; i++) if (radios[i].checked) return +radios[i].value; return -1; }
    function afficherTexte() {
      var k = choisi(radiosTexte), zone = document.getElementById("texte-choisi");
      if (k < 0) { zone.hidden = true; document.getElementById("preparation").hidden = true; return; }
      var t = P3.textes[k];
      zone.innerHTML = "<h3>" + esc(t.titre) + "</h3>" + paragraphes(t.paragraphes);
      zone.hidden = false;
      document.getElementById("preparation").hidden = false;
    }
    [[radiosSituation, "situation"], [radiosTexte, "texte"]].forEach(function (x) {
      var radios = x[0], cle = x[1];
      for (var i = 0; i < radios.length; i++) {
        if (etat[cle] === +radios[i].value) radios[i].checked = true;
        radios[i].addEventListener("change", function () {
          etat[cle] = +this.value; sauver();
          if (cle === "texte") afficherTexte();
          majModeles();
        });
      }
    });
    afficherTexte();

    // ----- Minuteur de préparation (10 minutes) -----
    var reste = PREPARATION, minuterie = null;
    var affichage = document.getElementById("chrono"), bChrono = document.getElementById("chrono-demarrer");
    function majChrono() {
      affichage.textContent = reste > 0 ? Math.floor(reste / 60) + ":" + ("0" + reste % 60).slice(-2) : "Préparation terminée";
      affichage.classList.toggle("fini", reste <= 0);
    }
    function stopChrono() {
      if (minuterie) { clearInterval(minuterie); minuterie = null; }
      bChrono.textContent = reste > 0 && reste < PREPARATION ? "▶ Reprendre" : "▶ Démarrer la préparation (10 minutes)";
    }
    bChrono.addEventListener("click", function () {
      if (minuterie) { stopChrono(); return; }
      if (reste <= 0) reste = PREPARATION;
      bChrono.textContent = "⏸ Pause";
      minuterie = setInterval(function () { reste--; majChrono(); if (reste <= 0) stopChrono(); }, 1000);
    });
    document.getElementById("chrono-zero").addEventListener("click", function () { reste = PREPARATION; stopChrono(); majChrono(); });
    majChrono();

    // ----- Prompt -----
    function numeroter(l) { return l.map(function (q, i) { return (i + 1) + ". " + q; }).join("\n"); }
    function prompt() {
      var s = P2.situations[Math.max(choisi(radiosSituation), 0)], t = P3.textes[Math.max(choisi(radiosTexte), 0)];
      var valeurs = {
        "{{QUESTIONS_P1}}": numeroter(P1.questions),
        "{{SITUATION_TITRE}}": s.titre, "{{SITUATION}}": s.texte.join("\n"), "{{ROLE}}": s.role,
        "{{TEXTE_TITRE}}": t.titre, "{{TEXTE}}": t.paragraphes.join("\n"), "{{QUESTIONS_P3}}": numeroter(t.questions),
        "{{BAREME}}": window.BAREME_B1_ORALE || ""
      };
      // split/join : les textes sont recopiés tels quels, même avec des caractères comme « $ ».
      var r = window.PROMPT_B1_ORALE || "";
      Object.keys(valeurs).forEach(function (c) { r = r.split(c).join(valeurs[c]); });
      return r;
    }
    var copie = document.getElementById("copie"), voir = document.getElementById("texte-prompt");
    document.getElementById("copier").addEventListener("click", function () {
      var manque = [];
      if (choisi(radiosSituation) < 0) manque.push("une situation (partie 2)");
      if (choisi(radiosTexte) < 0) manque.push("un texte (partie 3)");
      if (manque.length) { copie.innerHTML = '<span class="ko">Choisissez d\'abord ' + manque.join(" et ") + ".</span>"; return; }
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
    document.querySelector(".voir-prompt").addEventListener("toggle", function () {
      voir.value = choisi(radiosSituation) < 0 || choisi(radiosTexte) < 0
        ? "Choisissez d'abord une situation (partie 2) et un texte (partie 3)." : prompt();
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
        (v >= 5 ? "" : "Attention : il faut au moins 5 sur 25 dans chaque épreuve.") + " Les modèles sont maintenant affichés plus bas.";
      majModeles();
    });

    // ----- Modèles : seulement après la note -----
    function majModeles() {
      var ouvert = typeof etat.score === "number";
      document.getElementById("modeles-bloque").hidden = ouvert;
      var zone = document.getElementById("modeles");
      zone.hidden = !ouvert;
      if (!ouvert) return;
      var ks = choisi(radiosSituation), kt = choisi(radiosTexte);
      zone.innerHTML =
        '<p class="aide">Ce sont des exemples possibles, pas les seules bonnes réponses. Les modèles de vos choix sont ouverts.</p>' +
        P2.situations.map(function (s, i) {
          return '<details class="modele-b1"' + (i === ks ? " open" : "") + "><summary>Dialogue modèle – Situation " + (i + 1) + " : " + esc(s.titre) + "</summary>" +
            '<div class="dialogue-b1">' + s.dialogue.map(function (l) {
              var m = l.match(/^(Candidat|Examinateur) : (.*)$/);
              return m ? '<p class="' + (m[1] === "Candidat" ? "candidat" : "examinateur") + '"><b>' + m[1] + " :</b> " + esc(m[2]) + "</p>" : "<p>" + esc(l) + "</p>";
            }).join("") + "</div></details>";
        }).join("") +
        P3.textes.map(function (t, i) {
          return '<details class="modele-b1"' + (i === kt ? " open" : "") + "><summary>Exposé modèle – Texte " + (i + 1) + " : " + esc(t.titre) + "</summary>" +
            '<div class="expose-b1">' + paragraphes(t.expose) +
            "<h4>Questions possibles de l'examinateur</h4><ol>" + t.questions.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ol></div></details>";
        }).join("");
    }
    majModeles();
  }
})();
