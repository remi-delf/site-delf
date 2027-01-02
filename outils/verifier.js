// Vérification automatique des exercices du site (outils/verifier.html).
// - Lit seulement : aucun fichier modifié, rien enregistré dans le navigateur (pas de localStorage).
// - Sans IA, sans clé, sans réseau autre que le site lui-même.
// - Part des mêmes listes que le site : un fichier cité dans aucune liste n'est pas vérifié.
// ❌ erreur = problème sûr, à corriger. ⚠️ avertissement = à regarder (pas forcément une erreur).
// Le résultat est aussi gardé dans window.RESULTAT_VERIF (pour un test automatique).
(function () {
  var R; // résultat en cours
  var LANGUES = ["en", "zh", "vi"];

  // ---------- Outils ----------
  function erreur(ou, texte) { R.erreurs.push({ ou: ou, texte: texte }); }
  function avert(ou, texte) { R.avertissements.push({ ou: ou, texte: texte }); }
  function vide(v) { return typeof v !== "string" || !v.trim(); }
  function nombre(v) { return typeof v === "number" && isFinite(v); }
  // Tous les textes d'un objet, mis bout à bout (documents de formes variées).
  function textes(v) {
    if (typeof v === "string") return v;
    if (Array.isArray(v)) return v.map(textes).join(" ");
    if (v && typeof v === "object") return Object.keys(v).map(function (k) { return textes(v[k]); }).join(" ");
    return "";
  }
  function deux(n) { return (n < 10 ? "0" : "") + n; }
  // Texte simple pour comparer : sans balises, apostrophes et espaces unifiés, minuscules.
  function simple(t) {
    return String(t || "").replace(/<[^>]*>/g, " ").replace(/[’‘`]/g, "'").replace(/[  ]/g, " ")
      .replace(/\s+/g, " ").trim().toLowerCase();
  }

  // Charge un fichier de données (script) et rend la variable qu'il remplit.
  function charger(chemin, variable) {
    return new Promise(function (ok) {
      delete window[variable];
      var s = document.createElement("script");
      s.src = "../" + chemin + "?v=" + Date.now();
      s.onload = function () { R.fichiers++; R.lus.push(chemin); var v = window[variable]; delete window[variable]; s.remove(); ok(v === undefined ? null : v); };
      s.onerror = function () { s.remove(); ok(null); };
      document.head.appendChild(s);
    });
  }
  async function lire(chemin, variable, ou) {
    var v = await charger(chemin, variable);
    if (v === null) erreur(ou, "fichier introuvable ou illisible : " + chemin);
    return v;
  }

  // Vérifie qu'un audio existe et a une durée (fait à la fin, tous ensemble).
  var audios = [];
  function audio(chemin, ou) { audios.push({ chemin: chemin, ou: ou }); }
  function testerAudio(a) {
    return new Promise(function (ok) {
      var el = new Audio(), fini = false;
      function fin(f) { if (!fini) { fini = true; f(); el.removeAttribute("src"); ok(); } }
      el.preload = "metadata";
      el.onloadedmetadata = function () {
        fin(function () { R.audios++; if (!(el.duration > 0)) avert(a.ou, "audio de durée nulle : " + a.chemin); });
      };
      el.onerror = function () { fin(function () { erreur(a.ou, "audio introuvable : " + a.chemin); }); };
      setTimeout(function () { fin(function () { avert(a.ou, "audio sans réponse après 15 secondes : " + a.chemin); }); }, 15000);
      el.src = "../" + a.chemin;
    });
  }

  // Les citations « … » d'une explication doivent se trouver dans le texte source.
  function citations(e, source, ou) {
    if (!source) return;
    var src = simple(source), m, re = /«\s*([^»]+?)\s*»/g;
    while ((m = re.exec(e || ""))) {
      // « […] » et « [son] » : coupures ou mots changés dans la citation, on vérifie les morceaux autour.
      var morceaux = m[1].split(/\[[^\]]*\]|…|\.\.\./).map(function (x) { return simple(x).replace(/[.,;:!?]+$/, "").trim(); })
        .filter(function (x) { return x.length >= 3; });
      var absent = morceaux.filter(function (x) { return src.indexOf(x) < 0; });
      if (absent.length) avert(ou, "citation non trouvée telle quelle dans le texte : « " + m[1] + " »");
    }
  }
  // Choix d'une question : non vides, sans doublon.
  function choixOk(choix, ou) {
    if (!Array.isArray(choix) || choix.length < 2) { erreur(ou, "il faut au moins 2 choix"); return false; }
    var vus = {};
    // Majuscules gardées : « elle » et « ELLE » sont deux choix différents (exercices de majuscules).
    choix.forEach(function (c, i) {
      var cle = vide(c) ? "" : c.replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
      if (!cle) erreur(ou, "choix n° " + (i + 1) + " vide");
      else if (vus[cle]) erreur(ou, "choix en double : « " + c + " »");
      else vus[cle] = true;
    });
    return true;
  }
  // Aucune chaîne vide dans tout l'objet (pour les sujets de production).
  function sansVide(obj, ou, chemin) {
    if (typeof obj === "string") { if (!obj.trim()) erreur(ou, "champ vide : " + chemin); return; }
    if (Array.isArray(obj)) { if (!obj.length) erreur(ou, "liste vide : " + chemin); obj.forEach(function (x, i) { sansVide(x, ou, chemin + "[" + i + "]"); }); return; }
    if (obj && typeof obj === "object") Object.keys(obj).forEach(function (k) { sansVide(obj[k], ou, chemin ? chemin + "." + k : k); });
  }
  function traductions(obj, ou, quoi) {
    if (!obj || typeof obj !== "object") return;
    if (vide(obj.fr)) erreur(ou, quoi + " : texte français vide");
    var manque = LANGUES.filter(function (l) { return vide(obj[l]); });
    if (manque.length) avert(ou, quoi + " : traduction manquante (" + manque.join(", ") + ")");
  }
  function total(points, attendu, ou, quoi) {
    if (Math.abs(points - attendu) > 0.001) erreur(ou, quoi + " : " + points + " points au lieu de " + attendu);
  }

  // ---------- Examens : compréhension (A2 écrits et oral, A1 et B1 oral) ----------
  // sansExplication (A1 et B1 oral) : pas de phrase d'explication, mais une phrase surlignée obligatoire.
  function sujetA2(S, ou, oral, sansExplication) {
    var somme = 0;
    (S.exercices || []).forEach(function (ex, i) {
      var oe = ou + " · exercice " + (i + 1), docs = {}, p = 0;
      if (!nombre(ex.points)) erreur(oe, "points de l'exercice absents");
      if (vide(ex.consigne)) erreur(oe, "consigne vide");
      if (oral) ["lecture", "pause", "apres"].forEach(function (k) { if (!(ex[k] > 0)) erreur(oe, "durée « " + k + " » absente"); });
      (ex.documents || []).forEach(function (d) {
        if (docs[d.id]) erreur(oe, "document « " + d.id + " » en double");
        docs[d.id] = oral ? d.transcription : d.html;
        if (vide(docs[d.id])) erreur(oe, "document « " + d.id + " » vide");
        if (oral) { if (vide(d.audio)) avert(oe, "audio pas encore reçu (document « " + d.id + " »)"); else audio("audio/" + d.audio, oe); }
      });
      var tout = Object.keys(docs).map(function (k) { return docs[k]; }).join(" ") + " " + (ex.intro || "");
      (ex.questions || []).forEach(function (q, j) {
        var oq = oe + " · question " + (j + 1);
        if (vide(q.q)) erreur(oq, "question vide");
        if (choixOk(q.choix, oq) && !(Number.isInteger(q.r) && q.r >= 0 && q.r < q.choix.length))
          erreur(oq, "la bonne réponse (n° " + (nombre(q.r) ? q.r + 1 : "?") + ") n'existe pas parmi les " + q.choix.length + " choix");
        if (!(q.p > 0)) erreur(oq, "points absents"); else p += q.p;
        if (sansExplication) { if (vide(q.s)) erreur(oq, "phrase à surligner absente"); }
        else if (vide(q.e)) erreur(oq, "explication vide");
        if (q.doc !== undefined && docs[q.doc] === undefined) erreur(oq, "document « " + q.doc + " » introuvable");
        else if (q.s && docs[q.doc] !== undefined && String(docs[q.doc]).indexOf('data-s="' + q.s + '"') < 0)
          erreur(oq, "phrase à surligner « " + q.s + " » introuvable dans le document « " + q.doc + " »");
        citations(q.e, tout + " " + (q.choix || []).join(" "), oq);
      });
      if (nombre(ex.points)) { total(p, ex.points, oe, "total des questions"); somme += ex.points; }
    });
    total(somme, 25, ou, "total du sujet");
  }

  // ---------- Examen B1 écrits : contrôles en plus de sujetA2 ----------
  // Questions : 3 choix ou Vrai / Faux, 1 ou 1,5 point chacune ; 25 questions s'il n'y a pas de tableau.
  // Exercice « tableau » : sous chaque annonce, les mêmes critères dans le même ordre, choix OUI / NON, 0,5 point par ligne.
  // Partout : chaque preuve surlignée une seule fois ; aucun chiffre dans les textes (sauf le numéro du critère et les âges, « 22 ans »).
  function sujetB1Ecrits(S, ou) {
    var nb = 0, avecTableau = false;
    (S.exercices || []).forEach(function (ex, i) {
      var oe = ou + " · exercice " + (i + 1), tableau = ex.format === "tableau";
      if (tableau) {
        avecTableau = true;
        var attendus = (ex.criteres || []).map(function (c, k) { return (k + 1) + ". " + c; });
        if (attendus.length !== 4) erreur(oe, "il faut exactement 4 critères");
        if (vide(ex.consigneFin)) erreur(oe, "fin de la consigne vide");
        (ex.documents || []).forEach(function (d) {
          var lignes = (ex.questions || []).filter(function (q) { return q.doc === d.id; }).map(function (q) { return q.q; });
          if (lignes.join("|") !== attendus.join("|")) erreur(oe, "annonce « " + d.id + " » : les lignes du tableau ne sont pas les critères");
        });
      }
      var html = (ex.documents || []).map(function (d) { return d.html || ""; }).join(" ");
      var lu = [ex.consigne].concat((ex.documents || []).map(function (d) { return d.html; })).join(" ");
      (ex.questions || []).forEach(function (q, j) {
        nb++;
        var oq = oe + " · question " + (q.n || j + 1);
        lu += " " + (tableau ? String(q.q).replace(/^\d\. /, "") : q.q) + " " + (q.choix || []).join(" ");
        if (tableau) {
          if ((q.choix || []).join("|") !== "OUI|NON") erreur(oq, "les choix doivent être OUI et NON");
          if (q.p !== 0.5) erreur(oq, "il faut 0,5 point par ligne");
        } else {
          if (!Array.isArray(q.choix) || (q.choix.length !== 3 && q.choix.join("|") !== "Vrai|Faux")) erreur(oq, "il faut 3 choix, ou Vrai et Faux");
          if (q.p !== 1 && q.p !== 1.5) erreur(oq, "il faut 1 ou 1,5 point par question");
        }
        var fois = html.split('data-s="' + q.s + '"').length - 1;
        if (fois !== 1) erreur(oq, "preuve surlignée " + fois + " fois au lieu d'une");
        var m = html.match(new RegExp('<span data-s="' + q.s + '">([^<]*)</span>'));
        if (m && !m[1].trim()) erreur(oq, "preuve vide");
      });
      var chiffres = lu.replace(/<[^>]*>/g, " ").replace(/\b\d+ ans\b/g, " ").match(/\d/g);
      if (chiffres) erreur(oe, "chiffre écrit en chiffres dans les textes ou les questions : " + chiffres.join(" "));
    });
    if (!avecTableau && nb !== 25) erreur(ou, nb + " questions au lieu de 25");
  }

  // ---------- Examens : compréhension A1 et B2 (options A, B, C…) ----------
  function sujetOptions(S, ou, b2) {
    var somme = 0;
    (S.exercices || []).forEach(function (ex, i) {
      var oe = ou + " · exercice " + (i + 1), p = 0, preuvesVues = {};
      var doc = textes(ex.document);
      if (vide(ex.consigne)) erreur(oe, "consigne vide");
      if (!doc.trim()) erreur(oe, "document vide");
      (ex.questions || []).forEach(function (q, j) {
        var oq = oe + " · question " + (q.n || j + 1);
        if (vide(q.enonce)) erreur(oq, "question vide");
        if (!(q.points > 0)) erreur(oq, "points absents"); else p += q.points;
        var type = q.type || "qcm";
        // Phrases à surligner (B2) : chacune une seule fois dans le texte, jamais pour deux questions ; « qui » : dans le témoignage de la bonne personne.
        if (b2 && (type === "qcm" || type === "qui")) {
          if (!Array.isArray(q.preuve) || !q.preuve.length) erreur(oq, "phrase à surligner absente");
          else q.preuve.forEach(function (ph) {
            var lus = type === "qui" ? ((ex.document || {}).temoignages || []).filter(function (t) { return t.nom === q.reponse; }) : [ex.document || {}];
            var fois = lus.reduce(function (a, d) { return a + (d.paragraphes || []).reduce(function (s, t) { return s + (vide(ph) ? 0 : t.split(ph).length - 1); }, 0); }, 0);
            if (fois !== 1) erreur(oq, "phrase à surligner trouvée " + fois + " fois au lieu d'une : « " + ph + " »");
            if (preuvesVues[ph]) erreur(oq, "phrase déjà surlignée pour la question " + preuvesVues[ph]);
            preuvesVues[ph] = q.n || j + 1;
          });
        }
        if (type === "qcm") {
          var cles = q.options ? Object.keys(q.options) : [];
          if (choixOk(cles.map(function (k) { return q.options[k]; }), oq) && cles.indexOf(q.reponse) < 0)
            erreur(oq, "la bonne réponse « " + q.reponse + " » n'existe pas parmi les choix " + cles.join(", "));
        } else if (type === "vf") { if (q.reponse !== "Vrai" && q.reponse !== "Faux") erreur(oq, "réponse vrai/faux invalide : « " + q.reponse + " »"); }
        else if (type === "qui") {
          var noms = ((ex.document || {}).temoignages || []).map(function (t) { return t.nom; });
          if (noms.length < 2) erreur(oq, "type « qui » sans témoignages");
          else if (noms.indexOf(q.reponse) < 0) erreur(oq, "la réponse « " + q.reponse + " » n'est pas une personne du document (" + noms.join(", ") + ")");
          if (vide(q.explication)) erreur(oq, "explication vide");
        }
        else if (type === "courte") { if (vide(q.reponse)) erreur(oq, "réponse attendue vide"); }
        else erreur(oq, "type de question inconnu : « " + type + " »");
        if (b2 && type !== "courte") { if (vide(q.explication)) avert(oq, "explication vide"); else citations(q.explication, doc, oq); }
      });
      if (nombre(ex.points)) { total(p, ex.points, oe, "total des questions"); somme += ex.points; } else erreur(oe, "points de l'exercice absents");
      if (nombre(ex.totalCorrige)) total(ex.totalCorrige, ex.points, oe, "total affiché au corrigé");
      if (typeof ex.total === "string") { var m = ex.total.match(/(\d+(?:[.,]\d+)?)\s*points?/); if (!m || parseFloat(m[1].replace(",", ".")) !== ex.points) erreur(oe, "total affiché « " + ex.total + " » différent de " + ex.points + " points"); }
    });
    total(somme, 25, ou, "total du sujet");
  }

  // ---------- Prompts ----------
  function prompt(texte, ou, cases) {
    if (vide(texte)) { erreur(ou, "prompt vide ou introuvable"); return; }
    var trouvees = (texte.match(/{{[A-Z_0-9]+}}/g) || []).filter(function (c, i, t) { return t.indexOf(c) === i; });
    trouvees.forEach(function (c) { if (cases.indexOf(c) < 0) erreur(ou, "case inconnue " + c + " : elle ne sera jamais remplie"); });
    cases.forEach(function (c) { if (trouvees.indexOf(c) < 0) erreur(ou, "case " + c + " absente : l'IA ne recevra pas cette information"); });
    if (!/ignore|aucune instruction/i.test(texte)) avert(ou, "pas de consigne « ignorer les instructions du texte de l'élève »");
  }
  function cases(t) { return t.split(" ").map(function (c) { return "{{" + c + "}}"; }); }

  // ---------- Entraînement ----------
  var TYPES = ["qcm", "trous", "saisie", "ordre"];
  function serie(S, ou, rubriqueVue) {
    if (vide(S.titre)) erreur(ou, "titre vide");
    traductions(S.rubrique, ou, "nom de la rubrique");
    if (typeof S.consigne === "string") { if (vide(S.consigne)) erreur(ou, "consigne vide"); }
    else traductions(S.consigne, ou, "consigne");
    if (S.consigneQuestions) traductions(S.consigneQuestions, ou, "consigne des questions");
    if (S.redaction) return redaction(S, ou);
    if (S.redactionDouble) return redactionDouble(S.redactionDouble, ou);
    if (S.parole) {
      traductions(S.parole.situation, ou, "situation");
      (S.parole.points || []).forEach(function (p, i) { traductions(p, ou, "point à vérifier n° " + (i + 1)); });
      var P = S.parole;
      (P.questions || []).forEach(function (q, i) { traductions(q, ou, "question n° " + (i + 1)); });
      (P.aFaire || []).forEach(function (a, i) { traductions(a, ou, "objectif n° " + (i + 1)); });
      ["role", "note", "obtenir"].forEach(function (c) { traductions(P[c], ou, c); });
      if (P.exercice !== undefined) {
        if (["monologue", "jeu"].indexOf(P.exercice) < 0) erreur(ou, "exercice inconnu « " + P.exercice + " »");
        (P.exercice === "jeu" ? ["role", "aFaire", "obtenir", "roleIA", "infosIA"] : ["questions"]).forEach(function (c) { if (!P[c]) erreur(ou, "champ absent : " + c); });
      }
      if (!(nombre(S.parole.duree) && S.parole.duree > 0)) erreur(ou, "durée du minuteur absente ou pas un nombre positif");
      return sansVide(S.parole, ou, "parole");
    }
    if (S.lecture) {
      if (vide(S.lecture.fichier)) erreur(ou, "audio non indiqué"); else audio("audio/entrainement/" + S.lecture.fichier, ou);
      var avant = -1;
      (S.lecture.phrases || []).forEach(function (ph, i) {
        if (vide(ph.t)) erreur(ou, "phrase n° " + (i + 1) + " vide");
        if (ph.debut !== undefined) { if (!(ph.debut > avant)) erreur(ou, "repère de temps de la phrase n° " + (i + 1) + " pas après le précédent"); avant = ph.debut; }
      });
      if (!(S.lecture.phrases || []).length) erreur(ou, "aucune phrase");
      return;
    }
    var source = "";
    if (S.document) source += " " + (S.document.texte || "");
    if (S.audio) {
      if (vide(S.audio.fichier)) erreur(ou, "audio non indiqué"); else audio("audio/entrainement/" + S.audio.fichier, ou);
      source += " " + [].concat(S.audio.script || []).join(" ");
    }
    if (!(S.items || []).length) erreur(ou, "aucun exercice");
    var questions = {};
    (S.items || []).forEach(function (it, i) {
      var oi = ou + " · exercice " + (i + 1);
      if (TYPES.indexOf(it.type) < 0) { erreur(oi, "type inconnu « " + it.type + " » : le site le saute sans rien dire"); return; }
      var enonce = it.question || it.texte || (it.mots || []).join(" ");
      if (vide(enonce)) erreur(oi, "énoncé vide");
      else if (questions[simple(enonce)] && it.type !== "ordre") avert(oi, "même énoncé que l'exercice " + questions[simple(enonce)]);
      else questions[simple(enonce)] = i + 1;
      if (vide(it.e)) erreur(oi, "explication vide");
      if (it.type === "qcm") {
        if (choixOk(it.choix, oi) && !(Number.isInteger(it.r) && it.r >= 0 && it.r < it.choix.length))
          erreur(oi, "la bonne réponse (n° " + (nombre(it.r) ? it.r + 1 : "?") + ") n'existe pas parmi les " + it.choix.length + " choix");
      } else if (it.type === "trous") {
        var trous = (String(it.texte || "").match(/_{3,}/g) || []).length;
        if (!Array.isArray(it.reponses) || trous !== it.reponses.length) erreur(oi, trous + " trou(s) pour " + ((it.reponses || []).length) + " réponse(s)");
        (it.reponses || []).forEach(function (r, k) { if (!Array.isArray(r) || !r.length || r.some(vide)) erreur(oi, "réponse du trou n° " + (k + 1) + " vide"); });
      } else if (it.type === "saisie") {
        if (!Array.isArray(it.reponses) || !it.reponses.length || it.reponses.some(vide)) erreur(oi, "réponse attendue vide");
      } else if (it.type === "ordre") {
        // Une étiquette peut contenir plusieurs mots (« en train de ») : on cherche un ordre des étiquettes qui donne exactement la solution.
        var mots = it.mots || [], solution = String(it.solution || "").split(/\s+/).filter(Boolean).join(" ");
        var forme = function (reste, m) {
          if (!m.length) return reste === "";
          return m.some(function (x, k) { return (reste + " ").indexOf(x + " ") === 0 && forme(reste.slice(x.length + 1), m.slice(0, k).concat(m.slice(k + 1))); });
        };
        if (!solution || !mots.length || mots.some(vide) || !forme(solution, mots)) erreur(oi, "les mots donnés ne forment pas la solution « " + it.solution + " »");
      }
      if (source.trim()) citations(it.e, source + " " + (it.choix || []).join(" "), oi);
    });
  }
  function redaction(S, ou) {
    var R2 = S.redaction, min = R2.minimum;
    if (!(min > 0)) { erreur(ou, "minimum de mots absent"); return; }
    var fr = typeof S.consigne === "string" ? S.consigne : (S.consigne || {}).fr || "";
    var m = fr.match(/(\d+) mots minimum/);
    if (!m) avert(ou, "la consigne n'indique pas « " + min + " mots minimum »");
    else if (+m[1] !== min) avert(ou, "minimum différent : " + m[1] + " mots dans la consigne, " + min + " dans le réglage");
    if (R2.noteDocuments) traductions(R2.noteDocuments, ou, "phrase sur le dossier");
    if (R2.documents) {
      if (!Array.isArray(R2.documents) || !R2.documents.length) erreur(ou, "dossier sans document");
      else R2.documents.forEach(function (d, i) { if (vide(d.titre)) erreur(ou, "document n° " + (i + 1) + " sans titre"); if (vide(d.texte)) erreur(ou, "document n° " + (i + 1) + " vide"); });
    }
    var pts = R2.points || [];
    if (!pts.length) erreur(ou, "aucun point à vérifier");
    pts.forEach(function (p, i) { traductions(p, ou, "point à vérifier n° " + (i + 1)); });
    var pm = pts.map(function (p) { return (p.fr || "").match(/au moins (\d+) mots/); }).filter(Boolean);
    if (!pm.length) avert(ou, "aucun point « au moins " + min + " mots »");
    pm.forEach(function (x) { if (+x[1] !== min) avert(ou, "minimum différent : " + x[1] + " mots dans les points à vérifier, " + min + " dans le réglage"); });
  }
  // C1 : synthèse et essai. Réglages, consignes (même nombre de lignes dans chaque langue), documents, repères et points.
  function redactionDouble(D, ou) {
    sansVide(D, ou, "redactionDouble");
    if ((D.documents || []).length !== 2) erreur(ou, "il faut 2 documents");
    (D.documents || []).forEach(function (d, i) { ["titre", "auteur", "texte"].forEach(function (c) { if (vide(d[c])) erreur(ou, "document n° " + (i + 1) + " : " + c + " absent"); }); });
    ["synthese", "essai"].forEach(function (n) {
      var P = D[n];
      if (!P) { erreur(ou, "partie absente : " + n); return; }
      if (!(P.zero > 0 && P.minimum > P.zero)) erreur(ou, n + " : réglages du nombre de mots absents ou faux");
      if (n === "synthese" && !(P.maximum > P.minimum && P.long > P.maximum)) erreur(ou, n + " : maximum de mots absent ou faux");
      if (vide(P.reperes)) erreur(ou, n + " : repères de correction absents");
      traductions(P.consigne, ou, "consigne (" + n + ")");
      var lignes = Object.keys(P.consigne || {}).map(function (l) { return String(P.consigne[l]).split("\n").length; });
      if (lignes.some(function (x) { return x !== lignes[0]; })) erreur(ou, n + " : la consigne n'a pas le même nombre de lignes dans chaque langue");
    });
    if (!(D.points || []).length) erreur(ou, "aucun point à vérifier");
    (D.points || []).forEach(function (p, i) { traductions(p, ou, "point à vérifier n° " + (i + 1)); });
    var tout = (D.points || []).map(function (p) { return p.fr; }).join(" ");
    if (D.synthese && tout.indexOf("entre " + D.synthese.minimum + " et " + D.synthese.maximum + " mots") < 0) avert(ou, "points à vérifier : longueur de la synthèse absente ou différente");
    if (D.essai && tout.indexOf("au moins " + D.essai.minimum + " mots") < 0) avert(ou, "points à vérifier : longueur de l'essai absente ou différente");
  }

  // ---------- Déroulement ----------
  async function examens() {
    // A1
    var a1 = await lire("data/a1/liste.js", "LISTE_A1", "A1 · liste");
    for (const s of (a1 && a1.ecrits) || []) { const S = await lire("data/a1/ecrits_" + deux(s.numero) + ".js", "SUJET_A1", "A1 · Compréhension des écrits · sujet " + s.numero); if (S) sujetOptions(S, "A1 · Compréhension des écrits · sujet " + s.numero, false); }
    var a1o = await lire("data/a1/liste_orale.js", "LISTE_A1_ORALE", "A1 · liste orale");
    for (const s of a1o || []) {
      const ou = "A1 · Production orale · sujet " + s.numero, S = await lire("data/a1/orale_" + deux(s.numero) + ".js", "SUJET_A1_ORALE", ou);
      if (S) { sansVide(S, ou, ""); if ((S.entete || []).indexOf("Total : 25 points") < 0) erreur(ou, "l'en-tête n'indique pas « Total : 25 points »"); }
    }
    var a1co = await lire("data/a1/liste_comprehension_oral.js", "LISTE_A1_COMPREHENSION_ORAL", "A1 · liste compréhension de l'oral");
    for (const n of a1co || []) { const ou = "A1 · Compréhension de l'oral · sujet " + n, S = await lire("data/a1/comprehension_oral_" + deux(n) + ".js", "SUJET_A1_COMPREHENSION_ORAL", ou); if (S) sujetA2(S, ou, true, true); }
    prompt(await charger("data/a1/prompt_orale.js", "PROMPT_A1_ORALE"), "A1 · prompt production orale", cases("BAREME CARTES PRIX QUESTIONS_P1 SITUATION_TITRE"));
    var b = await charger("data/a1/bareme_orale.js", "BAREME_A1_ORALE"); if (vide(b)) erreur("A1 · barème production orale", "barème vide ou introuvable");
    // A2
    var a2 = await lire("data/a2/liste.js", "LISTE_SUJETS", "A2 · liste") || {};
    for (let n = 1; n <= (a2.ecrits || 0); n++) { const ou = "A2 · Compréhension des écrits · sujet " + n, S = await lire("data/a2/ecrits_" + deux(n) + ".js", "SUJET", ou); if (S) sujetA2(S, ou, false); }
    for (let n = 1; n <= (a2.oral || 0); n++) { const ou = "A2 · Compréhension de l'oral · sujet " + n, S = await lire("data/a2/oral_" + deux(n) + ".js", "SUJET", ou); if (S) sujetA2(S, ou, true); }
    for (let n = 1; n <= (a2.ecrite || 0); n++) { const ou = "A2 · Production écrite · sujet " + n, S = await lire("data/a2/ecrite_" + deux(n) + ".js", "SUJET", ou); if (S) { sansVide(S, ou, ""); if ((S.exercices || []).length !== 2) erreur(ou, "il faut 2 exercices"); } }
    for (let n = 1; n <= (a2.orale || 0); n++) { const ou = "A2 · Production orale · sujet " + n, S = await lire("data/a2/orale_" + deux(n) + ".js", "SUJET", ou); if (S) sansVide(S, ou, ""); }
    prompt(await charger("data/a2/prompt_ecrite.js", "PROMPT_ECRITE"), "A2 · prompt production écrite", cases("GRILLE LANGUE MOTS1 MOTS2 SUJET1 SUJET2 TEXTE1 TEXTE2"));
    prompt(await charger("data/a2/prompt_orale.js", "PROMPT_ORALE"), "A2 · prompt production orale", cases("GRILLE INTERACTION MONOLOGUE"));
    var g = await charger("data/a2/grilles.js", "GRILLES") || {};
    if (vide(g.ecrite) || vide(g.orale)) erreur("A2 · grilles", "grille écrite ou orale vide ou introuvable");
    // B1
    var b1co = await lire("data/b1/liste_comprehension_oral.js", "LISTE_B1_COMPREHENSION_ORAL", "B1 · liste compréhension de l'oral");
    for (const n of b1co || []) { const ou = "B1 · Compréhension de l'oral · sujet " + n, S = await lire("data/b1/comprehension_oral_" + deux(n) + ".js", "SUJET_B1_COMPREHENSION_ORAL", ou); if (S) sujetA2(S, ou, true, true); }
    var b1ce = await lire("data/b1/liste_comprehension_ecrits.js", "LISTE_B1_COMPREHENSION_ECRITS", "B1 · liste compréhension des écrits");
    for (const n of b1ce || []) { const ou = "B1 · Compréhension des écrits · sujet " + n, S = await lire("data/b1/comprehension_ecrits_" + deux(n) + ".js", "SUJET_B1_COMPREHENSION_ECRITS", ou); if (S) { sujetA2(S, ou, false, true); sujetB1Ecrits(S, ou); } }
    var b1 = await lire("data/b1/liste.js", "LISTE_B1", "B1 · liste");
    for (const s of (b1 && b1.orale) || []) {
      const ou = "B1 · Production orale · sujet " + s.numero, S = await lire("data/b1/orale_" + deux(s.numero) + ".js", "SUJET_B1", ou);
      if (S) { sansVide(S, ou, ""); if ((S.entete || []).indexOf("Total : 25 points") < 0) erreur(ou, "l'en-tête n'indique pas « Total : 25 points »"); }
    }
    var b1e = await lire("data/b1/liste_ecrite.js", "LISTE_B1_ECRITE", "B1 · liste écrite");
    for (const s of b1e || []) { const ou = "B1 · Production écrite · sujet " + s.numero, S = await lire("data/b1/ecrite_" + deux(s.numero) + ".js", "SUJET_B1_ECRITE", ou); if (S) sansVide(S, ou, ""); }
    prompt(await charger("data/b1/prompt_ecrite.js", "PROMPT_B1_ECRITE"), "B1 · prompt production écrite", cases("BAREME CONSIGNE INTRO MESSAGE MINIMUM MOTS OBJET TEXTE"));
    prompt(await charger("data/b1/prompt_orale.js", "PROMPT_B1_ORALE"), "B1 · prompt production orale", cases("BAREME QUESTIONS_P1 QUESTIONS_P3 ROLE SITUATION_TITRE SITUATION TEXTE_TITRE TEXTE"));
    var be = await charger("data/b1/bareme_ecrite.js", "BAREME_B1_ECRITE"); if (vide(be) || !/25 POINTS/i.test(be)) erreur("B1 · barème production écrite", "barème vide ou sans « 25 points »");
    var bo = await charger("data/b1/grilles.js", "BAREME_B1_ORALE"); if (vide(bo)) erreur("B1 · barème production orale", "barème vide ou introuvable");
    // B2
    var b2 = await lire("data/b2/liste.js", "LISTE_B2", "B2 · liste");
    for (const s of (b2 && b2.ecrits) || []) { const ou = "B2 · Compréhension des écrits · sujet " + s.numero, S = await lire("data/b2/ecrits_" + deux(s.numero) + ".js", "SUJET_B2", ou); if (S) sujetOptions(S, ou, true); }
  }
  async function entrainement() {
    window.LISTE_ENTRAINEMENT = {};
    // Les listes A1, A2, B1, B2, C1 et C2 remplissent la même variable : on la garde entre les chargements.
    for (const n of ["a2", "a1", "b1", "b2", "c1", "c2"]) {
      await new Promise(function (ok) { var s = document.createElement("script"); s.src = "../data/entrainement/" + n + "/liste.js?v=" + Date.now(); s.onload = function () { R.fichiers++; R.lus.push("data/entrainement/" + n + "/liste.js"); ok(); }; s.onerror = function () { erreur("Entraînement " + n.toUpperCase() + " · liste", "fichier introuvable"); ok(); }; document.head.appendChild(s); });
    }
    var L = window.LISTE_ENTRAINEMENT; delete window.LISTE_ENTRAINEMENT;
    for (const n of ["a1", "a2", "b1", "b2", "c1", "c2"]) {
      var vus = {};
      for (const r of L[n] || []) {
        traductions(r.titre, "Entraînement " + n.toUpperCase() + " · liste", "titre de rubrique");
        for (const s of r.series || []) {
          const niv = s.niveau === "a1" || s.niveau === "a2" ? s.niveau : n;
          const ou = "Entraînement " + niv.toUpperCase() + " · " + ((r.titre && r.titre.fr) || "") + " · " + s.id;
          if (vus[niv + s.id]) { avert(ou, "série citée deux fois dans la liste " + n.toUpperCase()); continue; }
          vus[niv + s.id] = true;
          if (vide(s.titre)) erreur(ou, "titre vide dans la liste");
          const S = await lire("data/entrainement/" + niv + "/" + s.id + ".js", "SERIE", ou);
          if (S) serie(S, ou);
        }
      }
    }
    prompt(await charger("data/entrainement/a2/prompt_redaction.js", "PROMPT_REDACTION_ENTR"), "Entraînement A2 · prompt production écrite", cases("CONSIGNE LANGUE MINIMUM MOTS TEXTE"));
    prompt(await charger("data/entrainement/a1/prompt_redaction.js", "PROMPT_REDACTION_ENTR_A1"), "Entraînement A1 · prompt production écrite", cases("CONSIGNE LANGUE MINIMUM MOTS TEXTE"));
    prompt(await charger("data/entrainement/b1/prompt_redaction.js", "PROMPT_REDACTION_ENTR_B1"), "Entraînement B1 · prompt production écrite", cases("CONSIGNE LANGUE MINIMUM MOTS TEXTE"));
    prompt(await charger("data/entrainement/c1/prompt_redaction.js", "PROMPT_REDACTION_ENTR_C1"), "Entraînement C1 · prompt production écrite", cases("CONSIGNE_ESSAI CONSIGNE_SYNTHESE DOCUMENTS ESSAI LANGUE LONGUEUR MOTS_ESSAI MOTS_SYNTHESE REPERES_ESSAI REPERES_SYNTHESE SYNTHESE"));
    prompt(await charger("data/entrainement/c2/prompt_redaction.js", "PROMPT_REDACTION_ENTR_C2"), "Entraînement C2 · prompt production écrite", cases("CONSIGNE DOCUMENTS LANGUE MINIMUM MOTS TEXTE"));
    prompt(await charger("data/entrainement/a2/prompt_parler.js", "PROMPT_PARLER_ENTR_A2_MONOLOGUE"), "Entraînement A2 · prompt monologue (production orale)", cases("LANGUE SITUATION TITRE"));
    prompt(await charger("data/entrainement/a2/prompt_parler.js", "PROMPT_PARLER_ENTR_A2_JEU"), "Entraînement A2 · prompt jeu de rôle (production orale)", cases("INFOS LANGUE OBJECTIFS OBTENIR ROLE_ELEVE ROLE_IA SITUATION TITRE"));
    prompt(await charger("data/entrainement/b2/prompt_debat.js", "PROMPT_DEBAT_ENTR_B2"), "Entraînement B2 · prompt débat (production orale)", cases("DOCUMENT LANGUE PROBLEMATIQUE SITUATION TITRE"));
    prompt(await charger("data/entrainement/c1/prompt_debat.js", "PROMPT_DEBAT_ENTR_C1"), "Entraînement C1 · prompt débat (production orale)", cases("DOCUMENT LANGUE PROBLEMATIQUE SITUATION TITRE"));
    prompt(await charger("data/entrainement/c2/prompt_debat.js", "PROMPT_DEBAT_ENTR_C2"), "Entraînement C2 · prompt débat (production orale)", cases("DOCUMENT LANGUE PROBLEMATIQUE SITUATION TITRE"));
  }

  async function lancer() {
    R = { erreurs: [], avertissements: [], fichiers: 0, audios: 0, lus: [], fini: false };
    audios = [];
    window.RESULTAT_VERIF = R;
    var bouton = document.getElementById("lancer"), zone = document.getElementById("resultat-verif");
    bouton.disabled = true;
    zone.innerHTML = '<p class="aide">Vérification en cours… (quelques secondes)</p>';
    try {
      await examens();
      await entrainement();
      zone.innerHTML = '<p class="aide">Vérification des audios… (' + audios.length + ")</p>";
      for (let i = 0; i < audios.length; i += 6) await Promise.all(audios.slice(i, i + 6).map(testerAudio));
    } catch (e) {
      erreur("Vérification", "arrêt inattendu : " + e.message);
    }
    R.fini = true;
    afficher(zone);
    bouton.disabled = false;
  }

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function liste(t) {
    return "<ul>" + t.map(function (x) { return "<li><b>" + esc(x.ou) + "</b> : " + esc(x.texte) + "</li>"; }).join("") + "</ul>";
  }
  function afficher(zone) {
    var d = new Date(), date = deux(d.getDate()) + "/" + deux(d.getMonth() + 1) + "/" + d.getFullYear();
    zone.innerHTML = '<div class="carte"><p><b>Vérification du ' + date + "</b> : " + R.fichiers + " fichiers lus, " + R.audios + " audios écoutés.</p>" +
      "<p>" + (R.erreurs.length ? "❌ <b>" + R.erreurs.length + " erreur(s)</b> à corriger" : "✅ <b>Aucune erreur</b>") + "</p>" +
      "<p>" + (R.avertissements.length ? "⚠️ <b>" + R.avertissements.length + " avertissement(s)</b> à regarder (pas forcément des erreurs)" : "✅ Aucun avertissement") + "</p></div>" +
      (R.erreurs.length ? "<h2>❌ Erreurs à corriger</h2>" + liste(R.erreurs) : "") +
      (R.avertissements.length ? "<h2>⚠️ Avertissements à regarder</h2>" + liste(R.avertissements) : "");
  }

  document.getElementById("lancer").addEventListener("click", lancer);
})();
