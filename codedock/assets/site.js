/* CodeDock: comportamento do site. Carregado no <head>, depois de downloads.js. */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) root.classList.add("js");

  var isPt = (root.lang || "").toLowerCase().indexOf("pt") === 0;
  var T = isPt
    ? { soon: "Em breve", waitTitle: "(1) CodeDock" }
    : { soon: "Coming soon", waitTitle: "(1) CodeDock" };

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { return null; }
    return null;
  }

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  /* Downloads: versão, arquivos e botões a partir de downloads.js */
  function setupDownloads() {
    var D = window.CODEDOCK_DOWNLOADS;
    if (!D) return;

    Array.prototype.forEach.call(document.querySelectorAll("[data-version]"), function (el) {
      el.textContent = D.version;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dl-file]"), function (el) {
      var d = D[el.getAttribute("data-dl-file")];
      if (d) el.textContent = d.file;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dl-size]"), function (el) {
      var d = D[el.getAttribute("data-dl-size")];
      if (d) el.textContent = d.size;
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-dl]"), function (el) {
      var d = D[el.getAttribute("data-dl")];
      var meta = el.querySelector("[data-dl-meta]");
      if (!d) return;
      if (d.url) {
        el.setAttribute("href", d.url);
        if (meta) meta.textContent = d.file + ", " + d.size;
        return;
      }
      if (meta) meta.textContent = T.soon;
      /* Botões da abertura continuam levando à seção de download; os da seção ficam inativos. */
      if (!el.hasAttribute("data-dl-soft")) {
        el.removeAttribute("href");
        el.setAttribute("role", "link");
        el.setAttribute("aria-disabled", "true");
      }
    });

    /* No Linux, o .deb vira o botão principal da abertura. */
    var ua = navigator.userAgent || "";
    if (/Linux/.test(ua) && !/Android/.test(ua)) {
      var win = document.querySelector(".hero [data-dl='windows']");
      var lin = document.querySelector(".hero [data-dl='linux']");
      if (win && lin) {
        win.classList.replace("btn-main", "btn-alt");
        lin.classList.replace("btn-alt", "btn-main");
        lin.parentNode.insertBefore(lin, win);
      }
      var bw = document.getElementById("berth-windows");
      var bl = document.getElementById("berth-linux");
      if (bw && bl) {
        bw.classList.remove("first");
        bl.classList.add("first");
        bl.parentNode.insertBefore(bl, bw);
      }
    }
  }

  /* Aviso discreto quando o navegador está em outro idioma. Nunca redireciona. */
  function setupLanguageHint() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-set-lang]"), function (a) {
      a.addEventListener("click", function () { store("codedock-lang", a.getAttribute("data-set-lang")); });
    });

    var hint = document.getElementById("lang-hint");
    if (!hint || store("codedock-lang") || store("codedock-lang-hint")) return;
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    var prefersPt = String(langs[0] || "").toLowerCase().indexOf("pt") === 0;
    if (prefersPt === isPt) return;
    hint.hidden = false;
    var close = hint.querySelector("button");
    if (close) close.addEventListener("click", function () {
      hint.hidden = true;
      store("codedock-lang-hint", "1");
    });
  }

  /* A abertura: uma sequência só, que termina com a conversa esperando você. */
  function setupHero() {
    var app = document.querySelector(".hero .app");
    if (!app) return;
    var badge = app.querySelector("[data-live-badge]");
    var wait = app.querySelector(".wait");
    var count = wait && wait.querySelector("b");
    var title = app.querySelector("[data-live-title]");
    var finalBadge = badge ? { cls: badge.className, text: badge.textContent } : null;
    var finalTitle = title ? title.textContent : "";

    if (reduce) return; /* o HTML já traz o estado final */

    if (badge) { badge.className = "badge work"; badge.textContent = badge.getAttribute("data-working"); }
    if (wait) wait.classList.remove("on");
    if (count) count.textContent = "0";
    if (title) title.textContent = "CodeDock";

    var steps = Array.prototype.slice.call(app.querySelectorAll("[data-step]"));
    steps.sort(function (a, b) { return a.getAttribute("data-step") - b.getAttribute("data-step"); });

    var start = function () {
      steps.forEach(function (el, i) {
        setTimeout(function () { el.classList.add("shown"); }, 400 + i * 900);
      });
      setTimeout(function () {
        if (badge && finalBadge) { badge.className = finalBadge.cls; badge.textContent = finalBadge.text; }
        if (wait) wait.classList.add("on");
        if (count) count.textContent = "1";
        if (title) title.textContent = finalTitle || T.waitTitle;
      }, 400 + steps.length * 900);
    };

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { io.disconnect(); start(); }
      }, { threshold: 0.25 });
      io.observe(app);
    } else {
      start();
    }
  }

  ready(function () {
    setupDownloads();
    setupLanguageHint();
    setupHero();
  });
})();
