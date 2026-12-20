// Moteur de la page « DELF A1 – Production écrite (examen blanc) ».
// Copié du moteur B1 (js/b1/ecrite.js, qui n'est pas modifié), adapté aux 2 exercices de l'A1.
// Sans ?sujet= : liste des sujets (data/a1/liste_ecrite.js).
// Avec ?sujet=1… : charge data/a1/ecrite_01.js… (window.SUJET_A1_ECRITE).
// Exercice 1 : une fiche de 10 cases (« Nom » est déjà rempli, grisé, et ne compte pas).
// Exercice 2 : un message (compteur de mots, 40 minimum).
// L'élève copie le prompt (data/a1/prompt_ecrite.js, avec le barème data/a1/bareme_ecrite.js),
// le colle dans une IA, puis enregistre 2 notes : exercice 1 sur 10 (entier) et exercice 2 sur 15
// (au demi-point). La page calcule le total sur 25.
// Avertissement, sans refus : exercice 2 = 13,5 ou 14,5, ou total = 23,5 ou 24,5 (impossibles avec le barème).
// L'exemple de réponse et les éléments attendus s'affichent seulement après la note.
//
// Stockage : clé existante « delf-a1 », partie « ecrite » :
//   { "1": { fiche: [10 textes], texte, ex1, ex2, score, date }, chronoCache }.
// La partie « ecrits » (compréhension des écrits A1) n'est jamais modifiée. Aucune autre clé n'est écrite ;
// delf-langue est seulement lue par js/langues.js (langue des explications de l'IA et avertissement).

(function () {
  var CLE = "delf-a1";
  var DUREE = 30 * 60; // 30 minutes, en secondes
  var MIN = 40, VIDE = 19; // 19 mots ou moins : 0 à tous les critères de l'exercice 2
  var LISTE = window.LISTE_A1_ECRITE || [];
  var NOMS_LANGUES = { en: "anglais", zh: "chinois (simplifié)", vi: "vietnamien" };

  // ---------- Stockage (seule la partie « ecrite » de delf-a1 est modifiée) ----------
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
  // Comme en A2 et en B1 : un mot = ce qui est entre deux espaces et contient une lettre ou un chiffre.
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
        '<span class="themes">' + esc(s.titre1) + " · " + esc(s.titre2) + "</span></span>" +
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
  script.src = "../data/a1/ecrite_" + (n < 10 ? "0" : "") + n + ".js";
  script.onload = function () { window.SUJET_A1_ECRITE ? demarrer(window.SUJET_A1_ECRITE) : erreur(); };
  script.onerror = erreur;
  document.head.appendChild(script);

  function erreur() {
    document.getElementById("vue-sujet").innerHTML = '<div class="encadre"><p>Le sujet n° ' + n + " n'existe pas encore.</p></div>";
  }

  function demarrer(S) {
    document.title = "DELF A1 – Production écrite – Sujet " + S.numero;
    document.getElementById("sous-titre").textContent = "Examen blanc · sujet " + S.numero + " · 30 minutes · 25 points";
    var etat = lireSujet(n);
    function sauver() { ecrireSujet(n, etat); }
    if (!Array.isArray(etat.fiche)) etat.fiche = [];

    var suivant = document.getElementById("suivant");
    if (LISTE.some(function (s) { return s.numero === n + 1; })) suivant.href = "?sujet=" + (n + 1);
    else suivant.hidden = true;

    // ----- Exercice 1 : la fiche -----
    var X1 = S.ex1, X2 = S.ex2;
    document.getElementById("exercice1").innerHTML =
      "<h3>" + esc(X1.titre) + "</h3>" +
      '<p class="consigne">' + esc(X1.consigne) + "</p>" +
      '<p class="aide">Inventez les informations. N\'écrivez pas vos vraies coordonnées.</p>' +
      '<div class="fiche-a1">' +
        '<p class="case-a1"><label for="nom-a1">Nom</label><input id="nom-a1" type="text" value="' + esc(X1.nom) + '" disabled></p>' +
        X1.champs.map(function (c, i) {
          return '<p class="case-a1"><label for="case' + i + '">' + esc(c) + "</label>" +
            '<input id="case' + i + '" type="text" autocomplete="off" spellcheck="false"></p>';
        }).join("") +
      "</div>";
    var cases = X1.champs.map(function (c, i) {
      var el = document.getElementById("case" + i);
      el.value = typeof etat.fiche[i] === "string" ? etat.fiche[i] : "";
      el.addEventListener("input", function () { etat.fiche[i] = el.value; sauver(); });
      return el;
    });

    // ----- Exercice 2 : le message -----
    document.getElementById("exercice2").innerHTML =
      "<h3>" + esc(X2.titre) + "</h3>" +
      '<p class="consigne">' + esc(X2.consigne) + "</p>" +
      '<p class="minimum">' + esc(X2.minimum) + "</p>" +
      '<label class="cache" for="texte">Votre message</label>' +
      '<textarea id="texte" class="redaction-a1" rows="9" spellcheck="false" placeholder="Écrivez votre message ici…"></textarea>' +
      '<p class="compteur" id="compteur"></p>';
    var zone = document.getElementById("texte"), compteur = document.getElementById("compteur");
    zone.value = typeof etat.texte === "string" ? etat.texte : "";
    function majCompteur() {
      var m = compter(zone.value);
      compteur.className = "compteur" + (m >= MIN ? " assez" : "");
      compteur.textContent = m + " mot" + (m > 1 ? "s" : "") + (m >= MIN ? " ✔" : " (" + MIN + " minimum)");
    }
    zone.addEventListener("input", function () { majCompteur(); etat.texte = zone.value; sauver(); });
    majCompteur();

    // ----- Langue des explications de l'IA (comme en A2) -----
    var langue = window.Langues ? Langues.lire() : "fr";
    document.getElementById("info-langue").innerHTML = NOMS_LANGUES[langue]
      ? "L'IA expliquera aussi vos erreurs en <b>" + NOMS_LANGUES[langue] + "</b>. Pour changer de langue, allez sur l'accueil."
      : "Vous pouvez choisir sur l'accueil une langue (anglais, chinois, vietnamien) : l'IA expliquera aussi vos erreurs dans cette langue.";

    // ----- Prompt -----
    function prompt() {
      var t = zone.value.trim();
      var fiche = X1.champs.map(function (c, i) { var v = cases[i].value.trim(); return c + " : " + (v || "(vide)"); }).join("\n");
      var phraseLangue = NOMS_LANGUES[langue]
        ? "\n   Après chaque explication en français, donne aussi la même explication en " + NOMS_LANGUES[langue] + ", pour que je comprenne bien."
        : "";
      var valeurs = {
        "{{SUJET1}}": X1.consigne, "{{FICHE}}": fiche,
        "{{SUJET2}}": X2.consigne, "{{MOTS2}}": String(compter(t)), "{{TEXTE2}}": t,
        "{{LANGUE}}": phraseLangue, "{{GRILLE}}": window.BAREME_A1_ECRITE || ""
      };
      // split/join : le texte de l'élève est recopié tel quel, même avec des caractères comme « $ ».
      var r = window.PROMPT_A1_ECRITE || "";
      Object.keys(valeurs).forEach(function (c) { r = r.split(c).join(valeurs[c]); });
      return r;
    }
    function videTout() { return !zone.value.trim() && cases.every(function (c) { return !c.value.trim(); }); }
    var copie = document.getElementById("copie"), voir = document.getElementById("texte-prompt");
    document.getElementById("copier").addEventListener("click", function () {
      if (videTout()) { copie.innerHTML = '<span class="ko">Votre fiche et votre texte sont vides : écrivez d\'abord vos réponses.</span>'; return; }
      var m = compter(zone.value);
      var vides = cases.filter(function (c) { return !c.value.trim(); }).length;
      var alerte = (vides ? '<br><span class="ko">Attention : ' + vides + (vides > 1 ? " cases vides" : " case vide") + " dans la fiche (0 point par case vide).</span>" : "") +
        (m <= VIDE
          ? '<br><span class="ko">Attention : votre texte a ' + m + " mot" + (m > 1 ? "s" : "") + ". Avec 19 mots ou moins, c'est 0 à tous les critères de l'exercice 2.</span>"
          : m < MIN ? '<br><span class="ko">Attention : votre texte a ' + m + " mots. Il en faut au moins " + MIN + ".</span>" : "");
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
      voir.value = videTout() ? "Écrivez d'abord vos réponses." : prompt();
    });

    // ----- Notes : exercice 1 sur 10 (entier), exercice 2 sur 15 (demi-point), total calculé -----
    var note1 = document.getElementById("note1"), note2 = document.getElementById("note2"), msg = document.getElementById("msg-note");
    if (typeof etat.ex1 === "number") note1.value = fmt(etat.ex1);
    if (typeof etat.ex2 === "number") note2.value = fmt(etat.ex2);
    document.getElementById("enregistrer").addEventListener("click", function () {
      var t1 = String(note1.value).trim(), t2 = String(note2.value).trim().replace(",", ".");
      if (!/^\d{1,2}$/.test(t1) || +t1 > 10) { msg.innerHTML = '<span class="ko">Exercice 1 : écrivez un nombre entier entre 0 et 10.</span>'; return; }
      if (!/^\d{1,2}(\.[05])?$/.test(t2) || +t2 > 15) { msg.innerHTML = '<span class="ko">Exercice 2 : écrivez une note entre 0 et 15, par demi-point (par exemple 10 ou 10,5).</span>'; return; }
      var v1 = +t1, v2 = +t2, total = v1 + v2;
      etat.ex1 = v1; etat.ex2 = v2; etat.score = total; etat.date = new Date().toISOString().slice(0, 10); sauver();
      var verif = v2 === 13.5 || v2 === 14.5 || total === 23.5 || total === 24.5;
      msg.innerHTML = '<span class="ok">✔ Note enregistrée : ' + fmt(v1) + " / 10 + " + fmt(v2) + " / 15 = " + fmt(total) + " / 25.</span>" +
        (verif ? '<br><span class="ko">Vérifiez votre note : avec ce barème, l\'exercice 2 ne peut pas être 13,5 ni 14,5, et le total ne peut pas être 23,5 ni 24,5.</span>' : "") +
        (total >= 5 ? "" : "<br>Attention : il faut au moins 5 sur 25 dans chaque épreuve.");
      majModele();
    });

    // ----- Exemple de réponse : bouton visible seulement après la note -----
    var zoneModele = document.getElementById("modele");
    function majModele() {
      var ouvert = typeof etat.score === "number";
      document.getElementById("modele-bloque").hidden = ouvert;
      document.getElementById("modele-bouton-zone").hidden = !ouvert || !zoneModele.hidden;
    }
    document.getElementById("voir-modele").addEventListener("click", function () {
      if (typeof etat.score !== "number") return;
      zoneModele.innerHTML =
        '<div class="carte modele-a1"><h3>Exemple de réponse (exercice 2)</h3>' +
        '<p class="aide">Un exemple possible, pas la seule bonne réponse. ' + esc(X2.motsModele) + ".</p>" +
        '<div class="message-a1">' + X2.modele.map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div>" +
        "<h3>Éléments attendus</h3><ul>" + X2.elements.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>";
      zoneModele.hidden = false;
      document.getElementById("modele-bouton-zone").hidden = true;
    });
    majModele();

    // ----- Chronomètre facultatif (30 minutes) -----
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
