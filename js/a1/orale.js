// Moteur de la page « DELF A1 – Production orale (examen blanc) ».
// Copié du programme B1 (js/b1/orale.js, qui n'est pas modifié) puis adapté à l'A1 :
// partie 2 = 6 cartes tirées au hasard parmi 12 ; partie 3 = choix d'une situation sur 2.
// Sans ?sujet= : liste des sujets (data/a1/liste_orale.js).
// Avec ?sujet=1… : charge data/a1/orale_01.js… (window.SUJET_A1_ORALE).
// L'élève voit les noms des produits, sans les prix : les prix sont seulement dans le prompt (pour l'IA).
// Les exemples (questions des cartes, dialogue) s'affichent seulement après la note.
//
// Stockage : une clé séparée, « delf-a1-orale ». La clé delf-a1 (page A1 écrits) n'est jamais lue ni écrite.

(function () {
  var CLE = "delf-a1-orale";
  var PREPARATION = 10 * 60; // 10 minutes, en secondes
  var LISTE = window.LISTE_A1_ORALE || [];

  // ---------- Stockage ----------
  function lireTout() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE));
      return d && typeof d === "object" && !Array.isArray(d) ? d : {};
    } catch (e) { return {}; }
  }
  function lireSujet(n) { var s = lireTout()[n]; return s && typeof s === "object" ? s : {}; }
  function ecrireSujet(n, s) {
    var d = lireTout(); d[n] = s;
    try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) {}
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
  script.src = "../data/a1/orale_" + (n < 10 ? "0" : "") + n + ".js";
  script.onload = function () { window.SUJET_A1_ORALE ? demarrer(window.SUJET_A1_ORALE) : erreur(); };
  script.onerror = erreur;
  document.head.appendChild(script);

  function erreur() {
    document.getElementById("vue-sujet").innerHTML = '<div class="encadre"><p>Le sujet n° ' + n + " n'existe pas encore.</p></div>";
  }

  function demarrer(S) {
    document.title = "DELF A1 – Production orale – Sujet " + S.numero;
    document.getElementById("sous-titre").textContent = "Examen blanc · sujet " + S.numero + " · 5 à 7 minutes · 25 points";
    var P1 = S.parties[0], P2 = S.parties[1], P3 = S.parties[2];
    var etat = lireSujet(n);
    function sauver() { ecrireSujet(n, etat); }

    var suivant = document.getElementById("suivant");
    if (LISTE.some(function (s) { return s.numero === n + 1; })) suivant.href = "?sujet=" + (n + 1);
    else suivant.hidden = true;

    // ----- Les trois parties et la préparation -----
    app.innerHTML =
      "<h2>1. Entretien dirigé</h2>" +
      '<div class="carte"><p class="aide">' + esc(P1.infos.join(" · ")) + "</p>" +
      "<p>L'examinateur vous pose des questions simples sur vous : votre nom, votre pays, votre ville, votre vie de tous les jours. Les questions ne sont pas affichées : c'est l'IA qui vous les pose, une par une.</p></div>" +

      "<h2>2. Échange d'informations</h2>" +
      '<p class="aide">' + esc(P2.infos.join(" · ")) + "</p>" +
      '<p class="consigne">' + esc(P2.consigne.replace(" parmi les douze ci-dessous", "")) + "</p>" +
      '<div class="carte"><p id="cartes-vide">Touchez « Tirer six cartes » : 6 cartes sont choisies au hasard parmi les 12.</p>' +
      '<ul class="cartes-a1o" id="cartes"></ul>' +
      '<p class="boutons"><button type="button" id="tirer">🃏 Tirer six cartes</button></p></div>' +

      "<h2>3. Dialogue simulé</h2>" +
      '<p class="aide">' + esc(P3.infos.join(" · ")) + "</p>" +
      '<p class="consigne">' + esc(P3.consigne) + "</p>" +
      '<div class="choix-a1o">' + P3.situations.map(function (s, i) {
        return '<label class="option-a1o"><input type="radio" name="situation" value="' + i + '">' +
          "<span><b>Situation " + (i + 1) + " : " + esc(s.titre) + "</b>" +
          '<span class="produits-a1o">Produits : ' + s.prix.map(function (p) { return esc(p.produit); }).join(", ") + "</span></span></label>";
      }).join("") + "</div>" +

      "<h2>4. Préparez-vous (10 minutes, facultatif)</h2>" +
      '<div class="preparation-a1o"><p class="chrono-a1o" id="chrono" aria-live="off">10:00</p>' +
      '<p class="boutons"><button type="button" id="chrono-demarrer">▶ Démarrer la préparation (10 minutes)</button>' +
      '<button type="button" class="secondaire" id="chrono-zero">↺ Remettre à 10:00</button></p>' +
      '<p class="aide">Préparez vos 6 questions (partie 2) et ce que vous allez dire au vendeur (partie 3). Notez des mots-clés, pas des phrases entières.</p></div>';

    // ----- Partie 2 : tirage de 6 cartes parmi 12 (gardé sur cet appareil) -----
    var bTirer = document.getElementById("tirer");
    function afficherCartes() {
      var c = Array.isArray(etat.cartes) ? etat.cartes : [];
      document.getElementById("cartes").innerHTML = c.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
      document.getElementById("cartes-vide").hidden = c.length > 0;
      bTirer.textContent = c.length ? "🔄 Tirer d'autres cartes" : "🃏 Tirer six cartes";
    }
    // On garde seulement des cartes qui existent dans ce sujet.
    if (!Array.isArray(etat.cartes) || etat.cartes.length !== 6 || etat.cartes.some(function (c) { return P2.cartes.indexOf(c) < 0; })) delete etat.cartes;
    bTirer.addEventListener("click", function () {
      var paquet = P2.cartes.slice();
      for (var i = paquet.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)), t = paquet[i]; paquet[i] = paquet[k]; paquet[k] = t; }
      etat.cartes = paquet.slice(0, 6); sauver(); afficherCartes();
    });
    afficherCartes();

    // ----- Partie 3 : choix de la situation (gardé sur cet appareil) -----
    var radios = app.querySelectorAll('input[name="situation"]');
    function choisie() { for (var i = 0; i < radios.length; i++) if (radios[i].checked) return +radios[i].value; return -1; }
    for (var i = 0; i < radios.length; i++) {
      if (etat.situation === +radios[i].value) radios[i].checked = true;
      radios[i].addEventListener("change", function () { etat.situation = +this.value; sauver(); majModeles(); });
    }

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
    function prompt() {
      var s = P3.situations[Math.max(choisie(), 0)];
      var valeurs = {
        "{{QUESTIONS_P1}}": P1.questions.map(function (q, i) { return (i + 1) + ". " + q; }).join("\n"),
        "{{CARTES}}": (etat.cartes || []).join(", "),
        "{{SITUATION_TITRE}}": s.titre,
        "{{PRIX}}": s.prix.map(function (p) { return "- " + p.produit + " : " + p.prix; }).join("\n"),
        "{{BAREME}}": window.BAREME_A1_ORALE || ""
      };
      // split/join : les textes sont recopiés tels quels, même avec des caractères comme « $ ».
      var r = window.PROMPT_A1_ORALE || "";
      Object.keys(valeurs).forEach(function (c) { r = r.split(c).join(valeurs[c]); });
      return r;
    }
    function manque() {
      var m = [];
      if (!etat.cartes) m.push("tirer vos 6 cartes (partie 2)");
      if (choisie() < 0) m.push("choisir une situation (partie 3)");
      return m;
    }
    var copie = document.getElementById("copie"), voir = document.getElementById("texte-prompt");
    document.getElementById("copier").addEventListener("click", function () {
      var m = manque();
      if (m.length) { copie.innerHTML = '<span class="ko">Vous devez d\'abord ' + m.join(" et ") + ".</span>"; return; }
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
      var m = manque();
      voir.value = m.length ? "Vous devez d'abord " + m.join(" et ") + "." : prompt();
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
        (v >= 5 ? "" : "Attention : il faut au moins 5 sur 25 dans chaque épreuve.") + " Les exemples sont maintenant affichés plus bas.";
      majModeles();
    });

    // ----- Exemples : seulement après la note -----
    function majModeles() {
      var ouvert = typeof etat.score === "number";
      document.getElementById("modeles-bloque").hidden = ouvert;
      var zone = document.getElementById("modeles");
      zone.hidden = !ouvert;
      if (!ouvert) return;
      zone.innerHTML =
        '<p class="aide">Ce sont des exemples possibles, pas les seules bonnes réponses.</p>' +
        '<details class="modele-a1o" open><summary>Partie 2 – ' + esc(P2.exemplesTitre.replace(/ :$/, "")) + "</summary>" +
        '<ul class="exemples-a1o">' + P2.exemples.map(function (e) {
          var tiree = (etat.cartes || []).indexOf(e.carte) >= 0;
          return "<li" + (tiree ? ' class="tiree"' : "") + "><b>" + esc(e.carte) + "</b> → " + esc(e.question) + "</li>";
        }).join("") + "</ul></details>" +
        '<details class="modele-a1o" open><summary>Partie 3 – ' + esc(P3.dialogueTitre.charAt(0) + P3.dialogueTitre.slice(1).toLowerCase()) +
        " : " + esc(P3.situations[0].titre) + "</summary>" +
        '<div class="dialogue-a1o">' + P3.dialogue.map(function (l) {
          var m = l.match(/^([^:]+) : (.*)$/);
          return m ? '<p class="' + (m[1] === "Client" ? "client" : "vendeur") + '"><b>' + esc(m[1]) + " :</b> " + esc(m[2]) + "</p>" : "<p>" + esc(l) + "</p>";
        }).join("") + "</div></details>";
    }
    majModeles();
  }
})();
