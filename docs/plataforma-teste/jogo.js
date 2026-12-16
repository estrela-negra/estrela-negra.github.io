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
  // tema claro/escuro, guardado por layout (gamificado nasce escuro, clássico nasce claro)
  var TEMA = MODO === "jogo" ? "escuro" : "claro"; try { var tg = localStorage.getItem("pt_tema_" + MODO); if (tg === "claro" || tg === "escuro") TEMA = tg; } catch (e) {}
  function aplicaTema() { B.classList.toggle("tema-claro", TEMA === "claro"); B.classList.toggle("tema-escuro", TEMA === "escuro"); document.documentElement.classList.toggle("tema-escuro", TEMA === "escuro"); var mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.setAttribute("content", TEMA === "escuro" ? "#0A090E" : "#F3F1F8"); }
  aplicaTema();
  var SOL = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>', LUA = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
  function botaoTema() { return '<button type="button" class="j-tema" data-jtema aria-label="Trocar para tema ' + (TEMA === "escuro" ? "claro" : "escuro") + '" title="Tema ' + (TEMA === "escuro" ? "claro" : "escuro") + '">' + (TEMA === "escuro" ? SOL : LUA) + "<span>" + (TEMA === "escuro" ? "Claro" : "Escuro") + "</span></button>"; }
  function chaveModo() {
    if (document.querySelector(".j-modo")) return;
    var el = document.createElement("div"); el.className = "j-modo"; el.setAttribute("role", "group"); el.setAttribute("aria-label", "Layout da plataforma");
    el.innerHTML = '<span class="j-modo-t">Layout</span><button type="button" data-jmodo="jogo" aria-pressed="' + (MODO === "jogo") + '"><i>✦</i><span class="j-mx">Modelo </span>gamificado</button><button type="button" data-jmodo="classico" aria-pressed="' + (MODO === "classico") + '"><i>◻</i><span class="j-mx">Modelo </span>clássico</button><span class="j-modo-s"></span>' + botaoTema();
    var alvo = document.querySelector(".pt-topbar");
    if (alvo) alvo.insertBefore(el, alvo.firstChild); else { var pt = document.getElementById("pt") || document.querySelector(".pt-app2"); if (pt) pt.parentNode.insertBefore(el, pt); }
    el.addEventListener("click", function (e) {
      if (e.target.closest("[data-jtema]")) { TEMA = TEMA === "escuro" ? "claro" : "escuro"; try { localStorage.setItem("pt_tema_" + MODO, TEMA); } catch (x) {} aplicaTema(); var bt = el.querySelector("[data-jtema]"); bt.outerHTML = botaoTema(); return; }
      var b = e.target.closest("[data-jmodo]"); if (!b) return; var m = b.getAttribute("data-jmodo"); if (m === MODO) return; try { localStorage.setItem("pt_modo", m); } catch (x) {} location.reload(); });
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
,
    { id: "vega", n: "Vega", area: "fisica", cam: "Quantum", t: "Pesquisadora do laboratório quântico", e: 5,
      d: "Curiosa e debochada. Vive dizendo que o elétron não está em lugar nenhum até alguém olhar, e adora quando a intuição clássica quebra.",
      h: "Especialista em física moderna e mecânica quântica. Nas aulas de Física ela explica fóton, átomo e incerteza sem mistério.",
      oi: "Oi, eu sou a Vega. Prometo que a quântica é estranha, não impossível.", f: ["Energia do fóton é h vezes f. Frequência maior, fóton mais energético.", "Na dúvida, confere a ordem de grandeza: átomo é 10⁻¹⁰ m."] },
    { id: "nova", n: "Nova", area: "observacao", cam: "Espectro", t: "Leitora da luz das estrelas", e: 5,
      d: "Serena e detalhista. Com um prisma na mão, descobre do que uma estrela é feita, a que temperatura está e se está se afastando.",
      h: "Especialista em radiação e espectroscopia estelar. Nas aulas de Astronomia ela mostra o que a luz conta sobre cada estrela.",
      oi: "Eu sou a Nova. Toda luz traz um recado. Vamos ler juntos?", f: ["Estrela azul é mais quente que estrela vermelha. Lei de Wien.", "Linha escura no espectro é impressão digital de um elemento."] },
    { id: "selene", n: "Selene", area: "matematica", cam: "Vetor", t: "Arquiteta das matrizes", e: 5,
      d: "Organizada e animada. Transforma qualquer bagunça em uma tabela, um vetor ou uma matriz, e acha isso muito divertido.",
      h: "Especialista em álgebra linear. Nas aulas de Matemática ela mostra o que matriz, autovalor e base significam no desenho.",
      oi: "Selene! Me dá um sistema bagunçado que eu te devolvo uma matriz arrumada.", f: ["Matriz é uma transformação: pergunta o que ela faz com os vetores.", "Determinante zero quer dizer que algo foi achatado."] },
    { id: "rigel", n: "Rigel", area: "fisica", cam: "Onda", t: "Técnico de som e calor", e: 5,
      d: "Tranquilo, bem-humorado e sempre de fone. Ouve física em tudo: no violão, no micro-ondas, no trovão que chega depois do raio.",
      h: "Especialista em oscilações, ondas e termodinâmica. Nas aulas de Física ele traduz frequência, ressonância e calor para o dia a dia.",
      oi: "E aí, Rigel aqui. Escuta só: tudo que vibra é física.", f: ["v = λ·f vale para qualquer onda. Som, luz, corda de violão.", "Calor é energia em trânsito. Temperatura é outra coisa."] },
    { id: "altair", n: "Altair", area: "observacao", cam: "Órbita", t: "Navegador da mecânica celeste", e: 5,
      d: "Calmo e paciente, fala como quem já viu muitos eclipses. Calcula onde cada planeta vai estar daqui a cem anos com um orrery de bolso.",
      h: "Especialista em mecânica celeste e leis de Kepler. Nas aulas de Astronomia ele mostra por que as órbitas são do jeito que são.",
      oi: "Altair. Sem pressa: os planetas também não têm.", f: ["Kepler 3: o quadrado do período é proporcional ao cubo do raio.", "Mais perto do Sol, o planeta anda mais rápido. Áreas iguais."] },
    { id: "deneb", n: "Deneb", area: "matematica", cam: "Equação", t: "Estrategista das equações diferenciais", e: 5,
      d: "Sério, exigente e direto. Vê o futuro de qualquer sistema desenhando campos de direção, e cobra rigor em cada passo.",
      h: "Especialista em equações diferenciais e métodos matemáticos. Nas aulas de Matemática ele mostra como uma equação prevê o movimento.",
      oi: "Deneb. Uma equação diferencial é uma previsão. Vamos fazer a nossa.", f: ["Antes de resolver, classifica: ordem, linear ou não, homogênea ou não.", "Confere a solução derivando e substituindo de volta."] }
  ];
  var HIST = {
    lyra: "Cresceu na torre norte do Observatório, catalogando à mão as estrelas que se apagavam. O Catálogo de Lyra é o único registro de como o céu era antes da Estrela Negra se apagar. Foi ela quem treinou o Atlas quando ele chegou à estação.",
    aurora: "Mantém o reator de campos da estação funcionando, na base do improviso e de alguns choques. Faz dupla com o Órion: ela constrói, ele calcula. Divide com o Atlas o posto de otimista oficial da tripulação.",
    iris: "Desenhou a estrutura inteira da estação. Os cristais que flutuam em volta dela são os poliedros com que calcula tudo. Perfeccionista, é a única que consegue organizar as ideias soltas do Sírius.",
    orion: "Piloto e guardião das órbitas: é ele quem mantém a estação na órbita certa em volta da estrela apagada. Tem uma rivalidade amigável com o Sírius sobre quem resolve mais rápido.",
    sirius: "O mais jovem da tripulação. Carrega o Livro dos Limites, onde tenta escrever a equação que explica por que a Estrela Negra se apagou. Fala pouco, pensa rápido e perde a paciência com o Órion.",
    atlas: "Voltou de uma expedição ao espaço profundo com a sonda Pi e uma teoria que ninguém leva a sério: a Estrela Negra não morreu, está escondida. A Lyra vive lembrando que primeiro ele precisa olhar o mapa.",
    vega: "Chegou à estação depois que o laboratório quântico dela detectou um sinal impossível vindo da Estrela Negra. Acha que a estrela apagada guarda um estado quântico ainda não medido. Implica com o Órion e se dá bem com a Aurora.",
    nova: "Aprendiz da Lyra, mas foi além: enquanto a mestra cataloga posições, ela lê a luz. Foi a primeira a notar que o espectro da Estrela Negra tinha uma linha que não devia estar ali.",
    selene: "Organiza os dados de toda a estação: nenhum número entra no sistema sem passar pelas matrizes dela. Divide a sala de cálculo com a Íris e vive tentando convencer o Deneb a tirar uma folga.",
    rigel: "Cuida dos motores e do controle térmico da estação. Descobriu que a estrutura vibra num tom estranho perto da Estrela Negra, como se ela ainda pulsasse. Melhor amigo do Atlas.",
    altair: "O tripulante mais antigo. Navegou por décadas antes da estação existir e ensinou o Órion a pilotar. Guarda no orrery a última posição conhecida de cada planeta em volta da estrela apagada.",
    deneb: "Ex-estrategista da frota, chegou para prever o comportamento da Estrela Negra com equações. Rival intelectual do Sírius, parceiro de cálculo da Selene e o único que o Altair chama de impaciente."
  };
  var PEG = { lyra: "Anota no seu catálogo:", aurora: "Já levei choque com essa:", iris: "Cuidado com esse detalhe:", orion: "Não cai nessa:", sirius: "Atenção aqui:", atlas: "A Pi apitou nessa:", vega: "Medi aqui, e cuidado:", nova: "A luz entregou essa:", selene: "Organiza antes de errar:", rigel: "Essa aqui dá ruído:", altair: "Já vi muita gente errar aqui:", deneb: "Rigor neste passo:" };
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
  // cartão do banco de tripulantes: retrato alto sobre o breu, área no canto, nome e estrelas embaixo, barra da raridade
  function vistos() { var j = J(); return j.vistos || []; }
  function marcaVisto(id) { var j = J(); j.vistos = j.vistos || []; if (j.vistos.indexOf(id) < 0) { j.vistos.push(id); salvaJ(j); } }
  function cardB(p, sel, attr) {
    var vs = vistos(), at = eu(), novo = vs.indexOf(p.id) < 0 && !(at && at.id === p.id);
    return '<button class="jbk-c e' + p.e + " a-" + p.area + (sel ? " on" : "") + '" ' + (attr || "data-jp") + '="' + p.id + '"><img class="jbk-fig" src="' + IMG + p.id + '.webp" alt="" loading="lazy">'
      + '<span class="jbk-ico">' + ICO[p.area] + "</span>" + (novo ? '<span class="jbk-novo">Novo</span>' : "") + (at && at.id === p.id ? '<span class="jbk-eq">Na equipe</span>' : "")
      + '<span class="jbk-nm">' + esc(p.n) + '</span><span class="jbk-est">' + new Array(p.e + 1).join("✦") + "</span></button>";
  }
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
      + '<div class="j-tabs"><span class="on" data-jtab="0">Perfil</span><span data-jtab="1">Especialidade</span><span data-jtab="2">História</span></div><p class="j-h">' + esc(p.h) + '</p><p class="j-hi">' + esc(HIST[p.id]) + "</p>"
      + '<blockquote>“' + esc(p.oi) + "”</blockquote>"
      + '<button class="j-bt" data-jok="' + p.id + '">' + (eu() && eu().id === p.id ? "Tripulante atual" : "Escolher " + esc(p.n)) + "</button></aside></div>";
  }
  function selecao(fecha) {
    var atual = eu(), foco = null, filtro = "todos";
    var m = document.createElement("div"); m.className = "j-sel j-banco";
    var FIL = [["todos", "Todos"], ["fisica", "Física"], ["matematica", "Matemática"], ["observacao", "Astronomia"]];
    var TODOS = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M17.5 13.5l4 4-4 4-4-4z"/></svg>';
    function desenha() {
      var L = PERS.filter(function (p) { return filtro === "todos" || p.area === filtro; });
      var vs = vistos(), conh = PERS.filter(function (p) { return vs.indexOf(p.id) >= 0 || (atual && atual.id === p.id); }).length;
      var lado = '<aside class="jbk-lado"><header class="jbk-cab"><span class="j-logo"></span><div><small>Banco de dados</small><b>Tripulantes</b></div></header><nav class="jbk-fil">'
        + FIL.map(function (f) { var n = f[0] === "todos" ? PERS.length : PERS.filter(function (p) { return p.area === f[0]; }).length; return '<button data-jf="' + f[0] + '" class="' + (f[0] === filtro && !foco ? "on" : "") + '"><span class="jbk-fi">' + (ICO[f[0]] || TODOS) + "</span>" + f[1] + "<em>" + n + "</em></button>"; }).join("")
        + "</nav></aside>";
      var topo = '<div class="jbk-topo">' + (foco ? '<button class="jbk-volta" data-jv>' + '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>Todos os tripulantes</button>' : "<span></span>")
        + '<span class="jbk-idx">Conhecidos <em>' + conh + "/" + PERS.length + "</em></span>" + (fecha ? '<button class="j-x" data-jx aria-label="Fechar"></button>' : "") + "</div>";
      var corpo = foco ? fichaB(foco) : '<div class="jbk-grade">' + L.map(function (p) { return cardB(p, atual && p.id === atual.id); }).join("") + "</div>";
      m.innerHTML = '<div class="jbk-in">' + lado + '<main class="jbk-main">' + topo + corpo + "</main></div>";
    }
    function fichaB(p) {
      return '<div class="jbk-ficha a-' + p.area + '"><div class="jbk-palco"><i class="jf-chao"></i>' + figuraViva(p, "", true) + "</div>"
        + '<div class="jbk-info"><p class="jf2-tag">' + esc(AREA[p.area]) + " · Caminho do " + esc(p.cam) + '</p><h3>' + esc(p.n) + '</h3><span class="jbk-est big">' + new Array(p.e + 1).join("✦") + "</span>"
        + '<p class="jf2-sub">' + esc(p.t) + '</p><p class="jbk-d">' + esc(p.d) + "</p>"
        + '<div class="j-tabs"><span class="on" data-jtab="0">Especialidade</span><span data-jtab="1">História</span></div><div class="jbk-tx"><p class="j-h">' + esc(p.h) + '</p><p class="j-hi">' + esc(HIST[p.id]) + "</p></div>"
        + '<blockquote>“' + esc(p.oi) + "”</blockquote>"
        + (atual && atual.id === p.id ? '<button class="j-bt" disabled>Já está na sua equipe</button>' : '<button class="j-bt" data-jok="' + p.id + '">Levar ' + esc(p.n) + " para a equipe</button>")
        + "</div></div>";
    }
    desenha(); document.body.appendChild(m); document.body.classList.add("j-trava");
    m.addEventListener("click", function (e) {
      var tb = e.target.closest("[data-jtab]"); if (tb) { var info = tb.closest(".jbk-info"); info.setAttribute("data-t", tb.getAttribute("data-jtab")); [].forEach.call(info.querySelectorAll("[data-jtab]"), function (s) { s.classList.toggle("on", s === tb); }); return; }
      var t = e.target.closest("[data-jp],[data-jf],[data-jok],[data-jx],[data-jv]"); if (!t) return;
      if (t.hasAttribute("data-jp")) { foco = PM[t.getAttribute("data-jp")]; marcaVisto(foco.id); desenha(); m.querySelector(".jbk-main").scrollTop = 0; }
      else if (t.hasAttribute("data-jf")) { filtro = t.getAttribute("data-jf"); foco = null; desenha(); }
      else if (t.hasAttribute("data-jv")) { foco = null; desenha(); }
      else if (t.hasAttribute("data-jx")) { m.remove(); document.body.classList.remove("j-trava"); }
      else { var j = J(), novo = !j.p || j.p !== foco.id; j.p = foco.id; if (!j.lv) j.lv = nivel(D.luz); salvaJ(j); marcaVisto(foco.id); m.remove(); document.body.classList.remove("j-trava"); if (novo) entrouNaEquipe(foco); atualizaAv(); }
    });
  }
  // foto real (NASA/ESO) de cada área, usada nas faixas e nos banners
  var FAREA = { observacao: ["f-nebulosa", "Nebulosa de Órion · ESO/J. Emerson/VISTA"], fisica: ["f-eclipse", "Eclipse visto da Artemis II · NASA"], matematica: ["f-via", "Via Láctea · ESO/S. Brunier"] };
  function entrouNaEquipe(p) {
    var b = document.createElement("div"); b.className = "j-faixa j-faixa2 a-" + p.area; b.style.setProperty("--jx-f", "url(" + IMG + "fundos/" + FAREA[p.area][0] + ".webp?v=11)");
    b.innerHTML = '<div class="j-faixa-in"><div class="jx-tx"><p class="jx-k">' + esc(AREA[p.area]) + " · Caminho do " + esc(p.cam) + '</p><b>' + esc(p.n) + '</b><span class="j-tag">Tripulante</span><p class="jx-e">entrou na sua equipe</p>'
      + '<div class="jx-cols"><div><h4>Quem é</h4><p>' + esc(HIST[p.id]) + '</p></div><div><h4>Como ajuda nos seus estudos</h4><p>' + esc(p.h) + "</p></div></div></div>"
      + '<div class="jx-arte"><img src="' + figura(p) + '" alt=""><small class="jx-cr">' + esc(FAREA[p.area][1]) + '</small></div></div><p class="j-fechar">Toque em qualquer lugar para fechar</p>';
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
  // ---------- economia: luz (nunca se gasta) e fótons (moeda da loja)
  function dstr(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  var DIA = [10, 10, 15, 15, 20, 20, 50];
  function poeira() { var j = J(); return Math.floor((D.luz || 0) / 2) + (D.noites || 0) * 10 + ((j.dia && j.dia.tot) || 0) + ((j.mis && j.mis.tot) || 0) - (j.gasto || 0); }
  var LOJA = [
    { id: "p-base", c: "pose", n: "Pose padrão", p: 0 }, { id: "p-estudo", c: "pose", n: "Pose de estudo", p: 350 }, { id: "p-acao", c: "pose", n: "Pose de ação", p: 700 },
    { id: "m-base", c: "mold", n: "Fio simples", p: 0 }, { id: "m-prata", c: "mold", n: "Anel de prata", req: { lv: 3 } }, { id: "m-violeta", c: "mold", n: "Ametista real", req: { lv: 6 } },
    { id: "m-orbita", c: "mold", n: "Órbitas gêmeas", p: 400 }, { id: "m-cristal", c: "mold", n: "Retículo de cristal", p: 500 }, { id: "m-constelacao", c: "mold", n: "Constelação", p: 650 },
    { id: "m-ouro", c: "mold", n: "Coroa solar", p: 900 }, { id: "m-astrolabio", c: "mold", n: "Astrolábio antigo", p: 1200 }, { id: "m-noite", c: "mold", n: "Lua notívaga", req: { noites: 7 }, ex: 1 },
    { id: "f-conves", c: "fundo", n: "Breu estelar", p: 0, d: "Preto profundo, com um brilho roxo vindo do chão." }, { id: "f-biblioteca", c: "fundo", n: "Biblioteca estelar", p: 300, d: "Estantes sem fim e mapas de constelações flutuando." },
    { id: "f-observatorio", c: "fundo", n: "Cúpula do observatório", p: 300, d: "O grande telescópio da estação apontado para o céu." }, { id: "f-laboratorio", c: "fundo", n: "Laboratório quântico", p: 450, d: "Orbitais e ondas de interferência pairando sobre os consoles." },
    { id: "f-jardim", c: "fundo", n: "Jardim de cristais", p: 450, d: "Ametistas gigantes numa lua, com um planeta de anéis no céu." }, { id: "f-ponte", c: "fundo", n: "Ponte de comando", p: 600, d: "A nave saltando: as estrelas viram riscos de luz." },
    { id: "f-mirante", c: "fundo", n: "Mirante de Saturno", p: 750, d: "A varanda da estação em órbita de Saturno." }, { id: "f-aurora-lua", c: "fundo", n: "Lago da aurora", req: { lv: 10 }, ex: 1, d: "Aurora refletida no gelo de uma lua distante." },
    { id: "t-nivel", c: "tit", n: "Título do nível", p: 0 }, { id: "t-pega", c: "tit", n: "Caçador de pegadinhas", p: 250 }, { id: "t-calc", c: "tit", n: "Calculista de bordo", p: 250 },
    { id: "t-carto", c: "tit", n: "Cartógrafo do céu", p: 250 }, { id: "t-noct", c: "tit", n: "Notívago", req: { noites: 7 }, ex: 1 }, { id: "t-semana", c: "tit", n: "Tripulante da semana", req: { sem: 1 }, ex: 1 }
  ];
  var LM = {}; LOJA.forEach(function (i) { LM[i.id] = i; });
  var PAD = { pose: "p-base", mold: "m-base", fundo: "f-conves", tit: "t-nivel" };
  // cenários de foto que saíram da loja na V9/V10: devolve os fótons de quem comprou (uma vez só)
  var SAIU = { "f-nebulosa": 300, "f-aurora": 300, "f-saturno": 450, "f-eclipse": 600 };
  function lj() {
    var j = J(); j.loja = j.loja || { tem: [], eq: {} }; j.loja.eq = j.loja.eq || {};
    if (!j.v10) { var dev = 0; j.loja.tem = (j.loja.tem || []).filter(function (id) { if (SAIU[id]) { dev += SAIU[id]; return false; } return true; }); if (SAIU[j.loja.eq.fundo]) delete j.loja.eq.fundo; j.gasto = (j.gasto || 0) - dev; j.v10 = 1; if (dev) j.devolvido = dev; salvaJ(j); }
    return j;
  }
  function reqOk(i) { var r = i.req; if (!r) return true; return (!r.lv || nivel(D.luz) >= r.lv) && (!r.noites || (D.noites || 0) >= r.noites) && (!r.sem || ((J().mis || {}).semOk || 0) >= r.sem); }
  function reqTxt(i) { var r = i.req || {}; return r.lv ? "Nível " + r.lv : r.noites ? r.noites + " noites seguidas" : r.sem ? "1 semana completa de missões" : ""; }
  function tem(i) { var j = lj(); return i.p === 0 || (i.req ? reqOk(i) : j.loja.tem.indexOf(i.id) >= 0); }
  function eq(c) { var id = lj().loja.eq[c]; return id && LM[id] && tem(LM[id]) ? id : PAD[c]; }
  function tituloEq(lv) { var t = eq("tit"); return t !== "t-nivel" ? LM[t].n : titulo(lv); }
  var COMPOSE = { lyra: 1, aurora: 1, iris: 1, orion: 1, sirius: 1, atlas: 1 };
  // animação 2D do tripulante: remendo de olhos fechados (piscar) e brilhos nos objetos mágicos, em % da figura base
  var VIVO = {"lyra":{"o":[42.09,4.91,16.26],"g":[[82,8,12]]},"aurora":{"o":[43.87,3.64,17.73],"g":[[27,6,10]]},"iris":{"o":[42.84,4.55,15.7],"g":[[68,16,7]]},"orion":{"o":[41.74,2.82,14.25],"g":[[15,9,10]]},"sirius":{"o":[40.88,4.09,13.72],"g":[[17,16,12]]},"atlas":{"o":[38.96,3.64,15.75],"g":[[75,19,9],[15,5,5]]},"vega":{"o":[38.31,5.27,18.1],"g":[[14,14,11]]},"nova":{"o":[43.48,5.45,17.86],"g":[[25,10,8]]},"selene":{"o":[45.16,7.36,16.13],"g":[[18,23,14],[78,27,10]]},"rigel":{"o":[43.65,5.82,14.77],"g":[[82,16,14],[20,30,12]]},"altair":{"o":[42.11,4.45,14.29],"g":[[18,14,12]]},"deneb":{"o":[40.93,4.27,14.37],"g":[[70,31,18],[30,53,18]]},"lyra_acao":{"g":[[42.7,6.9,9.1]],"o":[44.83,25.43,15.52]},"lyra_estudo":{"g":[[75.0,15.3,9.0]],"o":[37.54,7.0,17.03]},"aurora_acao":{"g":[[32.5,8.2,9.0]],"o":[42.93,16.71,16.3]},"aurora_estudo":{"g":[[70.0,39.7,6.0]],"o":[52.0,10.49,18.82]},"iris_acao":{"g":[[47.5,7.9,9.0]],"o":[44.83,19.79,14.04]},"iris_estudo":{"g":[[25.0,6.8,5.0],[65.0,25.4,6.0]],"o":[38.0,8.21,15.47]},"orion_acao":{"g":[[32.5,15.4,11.0]],"o":[57.68,12.5,14.73]},"orion_estudo":{"g":[[22.5,6.5,7.0]],"o":[41.79,12.29,15.32]},"sirius_acao":{"g":[[77.5,6.7,9.0],[77.5,26.7,7.0]],"o":[40.11,7.79,14.76]},"sirius_estudo":{"g":[[30.0,32.0,10.0]]},"atlas_acao":{"g":[[80.0,11.8,11.0],[67.5,55.5,5.0]],"o":[43.68,11.43,16.26]},"atlas_estudo":{"g":[[75.0,11.9,6.0],[70.0,30.7,7.0]],"o":[40.21,8.79,15.92]}};
  function figuraViva(p, cls, soBase) {
    var pose = soBase ? "p-base" : eq("pose"), base = !(pose && pose !== "p-base" && COMPOSE[p.id]), chv = base ? p.id : p.id + "_" + pose.slice(2), v = VIVO[chv], h = '<span class="jf-fig' + (cls ? " " + cls : "") + '" style="--d:' + ((p.id.charCodeAt(0) % 5) * 0.7).toFixed(1) + 's" title="Trocar de tripulante"><img src="' + figura(p) + '" alt="' + esc(p.n) + '">';
    if (v) {
      if (v.o) h += '<img class="jf-pisca" src="' + IMG + "piscar/" + chv + '.webp" alt="" aria-hidden="true" style="left:' + v.o[0] + "%;top:" + v.o[1] + "%;width:" + v.o[2] + '%">';
      v.g.forEach(function (g, i) {
        h += '<i class="jf-brilho" style="left:' + g[0] + "%;top:" + g[1] + "%;--r:" + g[2] + "%;animation-delay:" + (i * 1.3) + 's"></i>';
        for (var k = 0; k < 5; k++) h += '<i class="jf-faisca" style="left:' + g[0] + "%;top:" + g[1] + "%;--r:" + g[2] + "%;--a:" + (k * 72 + i * 30) + "deg;animation-delay:" + (k * -0.9 - i * 0.4).toFixed(1) + 's"></i>';
      });
    }
    return h + "</span>";
  }
  function figura(p, pose) { pose = pose || eq("pose"); return IMG + (pose && pose !== "p-base" && COMPOSE[p.id] ? "poses/" + p.id + "_" + pose.slice(2) : p.id) + ".webp"; }
  // molduras desenhadas em SVG (viewBox 120): anéis, marcas e ornamentos por cima do retrato redondo
  var MOLD = {
    "m-base": '<circle cx="60" cy="60" r="47" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/>',
    "m-prata": '<defs><linearGradient id="gPr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#8F8B9C"/><stop offset="1" stop-color="#E9E6F0"/></linearGradient></defs><circle cx="60" cy="60" r="47" fill="none" stroke="url(#gPr)" stroke-width="2.4"/><circle cx="60" cy="60" r="52" fill="none" stroke="#D8D4E2" stroke-opacity=".5" stroke-width=".8"/><path d="M60 3v10M60 107v10M3 60h10M107 60h10" stroke="#E9E6F0" stroke-width="1.6"/>',
    "m-violeta": '<circle cx="60" cy="60" r="47" fill="none" stroke="#C9B5FF" stroke-width="2.2"/><circle cx="60" cy="60" r="53" fill="none" stroke="#B9A2FF" stroke-width="1" stroke-dasharray="2 4"/><path d="M60 1l5 7-5 7-5-7z" fill="#E8DFFF"/><path d="M60 105l4 6-4 6-4-6z" fill="#B9A2FF"/><circle cx="13" cy="60" r="2" fill="#E8DFFF"/><circle cx="107" cy="60" r="2" fill="#E8DFFF"/>',
    "m-orbita": '<circle cx="60" cy="60" r="47" fill="none" stroke="#E8DFFF" stroke-width="1.4"/><ellipse cx="60" cy="60" rx="58" ry="20" fill="none" stroke="#C9B5FF" stroke-width="1.1" transform="rotate(-24 60 60)"/><ellipse cx="60" cy="60" rx="58" ry="20" fill="none" stroke="#8EC5FF" stroke-opacity=".8" stroke-width="1" transform="rotate(32 60 60)"/><circle cx="112" cy="38" r="4" fill="#fff"/><circle cx="14" cy="92" r="2.6" fill="#8EC5FF"/>',
    "m-cristal": '<polygon points="60,6 107,33 107,87 60,114 13,87 13,33" fill="none" stroke="#C9B5FF" stroke-width="1.8"/><polygon points="60,13 101,37 101,83 60,107 19,83 19,37" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path d="M60 6L60 13M107 33L101 37M107 87L101 83M60 114L60 107M13 87L19 83M13 33L19 37" stroke="#E8DFFF" stroke-width="1.4"/><path d="M60 0l4 6-4 6-4-6z M112 30l3 5-5 1z M8 30l5 1-2 5z" fill="#E8DFFF"/>',
    "m-ouro": '<defs><linearGradient id="gOu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3C9"/><stop offset=".45" stop-color="#D9A441"/><stop offset=".7" stop-color="#FFE7A3"/><stop offset="1" stop-color="#A8721F"/></linearGradient></defs><circle cx="60" cy="60" r="47" fill="none" stroke="url(#gOu)" stroke-width="3"/><circle cx="60" cy="60" r="51.5" fill="none" stroke="url(#gOu)" stroke-width=".9"/><g fill="url(#gOu)"><path d="M60 0l3.5 9h-7z"/><path d="M60 120l3.5-9h-7z"/><path d="M0 60l9-3.5v7z"/><path d="M120 60l-9-3.5v7z"/><path d="M17.6 17.6l8.5 3.9-4.6 4.6z"/><path d="M102.4 17.6l-3.9 8.5-4.6-4.6z"/><path d="M17.6 102.4l3.9-8.5 4.6 4.6z"/><path d="M102.4 102.4l-8.5-3.9 4.6-4.6z"/></g>',
    "m-noite": '<circle cx="60" cy="60" r="47" fill="none" stroke="#B8D6FF" stroke-width="2"/><circle cx="60" cy="60" r="52" fill="none" stroke="#B8D6FF" stroke-opacity=".4" stroke-width=".8"/><path d="M52 2a12 12 0 1 0 16 15 10 10 0 1 1-16-15z" fill="#E6F0FF"/><path d="M24 14l1.4 3 3 1.4-3 1.4-1.4 3-1.4-3-3-1.4 3-1.4zM96 14l1.2 2.6 2.6 1.2-2.6 1.2-1.2 2.6-1.2-2.6-2.6-1.2 2.6-1.2z" fill="#fff"/>'
  };
  var MOLDIMG = { "m-prata": 1, "m-violeta": 1, "m-orbita": 1, "m-cristal": 1, "m-constelacao": 1, "m-ouro": 1, "m-astrolabio": 1, "m-noite": 1 };
  function av(p, mold, fundo, cls) {
    var m = MOLDIMG[mold] ? '<img class="j-av-m j-av-png" src="' + IMG + "molduras/" + mold + '.webp" alt="" aria-hidden="true">' : '<svg class="j-av-m" viewBox="0 0 120 120" aria-hidden="true">' + (MOLD[mold] || MOLD["m-base"]) + "</svg>";
    return '<span class="j-av2' + (mold === "m-cristal" ? " hex" : "") + (cls ? " " + cls : "") + '"><span class="j-av-in" style="background-image:url(' + IMG + "fundos/" + fundo + '.webp?v=11)"><img src="' + IMG + p.id + '_r.webp" alt=""></span>' + m + "</span>";
  }
  function retrato(p, cls) { return av(p, eq("mold"), eq("fundo"), cls); }
  function atualizaAv() { var p = eu(); if (!p) return; [].forEach.call(document.querySelectorAll(".jm, .jf, .jf2, .jb"), function (e) { e.remove(); }); montaTudo(); }

  function diaria() {
    var j = J(), d = j.dia || {}, h = dstr(new Date()), on = new Date(); on.setDate(on.getDate() - 1);
    if (d.last === h || document.querySelector(".j-diaria, .j-sel, .j-faixa")) return;
    var seq = d.last === dstr(on) ? (d.seq % 7) + 1 : 1;
    var b = document.createElement("div"); b.className = "j-diaria";
    b.innerHTML = '<div class="j-diaria-in"><p class="jf-tag">Login diário · dia ' + seq + ' de 7</p><h3>Recompensa diária</h3><p class="j-diaria-s">Entrou na estação hoje? A tripulação junta fótons para você. Faltou um dia, o calendário volta ao começo.</p><div class="j-dias">'
      + DIA.map(function (v, k) { var n = k + 1; return '<div class="j-dc' + (n < seq ? " pego" : n === seq ? " hoje" : "") + (n === 7 ? " grande" : "") + '"><span>Dia ' + n + '</span><i class="j-po"></i><b>' + v + "</b>" + (n < seq ? '<em>✓</em>' : "") + "</div>"; }).join("")
      + '</div><button class="j-bt" data-jrec>Receber ' + DIA[seq - 1] + ' fótons</button></div>';
    document.body.appendChild(b); setTimeout(function () { b.classList.add("on"); }, 30);
    b.addEventListener("click", function (e) {
      if (!e.target.closest("[data-jrec]") && e.target.closest(".j-diaria-in")) return;
      var j2 = J(); j2.dia = { last: h, seq: seq, tot: ((j2.dia && j2.dia.tot) || 0) + DIA[seq - 1] }; salvaJ(j2); b.remove(); atualizaAv();
    });
  }

  function loja(aba) {
    var p = eu(); if (!p) return; aba = aba || "trip";
    var m = document.createElement("div"); m.className = "j-sel j-loja"; var sel = aba === "trip" ? p.id : eq(aba);
    function cartao(i) {
      var lv = nivel(D.luz);
      if (i.c === "tit") return '<span class="jl-tit">' + esc(i.id === "t-nivel" ? titulo(lv) : i.n) + "</span>";
      if (i.c === "pose" || i.c === "fundo") return '<span class="jl-pose" style="background-image:url(' + IMG + "fundos/" + (i.c === "fundo" ? i.id : eq("fundo")) + '.webp?v=11)"><img src="' + figura(p, i.c === "pose" ? i.id : null) + '" alt="" loading="lazy"></span>';
      return av(p, i.c === "mold" ? i.id : eq("mold"), i.c === "fundo" ? i.id : eq("fundo"));
    }
    var abas = [["trip", "Tripulante"], ["pose", "Poses"], ["mold", "Molduras"], ["fundo", "Cenários"], ["tit", "Títulos"]];
    function navAbas() { return '<nav class="j-fil">' + abas.map(function (a) { return '<button data-jab="' + a[0] + '" class="' + (a[0] === aba ? "on" : "") + '">' + a[1] + "</button>"; }).join("") + "</nav>"; }
    function cab(po) { return '<header class="j-cab"><span class="j-logo"></span><div><small>Estação Estrela Negra</small><b>Loja e avatar</b></div><span class="j-idx jl-saldo"><i class="j-po"></i>' + fmt(po) + ' <em>fótons</em></span><button class="j-x" data-jx aria-label="Fechar"></button></header>'; }
    function desenhaTrip() {
      var q = PM[sel] || p, atual = eu(), lv = nivel(D.luz);
      m.innerHTML = '<div class="j-sel-in jl-in">' + cab(poeira()) + navAbas()
        + '<div class="jbk-grade jl-trip">' + PERS.map(function (x) { return cardB(x, x.id === sel, "data-jtp"); }).join("") + "</div>"
        + '<aside class="j-pan jl-pan"><p class="jf-tag">Trocar de tripulante</p><div class="jl-fig" style="background-image:url(' + IMG + "fundos/" + eq("fundo") + '.webp?v=11)"><img src="' + IMG + q.id + '.webp" alt=""></div><h3>' + esc(q.n) + '</h3><p class="j-t">' + esc(AREA[q.area]) + " · Caminho do " + esc(q.cam) + '</p><p class="j-d">' + esc(q.h) + "</p>"
        + (q.id === atual.id ? '<button class="j-bt" disabled>Já está na sua equipe</button>' : '<button class="j-bt" data-jtroc="' + q.id + '">Levar ' + esc(q.n) + " para a equipe</button>")
        + '<p class="j-prox">Trocar é grátis e não perde nada: nível, fótons, molduras e cenários continuam seus.</p></aside></div>';
    }
    function desenha() {
      if (aba === "trip") return desenhaTrip();
      var it = LM[sel], lv = nivel(D.luz), po = poeira(), usa = eq(it.c) === it.id;
      var prev = it.c === "pose" || it.c === "fundo" ? '<div class="jl-fig" style="background-image:url(' + IMG + "fundos/" + (it.c === "fundo" ? it.id : eq("fundo")) + '.webp?v=11)"><img src="' + figura(p, it.c === "pose" ? it.id : null) + '" alt=""></div>'
        : '<div class="jl-prev">' + av(p, it.c === "mold" ? it.id : eq("mold"), it.c === "fundo" ? it.id : eq("fundo"), "g") + "</div>";
      m.innerHTML = '<div class="j-sel-in jl-in">' + cab(po) + navAbas()
        + '<div class="jl-grade' + (aba === "pose" || aba === "fundo" ? " poses" : "") + '">' + LOJA.filter(function (i) { return i.c === aba; }).map(function (i) {
          var ok = tem(i), u = eq(i.c) === i.id;
          return '<button class="jl-it ' + (i.id === sel ? "on " : "") + (ok ? "" : "lock") + (i.ex ? " ex" : "") + '" data-jit="' + i.id + '">' + cartao(i)
            + "<b>" + esc(i.n) + "</b><small>" + (u ? "Em uso" : ok ? "Liberado" : i.req ? reqTxt(i) : '<i class="j-po"></i>' + i.p) + "</small></button>";
        }).join("") + "</div>"
        + '<aside class="j-pan jl-pan"><p class="jf-tag">' + (it.c === "pose" ? "Pose do tripulante" : it.c === "fundo" ? "Cenário do tripulante" : "Seu avatar") + "</p>" + prev + "<h3>" + esc(p.n) + '</h3><p class="j-t">' + esc(it.c === "tit" ? (it.id === "t-nivel" ? titulo(lv) : it.n) : tituloEq(lv)) + "</p>"
        + '<p class="j-d">' + esc(it.n) + (it.ex ? " · exclusivo: não se compra, só se ganha." : it.req ? " · liberado por progresso." : it.p ? " · " + it.p + " fótons." : " · padrão.") + (it.c === "pose" ? (COMPOSE[p.id] ? " Vale para todos os tripulantes." : " As poses de " + p.n + " chegam em breve; vale para os outros tripulantes.") : "") + (it.d ? '<small class="jl-cr">' + esc(it.d) + "</small>" : "") + "</p>"
        + (tem(it) ? '<button class="j-bt" data-jeq' + (usa ? " disabled" : "") + ">" + (usa ? "Em uso" : "Usar") + "</button>"
          : it.req ? '<button class="j-bt" disabled>Libera com: ' + reqTxt(it) + "</button>" : '<button class="j-bt" data-jcomp' + (po < it.p ? " disabled" : "") + ">" + (po < it.p ? "Faltam " + (it.p - po) + " fótons" : "Comprar por " + it.p + " fótons") + "</button>")
        + '<p class="j-prox">Fótons se ganham estudando: aulas, questões, flashcards, noites seguidas e a recompensa diária.</p></aside></div>';
    }
    desenha(); document.body.appendChild(m); document.body.classList.add("j-trava");
    m.addEventListener("click", function (e) {
      var t = e.target.closest("[data-jab],[data-jit],[data-jeq],[data-jcomp],[data-jx],[data-jtp],[data-jtroc]"); if (!t || t.disabled) return;
      var j = lj();
      if (t.hasAttribute("data-jab")) { aba = t.getAttribute("data-jab"); sel = aba === "trip" ? eu().id : eq(aba); }
      else if (t.hasAttribute("data-jtp")) sel = t.getAttribute("data-jtp");
      else if (t.hasAttribute("data-jtroc")) { j.p = t.getAttribute("data-jtroc"); if (!j.lv) j.lv = nivel(D.luz); salvaJ(j); p = eu(); m.remove(); document.body.classList.remove("j-trava"); atualizaAv(); entrouNaEquipe(p); return; }
      else if (t.hasAttribute("data-jit")) sel = t.getAttribute("data-jit");
      else if (t.hasAttribute("data-jcomp")) { var it = LM[sel]; if (poeira() >= it.p) { j.loja.tem.push(it.id); j.gasto = (j.gasto || 0) + it.p; j.loja.eq[it.c] = it.id; salvaJ(j); } }
      else if (t.hasAttribute("data-jeq")) { j.loja.eq[LM[sel].c] = sel; salvaJ(j); }
      else { m.remove(); document.body.classList.remove("j-trava"); atualizaAv(); return; }
      desenha();
    });
  }

  // ---------- missões: metas diárias e semanais (HSR "treino diário" + "semanais"), pagam fótons
  function stats() {
    var s = { aulas: D.aulas || 0, q: 0, ok: 0, cards: D.cards || 0 };
    try { var o = JSON.parse(localStorage.getItem("pt_" + (U ? U.uid : "demo")) || "{}"); for (var k in (o.resp || {})) { s.q += o.resp[k][0]; s.ok += o.resp[k][1]; } s.cards = Math.max(s.cards, Object.keys(o.cards || {}).length); } catch (e) {}
    if (!U && window.PT_DEMO) { s.q = Math.max(s.q, D.q || 0); s.ok = Math.max(s.ok, D.ok || 0); }
    return s;
  }
  function segunda(d) { var x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dstr(x); }
  function misJ() {
    var j = J(), h = dstr(new Date()), w = segunda(new Date()), s = stats(), m = j.mis || {};
    if (m.d !== h) { m.d = h; m.b = s; m.got = []; m.bau = []; }
    if (m.w !== w) { m.w = w; m.wb = s; m.wgot = []; m.wbonus = 0; }
    m.tot = m.tot || 0; m.semOk = m.semOk || 0; j.mis = m; salvaJ(j); return j;
  }
  var MD = [
    { id: "d-login", t: "Receber a recompensa diária", meta: 1, a: 100, r: 10, f: function (s, b, j) { return j.dia && j.dia.last === dstr(new Date()) ? 1 : 0; } },
    { id: "d-aula", t: "Concluir 1 aula", meta: 1, a: 200, r: 30, f: function (s, b) { return s.aulas - b.aulas; } },
    { id: "d-q", t: "Responder 10 questões", meta: 10, a: 100, r: 20, f: function (s, b) { return s.q - b.q; } },
    { id: "d-ok", t: "Acertar 6 questões", meta: 6, a: 100, r: 20, f: function (s, b) { return s.ok - b.ok; } },
    { id: "d-cards", t: "Estudar 10 flashcards", meta: 10, a: 100, r: 15, f: function (s, b) { return s.cards - b.cards; } }
  ];
  var BAU = [[100, 10], [200, 15], [300, 20], [400, 25], [500, 60]];
  var MW = [
    { id: "w-aulas", t: "Concluir 5 aulas", meta: 5, r: 80, f: function (s, b) { return s.aulas - b.aulas; } },
    { id: "w-q", t: "Responder 50 questões", meta: 50, r: 60, f: function (s, b) { return s.q - b.q; } },
    { id: "w-prec", t: "Acertar 70% em pelo menos 30 questões", meta: 30, r: 80, f: function (s, b) { var q = s.q - b.q, ok = s.ok - b.ok; return q && ok / q >= 0.7 ? q : Math.min(q, 29); } },
    { id: "w-noites", t: "Estudar em 3 dias diferentes", meta: 3, r: 60, f: function (s, b, j, m) { return (D.dias || []).filter(function (d) { return d >= m.w; }).length; } },
    { id: "w-cards", t: "Estudar 40 flashcards", meta: 40, r: 50, f: function (s, b) { return s.cards - b.cards; } }
  ];
  var WBONUS = 150;
  function misEstado() {
    var j = misJ(), m = j.mis, s = stats();
    var d = MD.map(function (x) { var v = Math.max(0, x.f(s, m.b, j, m)); return { x: x, v: Math.min(v, x.meta), ok: v >= x.meta, got: m.got.indexOf(x.id) >= 0 }; });
    var w = MW.map(function (x) { var v = Math.max(0, x.f(s, m.wb, j, m)); return { x: x, v: Math.min(v, x.meta), ok: v >= x.meta, got: m.wgot.indexOf(x.id) >= 0 }; });
    var atv = d.reduce(function (t, i) { return t + (i.got ? i.x.a : 0); }, 0);
    var pend = d.filter(function (i) { return i.ok && !i.got; }).length + w.filter(function (i) { return i.ok && !i.got; }).length
      + BAU.filter(function (b) { return atv >= b[0] && m.bau.indexOf(b[0]) < 0; }).length + (w.every(function (i) { return i.got; }) && !m.wbonus ? 1 : 0);
    return { j: j, m: m, d: d, w: w, atv: atv, pend: pend };
  }
  function marcaMis() { var n = misEstado().pend; [].forEach.call(document.querySelectorAll("[data-jmis]"), function (b) { b.classList.toggle("j-tem", n > 0); }); }
  function falta() { var a = new Date(), b = new Date(); b.setHours(24, 0, 0, 0); var h = Math.ceil((b - a) / 36e5); return h <= 1 ? "menos de 1 h" : h + " h"; }
  function missoes(aba) {
    var p = eu(); if (!p) return; aba = aba || "d";
    var m = document.createElement("div"); m.className = "j-sel j-mis";
    function linha(i, sem) {
      var x = i.x, pc = Math.round(100 * i.v / x.meta);
      return '<li class="jmi' + (i.got ? " got" : i.ok ? " pronta" : "") + '"><div class="jmi-t"><b>' + esc(x.t) + '</b><span class="j-bar"><i style="width:' + pc + '%"></i></span><small>' + i.v + " / " + x.meta + "</small></div>"
        + '<div class="jmi-r">' + (sem ? "" : '<span class="jmi-a">+' + x.a + "<em>atividade</em></span>") + '<span class="jmi-f"><i class="j-po"></i>' + x.r + "</span></div>"
        + (i.got ? '<span class="jmi-b feito">Recebido</span>' : i.ok ? '<button class="jmi-b" data-jmr="' + x.id + '">Receber</button>' : '<a class="jmi-b ir" href="' + R + (x.id.indexOf("cards") >= 0 ? "flashcards/" : x.id.indexOf("aula") >= 0 ? "trilhas/" : x.id === "d-login" ? "" : x.id === "w-noites" ? "trilhas/" : "questoes/") + '">Ir</a>') + "</li>";
    }
    function desenha() {
      var e = misEstado(), mm = e.m;
      var cab = '<header class="j-cab"><span class="j-logo"></span><div><small>Estação Estrela Negra</small><b>Missões</b></div><span class="j-idx jl-saldo"><i class="j-po"></i>' + fmt(poeira()) + ' <em>fótons</em></span><button class="j-x" data-jx aria-label="Fechar"></button></header>'
        + '<nav class="j-fil"><button data-jma="d" class="' + (aba === "d" ? "on" : "") + '">Diárias</button><button data-jma="w" class="' + (aba === "w" ? "on" : "") + '">Semanais</button></nav>';
      var corpo;
      if (aba === "d") {
        corpo = '<div class="jm-cx"><div class="jm-atv"><div class="jm-atv-h"><p class="jf-tag">Atividade de hoje</p><b>' + e.atv + "<small>/500</small></b><span>Renova em " + falta() + '</span></div><div class="jm-trilho"><i style="width:' + Math.min(100, e.atv / 5) + '%"></i>'
          + BAU.map(function (b) { var ok = e.atv >= b[0], got = mm.bau.indexOf(b[0]) >= 0; return '<button class="jm-bau' + (got ? " got" : ok ? " pronto" : "") + '" style="left:' + b[0] / 5 + '%" ' + (ok && !got ? 'data-jmb="' + b[0] + '"' : "disabled") + '><span>◆</span><small>' + b[0] + '</small><em><i class="j-po"></i>' + b[1] + "</em></button>"; }).join("")
          + '</div></div><ul class="jm-lista">' + e.d.map(function (i) { return linha(i); }).join("") + "</ul></div>";
      } else {
        var tudo = e.w.every(function (i) { return i.got; });
        corpo = '<div class="jm-cx"><div class="jm-atv"><div class="jm-atv-h"><p class="jf-tag">Semana de ' + mm.w.split("-").reverse().slice(0, 2).join("/") + "</p><b>" + e.w.filter(function (i) { return i.got; }).length + "<small>/" + MW.length + '</small></b><span>Renova na segunda</span></div></div><ul class="jm-lista">' + e.w.map(function (i) { return linha(i, 1); }).join("")
          + '<li class="jmi bonus' + (mm.wbonus ? " got" : tudo ? " pronta" : "") + '"><div class="jmi-t"><b>Semana completa</b><small>Feche as 5 semanais: ' + WBONUS + ' fótons e o título exclusivo “Tripulante da semana”.</small></div><div class="jmi-r"><span class="jmi-f"><i class="j-po"></i>' + WBONUS + "</span></div>"
          + (mm.wbonus ? '<span class="jmi-b feito">Recebido</span>' : tudo ? '<button class="jmi-b" data-jmw>Receber</button>' : '<span class="jmi-b feito">Bloqueado</span>') + "</li></ul></div>";
      }
      var fala = e.pend ? "Tem recompensa esperando por você. Pega antes que o dia vire!" : aba === "d" ? "Missão diária é treino curto: uma aula e dez questões já mudam o dia." : "As semanais pagam melhor. Três noites de estudo e a semana está garantida.";
      m.innerHTML = '<div class="j-sel-in jm-in">' + cab + corpo + '<aside class="j-pan jm-pan"><div class="jm-fig" style="background-image:url(' + IMG + "fundos/" + eq("fundo") + '.webp?v=11)"><img src="' + figura(p) + '" alt=""></div><p class="jb-q"><b>' + esc(p.n) + "</b> " + esc(p.t) + '</p><p class="j-d">' + esc(fala) + '</p><p class="j-prox">Recebidos no total: <b>' + fmt(mm.tot) + " fótons</b></p></aside></div>";
    }
    desenha(); document.body.appendChild(m); document.body.classList.add("j-trava");
    m.addEventListener("click", function (ev) {
      var t = ev.target.closest("[data-jma],[data-jmr],[data-jmb],[data-jmw],[data-jx]"); if (!t || t.disabled) return;
      var j = misJ(), mm = j.mis;
      if (t.hasAttribute("data-jma")) aba = t.getAttribute("data-jma");
      else if (t.hasAttribute("data-jmr")) { var id = t.getAttribute("data-jmr"), x = MD.concat(MW).filter(function (y) { return y.id === id; })[0]; var lst = id[0] === "d" ? mm.got : mm.wgot; if (lst.indexOf(id) < 0) { lst.push(id); mm.tot += x.r; salvaJ(j); } }
      else if (t.hasAttribute("data-jmb")) { var v = +t.getAttribute("data-jmb"); if (mm.bau.indexOf(v) < 0) { mm.bau.push(v); mm.tot += BAU.filter(function (b) { return b[0] === v; })[0][1]; salvaJ(j); } }
      else if (t.hasAttribute("data-jmw")) { if (!mm.wbonus) { mm.wbonus = 1; mm.semOk = (mm.semOk || 0) + 1; mm.tot += WBONUS; salvaJ(j); } }
      else { m.remove(); document.body.classList.remove("j-trava"); atualizaAv(); return; }
      desenha(); marcaMis();
    });
  }

  var IC = {
    mis: '<svg viewBox="0 0 24 24"><path d="M5 4h14v16H5z"/><path d="M8.5 9l1.5 1.5L13 7.5M8.5 15l1.5 1.5 3-3M15 9.5h1.5M15 15.5h1.5"/></svg>',
    loja: '<svg viewBox="0 0 24 24"><path d="M4 9h16l-1.5 11h-13zM8 9V7a4 4 0 0 1 8 0v2"/></svg>',
    conq: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/></svg>',
    passe: '<svg viewBox="0 0 24 24"><path d="M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/></svg>',
    rank: '<svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M6 4h12v4a6 6 0 0 1-12 0zM6 6H3a3 3 0 0 0 3 4M18 6h3a3 3 0 0 1-3 4"/></svg>',
    troca: '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>'
  };
  function painel(p) {
    var lv = nivel(D.luz), tt = teto(lv), xp = D.luz % 100;
    var st = [["Luz", fmt(D.luz)], ["Noites seguidas", D.noites], ["Fótons", fmt(poeira())]];
    var prox = RECOMP.filter(function (r) { return r.lv > lv; })[0];
    return '<section class="jf2 a-' + p.area + '">'
      + '<div class="jf-palco" style="background-image:url(' + IMG + 'fundos/' + eq("fundo") + '.webp?v=11)"><i class="jf-chao"></i>' + figuraViva(p) + '<button class="jf-trocar" data-jtroca>' + IC.troca + 'Trocar tripulante</button></div>'
      + '<div class="jf2-pan"><p class="jf2-tag">' + esc(AREA[p.area]) + " · Caminho do " + esc(p.cam) + "</p>"
      + '<h3>' + esc(p.n) + "</h3>" + '<p class="jf2-sub">' + esc(p.t) + "</p>"
      + '<div class="jf2-lv"><span class="jf2-nv"><small>Nível</small><b>' + lv + '</b></span><div><p><b>' + esc(tituloEq(lv)) + "</b><span>" + xp + '/100 de luz</span></p><div class="j-bar"><i style="width:' + xp + '%"></i></div>'
      + (prox ? '<small class="jf2-prox">No nível ' + prox.lv + ": " + esc(prox.t + " · " + prox.s) + "</small>" : "") + "</div></div>"
      + '<dl class="jf2-st">' + st.map(function (s) { return "<div><dt>" + s[0] + "</dt><dd>" + s[1] + "</dd></div>"; }).join("") + "</dl>"
      + '<nav class="jf2-ac"><button data-jmis>' + IC.mis + 'Missões</button><button data-jloja>' + IC.loja + 'Loja</button><a href="' + R + 'plano/">' + IC.passe + 'Passe</a><a href="' + R + 'conquistas/">' + IC.conq + 'Conquistas</a><a href="' + R + 'ranking/">' + IC.rank + "Ranking</a></nav>"
      + "</div></section>";
  }

  // ---------- cartão do tripulante no topo do menu lateral
  function cartaoMenu(p) {
    var n = document.querySelector(".pt-nav"); if (!n || n.querySelector(".jm")) return;
    var lv = nivel(D.luz), xp = D.luz % 100;
    n.insertAdjacentHTML("afterbegin", '<div class="jm a-' + p.area + '"><button class="jm-b" data-jtroca title="Trocar de tripulante">' + retrato(p, "jm-av") + '<span class="jm-t"><b>' + esc(p.n) + "</b><small>Nv. " + lv + " · " + esc(tituloEq(lv)) + '</small><i class="j-bar"><i style="width:' + xp + '%"></i></i></span></button><div class="jm-r"><span title="Fótons"><i class="j-po"></i>' + fmt(poeira()) + '</span><button data-jmis>Missões</button><button data-jloja>Loja</button></div></div>'); marcaMis();
  }

  // ---------- o tripulante em cada tela, em posições diferentes
  function falaDaTela(p) {
    var nIns = document.querySelectorAll(".emb.ganha").length, txt = document.body.textContent, pos = (txt.match(/Sua posição\s*#(\d+)/) || [])[1];
    return {
      conquistas: { v: "destaque", k: "Registro de insígnias", big: nIns + "<small>/8</small>", f: nIns >= 8 ? "Todas as insígnias. Você fechou o registro!" : "A próxima insígnia está mais perto do que parece. Uma aula por noite já faz a diferença." },
      desempenho: { v: "destaque", k: "Precisão nas questões", big: (D.prec == null ? "—" : D.prec + "<small>%</small>"), f: "Os assuntos com menos de 60% de acerto são o nosso próximo alvo. Bora revisar juntos?" },
      ranking: { v: "esq", k: "Seu nível de tripulante", big: "Nv. " + nivel(D.luz) + "<small>" + fmt(D.luz) + " de luz</small>", f: "Cada aula concluída vale 40 de luz. Dá para subir umas posições ainda essa semana." },
      trilhas: { v: "janela", k: "Navegação", f: "Cada estrela é uma disciplina. Siga as linhas: elas mostram o que vem antes de cada uma." },
      questoes: { v: "dialogo", f: "Errou? Ótimo. O comentário de cada questão é onde a gente mais aprende. Monta um exame aí embaixo." },
      flashcards: { v: "dialogo", f: D.cards ? D.cards + " cartões esperando revisão hoje. Revisar no dia certo é o truque para não esquecer." : "Revisar no dia certo é o truque para não esquecer. Cada aula concluída libera novos cartões." },
      laboratorio: { v: "dialogo", f: "Mexe nos parâmetros sem medo. Física se entende vendo acontecer." },
      disciplinas: { v: "dialogo", f: "Escolhe uma disciplina e eu vou junto. Começa pelo que está mais fresco na cabeça." },
      glossario: { v: "dialogo", f: "Esqueceu uma fórmula? Normal. Tá tudo aqui, com o significado de cada símbolo." },
      bibliografia: { v: "dialogo", f: "Todos os livros que sustentam as aulas. Fonte boa é metade do caminho." }
    }[PG];
  }
  function bannerTela(p) {
    var m = document.getElementById("pt"); if (!m || document.querySelector(".jb")) return;
    var c = falaDaTela(p); if (!c) return;
    var alvo = m.querySelector(".pt-topo, .pt-cab"), h1 = m.querySelector("h1");
    if (!alvo && h1) alvo = h1.nextElementSibling && h1.nextElementSibling.tagName === "P" ? h1.nextElementSibling : h1;
    if (!alvo) return;
    var quem = '<p class="jb-q"><b>' + esc(p.n) + "</b> " + esc(p.t) + "</p>", h;
    if (c.v === "dialogo") h = '<aside class="jb jb-dialogo a-' + p.area + '"><span class="jb-ret"><img src="' + IMG + p.id + '_r.webp" alt=""></span><div class="jb-tx">' + quem + "<p>" + esc(c.f) + '</p></div><i class="jb-seta"></i></aside>';
    else if (c.v === "janela") h = '<aside class="jb jb-janela a-' + p.area + '"><div class="jb-tx"><p class="jb-k">' + c.k + "</p>" + quem + "<p>" + esc(c.f) + '</p></div><span class="jb-vig"><i></i><img src="' + IMG + p.id + '_r.webp" alt=""></span></aside>';
    else h = '<aside class="jb jb-' + c.v + " a-" + p.area + '" style="--jx-f:url(' + IMG + "fundos/" + FAREA[p.area][0] + '.webp?v=11)"><div class="jb-tx"><p class="jb-k">' + c.k + '</p><p class="jb-big">' + c.big + "</p>" + quem + "<p>" + esc(c.f) + '</p></div><span class="jb-fig"><img src="' + figura(p) + '" alt=""></span></aside>';
    alvo.insertAdjacentHTML("afterend", h);
  }

  // ---------- mapa das trilhas no estilo de mapa estelar de RPG
  var NS = "http://www.w3.org/2000/svg";
  function el(t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function mapaEstelar() {
    [].forEach.call(document.querySelectorAll(".mapa svg:not(.jmap)"), function (s) {
      if (!s.getBoundingClientRect().width) return;
      s.classList.add("jmap");
      var vb = s.viewBox.baseVal, W = vb.width, H = vb.height, fundo = el("g", { "class": "jmap-bg" });
      for (var x = 40; x < W; x += 40) fundo.appendChild(el("line", { x1: x, y1: 0, x2: x, y2: H }));
      for (var y = 40; y < H; y += 40) fundo.appendChild(el("line", { x1: 0, y1: y, x2: W, y2: y }));
      [140, 260, 400].forEach(function (r) { fundo.appendChild(el("circle", { cx: W * .52, cy: H * .52, r: r, "class": "jmap-an" })); });
      s.insertBefore(fundo, s.firstChild);
      [].forEach.call(s.querySelectorAll(".mp-col"), function (t) {
        var x = +t.getAttribute("x");
        s.insertBefore(el("line", { x1: x, y1: 44, x2: x, y2: H - 10, "class": "jmap-guia" }), fundo.nextSibling);
        var b = t.getBBox(), g = el("rect", { x: b.x - 14, y: b.y - 7, width: b.width + 28, height: b.height + 14, "class": "jmap-cab" });
        t.parentNode.insertBefore(g, t);
      });
      [].forEach.call(s.querySelectorAll("a, g:not(.jmap-bg)"), function (n) {
        var cs = n.querySelectorAll(":scope > circle"); if (!cs.length) return;
        var c = cs[cs.length - 1], cx = +c.getAttribute("cx"), cy = +c.getAttribute("cy"), r = +c.getAttribute("r");
        var cor = c.getAttribute("stroke"), breve = c.getAttribute("fill") === "none", feita = c.getAttribute("fill") === "#fff";
        n.classList.add("jmap-no"); if (breve) n.classList.add("br"); if (feita) n.classList.add("ok");
        if (cs.length > 1 && cs[0].getAttribute("opacity")) cs[0].setAttribute("class", "jmap-halo");
        var d = r + 3, dia = el("path", { d: "M" + cx + " " + (cy - d) + "L" + (cx + d) + " " + cy + "L" + cx + " " + (cy + d) + "L" + (cx - d) + " " + cy + "Z", fill: breve ? "#0E0C16" : feita ? "#fff" : cor, stroke: breve ? "#5E5A6A" : "#fff", "stroke-width": breve ? 1.2 : 1, "class": "jmap-dia" });
        var anel = el("circle", { cx: cx, cy: cy, r: d + 7, fill: "none", stroke: breve ? "#4A4656" : cor, "stroke-width": 1, "stroke-dasharray": "3 4", "class": "jmap-anel" });
        c.parentNode.replaceChild(dia, c); n.insertBefore(anel, dia);
        if (feita) n.appendChild(el("path", { d: "M" + (cx - 3) + " " + cy + "l2 2 4-4", fill: "none", stroke: "#14121A", "stroke-width": 1.6 }));
        var ts = n.querySelectorAll("text"); if (!ts.length) return;
        var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        [].forEach.call(ts, function (t) { var b = t.getBBox(); x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height); });
        n.insertBefore(el("rect", { x: x0 - 8, y: y0 - 3, width: x1 - x0 + 16, height: y1 - y0 + 6, rx: 2, "class": "jmap-rot" }), ts[0]);
      });
    });
  }
  function montaHome() {
    espera(function () { return document.querySelector("#pt .hero2"); }, function (hero) {
      var p = eu(); if (!p || document.querySelector(".jf, .jf2")) return;
      hero.insertAdjacentHTML("beforebegin", painel(p));
    });
  }

  // ---------- passe estelar (Plano de estudos)
  function passe() {
    var lv = nivel(D.luz), xp = D.luz % 100;
    var p = eu();
    return '<section class="j-passe' + (p ? ' com-fig' : '') + '">' + (p ? '<span class="j-passe-fig"><img src="' + figura(p) + '" alt=""></span>' : '') + '<header><div class="j-lvc"><b>' + lv + '</b></div><div class="j-pb"><p>Passe estelar · temporada de dezembro</p><div class="j-bar"><i style="width:' + xp + '%"></i></div><small>' + xp + "/100 de luz para o nível " + (lv + 1) + " · cada aula concluída vale 40 de luz</small></div></header>"
      + '<div class="j-trilho">' + RECOMP.map(function (r) {
        var ok = lv >= r.lv;
        return '<div class="j-niv' + (ok ? " j-ganho" : "") + (r.lv === lv ? " j-atual" : "") + '"><span>Nv. ' + r.lv + '</span><div class="j-rec"><i class="j-ri j-' + (r.t === "Moldura" ? "mold" : r.t === "Título" ? "tit" : "ext") + '"></i>' + (ok ? '<em class="j-ok">✓</em>' : '<em class="j-cad"></em>') + "</div><b>" + esc(r.t) + "</b><small>" + esc(r.s) + "</small></div>";
      }).join("") + "</div></section>";
  }
  function montaPlano() { espera(function () { var m = document.getElementById("pt"); return m && m.children.length ? m : null; }, function (m) { if (!document.querySelector(".j-passe")) m.insertAdjacentHTML("afterbegin", passe()); }); }

  // ---------- companheiro nas aulas
  function montaAula() {
    var p = eu(); if (!p) return;
    var lado = document.getElementById("pt-lado"); if (!lado) return;
    if (document.querySelector(".j-dock")) return;
    var area = (location.pathname.match(/aula\/([a-z]+)\//) || [])[1], minha = area === p.area;
    // dicas tiradas do próprio conteúdo da aula: erros comuns, fórmulas-chave, exercícios e teste
    function caixa(rot) { var r = [].filter.call(document.querySelectorAll(".materia .box .rot, .box .rot"), function (x) { return x.textContent.trim().indexOf(rot) === 0; })[0]; return r ? r.closest(".box") : null; }
    var hs = [].slice.call(document.querySelectorAll(".materia h2")), cxE = caixa("Erros comuns"), cxF = caixa("Fórmulas-chave"), cxX = caixa("Exercícios");
    var erros = cxE ? [].slice.call(cxE.querySelectorAll("li")) : [], forms = cxF ? [].slice.call(cxF.querySelectorAll("li")) : [];
    var alts = document.querySelector(".alts"), cxQ = alts ? (alts.closest(".box") || alts.parentNode) : null;
    var h1 = document.querySelector(".aula-cab h1, main h1"), nome = h1 ? h1.textContent.trim() : "essa aula";
    var D2 = [];
    D2.push({ k: "Começo da aula", h: esc(minha ? "Essa é comigo! " + nome + " é do meu Caminho, então vou comentando no caminho. Clica em mim quando quiser uma dica." : "Bora para " + nome + "? Não é bem a minha área, mas eu fico aqui do lado. Clica em mim quando quiser uma dica."), alvo: hs[0] || h1 });
    // cada pegadinha vai para a seção que fala do mesmo assunto (palavras em comum); sem par claro, fica na caixa de erros
    function palavras(t) { var o = {}; (t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z]{5,}/g) || []).forEach(function (w) { o[w.slice(0, 6)] = 1; }); return o; }
    var secTx = hs.map(function (h) { var t = h.textContent + " " + h.textContent, n = h.nextElementSibling; while (n && n.tagName !== "H2" && !n.classList.contains("box")) { t += " " + n.textContent; n = n.nextElementSibling; } return palavras(t); });
    var porSec = hs.map(function () { return []; }), soltos = [];
    erros.forEach(function (e) { var w = palavras(e.textContent), best = -1, bs = 1; secTx.forEach(function (s, i) { var sc = 0; for (var k in w) if (s[k]) sc++; if (sc > bs) { bs = sc; best = i; } }); if (best >= 0) porSec[best].push(e); else soltos.push(e); });
    hs.forEach(function (h, i) {
      var t = h.textContent.trim();
      porSec[i].forEach(function (e) { D2.push({ k: "Pegadinha · " + t, h: "<b>" + esc(PEG[p.id]) + "</b> " + e.innerHTML, alvo: h }); });
    });
    soltos.forEach(function (e) { D2.push({ k: "Pegadinha", h: "<b>" + esc(PEG[p.id]) + "</b> " + e.innerHTML, alvo: cxE }); });
    forms.slice(0, 2).forEach(function (f) { D2.push({ k: "Guarda essa", h: f.innerHTML, alvo: cxF }); });
    if (cxF && forms.length) D2.push({ k: "Fórmulas-chave", h: esc("São " + forms.length + " fórmulas aqui. Não decora tudo de uma vez: para cada uma, fala em voz alta o que cada letra significa e em que unidade ela está."), alvo: cxF });
    if (cxX) D2.push({ k: "Exercícios", h: esc("Tenta o fácil sem abrir a resposta. Travou? Volta no exemplo resolvido: ele usa a mesma ideia. Depois marca se acertou, que eu guardo para a sua revisão."), alvo: cxX });
    if (cxQ) D2.push({ k: "Teste rápido", h: esc("Lê todas as alternativas antes de marcar. A pegadinha costuma estar na que parece óbvia. " + p.f[0]), alvo: cxQ });
    var dock = document.createElement("div"); dock.className = "j-dock a-" + p.area;
    dock.innerHTML = '<button class="j-dock-b" data-jdk>' + retrato(p) + '<span class="j-dock-t"><b>' + esc(p.n) + "</b><small>" + esc(p.t) + '</small><em>Dicas da aula · <span class="j-dn">' + D2.length + '</span></em></span><i class="j-nova"></i></button>';
    var pop = document.createElement("div"); pop.className = "j-pop a-" + p.area; document.body.appendChild(pop);
    var pan = document.createElement("div"); pan.className = "j-dicas a-" + p.area; document.body.appendChild(pan);
    function prende() { if (!dock.isConnected || dock.parentNode !== lado) lado.insertBefore(dock, lado.firstChild); }
    prende(); new MutationObserver(function () { if (!lado.contains(dock)) prende(); }).observe(lado, { childList: true });
    var cur = 0, vistos = {}, ultPop = 0, tPop = 0;
    function posiciona(el) {
      if (innerWidth <= 900) { el.style.left = ""; el.style.top = ""; return; }
      var r = dock.getBoundingClientRect(), w = el.offsetWidth || 360;
      if (el === pop) { el.style.width = r.width + "px"; el.style.left = r.left + "px"; el.style.top = (r.bottom + 8) + "px"; return; }
      el.style.left = Math.max(12, r.left - w - 16) + "px"; el.style.top = Math.max(12, Math.min(innerHeight - el.offsetHeight - 12, r.top)) + "px";
    }
    function abre(i) {
      cur = (i + D2.length) % D2.length; vistos[cur] = 1; dock.classList.remove("tem"); pop.classList.remove("on");
      var d = D2[cur];
      pan.innerHTML = '<div class="j-dicas-c">' + retrato(p) + '<div><b>' + esc(p.n) + "</b><small>Dica " + (cur + 1) + " de " + D2.length + '</small></div><button class="j-dx" data-jdx aria-label="Fechar">×</button></div><p class="jf-tag">' + esc(d.k) + '</p><div class="j-dicas-t">' + d.h + '</div><div class="j-dicas-n"><button data-jdp aria-label="Anterior">‹</button>' + (d.alvo ? '<button data-jdir>Ir para a parte da aula</button>' : "<span></span>") + '<button data-jdn aria-label="Próxima">›</button></div>';
      pan.classList.add("on"); posiciona(pan);
    }
    function fecha() { pan.classList.remove("on"); }
    function avisa(i, txt) {
      if (pan.classList.contains("on")) return;
      var agora = Date.now(); if (agora - ultPop < 9000) return; ultPop = agora;
      pop.innerHTML = '<p class="jf-tag">' + esc(txt ? "Tripulante" : "Nova dica") + '</p><p>' + (txt ? esc(txt) : esc(D2[i].k)) + "</p>" + (txt ? "" : "<small>Toque para ler</small>");
      pop.setAttribute("data-i", txt ? "" : i); dock.classList.add("tem"); pop.classList.add("on"); posiciona(pop);
      clearTimeout(tPop); tPop = setTimeout(function () { pop.classList.remove("on"); }, 6500);
    }
    dock.addEventListener("click", function () { if (pan.classList.contains("on")) fecha(); else abre(proxima()); });
    function proxima() { for (var k = 0; k < D2.length; k++) if (!vistos[k]) return k; return cur; }
    pop.addEventListener("click", function () { var i = pop.getAttribute("data-i"); pop.classList.remove("on"); abre(i !== "" && i != null ? +i : proxima()); });
    pan.addEventListener("click", function (e) {
      if (e.target.closest("[data-jdx]")) fecha();
      else if (e.target.closest("[data-jdp]")) abre(cur - 1);
      else if (e.target.closest("[data-jdn]")) abre(cur + 1);
      else if (e.target.closest("[data-jdir]")) { var a = D2[cur].alvo; if (a) { scrollTo({ top: a.getBoundingClientRect().top + scrollY - 90, behavior: "smooth" }); } if (innerWidth <= 900) fecha(); }
    });
    addEventListener("scroll", function () { if (pan.classList.contains("on")) posiciona(pan); if (pop.classList.contains("on")) posiciona(pop); }, { passive: true });
    addEventListener("keydown", function (e) { if (e.key === "Escape") fecha(); });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (!en.isIntersecting) return; D2.forEach(function (d, i) { if (d.alvo === en.target && !vistos[i] && i > 0) { avisa(i); } }); }); }, { rootMargin: "0px 0px -45% 0px" });
      D2.forEach(function (d, i) { if (d.alvo && i > 0) io.observe(d.alvo); });
    }
    setTimeout(function () { avisa(0); }, 900);
    // reações ao progresso
    var ja = {};
    setInterval(function () {
      var L = [].slice.call(document.querySelectorAll(".pa li")), tx = L.map(function (li) { return li.textContent; }).join("|");
      var leit = (tx.match(/Leitura\D*(\d+)%/) || [])[1] | 0, conc = L.some(function (li) { return /conclu/i.test(li.textContent) && li.classList.contains("feito"); });
      var qz = L.some(function (li) { return /Teste/i.test(li.textContent) && li.classList.contains("feito"); });
      var e = conc ? "c" : qz ? "q" : leit >= 100 ? "l100" : leit >= 50 ? "l50" : "";
      if (!e || ja[e]) return; ja[e] = 1; ultPop = 0;
      avisa(0, { l50: "Metade do texto lido. Tá indo muito bem!", l100: "Texto fechado! Agora testa nos exercícios e no teste rápido.", q: "Teste feito. Errou alguma? Lê o comentário: erro também ensina.", c: "Mais uma estrela acesa ✦ Mandou bem demais!" }[e]);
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
    cartaoMenu(p); setTimeout(function () { cartaoMenu(p); }, 1500);
    setTimeout(diaria, 1400);
    espera(function () { var m = document.getElementById("pt"); return m && m.querySelector("h1, .pt-topo, .pt-cab") ? m : null; }, function () { setTimeout(function () { bannerTela(p); }, PG === "conquistas" || PG === "ranking" ? 700 : 0); }, 60);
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
  if (PG === "trilhas") { var mpT = 0; new MutationObserver(function () { clearTimeout(mpT); mpT = setTimeout(mapaEstelar, 60); }).observe(document.body, { childList: true, subtree: true }); setTimeout(mapaEstelar, 300); }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-jtroca]")) { e.preventDefault(); selecao(true); } else if (e.target.closest("[data-jloja]")) { e.preventDefault(); loja(); } else if (e.target.closest("[data-jmis]")) { e.preventDefault(); missoes(); } else if (e.target.closest(".jf-fig") && eu()) selecao(true); });

  // no site real o Firebase chega em partes (app, auth, firestore) e o pt.js inicia o app depois: espera tudo pronto
  espera(function () { var f = window.firebase; return f && f.auth && f.firestore && (window.PT_DEMO || (f.apps && f.apps.length)) ? f : null; }, function () {
    carregaDados().then(function () {
      montaTudo();
      // primeira vez: escolher o tripulante (depois das boas-vindas do pt.js, se estiverem abertas)
      if (!eu() && PG === "inicio") espera(function () { return !document.querySelector(".modal, .ob, [class*=modal].on") ? document.body : null; }, function () { setTimeout(function () { if (!eu()) selecao(false); }, 400); }, 400);
    }).catch(function (e) { console.warn("jogo:", e); });
  }, 400);
})();
