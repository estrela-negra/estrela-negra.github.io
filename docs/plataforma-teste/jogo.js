/* Estrela Negra · Monitoria Exatas · CAMADA DE JOGO (16/12/2026)
   Pedido do Bruno: plataforma inteira gamificada, com personagem que acompanha o aluno, menus com cara de jogo
   (referência visual de RPG gacha, em preto e roxo do Estrela Negra). Arquivo independente do pt.js: lê o Firebase
   (o mesmo progresso_teste / alunos_teste) e o DOM que o pt.js desenha, e acrescenta a camada de jogo por cima.
   Escolha do personagem e nível ficam no localStorage (pt_jogo_<uid>). */
(function () {
  var B = document.body, PG = B.getAttribute("data-pg"), R = B.getAttribute("data-raiz") || "./";
  if (!PG) return;
  // escolha de layout: "jogo" (gamificado, padrão) ou "classico" (o branco de antes). Fica no aparelho.
  var MODO = "jogo"; try { MODO = localStorage.getItem("pt_modo") === "classico" ? "classico" : "jogo"; } catch (e) {}
  function chaveModo() {
    if (document.querySelector(".j-modo")) return;
    var el = document.createElement("div"); el.className = "j-modo"; el.setAttribute("role", "group"); el.setAttribute("aria-label", "Layout da plataforma");
    el.innerHTML = '<span class="j-modo-t">Layout</span><button type="button" data-jmodo="jogo" aria-pressed="' + (MODO === "jogo") + '"><i>✦</i>Modelo gamificado</button><button type="button" data-jmodo="classico" aria-pressed="' + (MODO === "classico") + '"><i>◻</i>Modelo clássico</button>';
    var alvo = document.querySelector(".pt-topbar");
    if (alvo) alvo.insertBefore(el, alvo.firstChild); else { var pt = document.getElementById("pt") || document.querySelector(".pt-app2"); if (pt) pt.parentNode.insertBefore(el, pt); }
    el.addEventListener("click", function (e) { var b = e.target.closest("[data-jmodo]"); if (!b) return; var m = b.getAttribute("data-jmodo"); if (m === MODO) return; try { localStorage.setItem("pt_modo", m); } catch (x) {} location.reload(); });
  }
  // o pt.js pode redesenhar a barra depois: recoloca a chave se ela sumir
  chaveModo(); var jmT = 0; new MutationObserver(function () { if (!document.querySelector(".j-modo")) { clearTimeout(jmT); jmT = setTimeout(chaveModo, 30); } }).observe(B, { childList: true, subtree: true });
  if (MODO === "classico") return;
  B.classList.add("jogo");
  var IMG = R + "personagens/";
  var AREA = { fisica: "Física", matematica: "Matemática", observacao: "Astronomia" };
  var ICO = {
    fisica: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.6" class="ch"/></svg>',
    matematica: '<svg viewBox="0 0 24 24"><path d="M12 2 21 7v10l-9 5-9-5V7z"/><path d="M12 2v20M3 7l18 10M21 7 3 17"/></svg>',
    observacao: '<svg viewBox="0 0 24 24"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>'
  };
  var PERS = [
    { id: "lyra", n: "Lyra", area: "observacao", cam: "Céu", t: "Astrônoma da torre norte", e: 5,
      d: "Lê o céu como quem lê um mapa. Coordenadas, órbitas, luz das estrelas: com ela você não se perde no firmamento.",
      h: "Especialista em astronomia de posição e radiação estelar. Nas aulas de Astronomia ela comenta o que dá para ver no céu de verdade.",
      oi: "Oi! Eu sou a Lyra. Bora olhar para cima juntos?", f: ["Sabia que a luz que você vê de algumas estrelas saiu delas antes das pirâmides?", "Calma, coordenada celeste é só um GPS do céu."] },
    { id: "aurora", n: "Aurora", area: "fisica", cam: "Energia", t: "Engenheira de campos", e: 5,
      d: "Põe a mão na massa (e às vezes leva choque). Transforma qualquer fórmula de física num experimento que você consegue imaginar.",
      h: "Especialista em eletromagnetismo e circuitos. Nas aulas de Física ela traz o exemplo prático, do chuveiro ao acelerador de partículas.",
      oi: "E aí! Aurora na área. Física é para sentir, não só decorar.", f: ["Desenha o diagrama de forças antes de qualquer conta. Sempre.", "Unidade errada é a pegadinha mais barata da prova. Confere aí."] },
    { id: "iris", n: "Íris", area: "matematica", cam: "Forma", t: "Geômetra do observatório", e: 5,
      d: "Enxerga padrão em tudo: na espiral da galáxia, na concha, no gráfico da sua função. Paciente, precisa e um pouco perfeccionista.",
      h: "Especialista em geometria, álgebra e combinatória. Nas aulas de Matemática ela mostra o desenho por trás da conta.",
      oi: "Olá, eu sou a Íris. Toda conta tem um desenho escondido. Vamos achar?", f: ["Se travou, desenha. Um esboço resolve metade do problema.", "Confere o caso mais simples primeiro: n = 1, x = 0."] },
    { id: "orion", n: "Órion", area: "fisica", cam: "Gravidade", t: "Guardião das órbitas", e: 5,
      d: "Confiante, competitivo e meio exibido. Domina gravitação e mecânica e adora transformar a matéria difícil num desafio.",
      h: "Especialista em mecânica e gravitação. Nas aulas de Física e Mecânica celeste ele cobra o porquê de cada passo.",
      oi: "Órion. Prazer. Vamos ver até onde a sua órbita vai.", f: ["Conservação de energia resolve mais problema do que você imagina.", "Antes da conta: qual é a ordem de grandeza da resposta?"] },
    { id: "sirius", n: "Sírius", area: "matematica", cam: "Infinito", t: "Prodígio do cálculo", e: 5,
      d: "Calmo, sério e rápido no raciocínio. Para ele, limite, derivada e integral são só jeitos diferentes de contar o infinito.",
      h: "Especialista em cálculo e equações diferenciais. Nas aulas de Matemática ele aponta onde está a ideia central.",
      oi: "Sírius. Vamos com calma: o infinito não tem pressa.", f: ["Derivada é taxa de variação. Pensa no velocímetro.", "Integral é soma de pedacinhos. Muitos pedacinhos."] },
    { id: "atlas", n: "Atlas", area: "observacao", cam: "Cosmos", t: "Explorador do espaço profundo", e: 5,
      d: "Aventureiro e de bem com a vida. Viaja com a sonda Pi e quer entender o universo inteiro, do Big Bang às galáxias.",
      h: "Especialista em galáxias e cosmologia. Nas aulas de Astronomia ele leva você até a borda do universo observável.",
      oi: "Fala! Eu sou o Atlas, e essa aqui é a Pi. Partiu universo?", f: ["A Pi calculou: você já está mais perto da próxima estrela.", "O universo tem 13,8 bilhões de anos. Dá tempo de aprender, relaxa."] }
  ];
  var PM = {}; PERS.forEach(function (p) { PM[p.id] = p; });
  var RECOMP = [
    { lv: 1, t: "Personagem", s: "Seu primeiro tripulante" }, { lv: 2, t: "Título", s: "Aprendiz de órbita" },
    { lv: 3, t: "Moldura", s: "Anel de prata" }, { lv: 4, t: "Título", s: "Observador noturno" },
    { lv: 5, t: "Fala nova", s: "Dicas avançadas" }, { lv: 6, t: "Moldura", s: "Anel violeta" },
    { lv: 7, t: "Título", s: "Navegador estelar" }, { lv: 8, t: "Moldura", s: "Coroa de estrelas" },
    { lv: 10, t: "Título", s: "Gigante vermelha" }, { lv: 12, t: "Moldura", s: "Supernova" },
    { lv: 15, t: "Título", s: "Senhor das constelações" }, { lv: 20, t: "Título", s: "Estrela de primeira grandeza" }
  ];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return Number(n || 0).toLocaleString("pt-BR"); }
  function estrelas(n) { return '<span class="j-est">' + Array(n + 1).join("✦") + "</span>"; }
  var U = null, D = { luz: 0, aulas: 0, noites: 0, dias: [], prec: null, cards: 0 };
  function chave() { return "pt_jogo_" + (U ? U.uid : "anon"); }
  function J() { try { return JSON.parse(localStorage.getItem(chave()) || "{}"); } catch (e) { return {}; } }
  function salvaJ(o) { try { localStorage.setItem(chave(), JSON.stringify(o)); } catch (e) {} }
  function nivel(l) { return Math.floor((l || 0) / 100) + 1; }
  function teto(lv) { var t = [20, 30, 40, 50, 60, 70, 80]; for (var i = 0; i < t.length; i++) if (lv <= t[i]) return t[i]; return 80; }
  function eu() { var j = J(); return j.p && PM[j.p] ? PM[j.p] : null; }
  function moldura(lv) { return lv >= 12 ? "m4" : lv >= 8 ? "m3" : lv >= 6 ? "m2" : lv >= 3 ? "m1" : ""; }
  function titulo(lv) { var t = "Tripulante"; RECOMP.forEach(function (r) { if (r.t === "Título" && lv >= r.lv) t = r.s; }); return t; }

  // ---------- dados (mesmas coleções do pt.js)
  function carregaDados() {
    var fb = window.firebase; if (!fb || !fb.auth) return Promise.reject("sem firebase");
    return new Promise(function (ok) { var d = fb.auth().onAuthStateChanged(function (u) { if (u) { U = u; ok(u); } }); }).then(function () {
      var db = fb.firestore();
      return Promise.all([db.doc("progresso_teste/" + U.uid).get(), db.doc("alunos_teste/" + U.uid).get()]).then(function (r) {
        var p = r[0].exists ? r[0].data() : {}, a = r[1].exists ? r[1].data() : {};
        D.luz = a.luz || 0; D.aulas = Object.keys(p.aulas || {}).length; D.dias = p.dias || [];
        var n = 0, d = new Date(); function s(x) { return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
        if (D.dias.indexOf(s(d)) < 0) d.setDate(d.getDate() - 1);
        while (D.dias.indexOf(s(d)) >= 0) { n++; d.setDate(d.getDate() - 1); } D.noites = n;
        try { var o = JSON.parse(localStorage.getItem("pt_" + U.uid) || "{}"), q = 0, ok2 = 0; for (var k in (o.resp || {})) { q += o.resp[k][0]; ok2 += o.resp[k][1]; } D.prec = q ? Math.round(100 * ok2 / q) : null; D.cards = Object.keys(o.cards || {}).length; } catch (e) {}
      });
    });
  }
  function espera(teste, fn, max) { var t = 0, iv = setInterval(function () { var el = teste(); if (el || ++t > (max || 80)) { clearInterval(iv); if (el) fn(el); } }, 150); }

  // ---------- tela de seleção (banco de dados de personagens)
  function cardP(p, sel) {
    return '<button class="j-card a-' + p.area + (sel ? " on" : "") + '" data-jp="' + p.id + '"><span class="j-ico">' + ICO[p.area] + '</span>'
      + '<img src="' + IMG + p.id + '_r.webp" alt="" loading="lazy"><span class="j-nm">' + esc(p.n) + "</span>" + estrelas(p.e) + "</button>";
  }
  function detalhes(p) {
    var lv = nivel(D.luz);
    return '<div class="j-det"><div class="j-fig"><i class="j-orb"></i><img src="' + IMG + p.id + '.webp" alt="' + esc(p.n) + '"></div>'
      + '<aside class="j-pan"><h3>' + esc(p.n) + '<span class="j-ico">' + ICO[p.area] + "</span></h3>"
      + '<div class="j-cam">' + ICO[p.area] + "Caminho do " + esc(p.cam) + " · " + AREA[p.area] + "</div>" + estrelas(p.e)
      + '<p class="j-t">' + esc(p.t) + '</p><p class="j-d">' + esc(p.d) + "</p>"
      + '<div class="j-tabs"><span class="on" data-jtab="0">Perfil</span><span data-jtab="1">Especialidade</span></div><p class="j-h">' + esc(p.h) + "</p>"
      + '<blockquote>“' + esc(p.oi) + "”</blockquote>"
      + '<button class="j-bt" data-jok="' + p.id + '">' + (eu() && eu().id === p.id ? "Tripulante atual" : "Escolher " + esc(p.n)) + "</button></aside></div>";
  }
  function selecao(fecha) {
    var atual = eu(), foco = atual || PERS[0], filtro = "todos";
    var m = document.createElement("div"); m.className = "j-sel";
    function desenha() {
      var L = PERS.filter(function (p) { return filtro === "todos" || p.area === filtro; });
      m.innerHTML = '<div class="j-sel-in"><header class="j-cab"><span class="j-logo"></span><div><small>Banco de dados</small><b>Tripulantes</b></div>'
        + '<span class="j-idx">Escolhidos <em>' + (atual ? 1 : 0) + "/1</em></span>" + (fecha ? '<button class="j-x" data-jx aria-label="Fechar"></button>' : "") + "</header>"
        + '<nav class="j-fil">' + [["todos", "Todos"], ["fisica", "Física"], ["matematica", "Matemática"], ["observacao", "Astronomia"]].map(function (f) {
          return '<button data-jf="' + f[0] + '" class="' + (f[0] === filtro ? "on" : "") + '"><span class="j-ico">' + (ICO[f[0]] || '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M17.5 13.5l4 4-4 4-4-4z"/></svg>') + "</span>" + f[1] + "</button>";
        }).join("") + "</nav>"
        + '<div class="j-grade">' + L.map(function (p) { return cardP(p, p === foco); }).join("") + "</div>"
        + detalhes(foco) + "</div>";
    }
    desenha(); document.body.appendChild(m); document.body.classList.add("j-trava");
    m.addEventListener("click", function (e) {
      var tb = e.target.closest("[data-jtab]"); if (tb) { var pan = tb.closest(".j-pan"), es = tb.getAttribute("data-jtab") === "1"; pan.classList.toggle("esp", es); [].forEach.call(pan.querySelectorAll("[data-jtab]"), function (s) { s.classList.toggle("on", s === tb); }); return; }
      var t = e.target.closest("[data-jp],[data-jf],[data-jok],[data-jx]"); if (!t) return;
      if (t.hasAttribute("data-jp")) { foco = PM[t.getAttribute("data-jp")]; desenha(); }
      else if (t.hasAttribute("data-jf")) { filtro = t.getAttribute("data-jf"); desenha(); }
      else if (t.hasAttribute("data-jx")) { m.remove(); document.body.classList.remove("j-trava"); }
      else { var j = J(), novo = !j.p || j.p !== foco.id; j.p = foco.id; if (!j.lv) j.lv = nivel(D.luz); salvaJ(j); m.remove(); document.body.classList.remove("j-trava"); if (novo) entrouNaEquipe(foco); montaTudo(); }
    });
  }
  function entrouNaEquipe(p) {
    var b = document.createElement("div"); b.className = "j-faixa";
    b.innerHTML = '<div class="j-faixa-in"><div><b>' + esc(p.n) + '</b><span class="j-tag">Tripulante</span><p>entrou na sua equipe</p><small>“' + esc(p.oi) + '”</small></div><img src="' + IMG + p.id + '.webp" alt=""></div><p class="j-fechar">Toque em qualquer lugar para fechar</p>';
    document.body.appendChild(b); setTimeout(function () { b.classList.add("on"); }, 30);
    b.addEventListener("click", function () { b.remove(); });
  }
  function novoRecurso(r) {
    var b = document.createElement("div"); b.className = "j-novo";
    b.innerHTML = '<div class="j-novo-in"><p class="j-n1">Novo recurso disponível</p><div class="j-aneis"><i></i><i></i><i></i><span>✦</span></div><h3>Nível ' + r.lv + "</h3><p>" + esc(r.t) + ": <b>" + esc(r.s) + '</b></p></div><p class="j-fechar">Toque em qualquer lugar para fechar</p>';
    document.body.appendChild(b); setTimeout(function () { b.classList.add("on"); }, 30);
    b.addEventListener("click", function () { b.remove(); });
  }

  // ---------- painel do tripulante na Home (ficha do personagem)
  function painel(p) {
    var lv = nivel(D.luz), tt = teto(lv), xp = D.luz % 100;
    var st = [["Luz", fmt(D.luz)], ["Noites seguidas", D.noites], ["Aulas concluídas", D.aulas], ["Precisão nas questões", D.prec == null ? "—" : D.prec + "%"], ["Flashcards em revisão", D.cards]];
    var prox = RECOMP.filter(function (r) { return r.lv > lv; })[0];
    return '<section class="j-ficha a-' + p.area + '"><div class="j-ficha-l"><small>Ficha do tripulante</small><b>' + AREA[p.area] + " / " + esc(p.n) + "</b>"
      + '<nav><a href="' + R + 'conquistas/">Conquistas</a><a href="' + R + 'plano/">Passe estelar</a><a href="' + R + 'ranking/">Ranking</a><button data-jtroca>Trocar tripulante</button></nav></div>'
      + '<div class="j-ficha-c"><i class="j-orb"></i><img class="' + moldura(lv) + '" src="' + IMG + p.id + '.webp" alt="' + esc(p.n) + '"></div>'
      + '<div class="j-ficha-r"><h3>' + esc(p.n) + '<span class="j-ico">' + ICO[p.area] + '</span></h3><div class="j-cam">' + ICO[p.area] + "Caminho do " + esc(p.cam) + "</div>"
      + '<p class="j-tit">' + esc(titulo(lv)) + "</p>"
      + '<div class="j-lv"><span>Nv. <b>' + lv + "</b>/" + tt + "</span><span>" + xp + '/100 de luz</span></div><div class="j-bar"><i style="width:' + xp + '%"></i></div>'
      + '<div class="j-tabs"><span class="on">Atributos</span></div><dl>' + st.map(function (s) { return "<div><dt>" + s[0] + "</dt><dd>" + s[1] + "</dd></div>"; }).join("") + "</dl>"
      + (prox ? '<p class="j-prox">Próxima recompensa no nível ' + prox.lv + ": <b>" + esc(prox.t + " · " + prox.s) + "</b></p>" : "")
      + "</div></section>";
  }
  function montaHome() {
    espera(function () { return document.querySelector("#pt .hero2"); }, function (hero) {
      var p = eu(); if (!p || document.querySelector(".j-ficha")) return;
      hero.insertAdjacentHTML("beforebegin", painel(p));
    });
  }

  // ---------- passe estelar (Plano de estudos)
  function passe() {
    var lv = nivel(D.luz), xp = D.luz % 100;
    return '<section class="j-passe"><header><div class="j-lvc"><b>' + lv + '</b></div><div class="j-pb"><p>Passe estelar · temporada de dezembro</p><div class="j-bar"><i style="width:' + xp + '%"></i></div><small>' + xp + "/100 de luz para o nível " + (lv + 1) + " · cada aula concluída vale 40 de luz</small></div></header>"
      + '<div class="j-trilho">' + RECOMP.map(function (r) {
        var ok = lv >= r.lv;
        return '<div class="j-niv' + (ok ? " j-ganho" : "") + (r.lv === lv ? " j-atual" : "") + '"><span>Nv. ' + r.lv + '</span><div class="j-rec"><i class="j-ri j-' + (r.t === "Moldura" ? "mold" : r.t === "Título" ? "tit" : "ext") + '"></i>' + (ok ? '<em class="j-ok">✓</em>' : '<em class="j-cad"></em>') + "</div><b>" + esc(r.t) + "</b><small>" + esc(r.s) + "</small></div>";
      }).join("") + "</div></section>";
  }
  function montaPlano() { espera(function () { var m = document.getElementById("pt"); return m && m.children.length ? m : null; }, function (m) { if (!document.querySelector(".j-passe")) m.insertAdjacentHTML("afterbegin", passe()); }); }

  // ---------- companheiro nas aulas
  function montaAula() {
    var p = eu(); if (!p || document.querySelector(".j-comp")) return;
    var area = (location.pathname.match(/aula\/([a-z]+)\//) || [])[1], c = document.createElement("div");
    c.className = "j-comp a-" + p.area;
    c.innerHTML = '<div class="j-fala"><b>' + esc(p.n) + '</b><p></p><button data-jfx aria-label="Esconder">×</button></div><button class="j-av ' + moldura(nivel(D.luz)) + '" data-jav><img src="' + IMG + p.id + '_r.webp" alt="' + esc(p.n) + '"></button>';
    document.body.appendChild(c);
    var fala = c.querySelector("p"), ult = "", vistos = {};
    function diz(t) { if (t === ult) return; ult = t; fala.textContent = t; c.classList.remove("cala"); c.classList.add("pula"); setTimeout(function () { c.classList.remove("pula"); }, 500); clearTimeout(c._t); c._t = setTimeout(function () { c.classList.add("cala"); }, 8000); }
    c.addEventListener("click", function (e) {
      if (e.target.closest("[data-jfx]")) { c.classList.add("cala"); return; }
      if (e.target.closest("[data-jav]")) { if (c.classList.contains("cala")) c.classList.remove("cala"); else diz(p.f[Math.floor(Math.random() * p.f.length)]); }
    });
    var h1 = document.querySelector(".aula-cab h1"), nome = h1 ? h1.textContent : "essa aula";
    diz(area === p.area ? "Essa é a minha área! " + nome + ": bora juntos, eu comento no caminho." : "Bora para " + nome + "? Eu fico aqui do lado.");
    setInterval(function () {
      var L = [].slice.call(document.querySelectorAll(".pa li")), tx = L.map(function (li) { return li.textContent; }).join("|");
      var leit = (tx.match(/Leitura\D*(\d+)%/) || [])[1] | 0, conc = L.some(function (li) { return /conclu/i.test(li.textContent) && li.classList.contains("feito"); });
      var qz = L.some(function (li) { return /Teste/i.test(li.textContent) && li.classList.contains("feito"); });
      var e = conc ? "c" : qz ? "q" : leit >= 100 ? "l100" : leit >= 50 ? "l50" : "";
      if (!e || vistos[e]) return; vistos[e] = 1;
      diz({ l50: "Metade do texto lido. Tá indo muito bem!", l100: "Texto fechado! Agora testa nos exercícios e no teste rápido.", q: "Teste feito. Errou alguma? Lê o comentário: erro também ensina.", c: "Mais uma estrela acesa ✦ Mandou bem demais!" }[e]);
    }, 2000);
  }

  // ---------- títulos de tela no estilo de jogo (ícone + rótulo pequeno + nome)
  function cabecalhos() {
    var nomes = { inicio: ["Terminal", "Resumo"], formulario: ["Arquivo", "Formulário"], trilhas: ["Navegação", "Mapa estelar"], plano: ["Missões", "Plano de estudos"], ranking: ["Classificação", "Ranking"], conquistas: ["Registro", "Conquistas"], disciplinas: ["Banco de dados", "Disciplinas"], desempenho: ["Terminal", "Desempenho"], questoes: ["Treino", "Questões"], flashcards: ["Treino", "Flashcards"], laboratorio: ["Simulação", "Laboratório"], glossario: ["Banco de dados", "Fórmulas"], bibliografia: ["Banco de dados", "Bibliografia"] };
    var n = nomes[PG]; if (!n || document.querySelector(".j-tela")) return;
    var m = document.getElementById("pt"); if (!m) return;
    m.insertAdjacentHTML("beforebegin", '<div class="j-tela"><span class="j-logo"></span><div><small>' + n[0] + "</small><b>" + n[1] + "</b></div>" + (eu() ? '<button class="j-mini" data-jtroca title="Seu tripulante"><img src="' + IMG + eu().id + '_r.webp" alt=""></button>' : "") + "</div>");
  }

  function montaTudo() {
    cabecalhos();
    var p = eu(); if (!p) return;
    var j = J(), lv = nivel(D.luz);
    if (j.lv && lv > j.lv) { var r = RECOMP.filter(function (x) { return x.lv > j.lv && x.lv <= lv; }).pop(); if (r) setTimeout(function () { novoRecurso(r); }, 900); }
    j.lv = lv; salvaJ(j);
    // o seu avatar vira o retrato do tripulante (barra do topo, ranking)
    var troca = function () { [].forEach.call(document.querySelectorAll("#pt-barra .pt-av, .pt-eu .pt-av"), function (a) { if (!a.querySelector(".j-eu-av")) a.innerHTML = '<img class="j-eu-av" src="' + IMG + p.id + '_r.webp" alt="">'; });
      [].forEach.call(document.querySelectorAll(".rank li, .rank > *, .pod"), function (r) { if (/\bVocê\b/.test(r.textContent)) { var a = r.querySelector(".pt-av"); if (a && !a.querySelector(".j-eu-av")) a.innerHTML = '<img class="j-eu-av" src="' + IMG + p.id + '_r.webp" alt="">'; } }); };
    troca(); setTimeout(troca, 1500); setTimeout(troca, 4000);
    if (PG === "inicio") montaHome();
    if (PG === "plano") montaPlano();
    if (PG === "aula") espera(function () { return document.querySelector(".pa li"); }, montaAula, 120);
  }
  // insígnias: no modelo gamificado os emblemas SVG do pt.js viram as insígnias desenhadas (personagens/insignias)
  var INS = { "Primeira luz": "primeira-luz", "Três noites": "tres-noites", "Órbita completa": "orbita", "Maratona": "maratona", "Disciplina fechada": "disciplina", "Supernova": "supernova", "Explorador": "explorador", "Via Láctea": "via-lactea" };
  function insignias() {
    [].forEach.call(document.querySelectorAll(".emb > svg"), function (s) {
      var emb = s.parentNode, b = emb.querySelector("b"), n = b ? b.textContent.trim() : (emb.getAttribute("title") || "").split(":")[0];
      var f = INS[n]; if (!f) return;
      var im = document.createElement("img"); im.className = "j-ins"; im.alt = ""; im.src = IMG + "insignias/" + f + ".webp"; im.loading = "lazy";
      emb.replaceChild(im, s);
    });
  }
  insignias(); var insT = 0; new MutationObserver(function () { if (document.querySelector(".emb > svg")) { clearTimeout(insT); insT = setTimeout(insignias, 40); } }).observe(B, { childList: true, subtree: true });
  document.addEventListener("click", function (e) { if (e.target.closest("[data-jtroca]")) { e.preventDefault(); selecao(true); } });

  // no site real o Firebase chega em partes (app, auth, firestore) e o pt.js inicia o app depois: espera tudo pronto
  espera(function () { var f = window.firebase; return f && f.auth && f.firestore && (window.PT_DEMO || (f.apps && f.apps.length)) ? f : null; }, function () {
    carregaDados().then(function () {
      montaTudo();
      // primeira vez: escolher o tripulante (depois das boas-vindas do pt.js, se estiverem abertas)
      if (!eu() && PG === "inicio") espera(function () { return !document.querySelector(".modal, .ob, [class*=modal].on") ? document.body : null; }, function () { setTimeout(function () { if (!eu()) selecao(false); }, 400); }, 400);
    }).catch(function (e) { console.warn("jogo:", e); });
  }, 400);
})();
