/* Estrela Negra · botão EN/PT e inglês automático fora do Brasil (04/12/2026).
   Pedido do Bruno: "coloque um botão no canto superior esquerdo para pôr o site em inglês. faça com que o site apareça em inglês no exterior".
   Escolha do Bruno: tradução automática pelo Google Tradutor (proxy translate.goog), sem páginas próprias em inglês.
   - Navegador sem português nas línguas preferidas → abre a mesma página em inglês pelo tradutor, uma vez, a não ser que a pessoa tenha escolhido PT.
   - Robôs de busca nunca são redirecionados (o Google continua indexando o site original em português).
   - No site traduzido, o botão vira "PT" e volta ao original com ?idioma=pt, que grava a escolha. */
(function () {
  var L = location, h = L.hostname, PROXY = /\.translate\.goog$/.test(h);
  var ORIG = "estrela-negra.github.io";
  var K = "en_idioma";
  function le() { try { return localStorage.getItem(K); } catch (e) { return null; } }
  function grava(v) { try { localStorage.setItem(K, v); } catch (e) {} }
  function caminho() { return L.pathname + (L.hash || ""); }
  function urlEN() { return "https://" + ORIG.replace(/-/g, "--").replace(/\./g, "-") + ".translate.goog" + L.pathname + "?_x_tr_sl=pt&_x_tr_tl=en&_x_tr_hl=en" + (L.hash || ""); }
  function urlPT() { return "https://" + ORIG + L.pathname + "?idioma=pt" + (L.hash || ""); }

  var q = L.search || "";
  if (!PROXY && /[?&]idioma=pt\b/.test(q)) {
    grava("pt");
    try { history.replaceState(null, "", L.pathname + (L.hash || "")); } catch (e) {}
  }
  if (!PROXY && /[?&]idioma=en\b/.test(q)) { grava("en"); L.replace(urlEN()); return; }

  /* inglês automático: só no domínio real, só para gente (não robô), só sem português no navegador e sem escolha gravada */
  var robo = /bot|crawl|spider|slurp|google|bing|yandex|baidu|duckduck|facebookexternalhit|whatsapp|telegram|twitter|linkedin|lighthouse|headless|preview/i.test(navigator.userAgent || "");
  var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "pt"]).join(",").toLowerCase();
  var temPT = /(^|,)pt/.test(langs);
  var esc = le();
  if (!PROXY && h === ORIG && !robo && !temPT && esc !== "pt") { L.replace(urlEN()); return; }

  /* botão no canto superior esquerdo */
  var BR = '<svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#009C3B"/><path d="M10 1.8 18 7l-8 5.2L2 7z" fill="#FFDF00"/><circle cx="10" cy="7" r="3.1" fill="#002776"/></svg>';
  var US = '<svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fff"/><path d="M0 0h20v1.1H0zm0 2.15h20v1.1H0zm0 2.15h20v1.1H0zm0 2.15h20v1.1H0zm0 2.15h20v1.1H0zm0 2.15h20v1.1H0zm0 2.15h20v1.1H0z" fill="#B22234"/><rect width="9" height="7.5" fill="#3C3B6E"/></svg>';
  function botao() {
    if (document.querySelector(".en-lang")) return;
    var a = document.createElement("a");
    a.className = "en-lang";
    if (PROXY) { a.href = urlPT(); a.innerHTML = BR + "<span>PT</span>"; a.title = "Ver em português"; a.setAttribute("aria-label", "Ver o site em português"); a.setAttribute("hreflang", "pt-BR"); }
    else { a.href = urlEN(); a.innerHTML = US + "<span>EN</span>"; a.title = "Read in English (automatic translation)"; a.setAttribute("aria-label", "Read this site in English"); a.setAttribute("hreflang", "en");
      a.addEventListener("click", function () { grava("en"); if (window.gtag) gtag("event", "idioma", { para: "en" }); }); }
    a.setAttribute("translate", "no"); a.classList.add("notranslate");
    var st = document.createElement("style");
    st.textContent = ".en-lang{display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;height:26px;padding:0 9px 0 7px;border-radius:99px;border:1px solid rgba(241,238,233,.22);background:rgba(255,255,255,.04);color:#F1EEE9!important;font:600 10px/1 'Space Grotesk',sans-serif;letter-spacing:.14em;text-decoration:none!important;transition:border-color .2s,background .2s}"
      + ".en-lang:hover{border-color:#8762F3;background:rgba(135,98,243,.18)}.en-lang svg{width:17px;height:12px;border-radius:2px;display:block}"
      + ".nav>.en-lang{margin-left:12px}body>.en-lang{position:absolute;top:14px;right:14px;z-index:1000}";
    document.head.appendChild(st);
    var nav = document.querySelector(".topo .nav");
    var mm = nav && nav.querySelector("details.mm");
    if (nav) nav.insertBefore(a, mm || null); else document.body.appendChild(a);
  }
  /* o nome do canal não se traduz ("Black Star"): marca cada ocorrência como translate="no" */
  function protegeNome() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nos = [], n;
    while ((n = w.nextNode())) if (/Estrela Negra/.test(n.nodeValue) && !(n.parentNode.closest && n.parentNode.closest("script,style,[translate=no]"))) nos.push(n);
    nos.forEach(function (t) {
      var f = document.createDocumentFragment();
      t.nodeValue.split(/(Estrela Negra)/).forEach(function (p) {
        if (p === "Estrela Negra") { var s = document.createElement("span"); s.setAttribute("translate", "no"); s.className = "notranslate"; s.textContent = p; f.appendChild(s); }
        else if (p) f.appendChild(document.createTextNode(p));
      });
      t.parentNode.replaceChild(f, t);
    });
    document.querySelectorAll("em").forEach(function (e) { if (/^Negra$/.test(e.textContent.trim())) { e.setAttribute("translate", "no"); var p = e.previousSibling; if (p && p.nodeType === 3 && /Estrela\s*$/.test(p.nodeValue)) e.parentNode.setAttribute("translate", "no"); } });
  }
  function inicia() { botao(); if (PROXY || document.documentElement.lang) protegeNome(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia); else inicia();
})();
