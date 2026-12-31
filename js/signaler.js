// Bouton « Signaler un problème » : prépare un message que l'élève copie et envoie lui-même.
// - Rien n'est envoyé par le site, rien n'est enregistré (aucune clé localStorage).
// - Le message ne contient jamais les réponses, le score, la langue ni l'appareil.
// - Le message copié est toujours en français.
//
// Examens blancs, en français seulement, quand un sujet est ouvert (?sujet=1…) :
//   <script src="../js/signaler.js" data-niveau="A2" data-page="Compréhension des écrits"></script>
// Entraînement (entrainement/serie.html), avec la traduction dans la langue de l'élève :
//   <script src="../js/signaler.js" data-entrainement></script>
// Ce fichier est chargé après js/langues.js. Style : css/signaler.css.
(function () {
  // Traductions faites par l'IA : à faire relire.
  var TEXTES = {
    signaler: { fr: "Signaler un problème", en: "Report a problem", zh: "报告问题", vi: "Báo lỗi" },
    probleme: { fr: "Quel est le problème ?", en: "What is the problem?", zh: "是什么问题？", vi: "Vấn đề là gì?" },
    choisir: { fr: "Choisissez…", en: "Choose…", zh: "请选择…", vi: "Hãy chọn…" },
    question: { fr: "Numéro de la question (facultatif)", en: "Question number (optional)", zh: "题号（可选）", vi: "Số câu hỏi (không bắt buộc)" },
    explication: { fr: "Votre explication (facultatif)", en: "Your explanation (optional)", zh: "你的说明（可选）", vi: "Giải thích của bạn (không bắt buộc)" },
    pasDeNom: { fr: "N'écrivez pas votre nom.", en: "Do not write your name.", zh: "请不要写你的名字。", vi: "Đừng viết tên của bạn." },
    copier: { fr: "Copier le message", en: "Copy the message", zh: "复制信息", vi: "Sao chép tin nhắn" },
    choisirDabord: { fr: "Choisissez d'abord le problème.", en: "First choose the problem.", zh: "请先选择问题类型。", vi: "Trước tiên, hãy chọn vấn đề." },
    copie: { fr: "Message copié.", en: "Message copied.", zh: "信息已复制。", vi: "Đã sao chép tin nhắn." },
    copieManuelle: { fr: "La copie automatique ne marche pas ici. Copiez le texte ci-dessous à la main.", en: "Automatic copying does not work here. Copy the text below by hand.", zh: "这里无法自动复制。请手动复制下面的文字。", vi: "Không thể tự động sao chép ở đây. Hãy tự sao chép đoạn văn bản bên dưới." },
    envoyer: { fr: "Envoyez ce message à votre professeur.", en: "Send this message to your teacher.", zh: "请把这条信息发给你的老师。", vi: "Hãy gửi tin nhắn này cho giáo viên của bạn." },
    message: { fr: "Le message", en: "The message", zh: "信息内容", vi: "Tin nhắn" }
  };
  var PROBLEMES = [
    { fr: "Audio", en: "Audio", zh: "音频", vi: "Âm thanh" },
    { fr: "Texte ou question", en: "Text or question", zh: "课文或题目", vi: "Bài đọc hoặc câu hỏi" },
    { fr: "Réponse ou correction", en: "Answer or correction", zh: "答案或批改", vi: "Đáp án hoặc phần chữa bài" },
    { fr: "Affichage", en: "Display", zh: "页面显示", vi: "Hiển thị" },
    { fr: "Autre", en: "Other", zh: "其他", vi: "Khác" }
  ];

  var balise = document.currentScript;
  var principal = document.querySelector("main");
  if (!balise || !principal) return;
  var entrainement = balise.hasAttribute("data-entrainement");
  var params = new URLSearchParams(location.search);
  var langue = entrainement && window.Langues ? Langues.lire() : "fr";
  var CODES = { en: "en", zh: "zh-Hans", vi: "vi" };

  if (entrainement) {
    // La série est chargée après la page : on attend qu'elle soit affichée.
    // Si la série n'existe pas, le bouton n'apparaît pas.
    var app = document.getElementById("app");
    if (window.SERIE && app.firstChild) installer();
    else {
      var attente = new MutationObserver(function () {
        if (!window.SERIE) return;
        attente.disconnect();
        installer();
      });
      attente.observe(app, { childList: true });
    }
  } else if (parseInt(params.get("sujet"), 10) >= 1) installer();

  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/ ([?;:!»])/g, "\u00a0$1");
  }
  function bilingue(cle) {
    var t = TEXTES[cle];
    return esc(t.fr) + (langue !== "fr" ? '<span class="tr" lang="' + CODES[langue] + '">' + esc(t[langue]) + "</span>" : "");
  }
  function option(t) { return esc(t.fr) + (langue !== "fr" && t[langue] !== t.fr ? " – " + esc(t[langue]) : ""); }

  // Début du message : niveau, page, sujet ou série.
  function lieu() {
    if (!entrainement) {
      return ["Niveau : " + balise.getAttribute("data-niveau"),
        "Page : " + balise.getAttribute("data-page") + ", sujet " + parseInt(params.get("sujet"), 10)];
    }
    var S = window.SERIE, rubrique = typeof S.rubrique === "string" ? S.rubrique : S.rubrique.fr;
    var lignes = ["Niveau : " + (params.get("niveau") || "a2").toUpperCase(),
      "Page : Entraînement, " + rubrique + ", « " + S.titre + " » (" + params.get("id") + ")"];
    // Exercice affiché au moment de la copie, par exemple « 3 / 6 ».
    var jauge = document.querySelector("#zone .progres"), numero = jauge && jauge.textContent.match(/\d+ \/ \d+/);
    if (numero) lignes.push("Exercice affiché : " + numero[0]);
    return lignes;
  }

  function installer() {
    var bloc = document.createElement("div");
    bloc.className = "signaler" + (entrainement ? " signaler-entr" : "");
    bloc.innerHTML =
      '<button type="button" class="signaler-ouvrir" aria-expanded="false" aria-controls="signaler-panneau">' + bilingue("signaler") + "</button>" +
      '<div class="signaler-panneau" id="signaler-panneau" hidden>' +
      '<label for="signaler-probleme">' + bilingue("probleme") + "</label>" +
      '<select id="signaler-probleme"><option value="">' + option(TEXTES.choisir) + "</option>" +
      PROBLEMES.map(function (p) { return '<option value="' + esc(p.fr) + '">' + option(p) + "</option>"; }).join("") + "</select>" +
      '<label for="signaler-question">' + bilingue("question") + "</label>" +
      '<input type="text" id="signaler-question" maxlength="80" autocomplete="off"' + (entrainement ? "" : ' placeholder="Exemple : exercice 2, question 1"') + ">" +
      '<label for="signaler-explication">' + bilingue("explication") + "</label>" +
      '<textarea id="signaler-explication" rows="3" maxlength="600" autocomplete="off"></textarea>' +
      '<p class="signaler-note">' + bilingue("pasDeNom") + "</p>" +
      '<button type="button" class="secondaire" id="signaler-copier">' + bilingue("copier") + "</button>" +
      '<div id="signaler-retour" aria-live="polite"></div>' +
      '<textarea id="signaler-message" class="signaler-message" rows="7" readonly aria-label="' + esc(TEXTES.message.fr) + '" hidden></textarea></div>';
    principal.insertAdjacentElement("afterend", bloc);

    function el(id) { return document.getElementById("signaler-" + id); }
    var ouvrir = bloc.querySelector(".signaler-ouvrir"), panneau = el("panneau"), retour = el("retour"), message = el("message");
    ouvrir.addEventListener("click", function () {
      panneau.hidden = !panneau.hidden;
      ouvrir.setAttribute("aria-expanded", String(!panneau.hidden));
    });
    // Un champ change après la copie : l'ancien message n'est plus affiché.
    ["probleme", "question", "explication"].forEach(function (nom) {
      el(nom).addEventListener("input", function () { retour.innerHTML = ""; message.hidden = true; });
    });

    el("copier").addEventListener("click", function () {
      if (!el("probleme").value) {
        message.hidden = true;
        retour.innerHTML = '<p class="ko">' + bilingue("choisirDabord") + "</p>";
        return;
      }
      var question = el("question").value.trim(), explication = el("explication").value.trim();
      var texte = ["Problème sur le site DELF"].concat(lieu(),
        question ? "Question : " + question : [],
        "Problème : " + el("probleme").value.toLowerCase(),
        explication ? "Explication : " + explication : []).join("\n");
      message.value = texte;
      message.hidden = false;
      function fini(copie) {
        retour.innerHTML = (copie ? '<p class="ok">✔ ' + bilingue("copie") + "</p>" : '<p class="ko">' + bilingue("copieManuelle") + "</p>") +
          '<p class="signaler-envoyer">' + bilingue("envoyer") + "</p>";
      }
      function secours() {
        var copie = false;
        message.focus();
        message.select();
        message.setSelectionRange(0, texte.length);
        try { copie = document.execCommand("copy"); } catch (e) {}
        fini(copie);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).then(function () { fini(true); }, secours);
      else secours();
    });
  }
})();
