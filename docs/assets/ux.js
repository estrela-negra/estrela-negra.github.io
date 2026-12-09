/* Estrela Negra · camada de UX (01/12/2026). Sem dependências; tudo é progressivo: sem JS o site funciona igual. */
(function () {
  var S = document.currentScript, RAIZ = (S && S.getAttribute("data-raiz")) || "", D = document, B = D.body, H = D.documentElement;
  var REDUZ = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function el(t, c, h) { var x = D.createElement(t); if (c) x.className = c; if (h) x.innerHTML = h; return x; }
  var IC_LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';
  var IC_CIMA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';

  /* pular para o conteúdo (teclado e leitor de tela) */
  var alvo = D.querySelector(".topo + *") || D.querySelector("main,section");
  if (alvo) { if (!alvo.id) alvo.id = "conteudo"; var pl = el("a", "ux-pular"); pl.href = "#" + alvo.id; pl.textContent = "Pular para o conteúdo"; B.insertBefore(pl, B.firstChild); }

  /* cabeçalho fixo que some ao descer e volta ao subir */
  var navW = D.querySelector(".topo > .w"), mm = D.querySelector("details.mm"), y0 = window.pageYOffset, tick = false;
  function rolar() {
    tick = false; var y = window.pageYOffset, c = B.classList;
    if (navW) {
      if (y > 160 && !c.contains("ux-fix")) { H.style.setProperty("--ux-nav", navW.offsetHeight + "px"); c.add("ux-fix"); c.remove("ux-up"); }
      else if (y <= 4 && c.contains("ux-fix")) { c.remove("ux-fix"); c.remove("ux-up"); }
      else if (c.contains("ux-fix")) { if (y < y0 - 4 || (mm && mm.open)) c.add("ux-up"); else if (y > y0 + 4) c.remove("ux-up"); }
    }
    if (prog) { var a = artigo.getBoundingClientRect(), tot = a.height - window.innerHeight * 0.6; prog.style.transform = "scaleX(" + Math.max(0, Math.min(1, (-a.top + 120) / Math.max(1, tot))) + ")"; }
    if (topo) topo.classList.toggle("on", y > 900);
    y0 = y;
  }
  window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(rolar); } }, { passive: true });

  /* progresso de leitura em páginas de texto longo */
  var artigo = D.querySelector(".art, .texto, .est-lista"), prog = null;
  if (artigo) { prog = el("div", "ux-prog"); B.appendChild(prog); }

  /* voltar ao topo */
  var topo = el("button", "ux-topo", IC_CIMA); topo.setAttribute("aria-label", "Voltar ao topo"); topo.onclick = function () { window.scrollTo({ top: 0, behavior: REDUZ ? "auto" : "smooth" }); }; B.appendChild(topo);

  /* matérias: tempo de leitura e sumário lateral */
  var art = D.querySelector(".art");
  if (art) {
    var corpo = art.querySelector(".corpo2") || art, n = (corpo.textContent || "").trim().split(/\s+/).length, meta = art.querySelector(".meta2");
    if (meta && n > 150) { var sp = el("span", "ux-min"); sp.textContent = Math.max(1, Math.round(n / 200)) + " min de leitura"; meta.appendChild(sp); }
    var hs = corpo.querySelectorAll("h2");
    if (hs.length >= 3) {
      var toc = el("nav", "ux-toc", "<b>Nesta matéria</b>"), links = [];
      for (var i = 0; i < hs.length; i++) { if (!hs[i].id) hs[i].id = "s" + (i + 1); var a = el("a"); a.href = "#" + hs[i].id; a.textContent = hs[i].textContent; toc.appendChild(a); links.push(a); }
      B.appendChild(toc);
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { links.forEach(function (l) { l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id); }); } }); }, { rootMargin: "-20% 0px -65% 0px" });
        hs.forEach(function (h) { io.observe(h); });
        new IntersectionObserver(function (es) { toc.classList.toggle("on", es[0].isIntersecting); }, { rootMargin: "-10% 0px -10% 0px" }).observe(corpo);
      } else toc.classList.add("on");
    }
  }

  /* entrada suave das seções (só o que está abaixo da primeira tela) */
  if (!REDUZ && "IntersectionObserver" in window) {
    var rv = D.querySelectorAll(".secao, .ultimo, .jn, .est-home, .metodo, .cinza > .w, .ceu-home .secao, .est-t, .ft-sec");
    var obs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("ux-in"); obs.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    for (var j = 0; j < rv.length; j++) { var r = rv[j].getBoundingClientRect(); if (r.top > window.innerHeight * 0.9) { rv[j].classList.add("ux-rv"); obs.observe(rv[j]); } }
    setTimeout(function () { var p = D.querySelectorAll(".ux-rv:not(.ux-in)"); for (var k = 0; k < p.length; k++) { if (p[k].getBoundingClientRect().top < window.innerHeight) p[k].classList.add("ux-in"); } }, 1200);
    if (location.hash) setTimeout(function () { var p = D.querySelectorAll(".ux-rv"); for (var k = 0; k < p.length; k++) p[k].classList.add("ux-in"); }, 50);
  }

  /* menu do celular: fecha ao tocar fora ou apertar Esc */
  if (mm) { D.addEventListener("click", function (e) { if (mm.open && !mm.contains(e.target)) mm.open = false; }); }
  var mais = D.querySelector("details.mais");
  if (mais) D.addEventListener("click", function (e) { if (mais.open && !mais.contains(e.target)) mais.open = false; });

  /* busca no site */
  var nav = D.querySelector(".nav"), painel = null, entrada, lista, dados = null, sel = -1, itens = [];
  var ATALHOS = [["noticias/", "Notícias"], ["episodios/", "Episódios"], ["ceu/", "Céu de hoje"], ["ferramentas/", "Ferramentas"], ["estudos/", "Estudos"], ["glossario/", "Glossário"]];
  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function esc(s) { return (s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function vazio(msg) { lista.innerHTML = '<div class="ux-busca-v">' + (msg ? "<p>" + msg + "</p>" : "") + "<b>Ir direto para</b><div>" + ATALHOS.map(function (a) { return '<a href="' + RAIZ + a[0] + '">' + a[1] + "</a>"; }).join("") + "</div></div>"; itens = []; sel = -1; }
  function marca(t, toks) { var o = esc(t); toks.forEach(function (k) { if (k.length < 2) return; var i = norm(o).indexOf(k); if (i >= 0 && o.slice(i, i + k.length).indexOf("<") < 0 && o.slice(0, i).lastIndexOf("<") <= o.slice(0, i).lastIndexOf(">")) o = o.slice(0, i) + "<mark>" + o.slice(i, i + k.length) + "</mark>" + o.slice(i + k.length); }); return o; }
  function buscar() {
    var q = norm(entrada.value).trim(); if (!q) return vazio("");
    if (!dados) return vazio("Carregando o índice…");
    var toks = q.split(/\s+/), res = [];
    dados.forEach(function (d) {
      var p = 0;
      for (var i = 0; i < toks.length; i++) { var k = toks[i], it = d._t.indexOf(k), ix = d._x.indexOf(k); if (it < 0 && ix < 0) return; p += it >= 0 ? (it === 0 || d._t[it - 1] === " " ? 10 : 6) : 2; }
      res.push([p + (d.p || 0), d]);
    });
    res.sort(function (a, b) { return b[0] - a[0]; }); res = res.slice(0, 14);
    if (!res.length) return vazio('Nada encontrado para "' + esc(entrada.value) + '". Tente outra palavra.');
    lista.innerHTML = res.map(function (r) { var d = r[1]; return '<a href="' + RAIZ + d.u + '"><span>' + esc(d.c) + "</span><div><b>" + marca(d.t, toks) + "</b>" + (d.d ? "<i>" + esc(d.d) + "</i>" : "") + "</div></a>"; }).join("");
    itens = lista.querySelectorAll("a"); sel = 0; itens[0].classList.add("sel");
  }
  function abrir() {
    if (!painel) {
      painel = el("div", "ux-busca", '<div class="ux-busca-c" role="dialog" aria-modal="true" aria-label="Buscar no site"><div class="ux-busca-i">' + IC_LUPA + '<input type="search" placeholder="Buscar: buraco negro, Webb, parsec…" aria-label="Buscar no site" autocomplete="off" spellcheck="false"><kbd>ESC</kbd></div><div class="ux-busca-r"></div><div class="ux-busca-p"><span><kbd>↑↓</kbd>navegar</span><span><kbd>ENTER</kbd>abrir</span></div></div>');
      B.appendChild(painel); entrada = painel.querySelector("input"); lista = painel.querySelector(".ux-busca-r");
      painel.addEventListener("mousedown", function (e) { if (e.target === painel) fechar(); });
      painel.querySelector("kbd").onclick = fechar; entrada.addEventListener("input", buscar);
      entrada.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!itens.length) return; itens[sel] && itens[sel].classList.remove("sel"); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + itens.length) % itens.length; itens[sel].classList.add("sel"); itens[sel].scrollIntoView({ block: "nearest" }); }
        else if (e.key === "Enter" && itens[sel]) { location.href = itens[sel].href; }
      });
      fetch(RAIZ + "assets/busca.json").then(function (r) { return r.json(); }).then(function (j) { dados = j; dados.forEach(function (d) { d._t = norm(d.t); d._x = norm(d.c + " " + (d.d || "") + " " + (d.k || "")); }); buscar(); }).catch(function () { vazio("Não foi possível carregar a busca agora."); });
    }
    painel.classList.add("on"); H.style.overflow = "hidden"; vazio(dados ? "" : "Carregando o índice…"); entrada.value = ""; entrada.focus(); setTimeout(function () { entrada.focus(); }, 60);
  }
  function fechar() { if (painel) { painel.classList.remove("on"); H.style.overflow = ""; } }
  if (nav) { var bt = el("button", "ux-bt", IC_LUPA + "<span>Buscar</span><kbd>/</kbd>"); bt.type = "button"; bt.setAttribute("aria-label", "Buscar no site"); bt.title = "Buscar ( / )"; bt.onclick = abrir; var ref = nav.querySelector(":scope > .soc") || mm; nav.insertBefore(bt, ref || null); }
  D.addEventListener("click", function (e) { var t = e.target.closest && e.target.closest("[data-ux-busca]"); if (t) { e.preventDefault(); abrir(); } });
  D.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase(), digitando = tag === "input" || tag === "textarea" || tag === "select" || e.target.isContentEditable;
    if (e.key === "Escape") { fechar(); if (mm) mm.open = false; if (mais) mais.open = false; }
    else if ((e.key === "/" && !digitando) || ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K"))) { e.preventDefault(); abrir(); }
  });

  /* ===== usabilidade geral (09/12/2026) ===== */
  var MQ = window.matchMedia ? matchMedia("(max-width: 820px)") : null;
  /* gaveta do celular: abre abaixo do topo, trava a rolagem do fundo e fecha ao escolher um link */
  if (mm) {
    var sm = mm.querySelector("summary");
    var gavSync = function () {
      if (sm) sm.setAttribute("aria-expanded", mm.open ? "true" : "false");
      if (mm.open) { var nb = (D.querySelector(".nav") || mm).getBoundingClientRect().bottom; H.style.setProperty("--ux-gav", Math.max(0, Math.round(nb)) + "px"); }
      H.classList.toggle("ux-gav-on", mm.open && (!MQ || MQ.matches));
      if (sm) sm.setAttribute("aria-label", mm.open ? "Fechar menu" : "Abrir menu");
    };
    mm.addEventListener("toggle", gavSync); gavSync();
    mm.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest(".gav a, .gav [data-ux-busca]"); if (a) mm.open = false; });
    if (MQ && MQ.addEventListener) MQ.addEventListener("change", function () { if (!MQ.matches) mm.open = false; });
  }

  /* "você está em": seção do menu + página do subnav + título, só em páginas internas */
  function cam(a) { try { return new URL(a.href, location.href).pathname.replace(/index\.html$/, ""); } catch (x) { return ""; } }
  var aqui = location.pathname.replace(/index\.html$/, "");
  var topOn = D.querySelector(".nav .menu > a.on"), subOn = D.querySelector(".subnav a.on");
  var interna = topOn && cam(topOn) !== aqui && !(subOn && cam(subOn) === aqui);
  if (interna) {
    var tit = (D.querySelector("h1") || {}).textContent || D.title.split(" · ")[0];
    tit = (tit || "").replace(/\s+/g, " ").trim();
    var tr = el("nav", "ux-crumb"); tr.setAttribute("aria-label", "Você está em");
    var partes = ['<a href="' + (RAIZ || "./") + '">Início</a>', '<a href="' + topOn.getAttribute("href") + '">' + esc(topOn.textContent) + "</a>"];
    if (subOn && cam(subOn) !== cam(topOn)) partes.push('<a href="' + subOn.getAttribute("href") + '">' + esc(subOn.textContent) + "</a>");
    if (tit) partes.push('<b aria-current="page">' + esc(tit) + "</b>");
    tr.innerHTML = partes.join("<i aria-hidden=\"true\">/</i>");
    var faixa = D.querySelector(".subnav-claro > .w");
    if (!faixa) {
      var sc = el("div", "subnav-claro ux-so-trilha"); faixa = el("div", "w"); sc.appendChild(faixa);
      var tp = D.querySelector(".topo"); if (tp && tp.parentNode) tp.parentNode.insertBefore(sc, tp.nextSibling);
    }
    faixa.appendChild(tr);
  }

  /* "continue explorando": próximo passo no fim das páginas que terminavam sem um */
  var PROX = {
    "noticias/": [["episodios/", "Vídeos", "Episódios", "Cada tema explicado em vídeo, com transcrição e fontes."], ["ceu/", "Hoje à noite", "Céu de hoje", "Lua, planetas e pôr do sol na sua cidade."], ["estudos/", "Do começo", "Estudos", "Física, astronomia e matemática para entender as notícias."]],
    "episodios/": [["materias/", "Para ler", "Matérias", "O tema de cada vídeo, aprofundado e com fonte."], ["podcast/", "Para ouvir", "Podcast", "O resumo da semana em áudio."], ["glossario/", "Termos", "Glossário", "As palavras da astronomia, explicadas."]],
    "ceu/": [["fotos/", "Telescópios", "Fotos do céu", "Uma imagem por dia, explicada."], ["missoes/", "Calendário", "Missões e eventos", "Lançamentos, eclipses e chuvas de meteoros."], ["ferramentas/", "Calcule", "Ferramentas", "Distâncias, luz, Kepler e redshift na prática."]],
    "estudos/": [["ferramentas/", "Na prática", "Ferramentas", "Calculadoras para testar o que você aprendeu."], ["glossario/", "Termos", "Glossário", "As palavras da astronomia, explicadas."], ["episodios/", "Vídeos", "Episódios", "Os temas do canal, com fontes."]],
    "ferramentas/": [["estudos/", "Do começo", "Estudos", "A física por trás de cada calculadora."], ["ceu/", "Hoje à noite", "Céu de hoje", "O que dá para ver no céu da sua cidade."], ["glossario/", "Termos", "Glossário", "As palavras da astronomia, explicadas."]],
    "sobre/": [["noticias/", "Todo dia", "Notícias", "A astronomia do dia, com fonte."], ["episodios/", "Vídeos", "Episódios", "Os temas do canal, com transcrição e fontes."], ["contato/", "Fale com a gente", "Contato", "Dúvidas, sugestões de tema e parcerias."]]
  };
  var rod = D.querySelector("footer.rod");
  if (topOn && rod && !D.querySelector(".leia, .navv, .leia-g, .ux-404, .pod-volta")) {
    var g = cam(topOn).replace(RAIZ ? new URL(RAIZ, location.href).pathname : "/", ""), sug = PROX[g];
    if (sug) {
      sug = sug.filter(function (x) { return new URL(RAIZ + x[0], location.href).pathname !== aqui; }).slice(0, 3);
      var px = el("div", "w"), sec = el("section", "ux-prox");
      sec.innerHTML = '<span class="rot">Continue explorando</span><div class="ux-prox-g">' + sug.map(function (x) { return '<a href="' + RAIZ + x[0] + '"><small>' + x[1] + "</small><b>" + x[2] + "</b><span>" + x[3] + "</span></a>"; }).join("") + "</div>";
      px.appendChild(sec); rod.parentNode.insertBefore(px, rod);
    }
  }

  /* aviso de cookies: o botão de voltar ao topo sobe e o fim da página não fica escondido */
  function ck() {
    var c = D.querySelector(".en-cookie"), h = c ? c.offsetHeight + 12 : 0;
    H.style.setProperty("--ux-ckb", h + "px"); H.style.setProperty("--ux-ck", h + "px"); B.classList.toggle("ux-ck", !!c);
  }
  ck(); if ("MutationObserver" in window) new MutationObserver(ck).observe(B, { childList: true });
  window.addEventListener("resize", ck);

  rolar();
})();
