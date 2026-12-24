/*
  Comum a todas as páginas de ninjacoffee91.github.io. Carregado no <head>, antes do CSS ser aplicado,
  para a página já abrir no tema certo.
  - Tema: escuro por padrão; o botão [data-theme-toggle] alterna para o claro e a escolha fica salva.
  - Idioma: aviso discreto (#lang-hint) quando o navegador está em outra língua. Nunca redireciona.
  - Apoio: mostra as seções [data-support] quando assets/apoio.js tem o Ko-fi ou o PIX; o botão PIX abre a janela
    com o QR Code (<dialog class="pix-dialog">).
  Guarda no navegador só a escolha de tema e de idioma (veja a seção "Este site" das políticas de privacidade).
*/
(function () {
  "use strict";

  var root = document.documentElement;
  var KEY_THEME = "nc91-theme";
  var KEY_LANG = "nc91-lang";
  var KEY_HINT = "nc91-lang-hint";

  function get(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function set(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* navegação privada: só não guarda */ }
  }

  root.setAttribute("data-theme", get(KEY_THEME) === "light" ? "light" : "dark");

  var isPt = (root.lang || "").toLowerCase().indexOf("pt") === 0;

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function labelToggle(btn) {
    var toLight = root.getAttribute("data-theme") !== "light";
    var text = isPt
      ? (toLight ? "Mudar para o modo claro" : "Mudar para o modo escuro")
      : (toLight ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("aria-label", text);
    btn.setAttribute("title", text);
  }

  function setupTheme() {
    each("[data-theme-toggle]", function (btn) {
      labelToggle(btn);
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        set(KEY_THEME, next);
        each("[data-theme-toggle]", labelToggle);
      });
    });
  }

  function setupLanguageHint() {
    each("[data-set-lang]", function (a) {
      a.addEventListener("click", function () { set(KEY_LANG, a.getAttribute("data-set-lang")); });
    });

    var hint = document.getElementById("lang-hint");
    if (!hint || get(KEY_LANG) || get(KEY_HINT)) return;
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    var prefersPt = String(langs[0] || "").toLowerCase().indexOf("pt") === 0;
    if (prefersPt === isPt) return;
    hint.hidden = false;
    var close = hint.querySelector("button");
    if (close) close.addEventListener("click", function () {
      hint.hidden = true;
      set(KEY_HINT, "1");
    });
  }

  function setupSupport() {
    var cfg = window.NC91_APOIO || {};
    var url = /^https:\/\//.test(cfg.url || "") ? cfg.url : "";
    var pix = String(cfg.pix || "").trim();
    var code = String(cfg.pixCodigo || "").trim();
    var hasPix = !!(pix && code);
    if (!url && !hasPix) return;
    var copied = isPt ? "Copiado!" : "Copied!";

    each("[data-support]", function (sec) {
      var link = sec.querySelector("[data-support-link]");
      if (link) { if (url) link.href = url; else link.hidden = true; }

      var btn = sec.querySelector("[data-support-pix]");
      var dlg = sec.querySelector(".pix-dialog");
      if (btn && dlg && hasPix) {
        dlg.querySelector("[data-pix-code]").textContent = code;
        dlg.querySelector("[data-pix-key]").textContent = pix;
        btn.hidden = false;
        btn.addEventListener("click", function () {
          if (typeof dlg.showModal === "function") dlg.showModal();
          else dlg.setAttribute("open", "");
        });
        var close = function () {
          if (typeof dlg.close === "function") dlg.close();
          else dlg.removeAttribute("open");
        };
        dlg.querySelector("[data-pix-close]").addEventListener("click", close);
        /* clique no fundo escuro (fora da caixa) fecha */
        dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
        Array.prototype.forEach.call(dlg.querySelectorAll("[data-pix-copy]"), function (b) {
          var label = b.textContent;
          if (!navigator.clipboard) { b.hidden = true; return; }
          b.addEventListener("click", function () {
            var text = b.getAttribute("data-pix-copy") === "key" ? pix : code;
            navigator.clipboard.writeText(text).then(function () {
              b.textContent = copied;
              setTimeout(function () { b.textContent = label; }, 2000);
            });
          });
        });
      }
      sec.hidden = false;
    });
  }

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    setupTheme();
    setupLanguageHint();
    setupSupport();
  });
})();
