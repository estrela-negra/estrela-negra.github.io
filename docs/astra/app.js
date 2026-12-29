/* Astra Academy · aplicativo e modo deitado (V57, 23/12/2026)
   - registra o service worker (instalável, abre sem internet o que já foi visto)
   - no celular deitado troca o menu por um trilho lateral de ícones e um menu em tela cheia
   - botão de instalar e de tela cheia */
(function () {
  "use strict";
  var D = document, H = D.documentElement, B = D.body; if (!B) return;
  var R = B.getAttribute("data-raiz") || "./", PG = B.getAttribute("data-pg") || "";
  var mqD = window.matchMedia ? matchMedia("(orientation:landscape) and (max-height:540px)") : null;
  var APP = H.classList.contains("app");
  function deitado() { return !!(mqD && mqD.matches); }
  function el(t, c, h) { var e = D.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  var ICO = {
    livro: "M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 2h13v-4",
    casa: "M4 11l8-7 8 7v9h-5v-6H9v6H4z", mapa: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18",
    jogo: "M7 9h10a4 4 0 014 4v1a3 3 0 01-5.4 1.8L14.5 14h-5l-1.1 1.8A3 3 0 013 14v-1a4 4 0 014-4zM8 11v3M6.5 12.5h3M16 12h.01M18 13.5h.01",
    ex: "M4 5h7v7H4zM14 5h6M14 9h6M4 16h7M4 19h7M14 15l2 2 4-4", cards: "M7 7h12v12H7zM5 5h12", loja: "M5 8h14l-1 11H6zM9 8a3 3 0 016 0",
    mais: "M4 7h16M4 12h16M4 17h16", cheia: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", baixa: "M12 4v11M7 10l5 5 5-5M5 20h14", x: "M6 6l12 12M18 6L6 18", volta: "M14.5 5.5L8 12l6.5 6.5"
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICO[k] + '"/></svg>'; }

  /* ---------- service worker ---------- */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register(R + "sw.js", { scope: R }).catch(function () {}); });
  }

  /* ---------- instalar ---------- */
  var pedido = null, iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); pedido = e; H.classList.add("ax-pode-instalar"); });
  window.addEventListener("appinstalled", function () { pedido = null; H.classList.remove("ax-pode-instalar"); try { localStorage.setItem("pt_app_inst", "1"); } catch (e) {} });
  function instalar() {
    if (pedido) { pedido.prompt(); pedido.userChoice.then(function () { pedido = null; H.classList.remove("ax-pode-instalar"); }); return; }
    aviso(iOS ? "No iPhone: toque em Compartilhar e depois em “Adicionar à Tela de Início”." : "No Chrome do celular: abra o menu ⋮ e toque em “Instalar aplicativo” ou “Adicionar à tela inicial”.");
  }
  function aviso(t) { var a = D.querySelector(".ax-aviso") || B.appendChild(el("div", "ax-aviso")); a.textContent = t; a.classList.add("on"); clearTimeout(aviso.t); aviso.t = setTimeout(function () { a.classList.remove("on"); }, 6500); }

  /* ---------- tela cheia ---------- */
  function cheia() {
    var e = D.fullscreenElement || D.webkitFullscreenElement;
    if (e) { (D.exitFullscreen || D.webkitExitFullscreen).call(D); return; }
    var f = H.requestFullscreen || H.webkitRequestFullscreen; if (!f) return aviso("Este navegador não abre em tela cheia. Instale o aplicativo para jogar sem as barras.");
    Promise.resolve(f.call(H)).then(function () {  }).catch(function () {});
  }

  /* ---------- trilho lateral e menu (celular deitado) ---------- */
  var ITENS = [["casa", "Início", ""], ["livro", "Aulas", "disciplinas/"], ["ex", "Exercícios", "exercicios/"], ["mapa", "História", "jornada/"], ["jogo", "Arcade", "arcade/"]];  // V65: as mesmas abas em pé e deitado
  function ativo(u) { var k = u.replace("/", ""), g = { aula: "disciplinas", disciplina: "disciplinas", trilhas: "disciplinas", plano: "disciplinas", vestibulares: "disciplinas", questoes: "exercicios", flashcards: "exercicios" }[PG] || PG; return u === "" ? PG === "inicio" || PG === "" || PG === "home" : g.indexOf(k) === 0; }
  function monta() {
    if (D.getElementById("ax-rail")) return;
    var r = el("nav", "ax-rail"); r.id = "ax-rail"; r.setAttribute("aria-label", "Aplicativo");
    
    r.innerHTML = '<a class="ax-r-m" href="' + R + '" aria-label="Astra Academy, início">' + '<img alt="" src="' + R + 'marca/astra_simbolo_fundo_escuro.svg">' + "</a>"
      + ITENS.map(function (i) { return '<a href="' + R + i[2] + '"' + (ativo(i[2]) ? ' class="on" aria-current="page"' : "") + ">" + svg(i[0]) + "<span>" + i[1] + "</span></a>"; }).join("")
      + '<button type="button" class="ax-r-mais" aria-haspopup="dialog">' + svg("mais") + "<span>Mais</span></button>";
    B.appendChild(r);
    r.querySelector(".ax-r-mais").onclick = menu;
  }
  function menu() {
    var m = D.getElementById("ax-menu"); if (m) { m.remove(); return; }
    m = el("div", "ax-menu"); m.id = "ax-menu"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "Menu");
    var nav = D.querySelector("nav.pt-nav"), grupos = "", g = null;
    if (nav) [].forEach.call(nav.children, function (c) {
      if (c.classList.contains("pt-nav-g")) { if (g) grupos += "</div></section>"; grupos += '<section><h3>' + c.textContent + '</h3><div class="ax-m-g">'; g = 1; }
      else if (c.tagName === "A") grupos += '<a href="' + c.getAttribute("href") + '"' + (c.classList.contains("on") ? ' class="on"' : "") + ">" + c.innerHTML + "</a>";
    });
    if (g) grupos += "</div></section>";
    m.innerHTML = '<div class="ax-m-in"><header><b>Menu</b><span class="ax-m-ac">'
      + (APP ? "" : '<button type="button" data-a="inst">' + svg("baixa") + "Instalar aplicativo</button>")
      + '<button type="button" data-a="cheia">' + svg("cheia") + "Tela cheia</button>"
      + '<button type="button" data-a="x" aria-label="Fechar">' + svg("x") + "</button></span></header>" + grupos + "</div>";
    B.appendChild(m);
    m.onclick = function (e) { var b = e.target.closest("[data-a]"); if (e.target === m || (b && b.getAttribute("data-a") === "x")) return m.remove(); if (!b) return; if (b.getAttribute("data-a") === "inst") instalar(); else cheia(); };
  }
  /* História deitada: a tela usa o layout largo (980 px de referência) e é reduzida para caber */
  function escala() {  // V67: com a barra embaixo sobra menos altura; a escala passa a olhar a altura também e a largura preenche a tela
    var pt = D.getElementById("pt"); if (!pt) return; var w = pt.clientWidth || (innerWidth - 24);
    var z = Math.min(1, w / 980, Math.max(.7, (innerHeight - 80) / 470));
    H.style.setProperty("--ax-z", z.toFixed(4)); H.style.setProperty("--ax-w", Math.round(w / z) + "px");
  }
  window.addEventListener("resize", function () { if (H.classList.contains("ax-deitado")) escala(); });
  function ajusta() { var d = deitado(); H.classList.toggle("ax-deitado", d); if (d) { monta(); escala(); } else { var m = D.getElementById("ax-menu"); if (m) m.remove(); } }
  ajusta(); if (mqD) (mqD.addEventListener ? mqD.addEventListener("change", ajusta) : mqD.addListener(ajusta));
  D.addEventListener("keydown", function (e) { if (e.key === "Escape") { var m = D.getElementById("ax-menu"); if (m) m.remove(); } });

  /* ---------- convite para instalar (só no celular, fora do app, uma vez por semana) ---------- */
  function convite() {
    if (APP || !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
    try { if (localStorage.getItem("pt_app_inst") || Date.now() - (+localStorage.getItem("pt_app_conv") || 0) < 7 * 864e5) return; } catch (e) { return; }
    var c = el("div", "ax-conv", '<img alt="" src="' + R + 'marca/app-192.png"><span><b>Astra no celular</b><small>Instale o aplicativo e jogue em tela cheia.</small></span><button type="button" data-a="inst">Instalar</button><button type="button" data-a="x" aria-label="Agora não">' + svg("x") + "</button>");
    B.appendChild(c); setTimeout(function () { c.classList.add("on"); }, 60);
    c.onclick = function (e) { var b = e.target.closest("[data-a]"); if (!b) return; try { localStorage.setItem("pt_app_conv", String(Date.now())); } catch (x) {} if (b.getAttribute("data-a") === "inst") instalar(); c.remove(); };
  }
  setTimeout(convite, 9000);

  /* ---------- 28/12 (V74): o aplicativo não obriga mais a deitar o celular ----------
     quem instalou antes tem a trava antiga guardada no aparelho; aqui ela é solta na hora, sem reinstalar */
  if (APP) try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("any").catch(function () {}); } catch (e) {}
  /* Lyra e música saem de cima da tela no celular e viram dois botões dentro do menu "Mais" */
  function somAjuda() {
    var gv = D.querySelector(".pt-gaveta-in"), cab = gv && gv.querySelector(".pt-gaveta-cab"); if (!cab || gv.querySelector(".gv-som")) return;
    var d = el("div", "gv-som"); cab.insertAdjacentElement("afterend", d);
    d.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; if (b.hasAttribute("data-gvly")) { var g = D.getElementById("pt-gaveta"), l = D.querySelector(".ly"); if (g) g.hidden = true; B.classList.remove("sem-rolar"); if (l) l.click(); } else { var m = D.querySelector(".mus-b"); if (m) m.click(); setTimeout(pinta, 250); } };
    function pinta() { var m = D.querySelector(".mus"), on = m && m.classList.contains("mus-on"); d.innerHTML = (D.querySelector(".ly") ? '<button type="button" data-gvly><img alt="" src="' + R + 'personagens/traco/lyra_r.webp"><span><b>Perguntar à Lyra</b><small>Ela explica esta página</small></span></button>' : "") + (m ? '<button type="button" data-gvmus aria-pressed="' + !!on + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l11-2v12M9 18a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM20 16a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/></svg><span><b>Música</b><small>' + (on ? "Ligada" : "Desligada") + "</small></span></button>" : ""); }
    pinta(); new MutationObserver(function () { if (!D.getElementById("pt-gaveta").hidden) pinta(); }).observe(D.getElementById("pt-gaveta"), { attributes: true, attributeFilter: ["hidden"] });
  }
  (function t(n) { somAjuda(); if (n < 12 && !D.querySelector(".gv-som")) setTimeout(function () { t(n + 1); }, 500); })(0);
  /* ---------- atalho de volta à fase do Modo História (Arcade, Revisar, Simulados, aulas) ---------- */
  function metaV(m) {
    try { var k = null, i, n = 0, x; for (i = 0; i < localStorage.length; i++) { x = localStorage.key(i); if (/^pt_(?!jogo_|arc|jor|app|modo|tema|snap|camp)/.test(x) && localStorage.getItem(x).indexOf('"resp"') >= 0) { k = x; break; } }
      var o = JSON.parse(localStorage.getItem(k) || "{}"); if (m === "cv") return Object.keys(o.cards || {}).length; if (m === "cd") { for (x in o.cards || {}) if (o.cards[x].b >= 4) n++; return n; }
      if (m === "qr") return Object.keys(o.resp || {}).length; if (m === "qa") { for (x in o.resp || {}) if (o.resp[x][1] > 0) n++; return n; }
      (o.hist || []).forEach(function (h) { if (h.modo === "simulado" && h.n && (m === "sm" || h.ok / h.n >= 0.7)) n++; }); return n; } catch (e) { return null; }
  }
  function metaCena(v) {  // dentro da fase: a meta aparece no topo do cenário e, quando bate, toca a comemoração
    if (!v || !v.met) return; var n = metaV(v.met), h = D.querySelector(".cn-hud .cn-pg"); if (n == null || !h) return; var q = Math.min(n, v.v);
    h.querySelector("u").style.width = Math.round(100 * q / v.v) + "%"; h.querySelector("em").textContent = q >= v.v ? "Meta batida" : q + " de " + v.v + (v.met === "cv" ? " cards vistos" : v.met === "cd" ? " cards dominados" : v.met === "qr" ? " questões" : v.met === "qa" ? " acertos" : " simulados");
    if (q >= v.v && !v.ja && !v.fez && window.PT_FASE_FESTA) { v.fez = 1; try { sessionStorage.setItem("pt_volta", JSON.stringify(v)); } catch (e) {} window.PT_FASE_FESTA(v); }
  }
  function voltaH() {
    var v = null; try { v = JSON.parse(sessionStorage.getItem("pt_volta") || "null"); } catch (e) {}
    if (PG === "jornada") { try { sessionStorage.removeItem("pt_volta"); } catch (e) {} return; }
    if (B.classList.contains("cena")) return void metaCena(v);
    if (!v || !v.url || ["arcade", "flashcards", "questoes", "exercicios", "aula"].indexOf(PG) < 0) return;
    if (PG === "aula" && B.classList.contains("tem-camp")) { var pv = D.querySelector(".ax-volta-h"); if (pv) pv.remove(); return; }  // a aula da fase já tem a faixa da fase
    // 23/12 (V62): meta da fase batida fora do mapa = fase concluída, com a volta ao mapa
    if (v.met && v.v && !v.ja && !v.fez && window.PT_FASE_FESTA) { var vm = metaV(v.met); if (vm != null && vm >= v.v) { v.fez = 1; try { sessionStorage.setItem("pt_volta", JSON.stringify(v)); } catch (e) {} window.PT_FASE_FESTA(v); } }
    var p = D.querySelector(".ax-volta-h") || B.appendChild(el("div", "ax-volta-h")), val = v.met ? metaV(v.met) : null;
    p.style.setProperty("--c", v.cor || "#8762F3");
    p.innerHTML = '<a href="' + v.url.replace(/"/g, "") + '">' + svg("volta") + "<span><small>Modo História · " + String(v.pl || "").replace(/</g, "") + "</small><b>Voltar à fase " + String(v.fase || "").replace(/</g, "") + "</b></span>" + (val != null && v.v ? "<em>" + Math.min(val, v.v) + "/" + v.v + "</em>" : "") + '</a><button type="button" aria-label="Dispensar">' + svg("x") + "</button>";
    p.querySelector("button").onclick = function () { try { sessionStorage.removeItem("pt_volta"); } catch (e) {} p.remove(); };
  }
  setTimeout(voltaH, 600); setInterval(function () { if (D.querySelector(".ax-volta-h") || B.classList.contains("cena")) voltaH(); }, 3000);
  /* ---------- Início: roteiro de hoje (história + desafio do Arcade + missões) ---------- */
  function roteiro() {
    if (PG !== "inicio") return; var hero = D.querySelector("#pt .jf2"); if (!hero) return false;
    var G = window.PT_JG, dia = window.PT_ARCADE_DIA ? window.PT_ARCADE_DIA() : null, mis = G && G.mis ? G.mis() : null, px = null;
    try { px = JSON.parse(localStorage.getItem("pt_jor_prox") || "null"); } catch (e) {}
    var ck = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', st = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
    var feitos = (dia && dia.ok ? 1 : 0) + (mis && mis.ok >= mis.n ? 1 : 0);
    var h = '<header><div><h2>Desafios de hoje</h2><p>Rendem fótons e luz, e o dia conta para a sua sequência.</p></div></header><div class="ax-hj">'
      + (dia ? '<a class="ax-hj-c h2' + (dia.ok ? " ok" : "") + '" href="' + R + "arcade/#" + dia.id + "/" + (dia.f + 1) + '"><span class="ax-hj-n">' + (dia.ok ? ck : 1) + '</span><span class="ax-hj-t"><small>Desafio do Arcade' + (dia.seq > 1 ? " · " + dia.seq + " dias seguidos" : "") + "</small><b>" + dia.n + " · fase " + (dia.f + 1) + "</b><i>" + (dia.ok ? "Vencido hoje. Amanhã vale mais." : "+" + dia.fot + " fótons e +" + dia.luz + " de luz") + "</i></span>" + st + "</a>" : "")
      + (mis ? '<button type="button" class="ax-hj-c h3' + (mis.ok >= mis.n ? " ok" : "") + '" data-jmis><span class="ax-hj-n">' + (mis.ok >= mis.n ? ck : 2) + '</span><span class="ax-hj-t"><small>Missões do dia</small><b>' + mis.ok + " de " + mis.n + " concluídas</b><i>" + (mis.pend ? mis.pend + (mis.pend > 1 ? " recompensas" : " recompensa") + " para receber" : "Cada missão paga fótons; todas juntas abrem o baú") + '</i><span class="ax-hj-b"><u style="width:' + Math.round(100 * mis.ok / mis.n) + '%"></u></span></span>' + st + "</button>" : "")
      + "</div>";
    var box = D.querySelector(".ax-hoje"); if (!box) { box = el("section", "ax-hoje"); hero.parentNode.insertBefore(box, hero.nextSibling); }
    if (box._h !== h) { box._h = h; box.innerHTML = h; }
    return !!(dia && mis);
  }
  if (PG === "inicio") {
    if (!window.PT_ARCADE_DIA) { var sp = D.querySelector('script[src*="pt.js"]'), sa = D.createElement("script"); sa.src = R + "arcade.js" + (sp && sp.src.indexOf("?") > 0 ? sp.src.slice(sp.src.indexOf("?")) : ""); sa.async = true; D.head.appendChild(sa); }
    var tr = 0, ti = setInterval(function () { tr++; var ok = false; try { ok = roteiro(); } catch (e) {} if (tr > 40) clearInterval(ti); else if (ok && tr > 12) { clearInterval(ti); setInterval(function () { try { roteiro(); } catch (e) {} }, 8000); } }, 500);
  }
  /* 28/12 (V75): no computador a música entra no cabeçalho, em vez de flutuar por cima dos fótons */
  (function musTopo(n) { var m = D.querySelector("body>.mus"), b = D.getElementById("pt-barra"); if (B.classList.contains("cena") || innerWidth <= 1000 || innerHeight <= 540) return; if (m && b && b.children.length) { b.parentNode.insertBefore(m, b); return; } if (n) setTimeout(function () { musTopo(n - 1); }, 400); })(40);
  window.PT_APP = { instalar: instalar, cheia: cheia, deitado: deitado, app: APP, aviso: aviso };
})();
