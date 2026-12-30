/* Estrela Negra · Astra Academy · CAMADA DE JOGO (16/12/2026)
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
  var TEMA = "claro";  /* 17/12 (V17): a plataforma abre sempre no claro; o escuro fica no botão */ try { var tg = localStorage.getItem("pt_tema_" + MODO); if (tg === "claro" || tg === "escuro") TEMA = tg; } catch (e) {}
  function aplicaTema() { B.classList.toggle("tema-claro", TEMA === "claro"); B.classList.toggle("tema-escuro", TEMA === "escuro"); document.documentElement.classList.toggle("tema-escuro", TEMA === "escuro"); var mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.setAttribute("content", TEMA === "escuro" ? "#0A090E" : "#F3F1F8"); }
  aplicaTema();
  var SOL = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>', LUA = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
  function botaoTema() { return '<button type="button" class="j-tema" data-jtema aria-label="Trocar para tema ' + (TEMA === "escuro" ? "claro" : "escuro") + '" title="Tema ' + (TEMA === "escuro" ? "claro" : "escuro") + '">' + (TEMA === "escuro" ? SOL : LUA) + "<span>" + (TEMA === "escuro" ? "Claro" : "Escuro") + "</span></button>"; }
  function chaveModo() {
    if (document.querySelector(".j-modo")) return;
    var el = document.createElement("div"); el.className = "j-modo"; el.setAttribute("role", "group"); el.setAttribute("aria-label", "Layout da plataforma");
    el.innerHTML = '<span class="j-modo-t">Layout</span><span class="j-seg"><button type="button" data-jmodo="jogo" aria-pressed="' + (MODO === "jogo") + '"><i>✦</i><span class="j-mx">Modelo </span>gamificado</button><button type="button" data-jmodo="classico" aria-pressed="' + (MODO === "classico") + '"><i>◻</i><span class="j-mx">Modelo </span>clássico</button></span><span class="j-modo-s"></span><span class="j-seg">' + botaoTema() + "</span>";
    var alvo = document.querySelector(".pt-topbar");
    if (alvo) alvo.insertBefore(el, alvo.firstChild); else { var pt = document.getElementById("pt") || document.querySelector(".pt-app2"); if (pt) pt.parentNode.insertBefore(el, pt); }
    el.addEventListener("click", function (e) {
      if (e.target.closest("[data-jtema]")) { TEMA = TEMA === "escuro" ? "claro" : "escuro"; try { localStorage.setItem("pt_tema_" + MODO, TEMA); } catch (x) {} aplicaTema(); var bt = el.querySelector("[data-jtema]"); bt.outerHTML = botaoTema(); return; }
      var b = e.target.closest("[data-jmodo]"); if (!b) return; var m = b.getAttribute("data-jmodo"); if (m === MODO) return; try { localStorage.setItem("pt_modo", m); } catch (x) {} location.reload(); });
  }
  // V73 · no celular e no tablet os ajustes de aparência moram no menu "Mais", com rótulo, e a barra do topo fica só com a busca
  function apGaveta() {
    var g = document.getElementById("pt-gv-ap"); if (!g || g.firstChild) return;
    function bt(at, v, on, tx) { return '<button type="button" ' + at + '="' + v + '" aria-pressed="' + on + '">' + tx + "</button>"; }
    function seg(r, bs) { return '<div class="gv-l"><span>' + r + '</span><div class="gv-seg" role="group" aria-label="' + r + '">' + bs + "</div></div>"; }
    g.innerHTML = seg("Layout", bt("data-jmodo", "jogo", MODO === "jogo", "Gamificado") + bt("data-jmodo", "classico", MODO === "classico", "Clássico"))
      + seg("Tema", bt("data-gtema", "claro", TEMA !== "escuro", "Claro") + bt("data-gtema", "escuro", TEMA === "escuro", "Escuro"));
    g.addEventListener("click", function (e) {
      var gt = e.target.closest("[data-gtema]");
      if (gt) { var v = gt.getAttribute("data-gtema"); if ((v === "escuro") !== (TEMA === "escuro")) { TEMA = v; try { localStorage.setItem("pt_tema_" + MODO, TEMA); } catch (x) {} aplicaTema(); [].forEach.call(g.querySelectorAll("[data-gtema]"), function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-gtema") === TEMA)); }); var b0 = document.querySelector(".j-modo [data-jtema]"); if (b0) b0.outerHTML = botaoTema(); } return; }
      var m = e.target.closest("[data-jmodo]"); if (m) { var mv = m.getAttribute("data-jmodo"); if (mv !== MODO) { try { localStorage.setItem("pt_modo", mv); } catch (x) {} location.reload(); } }
    });
  }
  // o pt.js pode redesenhar a barra depois: recoloca a chave se ela sumir
  chaveModo(); apGaveta(); var jmT = 0; new MutationObserver(function () { apGaveta(); if (!document.querySelector(".j-modo")) { clearTimeout(jmT); jmT = setTimeout(chaveModo, 30); } }).observe(B, { childList: true, subtree: true });
  menusAula();
  // 17/12 (V17): na primeira visita o aluno escolhe o layout (pode trocar depois no botão "Layout" do topo)
  (function escolheModo() {
    var ja = null; try { ja = localStorage.getItem("pt_modo_escolhido"); } catch (e) {}
    if (ja) return;
    var o = document.createElement("div"); o.className = "v-modo"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-labelledby", "v-modo-t");
    o.innerHTML = '<div class="v-modo-in vp"><span class="v-modo-logo">' + ((window.PT_LOGO || {}).h || "") + '</span><p class="vk">Bem-vindo à Astra Academy</p><h2 id="v-modo-t">Como você prefere estudar?</h2><p>Escolha o visual da plataforma. Os conteúdos, os exercícios e o seu progresso são os mesmos nos dois.</p>'
      + '<div class="v-modo-ops"><button type="button" class="v-op" data-vmodo="jogo"><span class="v-op-fig v-op-jogo" style="background-image:url(' + R + 'personagens/fundos/f-nebulosa.webp)"><img src="' + R + 'personagens/traco/aurora.webp" alt=""><i>Nv. 1</i></span><b>Gamificado</b><small>Personagens, missões, itens, relíquias e um mapa de níveis. Para quem gosta de jogar enquanto aprende.</small><em class="vpill">Escolher gamificado</em></button>'
      + '<button type="button" class="v-op" data-vmodo="classico"><span class="v-op-fig v-op-cl"><i></i><i></i><i></i><i></i></span><b>Clássico</b><small>Visual limpo e direto, só com os conteúdos, os exercícios e o seu progresso. Sem distrações.</small><em class="vpill lin">Escolher clássico</em></button></div>'
      + '<p class="v-modo-nota"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8v5M12 16.5h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z"/></svg><span>Você pode trocar quando quiser no botão <b>Layout</b>, no topo da plataforma.</span></p></div>';
    document.body.appendChild(o); document.body.classList.add("sem-rolar"); setTimeout(function () { o.classList.add("on"); }, 30);
    o.addEventListener("click", function (e) {
      var b = e.target.closest("[data-vmodo]"); if (!b) return; var m = b.getAttribute("data-vmodo");
      try { localStorage.setItem("pt_modo_escolhido", "1"); localStorage.setItem("pt_modo", m); } catch (x) {}
      if (m !== MODO) return location.reload();
      o.classList.remove("on"); document.body.classList.remove("sem-rolar"); setTimeout(function () { o.remove(); }, 300);
    });
  })();
  if (MODO === "classico") return;
  B.classList.add("jogo");
  var IMG = R + "personagens/";
  // 29/12 (V90): a arte antiga ("pintura") saiu; os tripulantes existem só em traço
  function RT(id) { return IMG + "traco/" + id + "_r.webp"; }
  function FB(id) { return IMG + "traco/" + id + ".webp"; }
  // V13: itens ilustrados (objetos de exatas) em cartões de raridade: r3 violeta frio, r4 roxo, r5 ouro
  var ITM = IMG + "itens/";
  function item(id, o) {
    o = o || {}; var r = o.r || 4;
    return '<span class="ji r' + r + (o.cls ? " " + o.cls : "") + '"><span class="ji-art"><img src="' + ITM + id + '.webp" alt="" loading="lazy" decoding="async"></span>'
      + (o.st === 0 ? "" : '<span class="ji-st">' + new Array(r + 1).join("★") + "</span>") + (o.q != null ? '<span class="ji-q">' + o.q + "</span>" : "") + "</span>";
  }
  function mini(id) { return '<img class="j-mini" src="' + ITM + id + '.webp" alt="" aria-hidden="true">'; }
  var TIMG = { "t-nivel": "t-nivel", "t-pega": "t-pega", "t-calc": "t-calc", "t-carto": "t-carto", "t-noct": "t-noct", "t-semana": "t-semana" };
  var MIMG = { "d-login": "m-diario", "d-aula": "m-aula", "d-q": "m-questoes", "d-ok": "m-acerto", "d-cards": "m-cards", "d-ex": "m-questoes", "w-ex": "m-provas", "w-aulas": "m-livros", "w-q": "m-provas", "w-prec": "m-acerto", "w-noites": "m-noites", "w-cards": "m-caixa", "d-arc": "m-acerto", "d-desafio": "m-diario", "w-arc": "m-provas" };
  var RIMG = { "Personagem": "r-personagem", "Título": "r-titulo", "Moldura": "r-moldura", "Fala nova": "r-fala" };
  var AREA = { fisica: "Física", matematica: "Matemática", observacao: "Astronomia" };
  var ICO = {
    fisica: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.6" class="ch"/></svg>',
    matematica: '<svg viewBox="0 0 24 24"><path d="M12 2 21 7v10l-9 5-9-5V7z"/><path d="M12 2v20M3 7l18 10M21 7 3 17"/></svg>',
    observacao: '<svg viewBox="0 0 24 24"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>'
  };
  var PERS = [
    { id: "lyra", n: "Lyra", area: "observacao", cam: "Céu", t: "Astrônoma da torre norte", e: 5,
      d: "Lê o céu como quem lê um mapa. Coordenadas, órbitas, luz das estrelas: com ela você não se perde no firmamento.",
      h: "Especialista em astronomia de posição e radiação estelar. Nos conteúdos de Astronomia ela comenta o que dá para ver no céu de verdade.",
      oi: "Oi! Eu sou a Lyra. Bora olhar para cima juntos?", f: ["Sabia que a luz que você vê de algumas estrelas saiu delas antes das pirâmides?", "Calma, coordenada celeste é só um GPS do céu."] },
    { id: "aurora", n: "Aurora", area: "fisica", cam: "Energia", t: "Engenheira de campos", e: 5,
      d: "Põe a mão na massa (e às vezes leva choque). Transforma qualquer fórmula de física num experimento que você consegue imaginar.",
      h: "Especialista em eletromagnetismo e circuitos. Nos conteúdos de Física ela traz o exemplo prático, do chuveiro ao acelerador de partículas.",
      oi: "E aí! Aurora na área. Física é para sentir, não só decorar.", f: ["Desenha o diagrama de forças antes de qualquer conta. Sempre.", "Unidade errada é a pegadinha mais barata da prova. Confere aí."] },
    { id: "iris", n: "Íris", area: "matematica", cam: "Forma", t: "Geômetra do observatório", e: 5,
      d: "Enxerga padrão em tudo: na espiral da galáxia, na concha, no gráfico da sua função. Paciente, precisa e um pouco perfeccionista.",
      h: "Especialista em geometria, álgebra e combinatória. Nos conteúdos de Matemática ela mostra o desenho por trás da conta.",
      oi: "Olá, eu sou a Íris. Toda conta tem um desenho escondido. Vamos achar?", f: ["Se travou, desenha. Um esboço resolve metade do problema.", "Confere o caso mais simples primeiro: n = 1, x = 0."] },
    { id: "orion", n: "Órion", area: "fisica", cam: "Gravidade", t: "Guardião das órbitas", e: 5,
      d: "Confiante, competitivo e meio exibido. Domina gravitação e mecânica e adora transformar a matéria difícil num desafio.",
      h: "Especialista em mecânica e gravitação. Nos conteúdos de Física e Mecânica celeste ele cobra o porquê de cada passo.",
      oi: "Órion. Prazer. Vamos ver até onde a sua órbita vai.", f: ["Conservação de energia resolve mais problema do que você imagina.", "Antes da conta: qual é a ordem de grandeza da resposta?"] },
    { id: "sirius", n: "Sírius", area: "matematica", cam: "Infinito", t: "Prodígio do cálculo", e: 5,
      d: "Calmo, sério e rápido no raciocínio. Para ele, limite, derivada e integral são só jeitos diferentes de contar o infinito.",
      h: "Especialista em cálculo e equações diferenciais. Nos conteúdos de Matemática ele aponta onde está a ideia central.",
      oi: "Sírius. Vamos com calma: o infinito não tem pressa.", f: ["Derivada é taxa de variação. Pensa no velocímetro.", "Integral é soma de pedacinhos. Muitos pedacinhos."] },
    { id: "atlas", n: "Atlas", area: "observacao", cam: "Cosmos", t: "Explorador do espaço profundo", e: 5,
      d: "Aventureiro e de bem com a vida. Viaja com a sonda Pi e quer entender o universo inteiro, do Big Bang às galáxias.",
      h: "Especialista em galáxias e cosmologia. Nos conteúdos de Astronomia ele leva você até a borda do universo observável.",
      oi: "Fala! Eu sou o Atlas, e essa aqui é a Pi. Partiu universo?", f: ["A Pi calculou: você já está mais perto da próxima estrela.", "O universo tem 13,8 bilhões de anos. Dá tempo de aprender, relaxa."] }
,
    { id: "vega", n: "Vega", area: "fisica", cam: "Quantum", t: "Pesquisadora do laboratório quântico", e: 5,
      d: "Curiosa e debochada. Vive dizendo que o elétron não está em lugar nenhum até alguém olhar, e adora quando a intuição clássica quebra.",
      h: "Especialista em física moderna e mecânica quântica. Nos conteúdos de Física ela explica fóton, átomo e incerteza sem mistério.",
      oi: "Oi, eu sou a Vega. Prometo que a quântica é estranha, não impossível.", f: ["Energia do fóton é h vezes f. Frequência maior, fóton mais energético.", "Na dúvida, confere a ordem de grandeza: átomo é 10⁻¹⁰ m."] },
    { id: "nova", n: "Nova", area: "observacao", cam: "Espectro", t: "Leitora da luz das estrelas", e: 5,
      d: "Serena e detalhista. Com um prisma na mão, descobre do que uma estrela é feita, a que temperatura está e se está se afastando.",
      h: "Especialista em radiação e espectroscopia estelar. Nos conteúdos de Astronomia ela mostra o que a luz conta sobre cada estrela.",
      oi: "Eu sou a Nova. Toda luz traz um recado. Vamos ler juntos?", f: ["Estrela azul é mais quente que estrela vermelha. Lei de Wien.", "Linha escura no espectro é impressão digital de um elemento."] },
    { id: "selene", n: "Selene", area: "matematica", cam: "Vetor", t: "Arquiteta das matrizes", e: 5,
      d: "Organizada e animada. Transforma qualquer bagunça em uma tabela, um vetor ou uma matriz, e acha isso muito divertido.",
      h: "Especialista em álgebra linear. Nos conteúdos de Matemática ela mostra o que matriz, autovalor e base significam no desenho.",
      oi: "Selene! Me dá um sistema bagunçado que eu te devolvo uma matriz arrumada.", f: ["Matriz é uma transformação: pergunta o que ela faz com os vetores.", "Determinante zero quer dizer que algo foi achatado."] },
    { id: "rigel", n: "Rigel", area: "fisica", cam: "Onda", t: "Técnico de som e calor", e: 5,
      d: "Tranquilo, bem-humorado e sempre de fone. Ouve física em tudo: no violão, no micro-ondas, no trovão que chega depois do raio.",
      h: "Especialista em oscilações, ondas e termodinâmica. Nos conteúdos de Física ele traduz frequência, ressonância e calor para o dia a dia.",
      oi: "E aí, Rigel aqui. Escuta só: tudo que vibra é física.", f: ["v = λ·f vale para qualquer onda. Som, luz, corda de violão.", "Calor é energia em trânsito. Temperatura é outra coisa."] },
    { id: "altair", n: "Altair", area: "observacao", cam: "Órbita", t: "Navegador da mecânica celeste", e: 5,
      d: "Calmo e paciente, fala como quem já viu muitos eclipses. Calcula onde cada planeta vai estar daqui a cem anos com um orrery de bolso.",
      h: "Especialista em mecânica celeste e leis de Kepler. Nos conteúdos de Astronomia ele mostra por que as órbitas são do jeito que são.",
      oi: "Altair. Sem pressa: os planetas também não têm.", f: ["Kepler 3: o quadrado do período é proporcional ao cubo do raio.", "Mais perto do Sol, o planeta anda mais rápido. Áreas iguais."] },
    { id: "deneb", n: "Deneb", area: "matematica", cam: "Equação", t: "Estrategista das equações diferenciais", e: 5,
      d: "Sério, exigente e direto. Vê o futuro de qualquer sistema desenhando campos de direção, e cobra rigor em cada passo.",
      h: "Especialista em equações diferenciais e métodos matemáticos. Nos conteúdos de Matemática ele mostra como uma equação prevê o movimento.",
      oi: "Deneb. Uma equação diferencial é uma previsão. Vamos fazer a nossa.", f: ["Antes de resolver, classifica: ordem, linear ou não, homogênea ou não.", "Confere a solução derivando e substituindo de volta."] },
    { id: "mira", n: "Mira", area: "matematica", cam: "Acaso", t: "Apostadora da probabilidade", e: 5,
      d: "Sapeca e rápida no raciocínio. Anda com dois dados no bolso e transforma qualquer dúvida numa aposta que dá para calcular.",
      h: "Especialista em combinatória, probabilidade e estatística. Nos conteúdos de Matemática ela mostra que o acaso tem regra.",
      oi: "Oi, sou a Mira. Aposto que você acerta essa. E dá para calcular a chance.", f: ["Conta os casos favoráveis e divide pelos possíveis. Antes, confere se são igualmente prováveis.", "Evento E e evento F ao mesmo tempo? Só multiplica se forem independentes."] },
    { id: "antares", n: "Antares", area: "fisica", cam: "Calor", t: "Mestre da fornalha da estação", e: 5,
      d: "Calmo, forte e de poucas palavras. Cuida da fornalha que aquece a estação e mede tudo com um termômetro antigo que nunca erra.",
      h: "Especialista em termodinâmica e calor. Nos conteúdos de Física ele explica energia, entropia e máquinas térmicas sem enrolação.",
      oi: "Antares. Energia não some, só muda de lugar. Vamos acompanhar para onde ela vai.", f: ["Calor é energia em trânsito: só flui do mais quente para o mais frio.", "Temperatura nas fórmulas de gás é sempre em kelvin."] },
    { id: "capella", n: "Capella", area: "observacao", cam: "Tempo", t: "Guardiã do relógio relativístico", e: 5,
      d: "Elegante, precisa e com um humor seco. Carrega um relógio de bolso e adora lembrar que cada um mede o próprio tempo.",
      h: "Especialista em relatividade e ondas gravitacionais. Nos conteúdos de Astronomia ela mostra como a gravidade curva o espaço e atrasa os relógios.",
      oi: "Capella. Seu tempo e o meu não passam igual, mas o conteúdo começa agora para os dois.", f: ["Relógio em movimento atrasa: o fator gama é sempre maior ou igual a 1.", "Perto de muita massa, o tempo passa mais devagar."] },
    { id: "castor", n: "Castor", area: "fisica", cam: "Circuito", t: "Remendão dos circuitos", e: 5,
      d: "O caçula agitado da manutenção. Vive com um multímetro na mão e já consertou metade da estação com fita isolante.",
      h: "Especialista em circuitos elétricos. Nos conteúdos de Física ele mostra corrente, tensão e resistência na prática.",
      oi: "Fala! Castor aqui. Se não acender, a gente mede. Bora?", f: ["Em série a corrente é a mesma; em paralelo, a tensão é a mesma.", "Soma das correntes que chegam num nó é igual à soma das que saem."] },
    { id: "spica", n: "Spica", area: "matematica", cam: "Algoritmo", t: "Calculista dos cartões perfurados", e: 5,
      d: "Tímida e meticulosa. Programa à moda antiga, em cartões perfurados, e confere cada conta na régua de cálculo.",
      h: "Especialista em cálculo numérico e métodos computacionais. Nos conteúdos de Matemática ela ensina a chegar perto da resposta passo a passo.",
      oi: "Oi… eu sou a Spica. A gente começa com um chute e vai melhorando. Tudo bem errar no início.", f: ["Método de Newton: o próximo palpite é x menos f(x) sobre f'(x).", "Sempre olha o erro: se ele não diminui, o método não está convergindo."] },
    { id: "hadar", n: "Hadar", area: "observacao", cam: "Sextante", t: "Velho navegador do céu e do mar", e: 5,
      d: "Contador de histórias e de estrelas. Atravessou oceanos guiado só pelo sextante e ainda prefere o céu a qualquer GPS.",
      h: "Especialista em astronomia de posição e navegação. Nos conteúdos de Astronomia ele ensina a se localizar pelas estrelas.",
      oi: "Hadar, às ordens. Com uma estrela e um sextante, ninguém se perde. Vamos?", f: ["A altura da estrela Polar sobre o horizonte é a sua latitude no hemisfério norte.", "Coordenadas equatoriais: ascensão reta é a longitude do céu, declinação é a latitude."] }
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
  Object.assign(HIST, {
    mira: "Chegou à estação ganhando uma aposta com o Deneb sobre a órbita de um cometa. Desde então, calcula as chances de tudo, inclusive de a Estrela Negra voltar a brilhar. Divide a sala de cálculo com a Selene.",
    antares: "Mantém acesa a fornalha que aquece a estação desde antes de a Estrela Negra se apagar. Foi quem ensinou o Rigel a cuidar dos motores. Acredita que a estrela apagada ainda guarda calor lá dentro.",
    capella: "Veio de um observatório de ondas gravitacionais, onde ouviu a Estrela Negra tremer o espaço uma única vez. Rival de xadrez do Altair e a única que corrige as contas da Vega.",
    castor: "Apareceu escondido numa nave de carga e ficou porque consertou o painel da ponte de comando em dez minutos. A Aurora adotou ele como aprendiz; o Antares finge que não gosta.",
    spica: "Guardiã do computador mais antigo da estação, que ainda roda com cartões perfurados. Foi ela quem calculou, passo a passo, a rota que trouxe a tripulação até a Estrela Negra.",
    hadar: "Navegou mares e céus por trinta anos antes de chegar à estação. Mestre do Altair na arte de ler as estrelas, conta histórias de cada constelação para quem quiser ouvir."
  });
  Object.assign(PEG, { mira: "As chances dessa pegadinha são altas:", antares: "Isso aqui queima muita gente:", capella: "Atenção ao referencial:", castor: "Já tomei choque nessa:", spica: "Confere o erro aqui:", hadar: "Marinheiro esperto não cai nessa:" });
  var PM = {}; PERS.forEach(function (p) { PM[p.id] = p; });
  // ---------- V12: Sinal (gacha). Os 6 primeiros vêm liberados; os outros chegam pelo Sinal, pagos em Pulsares
  var INICIAIS = { lyra: 1, aurora: 1, iris: 1, orion: 1, sirius: 1, atlas: 1 };
  var VIPS = /^(m\.kuragah|bruno\.kh2)@gmail\.com$/i;
  function vip() { return !!(U && U.email && VIPS.test(U.email)); }
  function liberado(p) { if (!p || vip() || INICIAIS[p.id]) return true; var j = J(); return (j.tp || []).indexOf(p.id) >= 0 || j.p === p.id; }
  function pulsares() { if (vip()) return 99; var j = J(); return Math.max(0, 2 + Math.max(0, nivel(D.luz) - 1) + ((j.mis || {}).semOk || 0) + ((j.dia || {}).pul || 0) + (j.pulC || 0) - (j.pulG || 0)); }
  var GARANTE = 4;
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
    return new Promise(function (ok) { var d = fb.auth().onAuthStateChanged(function (u) { if (u) { U = u; var iv = setInterval(function () { if (window.PT_LIBERADO === true) { clearInterval(iv); ok(u); } }, 120); } }); }).then(function () {
      var db = fb.firestore();
      return Promise.all([db.doc("progresso_teste/" + U.uid).get(), db.doc("alunos_teste/" + U.uid).get()]).then(function (r) {
        var p = r[0].exists ? r[0].data() : {}, a = r[1].exists ? r[1].data() : {};
        D.luz = a.luz || 0; D.feitas = p.aulas || {}; D.aulas = Object.keys(D.feitas).length; D.dias = p.dias || [];
        var n = 0, d = new Date(); function s(x) { return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
        // V34: escudo de sequência. Se ontem ficou em branco e havia sequência antes, um escudo cobre o dia.
        var jE = J(), E = jE.esc = jE.esc || { n: 0, dias: [] }, on_ = new Date(), an_ = new Date(); on_.setDate(on_.getDate() - 1); an_.setDate(an_.getDate() - 2);
        var tem_ = function (x) { return D.dias.indexOf(x) >= 0 || E.dias.indexOf(x) >= 0; };
        if (E.n > 0 && !tem_(s(on_)) && tem_(s(an_))) { E.n--; E.dias.push(s(on_)); E.dias = E.dias.slice(-30); E.aviso = s(on_); salvaJ(jE); }
        if (!tem_(s(d))) d.setDate(d.getDate() - 1);
        while (tem_(s(d))) { n++; d.setDate(d.getDate() - 1); } D.noites = n;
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
    var lib = liberado(p);
    return '<button class="jbk-c e' + p.e + " a-" + p.area + (sel ? " on" : "") + (lib ? "" : " bloq") + '" ' + (attr || "data-jp") + '="' + p.id + '"><img class="jbk-fig' + (lib ? "" : " sil") + '" src="' + FB(p.id) + '" alt="" loading="lazy">'
      + '<span class="jbk-ico">' + ICO[p.area] + "</span>" + (!lib ? '<span class="jbk-cad">' + IC.cad + "Sinal</span>" : novo ? '<span class="jbk-novo">Novo</span>' : "") + (at && at.id === p.id ? '<span class="jbk-eq">Na equipe</span>' : "")
      + '<span class="jbk-nm">' + (lib ? esc(p.n) : "? ? ?") + '</span><span class="jbk-est">' + new Array(p.e + 1).join("✦") + "</span></button>";
  }
  function cardP(p, sel) {
    return '<button class="j-card a-' + p.area + (sel ? " on" : "") + '" data-jp="' + p.id + '"><span class="j-ico">' + ICO[p.area] + '</span>'
      + '<img src="' + RT(p.id) + '" alt="" loading="lazy"><span class="j-nm">' + esc(p.n) + "</span>" + estrelas(p.e) + "</button>";
  }
  function detalhes(p) {
    var lv = nivel(D.luz);
    return '<div class="j-det"><div class="j-fig"><i class="j-orb"></i><img src="' + FB(p.id) + '" alt="' + esc(p.n) + '"></div>'
      + '<aside class="j-pan"><h3>' + esc(p.n) + '<span class="j-ico">' + ICO[p.area] + "</span></h3>"
      + '<div class="j-cam">' + ICO[p.area] + "Caminho do " + esc(p.cam) + " · " + AREA[p.area] + "</div>" + estrelas(p.e)
      + '<p class="j-t">' + esc(p.t) + '</p><p class="j-d">' + esc(p.d) + "</p>"
      + '<div class="j-tabs"><span class="on" data-jtab="0">Perfil</span><span data-jtab="1">Especialidade</span><span data-jtab="2">História</span></div><p class="j-h">' + esc(p.h) + '</p><p class="j-hi">' + esc(HIST[p.id]) + "</p>"
      + '<blockquote>“' + esc(p.oi) + "”</blockquote>"
      + '<button class="j-bt" data-jok="' + p.id + '">' + (eu() && eu().id === p.id ? "Tripulante atual" : "Escolher " + esc(p.n)) + "</button></aside></div>";
  }
  document.addEventListener("keydown", function (e) { if (e.key !== "Escape") return; var x = document.querySelector(".j-sel [data-jx], .js-in [data-jx]"); if (x) { e.preventDefault(); x.click(); } });
  function selecao(fecha) {
    var atual = eu(), foco = null, filtro = "todos";
    var m = document.createElement("div"); m.className = "j-sel j-banco";
    var FIL = [["todos", "Todos"], ["fisica", "Física"], ["matematica", "Matemática"], ["observacao", "Astronomia"]];
    var TODOS = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M17.5 13.5l4 4-4 4-4-4z"/></svg>';
    function desenha() {
      var L = PERS.filter(function (p) { return filtro === "todos" || p.area === filtro; });
      var vs = vistos(), conh = PERS.filter(function (p) { return liberado(p); }).length;
      var lado = '<aside class="jbk-lado"><header class="jbk-cab"><span class="j-logo"></span><div><small>Banco de dados</small><b>Tripulantes</b></div></header><nav class="jbk-fil">'
        + FIL.map(function (f) { var n = f[0] === "todos" ? PERS.length : PERS.filter(function (p) { return p.area === f[0]; }).length; return '<button data-jf="' + f[0] + '" class="' + (f[0] === filtro && !foco ? "on" : "") + '"><span class="jbk-fi">' + (ICO[f[0]] || TODOS) + "</span>" + f[1] + "<em>" + n + "</em></button>"; }).join("")
        + "</nav></aside>";
      var topo = '<div class="jbk-topo">' + (foco ? '<button class="jbk-volta" data-jv>' + '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>Todos os tripulantes</button>' : "<span></span>")
        + '<button class="jbk-sinal" data-jsinal><i class="j-pu"></i>Sinal · ' + pulsares() + '</button><span class="jbk-idx">Tripulantes <em>' + conh + "/" + PERS.length + "</em></span>" + '<button class="j-x" data-jx aria-label="Fechar" title="Fechar (Esc)"></button>' + "</div>";
      var corpo = foco ? fichaB(foco) : '<div class="jbk-grade">' + L.map(function (p) { return cardB(p, atual && p.id === atual.id); }).join("") + "</div>";
      m.innerHTML = '<div class="jbk-in">' + lado + '<main class="jbk-main">' + topo + corpo + "</main></div>";
    }
    function fichaB(p) {
      if (!liberado(p)) return '<div class="jbk-ficha a-' + p.area + ' bloq"><div class="jbk-palco"><i class="jf-chao"></i><span class="jf-fig"><img class="sil" src="' + FB(p.id) + '" alt=""></span></div>'
        + '<div class="jbk-info"><p class="jf2-tag">' + esc(AREA[p.area]) + " · Caminho do " + esc(p.cam) + '</p><h3>Sinal desconhecido</h3><span class="jbk-est big">' + new Array(p.e + 1).join("✦") + "</span>"
        + '<p class="jf2-sub">Um tripulante ainda não chegou à estação.</p><p class="jbk-d">Ele aparece no Sinal da Estrela Negra. Cada sinal custa 1 Pulsar, e a cada ' + GARANTE + ' sinais um tripulante novo chega com certeza.</p>'
        + '<p class="jl-saldo2"><i class="j-pu"></i>' + pulsares() + " Pulsares</p>"
        + '<button class="j-bt" data-jsinal>Abrir o Sinal</button></div></div>';
      return '<div class="jbk-ficha a-' + p.area + '"><div class="jbk-palco"><i class="jf-chao"></i>' + figuraViva(p, "", true) + "</div>"
        + '<div class="jbk-info"><p class="jf2-tag">' + esc(AREA[p.area]) + " · Caminho do " + esc(p.cam) + '</p><h3>' + esc(p.n) + '</h3><span class="jbk-est big">' + new Array(p.e + 1).join("✦") + "</span>"
        + '<p class="jf2-sub">' + esc(p.t) + '</p><p class="jbk-d">' + esc(p.d) + "</p>"
        + '<div class="j-tabs"><span class="on" data-jtab="0">Especialidade</span><span data-jtab="1">História</span></div><div class="jbk-tx"><p class="j-h">' + esc(p.h) + '</p><p class="j-hi">' + esc(HIST[p.id]) + "</p></div>"
        + '<blockquote>“' + esc(p.oi) + "”" + btVoz(p.id, "oi", "Ouvir " + p.n) + "</blockquote>"
        + (atual && atual.id === p.id ? '<button class="j-bt" disabled>Já está na sua equipe</button>' : '<button class="j-bt" data-jok="' + p.id + '">Levar ' + esc(p.n) + " para a equipe</button>")
        + "</div></div>";
    }
    desenha(); document.body.appendChild(m); document.body.classList.add("j-trava");
    m.addEventListener("click", function (e) {
      var tb = e.target.closest("[data-jtab]"); if (tb) { var info = tb.closest(".jbk-info"); info.setAttribute("data-t", tb.getAttribute("data-jtab")); [].forEach.call(info.querySelectorAll("[data-jtab]"), function (s) { s.classList.toggle("on", s === tb); }); return; }
      var t = e.target.closest("[data-jp],[data-jf],[data-jok],[data-jx],[data-jv]"); if (!t) return;
      if (t.hasAttribute("data-jp")) { foco = PM[t.getAttribute("data-jp")]; if (liberado(foco)) { marcaVisto(foco.id); vozTrip(foco.id, "oi", null); } desenha(); m.querySelector(".jbk-main").scrollTop = 0; }
      else if (t.hasAttribute("data-jf")) { filtro = t.getAttribute("data-jf"); foco = null; desenha(); }
      else if (t.hasAttribute("data-jv")) { foco = null; vozPara(); desenha(); }
      else if (t.hasAttribute("data-jx")) { vozPara(); m.remove(); document.body.classList.remove("j-trava"); }
      else { var j = J(), novo = !j.p || j.p !== foco.id; j.p = foco.id; if (!j.lv) j.lv = nivel(D.luz); salvaJ(j); marcaVisto(foco.id); m.remove(); document.body.classList.remove("j-trava"); if (novo) entrouNaEquipe(foco); atualizaAv(); }
    });
  }
  // foto real (NASA/ESO) de cada área, usada nas faixas e nos banners
  // url() dentro de variável CSS resolve pelo caminho do jogo.css, não da página: por isso o endereço vai completo
  function absIMG() { return new URL(IMG, location.href).href; }
  var FAREA = { observacao: ["f-nebulosa", "Nebulosa de Órion · ESO/J. Emerson/VISTA"], fisica: ["f-eclipse", "Eclipse visto da Artemis II · NASA"], matematica: ["f-via", "Via Láctea · ESO/S. Brunier"] };
  function entrouNaEquipe(p) {
    setTimeout(function () { vozTrip(p.id, "oi", null); }, 500);
    var b = document.createElement("div"); b.className = "j-faixa j-faixa2 a-" + p.area; b.style.setProperty("--jx-f", "url(" + absIMG() + "fundos/" + FAREA[p.area][0] + ".webp?v=12)");
    b.innerHTML = '<div class="j-faixa-in"><div class="jx-tx"><p class="jx-k">' + esc(AREA[p.area]) + " · Caminho do " + esc(p.cam) + '</p><b>' + esc(p.n) + '</b><span class="j-tag">Tripulante</span><p class="jx-e">entrou na sua equipe</p>'
      + '<div class="jx-cols"><div><h4>Quem é</h4><p>' + esc(HIST[p.id]) + '</p></div><div><h4>Como ajuda nos seus estudos</h4><p>' + esc(p.h) + "</p></div></div></div>"
      + '<div class="jx-arte"><img src="' + figura(p) + '" alt=""><small class="jx-cr">' + esc(FAREA[p.area][1]) + '</small></div></div><p class="j-fechar">Toque em qualquer lugar para fechar</p>';
    document.body.appendChild(b); setTimeout(function () { b.classList.add("on"); }, 30);
    b.addEventListener("click", function () { b.remove(); });
  }
  function novoRecurso(r) {
    var b = document.createElement("div"); b.className = "j-novo";
    b.innerHTML = '<div class="j-novo-in"><p class="j-n1">Novo recurso disponível</p><div class="j-aneis"><i></i><i></i><i></i><span class="j-md-up">' + medalha(r.lv) + '</span></div><h3>Nível ' + r.lv + '</h3><p class="j-md-n">Medalha ' + mdNome(r.lv) + "</p><p>" + esc(r.t) + ": <b>" + esc(r.s) + '</b></p></div><p class="j-fechar">Toque em qualquer lugar para fechar</p>';
    document.body.appendChild(b); setTimeout(function () { b.classList.add("on"); }, 30);
    b.addEventListener("click", function () { b.remove(); });
  }

  // ---------- painel do tripulante na Home (ficha do personagem)
  // ---------- economia: luz (nunca se gasta) e fótons (moeda da loja)
  function dstr(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  var DIA = [10, 10, 15, 15, 20, 20, 50];
  function poeira() { var j = J(); return Math.floor((D.luz || 0) / 2) + (D.noites || 0) * 10 + ((j.dia && j.dia.tot) || 0) + ((j.mis && j.mis.tot) || 0) + (j.gFot || 0) - (j.gasto || 0); }
  var LOJA = [
    // V94 (29/12): 7 roupas, 8 acessórios, 3 cenários, 3 molduras e 4 títulos de coleção
    { id: "r-treino", c: "roupa", n: "Agasalho de treino", p: 200, d: "Azul de quadra, com cordão vermelho: para quem trata lista de exercícios como treino." },
    { id: "r-chuva", c: "roupa", n: "Capa de chuva", p: 300, d: "Amarela, com botões de madeira e galocha verde. Serve para temporal e para chuva de meteoros." },
    { id: "r-lab", c: "roupa", n: "Jaleco de laboratório", p: 350, d: "Branco, de manga dobrada, com duas canetas no bolso: uma sempre falha." },
    { id: "r-piloto", c: "roupa", n: "Macacão de piloto", p: 550, d: "Laranja para ser visto de longe, com arnês e bolsos de zíper por toda parte." },
    { id: "r-astronomo", c: "roupa", n: "Manto de astrônomo", p: 750, d: "Veludo verde com estrelas bordadas, como nas cortes em que se media o céu a olho nu." },
    { id: "r-gala", c: "roupa", n: "Traje de gala", p: 900, d: "Fraque azul-noite com constelações bordadas em prata." },
    { id: "r-espaco", c: "roupa", n: "Traje espacial", p: 1200, d: "Pressurizado, com painel no peito e mochila de suporte de vida. O capacete ficou na estação." },
    { id: "a-nuvem", c: "acc", s: "cab", n: "Nuvem particular", p: 180, d: "Uma nuvenzinha de tempestade só sua, com um raio de bolso." },
    { id: "a-cratera", c: "acc", s: "chao", n: "Solo lunar", p: 300, d: "Um pedaço de chão da Lua com duas pegadas. Sem vento, elas ficam ali por milhões de anos." },
    { id: "a-rover", c: "acc", s: "comp", n: "Jipe explorador", p: 550, d: "Seis rodas, painel solar e dois olhos curiosos no alto do mastro." },
    { id: "a-eclipse", c: "acc", s: "cab", n: "Eclipse de bolso", p: 600, d: "A Lua cobrindo o Sol, com a coroa em volta e o brilho do anel de diamante." },
    { id: "a-antena", c: "acc", s: "cos", n: "Radiotelescópio", p: 700, d: "Um prato de antena às suas costas, para escutar o céu em ondas de rádio." },
    { id: "a-galaxia", c: "acc", s: "chao", n: "Galáxia espiral", p: 750, d: "Um disco de estrelas girando devagar debaixo dos seus pés." },
    { id: "a-raposa", c: "acc", s: "comp", n: "Raposa-constelação", p: 800, d: "Corre no ar, e a ponta da cauda se desfaz em estrelas ligadas por linhas." },
    { id: "a-medusa", c: "acc", s: "comp", n: "Medusa-galáxia", p: 900, d: "Flutua sem pressa, com uma galáxia acesa dentro do corpo." },
    { id: "f-telhado", c: "fundo", n: "Telhado na cidade", p: 250, d: "Um telescópio pequeno, um varal de luzes e a Lua por cima dos prédios." },
    { id: "f-radio", c: "fundo", n: "Vale das antenas", p: 500, d: "Radiotelescópios em fila no deserto, todos apontados para o mesmo pedaço de céu." },
    { id: "f-estufa", c: "fundo", n: "Estufa orbital", p: 650, d: "O jardim da estação, sob uma cúpula de vidro." },
    { id: "m-louro", c: "mold", n: "Coroa de louros", p: 300 },
    { id: "m-engrenagem", c: "mold", n: "Engrenagem de bordo", p: 450 },
    { id: "m-cometa", c: "mold", n: "Cauda de cometa", p: 800 },
    { id: "t-c-cidade", c: "tit", n: "Astrônomo de telhado", req: { col: "cidade" }, ex: 1 },
    { id: "t-c-radio", c: "tit", n: "Ouvinte do cosmos", req: { col: "radio" }, ex: 1 },
    { id: "t-c-lunar", c: "tit", n: "Pegada na Lua", req: { col: "lunar" }, ex: 1 },
    { id: "t-c-baile", c: "tit", n: "Convidado de honra", req: { col: "baile" }, ex: 1 },
    { id: "r-base", c: "roupa", n: "Uniforme de bordo", p: 0, d: "A roupa de sempre de cada tripulante." }, { id: "r-campo", c: "roupa", n: "Jaqueta de expedição", p: 400, d: "Lona encerada, bolsos de campo, colete e bota de couro: para noites de observação longe da cidade." }, { id: "r-classico", c: "roupa", n: "Uniforme clássico", p: 300, so: { rigel: 1, altair: 1, antares: 1, castor: 1, selene: 1 }, d: "O primeiro uniforme, de antes da reforma do guarda-roupa da estação. Só para Rigel, Altair, Antares, Castor e Selene." }, { id: "r-polar", c: "roupa", n: "Parka do observatório polar", p: 800, d: "Pluma grossa até o joelho, capuz forrado, cachecol de lã e bota de neve, feita para a noite antártica." },
    { id: "m-base", c: "mold", n: "Fio simples", p: 0 }, { id: "m-prata", c: "mold", n: "Anel de prata", req: { lv: 3 } }, { id: "m-violeta", c: "mold", n: "Ametista real", req: { lv: 6 } },
    { id: "m-orbita", c: "mold", n: "Órbitas gêmeas", p: 400 }, { id: "m-cristal", c: "mold", n: "Retículo de cristal", p: 500 }, { id: "m-constelacao", c: "mold", n: "Constelação", p: 650 },
    { id: "m-ouro", c: "mold", n: "Coroa solar", p: 900 }, { id: "m-astrolabio", c: "mold", n: "Astrolábio antigo", p: 1200 }, { id: "m-noite", c: "mold", n: "Lua notívaga", req: { noites: 7 }, ex: 1 },
    { id: "f-conves", c: "fundo", n: "Breu estelar", p: 0, d: "Preto profundo, com um brilho roxo vindo do chão." }, { id: "f-biblioteca", c: "fundo", n: "Biblioteca estelar", p: 300, d: "Estantes sem fim e mapas de constelações flutuando." },
    { id: "f-observatorio", c: "fundo", n: "Cúpula do observatório", p: 300, d: "O grande telescópio da estação apontado para o céu." }, { id: "f-laboratorio", c: "fundo", n: "Laboratório quântico", p: 450, d: "Orbitais e ondas de interferência pairando sobre os consoles." },
    { id: "f-jardim", c: "fundo", n: "Jardim de cristais", p: 450, d: "Ametistas gigantes numa lua, com um planeta de anéis no céu." }, { id: "f-ponte", c: "fundo", n: "Ponte de comando", p: 600, d: "A nave saltando: as estrelas viram riscos de luz." },
    { id: "f-mirante", c: "fundo", n: "Mirante de Saturno", p: 750, d: "A varanda da estação em órbita de Saturno." }, { id: "f-aurora-lua", c: "fundo", n: "Lago da aurora", req: { lv: 10 }, ex: 1, d: "Aurora refletida no gelo de uma lua distante." },
    // V50 (22/12): cenários do Modo História, um por cristal recuperado
    { id: "f-pl-abaco", c: "fundo", n: "Ilhas de Ábaco", req: { jor: "abaco" }, ex: 1, d: "O planeta dos Contáveis, com a torre do ábaco ao fundo e as casas de telhado dourado." },
    { id: "f-pl-inercia", c: "fundo", n: "Vales de Inércia", req: { jor: "inercia" }, ex: 1, d: "Rampas, torres e o vulcão-fornalha do planeta em que nada para sem motivo." },
    { id: "f-pl-parabola", c: "fundo", n: "Arcos de Parábola Prime", req: { jor: "parabola" }, ex: 1, d: "As cidades erguidas sobre gráficos, do cânion exponencial à ilha espiral." },
    { id: "f-pl-limes", c: "fundo", n: "Terraços de Limes", req: { jor: "limes" }, ex: 1, d: "O planeta em que se chega cada vez mais perto: deltas, terraços e a cidadela dos vetores." },
    { id: "f-pl-quanta", c: "fundo", n: "Gelo de Quanta", req: { jor: "quanta" }, ex: 1, d: "Catedrais de espelho e ondas congeladas onde nada tem lugar definido." },
    { id: "f-pl-horizonte", c: "fundo", n: "Dunas de Horizonte", req: { jor: "horizonte" }, ex: 1, d: "O último planeta, em órbita de um buraco negro, com o jardim da galáxia ao centro." },
    { id: "a-drone", c: "acc", s: "comp", n: "Drone batedor", p: 450, d: "Uma esfera de aço com lente roxa que voa ao lado e registra tudo o que você estuda." },
    { id: "a-drone2", c: "acc", s: "comp", n: "Drone de pesquisa", p: 600, d: "O modelo de laboratório: casco roxo, hélices dobráveis e o símbolo do átomo." },
    { id: "a-livro", c: "acc", s: "comp", n: "Livro das órbitas", p: 500, d: "Um caderno de couro que flutua aberto nas elipses de Kepler." },
    { id: "a-coruja", c: "acc", s: "comp", n: "Coruja de latão", p: 750, d: "Engrenagens e placas de latão; os olhos são duas lentes que nunca piscam." },
    { id: "a-gato", c: "acc", s: "comp", n: "Gato-cometa", p: 950, d: "Um gato preto que dorme no ar; a cauda vira poeira de cometa." },
    { id: "a-lua", c: "acc", s: "cab", n: "Lua de estimação", p: 400, d: "Uma luazinha cheia de crateras em órbita da sua cabeça." },
    { id: "a-halo", c: "acc", s: "cab", n: "Anel planetário", p: 550, d: "Um aro de latão com três planetas correndo por ele." },
    { id: "a-coroa", c: "acc", s: "cab", n: "Coroa de constelação", p: 850, d: "Estrelas de prata ligadas por linhas finas, como num mapa do céu." },
    { id: "a-relogio", c: "acc", s: "cos", n: "Relógio astronômico", p: 650, d: "O mostrador de um relógio astronômico antigo girando devagar nas suas costas." },
    { id: "a-aneis", c: "acc", s: "cos", n: "Anéis de Saturno", p: 750, d: "Faixas de gelo e poeira em volta do corpo, com a divisão de Cassini no meio." },
    { id: "a-asas", c: "acc", s: "cos", n: "Velas solares", p: 950, d: "Painéis dobráveis que abrem como asas, empurrados pela pressão da luz." },
    { id: "a-rosa", c: "acc", s: "chao", n: "Rosa dos ventos", p: 350, d: "Uma rosa dos ventos de latão incrustada no chão da estação." },
    { id: "a-cristais", c: "acc", s: "chao", n: "Pedestal de ametista", p: 600, d: "Uma pedra escura cercada de cristais de ametista." },
    // V41: itens baratos (comuns) e lembranças: o objeto de cada tripulante, que só se ganha acertando exercícios com ele na equipe
    { id: "r-casual", c: "roupa", n: "Moletom da estação", p: 250, d: "Roupa de folga: moletom claro com forro roxo e uma estrela de quatro pontas bordada." },
    { id: "a-aviao", c: "acc", s: "comp", n: "Avião de papel", p: 150, d: "Dobrado numa folha quadriculada, com uma parábola desenhada a lápis." },
    { id: "a-caneca", c: "acc", s: "comp", n: "Caneca em órbita", p: 200, d: "Esmaltada, com uma estrela de prata; o vapor sobe em espiral, como uma galáxia." },
    { id: "a-balao", c: "acc", s: "comp", n: "Balão-sonda", p: 250, d: "Um balão meteorológico com a caixinha de instrumentos pendurada." },
    { id: "a-estrela", c: "acc", s: "cab", n: "Estrela de bolso", p: 120, d: "Uma estrelinha de quatro pontas em órbita da sua cabeça." },
    { id: "a-giz", c: "acc", s: "chao", n: "Órbita de giz", p: 100, d: "Uma elipse riscada a giz no chão, com o Sol num dos focos." },
    { id: "a-s-lyra", c: "acc", s: "comp", lem: "lyra", n: "Astrolábio da Lyra", req: { vin: "lyra" }, ex: 1, d: "O astrolábio dourado de anéis, com o cristal roxo no centro." },
    { id: "a-s-aurora", c: "acc", s: "comp", lem: "aurora", n: "Bobina da Aurora", req: { vin: "aurora" }, ex: 1, d: "A bobina roxa, com pequenos arcos de eletricidade em volta." },
    { id: "a-s-iris", c: "acc", s: "comp", lem: "iris", n: "Cristais da Íris", req: { vin: "iris" }, ex: 1, d: "Os poliedros de cristal que ela usa para mostrar simetria." },
    { id: "a-s-orion", c: "acc", s: "comp", lem: "orion", n: "Planeta do Órion", req: { vin: "orion" }, ex: 1, d: "O planetinha roxo de anéis que nunca sai de perto dele." },
    { id: "a-s-sirius", c: "acc", s: "comp", lem: "sirius", n: "Livro do Sírius", req: { vin: "sirius" }, ex: 1, d: "O livro roxo de capa com a estrela de prata." },
    { id: "a-s-atlas", c: "acc", s: "comp", lem: "atlas", n: "Batedor do Atlas", req: { vin: "atlas" }, ex: 1, d: "O drone de asas que ele manda na frente, com a galáxia de bolso." },
    { id: "a-s-vega", c: "acc", s: "comp", lem: "vega", n: "Átomo da Vega", req: { vin: "vega" }, ex: 1, d: "A esfera de vidro com o modelo de átomo dentro." },
    { id: "a-s-nova", c: "acc", s: "comp", lem: "nova", n: "Prisma da Nova", req: { vin: "nova" }, ex: 1, d: "O prisma de vidro que abre a luz em cores." },
    { id: "a-s-selene", c: "acc", s: "comp", lem: "selene", n: "Trena da Selene", req: { vin: "selene" }, ex: 1, d: "A fita métrica amarela e o lápis de sempre." },
    { id: "a-s-rigel", c: "acc", s: "comp", lem: "rigel", n: "Violão do Rigel", req: { vin: "rigel" }, ex: 1, d: "O violão que ele usa para falar de ondas e harmônicos." },
    { id: "a-s-altair", c: "acc", s: "comp", lem: "altair", n: "Luneta do Altair", req: { vin: "altair" }, ex: 1, d: "A luneta de latão de navegador." },
    { id: "a-s-deneb", c: "acc", s: "comp", lem: "deneb", n: "Prancheta do Deneb", req: { vin: "deneb" }, ex: 1, d: "O tablet escuro onde ele desenha os problemas." },
    { id: "a-s-mira", c: "acc", s: "comp", lem: "mira", n: "Dados da Mira", req: { vin: "mira" }, ex: 1, d: "Os dados que ela joga para falar de probabilidade." },
    { id: "a-s-antares", c: "acc", s: "comp", lem: "antares", n: "Manômetro do Antares", req: { vin: "antares" }, ex: 1, d: "A haste de aço com o medidor de pressão no topo." },
    { id: "a-s-capella", c: "acc", s: "comp", lem: "capella", n: "Relógio da Capella", req: { vin: "capella" }, ex: 1, d: "O relógio de bolso dourado, aberto, com a corrente." },
    { id: "a-s-castor", c: "acc", s: "comp", lem: "castor", n: "Multímetro do Castor", req: { vin: "castor" }, ex: 1, d: "O multímetro amarelo com as duas pontas de prova." },
    { id: "a-s-hadar", c: "acc", s: "comp", lem: "hadar", n: "Sextante do Hadar", req: { vin: "hadar" }, ex: 1, d: "O sextante de latão de medir a altura das estrelas." },
    { id: "a-s-spica", c: "acc", s: "comp", lem: "spica", n: "Régua da Spica", req: { vin: "spica" }, ex: 1, d: "A régua de cálculo de madeira." },
    { id: "m-ponto", c: "mold", n: "Pontilhado", p: 120 }, { id: "m-giz", c: "mold", n: "Traço de giz", p: 150 }, { id: "m-duplo", c: "mold", n: "Anel duplo", p: 200 },
    { id: "t-cafe", c: "tit", n: "Movido a café", p: 100 }, { id: "t-curioso", c: "tit", n: "Curiosidade em órbita", p: 120 }, { id: "t-rascunho", c: "tit", n: "Mestre do rascunho", p: 150 }, { id: "t-plantao", c: "tit", n: "Plantão de dúvidas", p: 150 },
    { id: "t-c-folga", c: "tit", n: "De folga na estação", req: { col: "folga" }, ex: 1 },
    { id: "t-j-abaco", c: "tit", n: "Contador de Ábaco", req: { jor: "abaco" }, ex: 1 }, { id: "t-j-inercia", c: "tit", n: "Domador do g", req: { jor: "inercia" }, ex: 1 }, { id: "t-j-parabola", c: "tit", n: "Guardião do π", req: { jor: "parabola" }, ex: 1 },
    { id: "t-j-limes", c: "tit", n: "No limite do e", req: { jor: "limes" }, ex: 1 }, { id: "t-j-quanta", c: "tit", n: "Em dois lugares ao mesmo tempo", req: { jor: "quanta" }, ex: 1 }, { id: "t-j-horizonte", c: "tit", n: "Quase tão rápido quanto c", req: { jor: "horizonte" }, ex: 1 },
    { id: "t-j-troco", c: "tit", n: "Mão boa de conta", req: { jor: "troco" }, ex: 1 }, { id: "t-j-curvatura", c: "tit", n: "Leitor de curvas", req: { jor: "curvatura" }, ex: 1 }, { id: "t-j-impulso", c: "tit", n: "Artilheiro orbital", req: { jor: "impulso" }, ex: 1 }, { id: "t-j-faisca", c: "tit", n: "Acendedor de planetas", req: { jor: "faisca" }, ex: 1 },
    { id: "t-j-lembrete", c: "tit", n: "Memória de elefante estelar", req: { jor: "lembrete" }, ex: 1 }, { id: "t-j-rascunho", c: "tit", n: "Pensa no rascunho", req: { jor: "rascunho" }, ex: 1 }, { id: "t-j-ponteiro", c: "tit", n: "Dono do relógio", req: { jor: "ponteiro" }, ex: 1 }, { id: "t-j-gabinete", c: "tit", n: "Aprovado pela Banca", req: { jor: "gabinete" }, ex: 1 },
    { id: "t-j-10", c: "tit", n: "Tripulante de campanha", req: { jorf: 10 }, ex: 1 }, { id: "t-j-25", c: "tit", n: "Cartógrafo de continentes", req: { jorf: 25 }, ex: 1 }, { id: "t-j-42", c: "tit", n: "Sabe onde está a toalha", req: { jorf: 42 }, ex: 1 }, { id: "t-c-hist", c: "tit", n: "Salvou o universo estudando", req: { col: "hist" }, ex: 1 },
    { id: "t-nivel", c: "tit", n: "Título do nível", p: 0 }, { id: "t-pega", c: "tit", n: "Caçador de pegadinhas", p: 250 }, { id: "t-calc", c: "tit", n: "Calculista de bordo", p: 250 },
    { id: "t-carto", c: "tit", n: "Cartógrafo do céu", p: 250 }, { id: "t-noct", c: "tit", n: "Notívago", req: { noites: 7 }, ex: 1 }, { id: "t-semana", c: "tit", n: "Tripulante da semana", req: { sem: 1 }, ex: 1 },
    // V35: títulos que só se ganham estudando (exercícios, estrelas de bloco, liga) e fechando coleções
    { id: "t-combo", c: "tit", n: "Sequência perfeita", req: { combo: 10 }, ex: 1 }, { id: "t-estrelas", c: "tit", n: "Colecionador de estrelas", req: { st: 9 }, ex: 1 },
    { id: "t-dominio", c: "tit", n: "Dono do bloco", req: { dom: 3 }, ex: 1 }, { id: "t-ouro", c: "tit", n: "Veterano da Liga Ouro", req: { liga: 2 }, ex: 1 },
    { id: "t-c-obs", c: "tit", n: "Guardião do observatório", req: { col: "obs" }, ex: 1 }, { id: "t-c-sat", c: "tit", n: "Vizinho de Saturno", req: { col: "sat" }, ex: 1 },
    { id: "t-c-lab", c: "tit", n: "Chefe do laboratório", req: { col: "lab" }, ex: 1 }, { id: "t-c-exp", c: "tit", n: "Líder de expedição", req: { col: "exp" }, ex: 1 },
    { id: "t-c-bib", c: "tit", n: "Bibliotecário estelar", req: { col: "bib" }, ex: 1 }, { id: "t-c-via", c: "tit", n: "Navegador de longo curso", req: { col: "via" }, ex: 1 }
  ];
  var LM = {}; LOJA.forEach(function (i) { LM[i.id] = i; });
  // V41: raridade de cada item: 3 comum (até 250 fótons), 4 raro (300 a 650 ou liberado por progresso), 5 épico (700 ou mais, e os exclusivos)
  var RAR = { 3: "Comum", 4: "Raro", 5: "Épico" }, VIN_N = 15;
  function rar(i) { return i.ex || i.p >= 700 ? 5 : i.req || i.p >= 300 ? 4 : 3; }
  function vin(id) { return (J().vin || {})[id] || 0; }
  var PAD = { roupa: "r-base", mold: "m-base", fundo: "f-conves", tit: "t-nivel" };
  // V35: coleções. Juntar todas as peças de um tema paga fótons e libera um título exclusivo.
  var COL = [
    { id: "hist", n: "Modo História", d: "Um cenário para cada cristal recuperado. Só se fecha vencendo os seis planetas.", r: 600, t: "t-c-hist", it: ["f-pl-abaco", "f-pl-inercia", "f-pl-parabola", "f-pl-limes", "f-pl-quanta", "f-pl-horizonte"] },
    { id: "folga", n: "Folga na estação", d: "As coisas simples de um dia sem prova. A coleção mais fácil de fechar.", r: 150, t: "t-c-folga", it: ["r-casual", "a-caneca", "a-aviao", "a-giz", "m-giz"] },
    { id: "obs", n: "Observatório", d: "Tudo o que se usa numa noite de cúpula aberta.", r: 300, t: "t-c-obs", it: ["f-observatorio", "a-coruja", "a-coroa", "m-constelacao", "t-carto"] },
    { id: "sat", n: "Sistema de Saturno", d: "Anéis por todos os lados.", r: 300, t: "t-c-sat", it: ["f-mirante", "a-aneis", "a-halo", "m-orbita"] },
    { id: "lab", n: "Laboratório", d: "Consoles, medidas e precisão.", r: 300, t: "t-c-lab", it: ["f-laboratorio", "a-drone2", "a-relogio", "m-cristal", "t-calc"] },
    { id: "exp", n: "Expedição", d: "Para observar longe da cidade.", r: 350, t: "t-c-exp", it: ["r-campo", "a-drone", "a-rosa", "f-jardim", "a-cristais"] },
    { id: "bib", n: "Biblioteca", d: "Livros, mapas antigos e um gato dormindo.", r: 350, t: "t-c-bib", it: ["f-biblioteca", "a-livro", "a-gato", "m-astrolabio", "t-pega"] },
    { id: "via", n: "Viagem longa", d: "O equipamento de quem vai mais longe.", r: 400, t: "t-c-via", it: ["r-polar", "f-ponte", "a-asas", "a-lua", "m-ouro"] },
    { id: "cidade", n: "Noite na cidade", d: "Dá para ver o céu até do telhado de casa.", r: 250, t: "t-c-cidade", it: ["r-chuva", "f-telhado", "a-nuvem", "a-raposa", "m-louro"] },
    { id: "radio", n: "Radioescuta", d: "O céu que não se vê, mas se ouve.", r: 350, t: "t-c-radio", it: ["r-lab", "f-radio", "a-antena", "m-engrenagem"] },
    { id: "lunar", n: "Caminhada na Lua", d: "Um passo de cada vez, com um sexto do peso.", r: 450, t: "t-c-lunar", it: ["r-espaco", "a-cratera", "a-rover", "a-eclipse", "m-cometa"] },
    { id: "baile", n: "Baile do planetário", d: "A noite mais elegante da estação.", r: 450, t: "t-c-baile", it: ["r-gala", "r-astronomo", "f-estufa", "a-medusa", "a-galaxia"] }
  ];
  // V93: roupas redesenhadas em Traço (personagens/traco/<id>_<roupa>.webp). os 18 tripulantes têm as três; o Uniforme clássico (arte antiga) saiu da loja
  var OCULTA = {};
  function vest(p, roupa) { var r = roupa || eq("roupa"); return r && r !== "r-base" && LM[r] && !LM[r].so ? "_" + r.slice(2) : ""; }
  COL.forEach(function (c) { c.it = c.it.filter(function (id) { return !LM[id] || !OCULTA[LM[id].c]; }); });
  var CM = {}; COL.forEach(function (c) { CM[c.id] = c; });
  function colN(c) { return c.it.filter(function (id) { return LM[id] && tem(LM[id]); }).length; }
  function colDe(id) { for (var i = 0; i < COL.length; i++) if (COL[i].it.indexOf(id) >= 0) return COL[i]; return null; }
  // oferta do dia: um item à venda com 30% de desconto, sorteado uma vez por dia entre os que o aluno ainda não tem
  function oferta() {
    var j = lj(), h = dstr(new Date());
    if (!j.oferta || j.oferta.d !== h || (LM[j.oferta.id] && OCULTA[LM[j.oferta.id].c])) { var L = LOJA.filter(function (i) { return i.p > 0 && !OCULTA[i.c] && !i.so && j.loja.tem.indexOf(i.id) < 0; }); var n = 0; for (var k = 0; k < h.length; k++) n = (n * 31 + h.charCodeAt(k)) % 9973; j.oferta = { d: h, id: L.length ? L[n % L.length].id : "" }; salvaJ(j); }
    return j.oferta.id;
  }
  function preco(i) { return i.p && oferta() === i.id ? Math.round(i.p * 0.7 / 10) * 10 : i.p; }
  function alvo() { var j = lj(), i = LM[j.alvo]; if (!i || !i.p || OCULTA[i.c] || tem(i)) return null; var pr = preco(i), po = poeira(); return { id: i.id, n: i.n, p: pr, falta: Math.max(0, pr - po), pc: Math.min(100, Math.round(100 * po / pr)) }; }
  // V29: acessórios: um por encaixe (companheiro, cabeça, costas, chão); a chave de uso é "a-<encaixe>"
  var SLOT = { comp: "Companheiro", cab: "Cabeça", cos: "Costas", chao: "Chão" };
  function slotK(it) { return it.c === "acc" ? "a-" + it.s : it.c; }
  function eqAcc() { var e = lj().loja.eq, r = {}; Object.keys(SLOT).forEach(function (s) { var id = e["a-" + s]; if (id && LM[id] && tem(LM[id])) r[s] = id; }); return r; }
  function usando(it) { return it.c === "acc" ? eqAcc()[it.s] === it.id : eq(it.c) === it.id; }
  // cenários de foto que saíram da loja na V9/V10: devolve os fótons de quem comprou (uma vez só)
  var SAIU = { "f-nebulosa": 300, "f-aurora": 300, "f-saturno": 450, "f-eclipse": 600 };
  function lj() {
    var j = J(); j.loja = j.loja || { tem: [], eq: {} }; j.loja.eq = j.loja.eq || {};
    if (!j.v10) { var dev = 0; j.loja.tem = (j.loja.tem || []).filter(function (id) { if (SAIU[id]) { dev += SAIU[id]; return false; } return true; }); if (SAIU[j.loja.eq.fundo]) delete j.loja.eq.fundo; j.gasto = (j.gasto || 0) - dev; j.v10 = 1; if (dev) j.devolvido = dev; salvaJ(j); }
    if (!j.v12) { var dv = 0; j.loja.tem = (j.loja.tem || []).filter(function (id) { var v = { "p-estudo": 350, "p-acao": 700 }[id]; if (v) { dv += v; return false; } return true; }); delete j.loja.eq.pose; j.gasto = (j.gasto || 0) - dv; j.v12 = 1; if (dv) j.devolvido = (j.devolvido || 0) + dv; salvaJ(j); }
    return j;
  }
  function reqOk(i) { var r = i.req; if (!r) return true; return (!r.lv || nivel(D.luz) >= r.lv) && (!r.noites || (D.noites || 0) >= r.noites) && (!r.sem || ((J().mis || {}).semOk || 0) >= r.sem) && (!r.jor || !!jorEst()["fim:" + r.jor]) && (!r.jorf || jorFases() >= r.jorf) && reqV35(r); }
  // V50: progresso do Modo História (cristais e fases vencidas) como condição de item
  var JORN = { abaco: "Ábaco", inercia: "Inércia", parabola: "Parábola Prime", limes: "Limes", quanta: "Quanta", horizonte: "Horizonte", troco: "Troco", curvatura: "Curvatura", impulso: "Impulso", faisca: "Faísca", lembrete: "Lembrete", rascunho: "Rascunho", ponteiro: "Ponteiro", gabinete: "Gabinete" };
  function jorEst() { var o = {}; try { o = JSON.parse(localStorage.getItem("pt_jor") || "{}") || {}; } catch (e) {} var j = J().jor || {}; for (var k in j) o[k] = o[k] || j[k]; return o; }
  function jorFases() { var o = jorEst(), n = 0; for (var k in o) if (k.indexOf("fe:") === 0) n++; return n; }
  function reqV35(r) {
    if (r.vin) return vin(r.vin) >= VIN_N;
    if (!r.combo && !r.st && !r.dom && r.liga == null && !r.col) return true; var j = J(), e = j.ex || {}, st = e.st || {}, tot = 0, dom = 0; for (var k in st) { tot += st[k]; if (st[k] >= 3) dom++; }
    return (!r.combo || (e.melhor || 0) >= r.combo) && (!r.st || tot >= r.st) && (!r.dom || dom >= r.dom) && (r.liga == null || ((j.liga || {}).max || 0) >= r.liga) && (!r.col || (CM[r.col] && colN(CM[r.col]) === CM[r.col].it.length));
  }
  function reqTxt(i) { var r = i.req || {}; return r.jor ? "Restaure o planeta " + JORN[r.jor] : r.jorf ? Math.min(jorFases(), r.jorf) + " de " + r.jorf + " fases do Modo História" : r.vin ? Math.min(vin(r.vin), VIN_N) + " de " + VIN_N + " acertos com " + PM[r.vin].n : r.lv ? "Nível " + r.lv : r.noites ? r.noites + " noites seguidas" : r.sem ? "1 semana completa de missões" : r.combo ? "Combo de " + r.combo + " acertos" : r.st ? r.st + " estrelas de bloco" : r.dom ? r.dom + " blocos dominados" : r.liga != null ? "Chegar à Liga Ouro" : r.col ? "Coleção " + CM[r.col].n + " completa" : ""; }
  function tem(i) { if (vip()) return true; var j = lj(); return i.p === 0 || (i.req && reqOk(i)) || j.loja.tem.indexOf(i.id) >= 0; }
  function eq(c) { var id = lj().loja.eq[c]; return id && LM[id] && !LM[id].so && tem(LM[id]) ? id : PAD[c]; }
  function tituloEq(lv) { var t = eq("tit"); return t !== "t-nivel" ? LM[t].n : titulo(lv); }
  // V92: acessórios nas figuras em Traço. ENC = [cabeça x, topo da cabeça y, largura da cabeça, pés x, pés y, largura dos pés, companheiro x, companheiro y] em % da imagem (gerado por _v92/encaixes.py)
  var ENC = {"altair":[43,3.2,16,47.9,98.1,18.4,84.8,22.3],"antares":[46,2.8,16,44.7,98.1,49.6,8.5,21.4],"atlas":[43,2.7,16,45.6,98.1,49.6,8.5,22.3],"aurora":[54.5,3.8,16,42.2,98.1,39.3,22.2,22.3],"capella":[53.5,2.7,16,48.4,98.1,17.7,80.3,22.3],"castor":[53.5,2.7,16,50.7,98.1,31.9,11.9,21.4],"deneb":[52.5,2.7,16,51.9,98.1,29.1,22.2,21.4],"hadar":[47,2.7,16,45.4,98.1,47.6,8.5,18.7],"iris":[46,2.7,16,44.4,98.1,31.6,8.5,22.3],"lyra":[51,2.7,16,44.9,98.1,23.2,90.5,33.2],"mira":[60,3.8,16,56.3,98.1,14.7,8.5,39.6],"nova":[51,2.7,16,48.5,98.1,30.6,23.3,10.5],"orion":[47,2.7,16,48.4,98.1,18.4,14.2,22.3],"rigel":[52.5,3.0,16,50.1,98.1,22.4,14.2,22.3],"selene":[45,2.7,16,43.4,98.1,42.5,80.3,14.1],"sirius":[48,2.7,16,51.9,98.1,31.5,90.5,21.4],"spica":[52.5,2.7,16,45.3,98.1,20.8,8.5,10.5],"vega":[56,2.7,16,55.6,98.1,40.5,84.8,16.0]};
  var ACC_AR = {"a-raposa":"640/526","a-rover":"640/617","a-medusa":"415/640","a-nuvem":"629/640","a-eclipse":"637/640","a-antena":"640/640","a-cratera":"640/284","a-galaxia":"640/259","a-aneis":"640/354","a-asas":"640/313","a-aviao":"640/478","a-balao":"287/640","a-caneca":"428/640","a-coroa":"640/306","a-coruja":"640/479","a-cristais":"640/235","a-drone":"640/503","a-drone2":"640/472","a-estrela":"625/640","a-gato":"555/640","a-giz":"640/295","a-halo":"640/240","a-livro":"640/470","a-lua":"640/360","a-relogio":"639/640","a-rosa":"640/217","a-s-altair":"640/572","a-s-antares":"344/640","a-s-atlas":"640/495","a-s-aurora":"569/640","a-s-capella":"619/640","a-s-castor":"526/640","a-s-deneb":"640/602","a-s-hadar":"622/640","a-s-iris":"585/640","a-s-lyra":"640/615","a-s-mira":"502/640","a-s-nova":"640/556","a-s-orion":"640/364","a-s-rigel":"591/640","a-s-selene":"640/612","a-s-sirius":"640/467","a-s-spica":"640/596","a-s-vega":"640/640"};
  var ACC_W = { "a-aviao": 25, "a-caneca": 17, "a-balao": 16, "a-drone": 26, "a-drone2": 27, "a-livro": 27, "a-coruja": 29, "a-gato": 24, "a-relogio": 78, "a-aneis": 104, "a-asas": 108, "a-raposa": 30, "a-rover": 27, "a-medusa": 18, "a-antena": 76 };
  function acessHtml(id, acc) {
    var a = ENC[id], h = ""; if (!a || !acc) return "";
    function el(it, s, x, y, w) { return '<span class="jac jac-' + s + " " + it + '" aria-hidden="true" style="left:' + x + "%;top:" + y + "%;--w:" + w.toFixed(1) + "%;aspect-ratio:" + (ACC_AR[it] || "1/1") + ";background-image:url(" + IMG + "acess/" + it.slice(2) + '.webp)"></span>'; }
    if (acc.cos) h += el(acc.cos, "cos", a[0], a[1] + (acc.cos === "a-aneis" ? 34 : 21), ACC_W[acc.cos]);
    if (acc.chao) h += el(acc.chao, "chao", a[3], a[4] - 0.5, Math.max(58, a[5] * 1.5));
    if (acc.cab) {
      var c = acc.cab, orb = c === "a-lua" || c === "a-estrela" || c === "a-nuvem" || c === "a-eclipse";
      h += el(c, "cab" + (orb ? " jac-orb" : ""), orb ? a[0] + a[2] * 0.95 : a[0], orb ? a[1] + 1 : a[1] + (c === "a-halo" ? 0.4 : 3), a[2] * (c === "a-lua" ? 0.72 : c === "a-nuvem" ? 0.85 : c === "a-eclipse" ? 0.8 : c === "a-estrela" ? 0.5 : c === "a-halo" ? 1.6 : 1.1));
    }
    if (acc.comp) h += el(acc.comp, "comp", a[6], a[7], ACC_W[acc.comp] || 23);
    return h;
  }
  function figAcc(p, roupa, acc) { return '<span class="jac-w"><img src="' + FB(p.id + vest(p, roupa)) + '" alt="" loading="lazy">' + acessHtml(p.id, acc) + "</span>"; }
  function figuraViva(p, cls, semAc) { return '<span class="jf-fig pg-' + (PG || "x") + " p-base" + (cls ? " " + cls : "") + '" style="--d:' + ((p.id.charCodeAt(0) % 5) * 0.7).toFixed(1) + 's" title="Trocar de tripulante"><img src="' + FB(p.id + (semAc === true ? "" : vest(p))) + '" alt="' + esc(p.n) + '">' + (semAc === true ? "" : acessHtml(p.id, eqAcc())) + "</span>"; }
  function figura(p, pose, roupa) { return FB(p.id + vest(p, roupa)); }
  // V94: molduras em vetor (viewBox 120; retrato no raio 44,4), geradas por plataforma/dev/_v94/molduras.py
  var MOLD = {
    "m-base": '<circle cx="60" cy="60" r="46" fill="none" stroke="#1B1430" stroke-width="4.6"/><circle cx="60" cy="60" r="46" fill="none" stroke="#F6F4F9" stroke-width="2.4"/>',
    "m-ponto": '<circle cx="60" cy="60" r="49.5" fill="none" stroke="#1B1430" stroke-width="11.4"/><circle cx="60" cy="60" r="49.5" fill="none" stroke="#372B66" stroke-width="9.4"/><circle cx="60" cy="10.5" r="3.1" fill="#B99FF6"/><circle cx="72.81" cy="12.19" r="1.5" fill="#F6F4F9"/><circle cx="84.75" cy="17.13" r="1.5" fill="#F6F4F9"/><circle cx="95" cy="25" r="1.5" fill="#F6F4F9"/><circle cx="102.87" cy="35.25" r="1.5" fill="#F6F4F9"/><circle cx="107.81" cy="47.19" r="1.5" fill="#F6F4F9"/><circle cx="109.5" cy="60" r="3.1" fill="#B99FF6"/><circle cx="107.81" cy="72.81" r="1.5" fill="#F6F4F9"/><circle cx="102.87" cy="84.75" r="1.5" fill="#F6F4F9"/><circle cx="95" cy="95" r="1.5" fill="#F6F4F9"/><circle cx="84.75" cy="102.87" r="1.5" fill="#F6F4F9"/><circle cx="72.81" cy="107.81" r="1.5" fill="#F6F4F9"/><circle cx="60" cy="109.5" r="3.1" fill="#B99FF6"/><circle cx="47.19" cy="107.81" r="1.5" fill="#F6F4F9"/><circle cx="35.25" cy="102.87" r="1.5" fill="#F6F4F9"/><circle cx="25" cy="95" r="1.5" fill="#F6F4F9"/><circle cx="17.13" cy="84.75" r="1.5" fill="#F6F4F9"/><circle cx="12.19" cy="72.81" r="1.5" fill="#F6F4F9"/><circle cx="10.5" cy="60" r="3.1" fill="#B99FF6"/><circle cx="12.19" cy="47.19" r="1.5" fill="#F6F4F9"/><circle cx="17.13" cy="35.25" r="1.5" fill="#F6F4F9"/><circle cx="25" cy="25" r="1.5" fill="#F6F4F9"/><circle cx="35.25" cy="17.13" r="1.5" fill="#F6F4F9"/><circle cx="47.19" cy="12.19" r="1.5" fill="#F6F4F9"/>',
    "m-giz": '<circle cx="60" cy="60" r="50.4" fill="none" stroke="#1B1430" stroke-width="13.2"/><circle cx="60" cy="60" r="50.4" fill="none" stroke="#2F4A43" stroke-width="11"/><path d="M104.5 36.34A50.4 50.4 0 0 1 15.5 83.66" fill="none" stroke="#263C37" stroke-width="11" stroke-linecap="butt"/><path d="M60 9.66L63.38 11.67L66.61 12.96L69.83 13.74L73.39 13.29L77.22 12.68L81.18 12.44L85.05 12.89L88.18 14.9L90.68 17.77L92.3 21.51L93.64 25.16L95.24 28.27L97.49 30.71L100.16 32.91L103.56 34.85L106.98 37.09L109.61 39.96L110.76 43.51L110.63 47.38L109.8 51.22L108.15 54.94L107.55 58.34L107.35 61.65L108.18 65.06L109.5 68.73L110.6 72.62L110.85 76.52L109.36 79.94L106.96 82.91L103.69 85.23L100.23 87.14L97.41 89.22L95.15 91.65L93.63 94.83L92.33 98.53L90.73 102.3L88.26 105.22L85.01 107.04L81.25 107.74L77.23 107.34L73.37 106.63L69.89 106.52L66.61 107.06L63.38 108.37L60 110.43L56.36 112.1L52.56 112.96L48.89 112.26L45.63 110.13L42.7 107.52L40.3 104.25L37.74 101.87L34.81 100.32L31.52 99.2L27.61 98.61L23.84 97.45L20.31 95.74L17.89 92.9L16.68 89.22L16.24 85.27L16.4 81.27L15.94 77.8L14.84 74.67L12.84 71.76L10.38 68.75L7.94 65.47L6.52 61.87L6.69 58.14L8.01 54.54L10.52 51.28L12.79 48.23L14.82 45.32L15.84 42.16L16.23 38.65L16.42 34.84L16.74 30.82L17.91 27.12L20.48 24.42L23.73 22.44L27.68 21.48L31.53 20.81L34.94 19.89L37.68 18.02L40.3 15.74L42.79 12.72L45.62 9.84L48.88 7.69L52.6 7.32L56.36 7.92Z" fill="none" stroke="#FFE19A" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="3 2.4" stroke-linecap="round"/><path d="M60 9.58L63.65 7.74L67.44 7.03L71.13 7.66L74.37 9.89L77.23 12.67L79.73 15.68L82.36 17.95L85.25 19.59L88.46 20.82L92.3 21.5L96.19 22.52L99.56 24.38L102.03 27.16L103.33 30.78L103.56 34.85L103.47 38.8L103.96 42.24L105.07 45.35L107.16 48.24L109.83 51.21L112.02 54.53L113.32 58.14L113.37 61.86L112.01 65.47L109.44 68.72L107.31 71.79L105.25 74.7L104.15 77.84L103.78 81.35L103.61 85.18L103.26 89.18L101.9 92.74L99.69 95.74L96.14 97.43L92.27 98.46L88.48 99.2L85.07 100.12L82.24 101.84L79.68 104.2L77.16 107.15L74.35 110.05L71.06 112.01L67.42 112.77L63.63 111.89L60 110.56L56.61 108.51L53.42 106.84L50.16 106.31L46.63 106.63L42.78 107.3L38.83 107.56L34.88 107.24L31.61 105.43L29.31 102.24L27.61 98.6L26.38 94.81L24.87 91.63L22.66 89.17L19.81 87.11L16.23 85.27L13.2 82.83L10.73 79.91L9.07 76.55L9.32 72.64L10.52 68.72L11.67 65.08L12.79 61.65L12.56 58.34L11.48 54.9L10.21 51.22L9.25 47.35L9.36 43.55L10.59 40.04L13.19 37.17L16.25 34.74L19.72 32.83L22.51 30.71L24.79 28.3L26.34 25.14L27.52 21.29L29.18 17.58L31.65 14.63L34.89 12.78L38.7 12.16L42.73 12.54L46.64 13.42L50.13 13.58L53.4 13.07L56.63 11.75Z" fill="none" stroke="#F6F4F9" stroke-width="1.9" stroke-linejoin="round"/>',
    "m-duplo": '<circle cx="60" cy="60" r="46.6" fill="none" stroke="#1B1430" stroke-width="6.2"/><circle cx="60" cy="60" r="46.6" fill="none" stroke="#6E48CF" stroke-width="4"/><path d="M101.15 38.12A46.6 46.6 0 0 1 18.85 81.88" fill="none" stroke="#4A2C9E" stroke-width="4" stroke-linecap="butt"/><circle cx="60" cy="60" r="53.3" fill="none" stroke="#1B1430" stroke-width="4.6"/><circle cx="60" cy="60" r="53.3" fill="none" stroke="#F6F4F9" stroke-width="2.6"/><path d="M107.06 34.98A53.3 53.3 0 0 1 12.94 85.02" fill="none" stroke="#C4BFD2" stroke-width="2.6" stroke-linecap="butt"/><circle cx="96.42" cy="23.58" r="5.4" fill="#EDB64B"/><path d="M99.89 19.45A5.4 5.4 0 0 1 92.94 27.72A8.1 8.1 0 0 0 99.89 19.45Z" fill="#BC8126"/><circle cx="96.42" cy="23.58" r="5.4" fill="none" stroke="#1B1430" stroke-width="1.1"/><circle cx="23.58" cy="96.42" r="3.4" fill="#B99FF6"/><path d="M25.77 93.81A3.4 3.4 0 0 1 21.4 99.02A5.1 5.1 0 0 0 25.77 93.81Z" fill="#6E48CF"/><circle cx="23.58" cy="96.42" r="3.4" fill="none" stroke="#1B1430" stroke-width="1.1"/>',
    "m-prata": '<circle cx="60" cy="60" r="49.8" fill="none" stroke="#1B1430" stroke-width="12.6"/><circle cx="60" cy="60" r="49.8" fill="none" stroke="#E4E2EC" stroke-width="10.4"/><path d="M103.97 36.62A49.8 49.8 0 0 1 16.03 83.38" fill="none" stroke="#B4AFC4" stroke-width="10.4" stroke-linecap="butt"/><path d="M65.31 9.48L65.67 6.1M70.56 10.31L71.27 6.98M75.7 11.69L76.75 8.45M80.66 13.59L82.05 10.49M89.86 18.9L91.86 16.15M93.99 22.25L96.27 19.72M97.75 26.01L100.28 23.73M101.1 30.14L103.85 28.14M106.41 39.34L109.51 37.95M108.31 44.3L111.55 43.25M109.69 49.44L113.02 48.73M110.52 54.69L113.9 54.33M110.52 65.31L113.9 65.67M109.69 70.56L113.02 71.27M108.31 75.7L111.55 76.75M106.41 80.66L109.51 82.05M101.1 89.86L103.85 91.86M97.75 93.99L100.28 96.27M93.99 97.75L96.27 100.28M89.86 101.1L91.86 103.85M80.66 106.41L82.05 109.51M75.7 108.31L76.75 111.55M70.56 109.69L71.27 113.02M65.31 110.52L65.67 113.9M54.69 110.52L54.33 113.9M49.44 109.69L48.73 113.02M44.3 108.31L43.25 111.55M39.34 106.41L37.95 109.51M30.14 101.1L28.14 103.85M26.01 97.75L23.73 100.28M22.25 93.99L19.72 96.27M18.9 89.86L16.15 91.86M13.59 80.66L10.49 82.05M11.69 75.7L8.45 76.75M10.31 70.56L6.98 71.27M9.48 65.31L6.1 65.67M9.48 54.69L6.1 54.33M10.31 49.44L6.98 48.73M11.69 44.3L8.45 43.25M13.59 39.34L10.49 37.95M18.9 30.14L16.15 28.14M22.25 26.01L19.72 23.73M26.01 22.25L23.73 19.72M30.14 18.9L28.14 16.15M39.34 13.59L37.95 10.49M44.3 11.69L43.25 8.45M49.44 10.31L48.73 6.98M54.69 9.48L54.33 6.1" stroke="#1B1430" stroke-width="0.8" fill="none"/><path d="M60 12L60 5.8M84 18.43L87.1 13.06M101.57 36L106.94 32.9M108 60L114.2 60M101.57 84L106.94 87.1M84 101.57L87.1 106.94M60 108L60 114.2M36 101.57L32.9 106.94M18.43 84L13.06 87.1M12 60L5.8 60M18.43 36L13.06 32.9M36 18.43L32.9 13.06" stroke="#1B1430" stroke-width="1.5" fill="none"/><circle cx="60" cy="60" r="46.6" fill="none" stroke="#1B1430" stroke-width="0.7"/><path d="M60 0.5L65.08 7.24L54.92 7.24Z" fill="#6E48CF" stroke="#1B1430" stroke-width="1.1" stroke-linejoin="round"/>',
    "m-violeta": '<circle cx="60" cy="60" r="46.3" fill="none" stroke="#1B1430" stroke-width="5.6"/><circle cx="60" cy="60" r="46.3" fill="none" stroke="#EDB64B" stroke-width="3.4"/><path d="M100.88 38.26A46.3 46.3 0 0 1 19.12 81.74" fill="none" stroke="#BC8126" stroke-width="3.4" stroke-linecap="butt"/><circle cx="60" cy="60" r="52.5" fill="none" stroke="#1B1430" stroke-width="7.2"/><circle cx="60" cy="60" r="52.5" fill="none" stroke="#6E48CF" stroke-width="5"/><path d="M106.35 35.35A52.5 52.5 0 0 1 13.65 84.65" fill="none" stroke="#4A2C9E" stroke-width="5" stroke-linecap="butt"/><path d="M54.25 104.6L65.75 104.6L70.35 110.35L60 123L49.65 110.35Z" fill="#6E48CF" stroke="#1B1430" stroke-width="1.1" stroke-linejoin="round"/><path d="M54.25 104.6L60 104.6L55.86 110.35L49.65 110.35Z" fill="#B99FF6"/><path d="M60 104.6L65.75 104.6L64.14 110.35Z" fill="#8B68E0"/><path d="M60 104.6L55.86 110.35L64.14 110.35Z" fill="#F6F4F9"/><path d="M65.75 104.6L70.35 110.35L64.14 110.35Z" fill="#6E48CF"/><path d="M49.65 110.35L55.86 110.35L60 123Z" fill="#8B68E0"/><path d="M55.86 110.35L64.14 110.35L60 123Z" fill="#B99FF6"/><path d="M64.14 110.35L70.35 110.35L60 123Z" fill="#4A2C9E"/><path d="M54.25 104.6L65.75 104.6L70.35 110.35L60 123L49.65 110.35Z" fill="none" stroke="#1B1430" stroke-width="1.2" stroke-linejoin="round"/><path d="M108.4 56.28L114.6 56.28L117.08 59.38L111.5 66.2L105.92 59.38Z" fill="#6E48CF" stroke="#1B1430" stroke-width="1.1" stroke-linejoin="round"/><path d="M108.4 56.28L111.5 56.28L109.27 59.38L105.92 59.38Z" fill="#B99FF6"/><path d="M111.5 56.28L114.6 56.28L113.73 59.38Z" fill="#8B68E0"/><path d="M111.5 56.28L109.27 59.38L113.73 59.38Z" fill="#F6F4F9"/><path d="M114.6 56.28L117.08 59.38L113.73 59.38Z" fill="#6E48CF"/><path d="M105.92 59.38L109.27 59.38L111.5 66.2Z" fill="#8B68E0"/><path d="M109.27 59.38L113.73 59.38L111.5 66.2Z" fill="#B99FF6"/><path d="M113.73 59.38L117.08 59.38L111.5 66.2Z" fill="#4A2C9E"/><path d="M108.4 56.28L114.6 56.28L117.08 59.38L111.5 66.2L105.92 59.38Z" fill="none" stroke="#1B1430" stroke-width="1.2" stroke-linejoin="round"/><path d="M5.4 56.28L11.6 56.28L14.08 59.38L8.5 66.2L2.92 59.38Z" fill="#6E48CF" stroke="#1B1430" stroke-width="1.1" stroke-linejoin="round"/><path d="M5.4 56.28L8.5 56.28L6.27 59.38L2.92 59.38Z" fill="#B99FF6"/><path d="M8.5 56.28L11.6 56.28L10.73 59.38Z" fill="#8B68E0"/><path d="M8.5 56.28L6.27 59.38L10.73 59.38Z" fill="#F6F4F9"/><path d="M11.6 56.28L14.08 59.38L10.73 59.38Z" fill="#6E48CF"/><path d="M2.92 59.38L6.27 59.38L8.5 66.2Z" fill="#8B68E0"/><path d="M6.27 59.38L10.73 59.38L8.5 66.2Z" fill="#B99FF6"/><path d="M10.73 59.38L14.08 59.38L8.5 66.2Z" fill="#4A2C9E"/><path d="M5.4 56.28L11.6 56.28L14.08 59.38L8.5 66.2L2.92 59.38Z" fill="none" stroke="#1B1430" stroke-width="1.2" stroke-linejoin="round"/><path d="M56.9 4.78L63.1 4.78L65.58 7.88L60 14.7L54.42 7.88Z" fill="#6E48CF" stroke="#1B1430" stroke-width="1.1" stroke-linejoin="round"/><path d="M56.9 4.78L60 4.78L57.77 7.88L54.42 7.88Z" fill="#B99FF6"/><path d="M60 4.78L63.1 4.78L62.23 7.88Z" fill="#8B68E0"/><path d="M60 4.78L57.77 7.88L62.23 7.88Z" fill="#F6F4F9"/><path d="M63.1 4.78L65.58 7.88L62.23 7.88Z" fill="#6E48CF"/><path d="M54.42 7.88L57.77 7.88L60 14.7Z" fill="#8B68E0"/><path d="M57.77 7.88L62.23 7.88L60 14.7Z" fill="#B99FF6"/><path d="M62.23 7.88L65.58 7.88L60 14.7Z" fill="#4A2C9E"/><path d="M56.9 4.78L63.1 4.78L65.58 7.88L60 14.7L54.42 7.88Z" fill="none" stroke="#1B1430" stroke-width="1.2" stroke-linejoin="round"/>',
    "m-orbita": '<circle cx="60" cy="60" r="46" fill="none" stroke="#1B1430" stroke-width="4.6"/><circle cx="60" cy="60" r="46" fill="none" stroke="#F6F4F9" stroke-width="2.6"/><ellipse cx="60" cy="60" rx="61" ry="49.5" transform="rotate(38 60 60)" fill="none" stroke="#1B1430" stroke-width="3.6"/><ellipse cx="60" cy="60" rx="61" ry="49.5" transform="rotate(38 60 60)" fill="none" stroke="#B99FF6" stroke-width="1.6"/><ellipse cx="60" cy="60" rx="61" ry="49.5" transform="rotate(-38 60 60)" fill="none" stroke="#1B1430" stroke-width="3.6"/><ellipse cx="60" cy="60" rx="61" ry="49.5" transform="rotate(-38 60 60)" fill="none" stroke="#EDB64B" stroke-width="1.6"/><path d="M93.36 20.78A10.6 3.6 -19 0 1 113.36 13.98" fill="none" stroke="#1B1430" stroke-width="3.4"/><path d="M93.36 20.78A10.6 3.6 -19 0 1 113.36 13.98" fill="none" stroke="#FFE19A" stroke-width="1.6"/><circle cx="103.36" cy="17.38" r="6.2" fill="#6E48CF"/><path d="M107.34 12.63A6.2 6.2 0 0 1 99.37 22.13A9.3 9.3 0 0 0 107.34 12.63Z" fill="#4A2C9E"/><circle cx="103.36" cy="17.38" r="6.2" fill="none" stroke="#1B1430" stroke-width="1.1"/><path d="M93.36 20.78A10.6 3.6 -19 0 0 113.36 13.98" fill="none" stroke="#1B1430" stroke-width="3.4"/><path d="M93.36 20.78A10.6 3.6 -19 0 0 113.36 13.98" fill="none" stroke="#FFE19A" stroke-width="1.6"/><circle cx="8.16" cy="28.24" r="4.4" fill="#B99FF6"/><path d="M10.99 24.87A4.4 4.4 0 0 1 5.33 31.61A6.6 6.6 0 0 0 10.99 24.87Z" fill="#6E48CF"/><circle cx="8.16" cy="28.24" r="4.4" fill="none" stroke="#1B1430" stroke-width="1.1"/>',
    "m-cristal": '<path d="M60 11.62L60 1.03L80.32 21.78Z" fill="#8B68E0"/><path d="M60 1.03L98.92 20.49L80.32 21.78Z" fill="#B99FF6"/><path d="M98.92 20.49L118.97 30.52L108.38 35.81L80.32 21.78Z" fill="#6E48CF"/><path d="M60 1.03L80.32 21.78L98.92 20.49M60 11.62L60 1.03" stroke="#1B1430" stroke-width=".7" fill="none"/><path d="M108.38 35.81L118.97 30.52L108.38 56.13Z" fill="#6E48CF"/><path d="M118.97 30.52L118.97 69.43L108.38 56.13Z" fill="#8B68E0"/><path d="M118.97 69.43L118.97 89.48L108.38 84.19L108.38 56.13Z" fill="#4A2C9E"/><path d="M118.97 30.52L108.38 56.13L118.97 69.43M108.38 35.81L118.97 30.52" stroke="#1B1430" stroke-width=".7" fill="none"/><path d="M108.38 84.19L118.97 89.48L88.06 94.35Z" fill="#4A2C9E"/><path d="M118.97 89.48L80.05 108.94L88.06 94.35Z" fill="#6E48CF"/><path d="M80.05 108.94L60 118.97L60 108.38L88.06 94.35Z" fill="#39207F"/><path d="M118.97 89.48L88.06 94.35L80.05 108.94M108.38 84.19L118.97 89.48" stroke="#1B1430" stroke-width=".7" fill="none"/><path d="M60 108.38L60 118.97L39.68 98.22Z" fill="#39207F"/><path d="M60 118.97L21.08 99.51L39.68 98.22Z" fill="#6E48CF"/><path d="M21.08 99.51L1.03 89.48L11.62 84.19L39.68 98.22Z" fill="#4A2C9E"/><path d="M60 118.97L39.68 98.22L21.08 99.51M60 108.38L60 118.97" stroke="#1B1430" stroke-width=".7" fill="none"/><path d="M11.62 84.19L1.03 89.48L11.62 63.87Z" fill="#8B68E0"/><path d="M1.03 89.48L1.03 50.57L11.62 63.87Z" fill="#B99FF6"/><path d="M1.03 50.57L1.03 30.52L11.62 35.81L11.62 63.87Z" fill="#6E48CF"/><path d="M1.03 89.48L11.62 63.87L1.03 50.57M11.62 84.19L1.03 89.48" stroke="#1B1430" stroke-width=".7" fill="none"/><path d="M11.62 35.81L1.03 30.52L31.94 25.65Z" fill="#B99FF6"/><path d="M1.03 30.52L39.95 11.06L31.94 25.65Z" fill="#F6F4F9"/><path d="M39.95 11.06L60 1.03L60 11.62L31.94 25.65Z" fill="#8B68E0"/><path d="M1.03 30.52L31.94 25.65L39.95 11.06M11.62 35.81L1.03 30.52" stroke="#1B1430" stroke-width=".7" fill="none"/><path d="M60 11.62L108.38 35.81L108.38 84.19L60 108.38L11.62 84.19L11.62 35.81Z" fill="none" stroke="#1B1430" stroke-width="1.4" stroke-linejoin="round"/><path d="M60 1.03L118.97 30.52L118.97 89.48L60 118.97L1.03 89.48L1.03 30.52Z" fill="none" stroke="#1B1430" stroke-width="1.4" stroke-linejoin="round"/>',
    "m-constelacao": '<circle cx="60" cy="60" r="50.8" fill="none" stroke="#1B1430" stroke-width="14"/><circle cx="60" cy="60" r="50.8" fill="none" stroke="#372B66" stroke-width="11.8"/><path d="M104.85 36.15A50.8 50.8 0 0 1 15.15 83.85" fill="none" stroke="#2A2050" stroke-width="11.8" stroke-linecap="butt"/><path d="M66.75 11.97L87.3 14.57L100.62 32.6L111.7 50.88L107.16 71.76L99.7 94.51L76.76 106.04L56.32 112.67L34.14 101.38L15.22 87.98L11.48 66.82L9.59 43.62L26.54 22.84L43.68 9.78Z" fill="none" stroke="#B99FF6" stroke-width=".9"/><circle cx="66.75" cy="11.97" r="1.5" fill="#F6F4F9"/><path d="M87.3 9.97L88.34 13.53L91.9 14.57L88.34 15.61L87.3 19.17L86.26 15.61L82.7 14.57L86.26 13.53Z" fill="#FFE19A" stroke="#372B66" stroke-width="0.8" stroke-linejoin="round"/><circle cx="100.62" cy="32.6" r="1.5" fill="#F6F4F9"/><path d="M111.7 47.88L112.38 50.2L114.7 50.88L112.38 51.56L111.7 53.88L111.02 51.56L108.7 50.88L111.02 50.2Z" fill="#F6F4F9" stroke="#372B66" stroke-width="0.8" stroke-linejoin="round"/><circle cx="107.16" cy="71.76" r="1.5" fill="#F6F4F9"/><path d="M99.7 89.11L100.92 93.29L105.1 94.51L100.92 95.73L99.7 99.91L98.48 95.73L94.3 94.51L98.48 93.29Z" fill="#FFE19A" stroke="#372B66" stroke-width="0.8" stroke-linejoin="round"/><circle cx="76.76" cy="106.04" r="1.5" fill="#F6F4F9"/><path d="M56.32 109.67L57 111.99L59.32 112.67L57 113.35L56.32 115.67L55.64 113.35L53.32 112.67L55.64 111.99Z" fill="#F6F4F9" stroke="#372B66" stroke-width="0.8" stroke-linejoin="round"/><circle cx="34.14" cy="101.38" r="1.5" fill="#F6F4F9"/><path d="M15.22 83.58L16.22 86.98L19.62 87.98L16.22 88.98L15.22 92.38L14.23 88.98L10.82 87.98L14.23 86.98Z" fill="#FFE19A" stroke="#372B66" stroke-width="0.8" stroke-linejoin="round"/><circle cx="11.48" cy="66.82" r="1.5" fill="#F6F4F9"/><path d="M9.59 40.62L10.27 42.94L12.59 43.62L10.27 44.3L9.59 46.62L8.92 44.3L6.59 43.62L8.92 42.94Z" fill="#F6F4F9" stroke="#372B66" stroke-width="0.8" stroke-linejoin="round"/><path d="M26.54 16.64L27.95 21.44L32.74 22.84L27.95 24.25L26.54 29.04L25.14 24.25L20.34 22.84L25.14 21.44Z" fill="#FFE19A" stroke="#372B66" stroke-width="0.8" stroke-linejoin="round"/><circle cx="43.68" cy="9.78" r="1.5" fill="#F6F4F9"/>',
    "m-ouro": '<path d="M64.36 10.19Q71.85 6.55 75.4 2.53Q76.46 7.78 81.13 14.68Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M88.68 19.04Q96.99 19.63 102.07 17.93Q100.37 23.01 100.96 31.32Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M105.32 38.87Q112.22 43.54 117.47 44.6Q113.45 48.15 109.81 55.64Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M109.81 64.36Q113.45 71.85 117.47 75.4Q112.22 76.46 105.32 81.13Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M100.96 88.68Q100.37 96.99 102.07 102.07Q96.99 100.37 88.68 100.96Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M81.13 105.32Q76.46 112.22 75.4 117.47Q71.85 113.45 64.36 109.81Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M55.64 109.81Q48.15 113.45 44.6 117.47Q43.54 112.22 38.87 105.32Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M31.32 100.96Q23.01 100.37 17.93 102.07Q19.63 96.99 19.04 88.68Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M14.68 81.13Q7.78 76.46 2.53 75.4Q6.55 71.85 10.19 64.36Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M10.19 55.64Q6.55 48.15 2.53 44.6Q7.78 43.54 14.68 38.87Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M19.04 31.32Q19.63 23.01 17.93 17.93Q23.01 19.63 31.32 19.04Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M38.87 14.68Q43.54 7.78 44.6 2.53Q48.15 6.55 55.64 10.19Z" fill="#BC8126" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M50.89 10.84Q57.32 1.56 60 -7Q62.68 1.56 69.11 10.84Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M76.69 12.87Q85.86 10.05 91.25 5.87Q90.33 12.63 92.47 21.98Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M98.02 27.53Q107.37 29.67 114.13 28.75Q109.95 34.14 107.13 43.31Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M109.16 50.89Q118.44 57.32 127 60Q118.44 62.68 109.16 69.11Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M107.13 76.69Q109.95 85.86 114.13 91.25Q107.37 90.33 98.02 92.47Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M92.47 98.02Q90.33 107.37 91.25 114.13Q85.86 109.95 76.69 107.13Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M69.11 109.16Q62.68 118.44 60 127Q57.32 118.44 50.89 109.16Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M43.31 107.13Q34.14 109.95 28.75 114.13Q29.67 107.37 27.53 98.02Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M21.98 92.47Q12.63 90.33 5.87 91.25Q10.05 85.86 12.87 76.69Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M10.84 69.11Q1.56 62.68 -7 60Q1.56 57.32 10.84 50.89Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M12.87 43.31Q10.05 34.14 5.87 28.75Q12.63 29.67 21.98 27.53Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M27.53 21.98Q29.67 12.63 28.75 5.87Q34.14 10.05 43.31 12.87Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><circle cx="60" cy="60" r="48.3" fill="none" stroke="#1B1430" stroke-width="9.6"/><circle cx="60" cy="60" r="48.3" fill="none" stroke="#FFE19A" stroke-width="7.4"/><path d="M102.65 37.32A48.3 48.3 0 0 1 17.35 82.68" fill="none" stroke="#EDB64B" stroke-width="7.4" stroke-linecap="butt"/><circle cx="60" cy="60" r="48.3" fill="none" stroke="#BC8126" stroke-width="0.9"/>',
    "m-astrolabio": '<circle cx="60" cy="-2.5" r="4.6" fill="none" stroke="#1B1430" stroke-width="4.2"/><circle cx="60" cy="-2.5" r="4.6" fill="none" stroke="#EDB64B" stroke-width="2.2"/><path d="M47.4 5.44L53.68 -0.17L66.43 -1.16L72.6 5.44Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1.1" stroke-linejoin="round"/><circle cx="60" cy="60" r="45.8" fill="none" stroke="#1B1430" stroke-width="4.6"/><circle cx="60" cy="60" r="45.8" fill="none" stroke="#EDB64B" stroke-width="2.4"/><path d="M100.44 38.5A45.8 45.8 0 0 1 19.56 81.5" fill="none" stroke="#BC8126" stroke-width="2.4" stroke-linecap="butt"/><circle cx="60" cy="60" r="51" fill="none" stroke="#372B66" stroke-width="7.4"/><path d="M60 11.4L60 9M64.24 11.58L64.44 9.19M68.44 12.14L68.86 9.77M72.58 13.06L73.2 10.74M76.62 14.33L77.44 12.08M80.54 15.95L81.55 13.78M84.3 17.91L85.5 15.83M87.88 20.19L89.25 18.22M91.24 22.77L92.78 20.93M94.37 25.63L96.06 23.94M97.23 28.76L99.07 27.22M99.81 32.12L101.78 30.75M102.09 35.7L104.17 34.5M104.05 39.46L106.22 38.45M105.67 43.38L107.92 42.56M106.94 47.42L109.26 46.8M107.86 51.56L110.23 51.14M108.42 55.76L110.81 55.56M108.6 60L111 60M108.42 64.24L110.81 64.44M107.86 68.44L110.23 68.86M106.94 72.58L109.26 73.2M105.67 76.62L107.92 77.44M104.05 80.54L106.22 81.55M102.09 84.3L104.17 85.5M99.81 87.88L101.78 89.25M97.23 91.24L99.07 92.78M94.37 94.37L96.06 96.06M91.24 97.23L92.78 99.07M87.88 99.81L89.25 101.78M84.3 102.09L85.5 104.17M80.54 104.05L81.55 106.22M76.62 105.67L77.44 107.92M72.58 106.94L73.2 109.26M68.44 107.86L68.86 110.23M64.24 108.42L64.44 110.81M60 108.6L60 111M55.76 108.42L55.56 110.81M51.56 107.86L51.14 110.23M47.42 106.94L46.8 109.26M43.38 105.67L42.56 107.92M39.46 104.05L38.45 106.22M35.7 102.09L34.5 104.17M32.12 99.81L30.75 101.78M28.76 97.23L27.22 99.07M25.63 94.37L23.94 96.06M22.77 91.24L20.93 92.78M20.19 87.88L18.22 89.25M17.91 84.3L15.83 85.5M15.95 80.54L13.78 81.55M14.33 76.62L12.08 77.44M13.06 72.58L10.74 73.2M12.14 68.44L9.77 68.86M11.58 64.24L9.19 64.44M11.4 60L9 60M11.58 55.76L9.19 55.56M12.14 51.56L9.77 51.14M13.06 47.42L10.74 46.8M14.33 43.38L12.08 42.56M15.95 39.46L13.78 38.45M17.91 35.7L15.83 34.5M20.19 32.12L18.22 30.75M22.77 28.76L20.93 27.22M25.63 25.63L23.94 23.94M28.76 22.77L27.22 20.93M32.12 20.19L30.75 18.22M35.7 17.91L34.5 15.83M39.46 15.95L38.45 13.78M43.38 14.33L42.56 12.08M47.42 13.06L46.8 10.74M51.56 12.14L51.14 9.77M55.76 11.58L55.56 9.19" stroke="#FFE19A" stroke-width="0.7" fill="none"/><path d="M60 11.6L60 6.6M84.2 18.08L86.7 13.75M101.92 35.8L106.25 33.3M108.4 60L113.4 60M101.92 84.2L106.25 86.7M84.2 101.92L86.7 106.25M60 108.4L60 113.4M35.8 101.92L33.3 106.25M18.08 84.2L13.75 86.7M11.6 60L6.6 60M18.08 35.8L13.75 33.3M35.8 18.08L33.3 13.75" stroke="#FFE19A" stroke-width="1.3" fill="none"/><circle cx="60" cy="60" r="55.8" fill="none" stroke="#1B1430" stroke-width="4.6"/><circle cx="60" cy="60" r="55.8" fill="none" stroke="#EDB64B" stroke-width="2.4"/><path d="M109.27 33.8A55.8 55.8 0 0 1 10.73 86.2" fill="none" stroke="#BC8126" stroke-width="2.4" stroke-linecap="butt"/><path d="M97.31 36.68L101.26 30.02L111.31 27.94L105.03 36.06Z" fill="#F6F4F9" stroke="#1B1430" stroke-width="1.1" stroke-linejoin="round"/><path d="M22.69 83.32L18.74 89.98L8.69 92.06L14.97 83.94Z" fill="#F6F4F9" stroke="#1B1430" stroke-width="1.1" stroke-linejoin="round"/>',
    "m-noite": '<circle cx="60" cy="60" r="46" fill="none" stroke="#1B1430" stroke-width="4.6"/><circle cx="60" cy="60" r="46" fill="none" stroke="#B99FF6" stroke-width="2"/><path fill-rule="evenodd" d="M60 1a59 59 0 1 0 .01 0ZM65 6.6a50.4 50.4 0 1 1 -.01 0Z" fill="#F6F4F9" stroke="#1B1430" stroke-width="1.3"/><circle cx="24.2" cy="99.76" r="3" fill="#C4BFD2"/><circle cx="12.68" cy="81.07" r="1.6" fill="#C4BFD2"/><circle cx="37.83" cy="109.79" r="1.5" fill="#C4BFD2"/><circle cx="5.54" cy="67.65" r="2.1" fill="#C4BFD2"/><circle cx="50.8" cy="112.19" r="1.8" fill="#C4BFD2"/><path d="M94.71 12.23L96.07 17.28L101.11 18.63L96.07 19.99L94.71 25.03L93.35 19.99L88.31 18.63L93.35 17.28Z" fill="#FFE19A" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M112.31 39.4L113.07 42.24L115.91 43L113.07 43.77L112.31 46.6L111.54 43.77L108.71 43L111.54 42.24Z" fill="#F6F4F9" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M73.18 3.92L73.86 6.44L76.38 7.12L73.86 7.8L73.18 10.32L72.51 7.8L69.98 7.12L72.51 6.44Z" fill="#F6F4F9" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/>',
    "m-engrenagem": '<path fill-rule="evenodd" d="M55.34 5.2L56.77 -0.41L63.23 -0.41L64.66 5.2L72.5 6.44L75.6 1.55L81.74 3.54L81.37 9.32L88.44 12.93L92.9 9.23L98.12 13.02L95.98 18.4L101.6 24.02L106.98 21.88L110.77 27.1L107.07 31.56L110.68 38.63L116.46 38.26L118.45 44.4L113.56 47.5L114.8 55.34L120.41 56.77L120.41 63.23L114.8 64.66L113.56 72.5L118.45 75.6L116.46 81.74L110.68 81.37L107.07 88.44L110.77 92.9L106.98 98.12L101.6 95.98L95.98 101.6L98.12 106.98L92.9 110.77L88.44 107.07L81.37 110.68L81.74 116.46L75.6 118.45L72.5 113.56L64.66 114.8L63.23 120.41L56.77 120.41L55.34 114.8L47.5 113.56L44.4 118.45L38.26 116.46L38.63 110.68L31.56 107.07L27.1 110.77L21.88 106.98L24.02 101.6L18.4 95.98L13.02 98.12L9.23 92.9L12.93 88.44L9.32 81.37L3.54 81.74L1.55 75.6L6.44 72.5L5.2 64.66L-0.41 63.23L-0.41 56.77L5.2 55.34L6.44 47.5L1.55 44.4L3.54 38.26L9.32 38.63L12.93 31.56L9.23 27.1L13.02 21.88L18.4 24.02L24.02 18.4L21.88 13.02L27.1 9.23L31.56 12.93L38.63 9.32L38.26 3.54L44.4 1.55L47.5 6.44ZM104 60a44 44 0 1 0 -88 0a44 44 0 1 0 88 0Z" fill="#EDB64B" stroke="#1B1430" stroke-width="1.2" stroke-linejoin="round"/><path d="M104.85 36.15A50.8 50.8 0 0 1 15.15 83.85" fill="none" stroke="#BC8126" stroke-width="5.6" stroke-linecap="butt"/><circle cx="60" cy="60" r="47" fill="none" stroke="#1B1430" stroke-width="0.9"/><circle cx="60" cy="60" r="54.2" fill="none" stroke="#1B1430" stroke-width="0.7"/><circle cx="85.4" cy="16.01" r="1.9" fill="#FFE19A" stroke="#1B1430" stroke-width=".9"/><circle cx="110.8" cy="60" r="1.9" fill="#FFE19A" stroke="#1B1430" stroke-width=".9"/><circle cx="85.4" cy="103.99" r="1.9" fill="#FFE19A" stroke="#1B1430" stroke-width=".9"/><circle cx="34.6" cy="103.99" r="1.9" fill="#FFE19A" stroke="#1B1430" stroke-width=".9"/><circle cx="9.2" cy="60" r="1.9" fill="#FFE19A" stroke="#1B1430" stroke-width=".9"/><circle cx="34.6" cy="16.01" r="1.9" fill="#FFE19A" stroke="#1B1430" stroke-width=".9"/><path fill-rule="evenodd" d="M100.69 88.55L101.22 84.94L103.81 85.21L103.57 88.86L105.84 89.87L108.39 87.25L110.33 88.99L108 91.81L109.23 93.95L112.84 93.34L113.38 95.89L109.84 96.79L109.58 99.26L112.86 100.88L111.8 103.26L108.4 101.91L106.74 103.75L108.44 106.99L106.18 108.29L104.23 105.2L101.8 105.72L101.27 109.34L98.68 109.06L98.91 105.42L96.65 104.41L94.09 107.02L92.16 105.28L94.49 102.46L93.26 100.32L89.65 100.93L89.11 98.39L92.65 97.48L92.91 95.02L89.63 93.39L90.69 91.01L94.09 92.36L95.75 90.52L94.05 87.28L96.31 85.98L98.26 89.07ZM105.24 97.14a4 4 0 1 0 -8 0a4 4 0 1 0 8 0Z" fill="#6E48CF" stroke="#1B1430" stroke-width="1.2" stroke-linejoin="round"/><path fill-rule="evenodd" d="M5.51 32.99L5.57 30.13L7.81 30.13L7.87 32.99L9.72 33.76L11.78 31.78L13.36 33.36L11.39 35.42L12.16 37.28L15.01 37.34L15.01 39.58L12.16 39.64L11.39 41.5L13.36 43.56L11.78 45.14L9.72 43.16L7.87 43.93L7.81 46.79L5.57 46.79L5.51 43.93L3.65 43.16L1.59 45.14L0.01 43.56L1.98 41.5L1.21 39.64L-1.64 39.58L-1.64 37.34L1.21 37.28L1.98 35.42L0.01 33.36L1.59 31.78L3.65 33.76ZM9.29 38.46a2.6 2.6 0 1 0 -5.2 0a2.6 2.6 0 1 0 5.2 0Z" fill="#B99FF6" stroke="#1B1430" stroke-width="1.2" stroke-linejoin="round"/>',
    "m-cometa": '<circle cx="60" cy="60" r="46" fill="none" stroke="#1B1430" stroke-width="4.2"/><circle cx="60" cy="60" r="46" fill="none" stroke="#4A2C9E" stroke-width="2"/><path d="M111.47 61.8L110.85 68.78L109.3 75.64L106.84 82.24L103.51 88.47L99.35 94.21L94.44 99.34L88.87 103.78L82.73 107.44L76.13 110.23L69.19 112.12L62.04 113.05L54.8 113L47.62 111.97L40.62 109.97L33.93 107.02L27.69 103.19L22 98.53L16.98 93.13L12.73 87.07L9.33 80.47L6.84 73.45L5.32 66.13L4.81 58.65L5.32 51.14L6.85 43.75L9.38 36.61L12.86 29.85L17.24 23.61L22.45 18L28.39 13.14L34.96 9.11L42.03 5.99L49.49 3.86L57.2 2.76L65.01 2.72L72.78 3.73L80.37 5.8L87.63 8.89L94.43 12.95L100.64 17.92L91.88 26.98L87.2 22.83L81.98 19.34L76.32 16.59L70.31 14.62L64.07 13.48L57.71 13.2L51.35 13.79L45.11 15.24L39.11 17.54L33.45 20.64L28.25 24.49L23.61 29.03L19.62 34.17L16.35 39.83L13.87 45.9L12.23 52.26L11.48 58.81L11.62 65.43L12.66 71.98L14.59 78.35L17.37 84.41L20.97 90.06L25.31 95.18L30.32 99.67L35.91 103.46L41.98 106.45L48.42 108.6L55.11 109.86L61.93 110.19L68.75 109.6L75.44 108.08L81.87 105.65L87.93 102.36L93.51 98.27L98.48 93.45L102.76 87.98L106.26 81.97L108.92 75.52L110.67 68.75L111.47 61.8Z" fill="#6E48CF" stroke="#1B1430" stroke-width="1.2" stroke-linejoin="round"/><path d="M77.92 109.24L72.6 110.92L67.13 112.05L61.56 112.59L55.96 112.54L50.38 111.9L44.89 110.67L39.56 108.86L34.44 106.5L29.59 103.6L25.06 100.19L20.92 96.32L17.2 92.02L13.95 87.34L11.21 82.34L9.02 77.06L7.39 71.57L6.36 65.92L5.92 60.19L6.1 54.43L6.89 48.71L8.29 43.1L10.28 37.65L12.84 32.44L15.94 27.52L19.56 22.95L23.65 18.77L28.18 15.05L33.08 11.83L38.3 9.13L43.8 7L49.5 5.47L55.34 4.55L61.27 4.25L67.2 4.58L73.07 5.55L78.83 7.13L84.39 9.32L89.7 12.1L94.69 15.43L99.32 19.29L94.07 24.72L90.18 21.23L85.94 18.16L81.39 15.55L76.58 13.44L71.56 11.85L66.39 10.8L61.13 10.31L55.83 10.37L50.57 11.01L45.39 12.2L40.35 13.94L35.52 16.21L30.96 18.98L26.7 22.23L22.81 25.92L19.33 30.01L16.29 34.46L13.75 39.21L11.72 44.22L10.23 49.42L9.3 54.76L8.94 60.18L9.16 65.61L9.97 71L11.34 76.28L13.27 81.39L15.74 86.28L18.72 90.88L22.17 95.15L26.07 99.03L30.37 102.48L35.01 105.46L39.95 107.92L45.14 109.85L50.51 111.22L56 112.01L61.55 112.21L67.1 111.81L72.58 110.82L77.92 109.24Z" fill="#B99FF6"/><path d="M14.1 86.5L12.3 83.16L10.74 79.7L9.43 76.14L8.37 72.49L7.57 68.77L7.04 65.01L6.78 61.21L6.8 57.4L7.08 53.6L7.63 49.82L8.46 46.09L9.55 42.43L10.89 38.85L12.49 35.38L14.34 32.02L16.42 28.8L18.73 25.74L21.26 22.85L23.98 20.14L26.9 17.63L29.99 15.34L33.24 13.27L36.63 11.43L40.14 9.84L43.76 8.51L47.48 7.44L51.26 6.63L55.09 6.09L58.96 5.84L62.84 5.85L66.71 6.15L70.55 6.72L74.34 7.56L78.07 8.68L81.72 10.06L85.25 11.7L88.67 13.58L91.94 15.71L95.06 18.07L98 20.65L95.87 22.85L93.15 20.35L90.25 18.05L87.2 15.96L84 14.1L80.67 12.47L77.23 11.07L73.7 9.93L70.09 9.04L66.43 8.41L62.72 8.05L59 7.95L55.28 8.12L51.57 8.55L47.91 9.25L44.3 10.21L40.77 11.42L37.33 12.89L34 14.6L30.8 16.55L27.75 18.72L24.85 21.1L22.14 23.69L19.61 26.47L17.29 29.42L15.19 32.54L13.31 35.8L11.67 39.18L10.27 42.68L9.13 46.27L8.24 49.94L7.63 53.66L7.28 57.42L7.2 61.2L7.39 64.97L7.85 68.73L8.58 72.44L9.57 76.09L10.83 79.67L12.34 83.14L14.1 86.5Z" fill="#F6F4F9"/><circle cx="97.9" cy="25.87" r="8.6" fill="#FFE19A"/><path d="M103.43 19.29A8.6 8.6 0 0 1 92.37 32.46A12.9 12.9 0 0 0 103.43 19.29Z" fill="#EDB64B"/><circle cx="97.9" cy="25.87" r="8.6" fill="none" stroke="#1B1430" stroke-width="1.1"/><path d="M112.48 49.22L113.21 51.9L115.88 52.62L113.21 53.35L112.48 56.02L111.76 53.35L109.08 52.62L111.76 51.9Z" fill="#FFE19A" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M114.34 71.35L114.83 73.05L116.54 73.55L114.83 74.05L114.34 75.75L113.84 74.05L112.14 73.55L113.84 73.05Z" fill="#F6F4F9" stroke="#1B1430" stroke-width="0.8" stroke-linejoin="round"/>',
    "m-louro": '<circle cx="60" cy="60" r="46" fill="none" stroke="#1B1430" stroke-width="4.6"/><circle cx="60" cy="60" r="46" fill="none" stroke="#EDB64B" stroke-width="2.4"/><path d="M72.29 105.88Q84.68 105.23 87.47 117.32L72.29 105.88Z" fill="#8B68E0"/><path d="M72.29 105.88Q75.08 117.97 87.47 117.32L72.29 105.88Z" fill="#6E48CF"/><path d="M72.29 105.88Q84.68 105.23 87.47 117.32Q75.08 117.97 72.29 105.88Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M79.15 105.1Q85.46 98.78 92.77 103.91L79.15 105.1Z" fill="#B99FF6"/><path d="M79.15 105.1Q86.46 110.23 92.77 103.91L79.15 105.1Z" fill="#8B68E0"/><path d="M79.15 105.1Q85.46 98.78 92.77 103.91Q86.46 110.23 79.15 105.1Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M86.29 99.56Q97.24 95.22 103.41 105.26L86.29 99.56Z" fill="#6E48CF"/><path d="M86.29 99.56Q92.46 109.61 103.41 105.26L86.29 99.56Z" fill="#4A2C9E"/><path d="M86.29 99.56Q97.24 95.22 103.41 105.26Q92.46 109.61 86.29 99.56Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M92.53 96.64Q96.3 89.04 104.44 91.44L92.53 96.64Z" fill="#B99FF6"/><path d="M92.53 96.64Q100.67 99.04 104.44 91.44L92.53 96.64Z" fill="#8B68E0"/><path d="M92.53 96.64Q96.3 89.04 104.44 91.44Q100.67 99.04 92.53 96.64Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M97.53 89.11Q106.06 81.9 114.63 89.05L97.53 89.11Z" fill="#8B68E0"/><path d="M97.53 89.11Q106.11 96.27 114.63 89.05L97.53 89.11Z" fill="#6E48CF"/><path d="M97.53 89.11Q106.06 81.9 114.63 89.05Q106.11 96.27 97.53 89.11Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M102.52 84.35Q103.61 76.39 111.64 76.08L102.52 84.35Z" fill="#B99FF6"/><path d="M102.52 84.35Q110.55 84.05 111.64 76.08L102.52 84.35Z" fill="#8B68E0"/><path d="M102.52 84.35Q103.61 76.39 111.64 76.08Q110.55 84.05 102.52 84.35Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M104.86 75.62Q110.32 66.6 120.15 70.42L104.86 75.62Z" fill="#6E48CF"/><path d="M104.86 75.62Q114.69 79.44 120.15 70.42L104.86 75.62Z" fill="#4A2C9E"/><path d="M104.86 75.62Q110.32 66.6 120.15 70.42Q114.69 79.44 104.86 75.62Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M108.07 69.52Q106.64 62.06 113.74 59.37L108.07 69.52Z" fill="#B99FF6"/><path d="M108.07 69.52Q115.17 66.82 113.74 59.37L108.07 69.52Z" fill="#8B68E0"/><path d="M108.07 69.52Q106.64 62.06 113.74 59.37Q115.17 66.82 108.07 69.52Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M107.5 60.5Q109.66 50.81 119.57 51.27L107.5 60.5Z" fill="#8B68E0"/><path d="M107.5 60.5Q117.41 60.95 119.57 51.27L107.5 60.5Z" fill="#6E48CF"/><path d="M107.5 60.5Q109.66 50.81 119.57 51.27Q117.41 60.95 107.5 60.5Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M108.59 53.69Q105.08 47.46 110.61 42.93L108.59 53.69Z" fill="#B99FF6"/><path d="M108.59 53.69Q114.12 49.16 110.61 42.93L108.59 53.69Z" fill="#8B68E0"/><path d="M108.59 53.69Q105.08 47.46 110.61 42.93Q114.12 49.16 108.59 53.69Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M105.18 45.32Q104.2 36.07 113.14 33.51L105.18 45.32Z" fill="#6E48CF"/><path d="M105.18 45.32Q114.12 42.76 113.14 33.51L105.18 45.32Z" fill="#4A2C9E"/><path d="M105.18 45.32Q104.2 36.07 113.14 33.51Q114.12 42.76 105.18 45.32Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M104.04 38.52Q99.06 34.04 102.61 28.36L104.04 38.52Z" fill="#B99FF6"/><path d="M104.04 38.52Q107.59 32.84 102.61 28.36L104.04 38.52Z" fill="#8B68E0"/><path d="M104.04 38.52Q99.06 34.04 102.61 28.36Q107.59 32.84 104.04 38.52Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M98.13 31.68Q94.51 23.78 101.67 18.86L98.13 31.68Z" fill="#8B68E0"/><path d="M98.13 31.68Q105.29 26.75 101.67 18.86L98.13 31.68Z" fill="#6E48CF"/><path d="M98.13 31.68Q94.51 23.78 101.67 18.86Q105.29 26.75 98.13 31.68Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M94.89 25.59Q89.15 23.11 90.6 17.03L94.89 25.59Z" fill="#B99FF6"/><path d="M94.89 25.59Q96.34 19.51 90.6 17.03L94.89 25.59Z" fill="#8B68E0"/><path d="M94.89 25.59Q89.15 23.11 90.6 17.03Q96.34 19.51 94.89 25.59Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M87.11 21Q81.59 15.12 86.42 8.66L87.11 21Z" fill="#6E48CF"/><path d="M87.11 21Q91.94 14.54 86.42 8.66L87.11 21Z" fill="#4A2C9E"/><path d="M87.11 21Q81.59 15.12 86.42 8.66Q91.94 14.54 87.11 21Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M82.09 16.26Q76.31 15.78 75.78 10L82.09 16.26Z" fill="#B99FF6"/><path d="M82.09 16.26Q81.57 10.48 75.78 10L82.09 16.26Z" fill="#8B68E0"/><path d="M82.09 16.26Q76.31 15.78 75.78 10Q81.57 10.48 82.09 16.26Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M47.71 105.88Q44.92 117.97 32.53 117.32L47.71 105.88Z" fill="#8B68E0"/><path d="M47.71 105.88Q35.32 105.23 32.53 117.32L47.71 105.88Z" fill="#6E48CF"/><path d="M47.71 105.88Q44.92 117.97 32.53 117.32Q35.32 105.23 47.71 105.88Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M40.85 105.1Q33.54 110.23 27.23 103.91L40.85 105.1Z" fill="#B99FF6"/><path d="M40.85 105.1Q34.54 98.78 27.23 103.91L40.85 105.1Z" fill="#8B68E0"/><path d="M40.85 105.1Q33.54 110.23 27.23 103.91Q34.54 98.78 40.85 105.1Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M33.71 99.56Q27.54 109.61 16.59 105.26L33.71 99.56Z" fill="#6E48CF"/><path d="M33.71 99.56Q22.76 95.22 16.59 105.26L33.71 99.56Z" fill="#4A2C9E"/><path d="M33.71 99.56Q27.54 109.61 16.59 105.26Q22.76 95.22 33.71 99.56Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M27.47 96.64Q19.33 99.04 15.56 91.44L27.47 96.64Z" fill="#B99FF6"/><path d="M27.47 96.64Q23.7 89.04 15.56 91.44L27.47 96.64Z" fill="#8B68E0"/><path d="M27.47 96.64Q19.33 99.04 15.56 91.44Q23.7 89.04 27.47 96.64Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M22.47 89.11Q13.89 96.27 5.37 89.05L22.47 89.11Z" fill="#8B68E0"/><path d="M22.47 89.11Q13.94 81.9 5.37 89.05L22.47 89.11Z" fill="#6E48CF"/><path d="M22.47 89.11Q13.89 96.27 5.37 89.05Q13.94 81.9 22.47 89.11Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M17.48 84.35Q9.45 84.05 8.36 76.08L17.48 84.35Z" fill="#B99FF6"/><path d="M17.48 84.35Q16.39 76.39 8.36 76.08L17.48 84.35Z" fill="#8B68E0"/><path d="M17.48 84.35Q9.45 84.05 8.36 76.08Q16.39 76.39 17.48 84.35Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M15.14 75.62Q5.31 79.44 -0.15 70.42L15.14 75.62Z" fill="#6E48CF"/><path d="M15.14 75.62Q9.68 66.6 -0.15 70.42L15.14 75.62Z" fill="#4A2C9E"/><path d="M15.14 75.62Q5.31 79.44 -0.15 70.42Q9.68 66.6 15.14 75.62Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M11.93 69.52Q4.83 66.82 6.26 59.37L11.93 69.52Z" fill="#B99FF6"/><path d="M11.93 69.52Q13.36 62.06 6.26 59.37L11.93 69.52Z" fill="#8B68E0"/><path d="M11.93 69.52Q4.83 66.82 6.26 59.37Q13.36 62.06 11.93 69.52Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M12.5 60.5Q2.59 60.95 0.43 51.27L12.5 60.5Z" fill="#8B68E0"/><path d="M12.5 60.5Q10.34 50.81 0.43 51.27L12.5 60.5Z" fill="#6E48CF"/><path d="M12.5 60.5Q2.59 60.95 0.43 51.27Q10.34 50.81 12.5 60.5Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M11.41 53.69Q5.88 49.16 9.39 42.93L11.41 53.69Z" fill="#B99FF6"/><path d="M11.41 53.69Q14.92 47.46 9.39 42.93L11.41 53.69Z" fill="#8B68E0"/><path d="M11.41 53.69Q5.88 49.16 9.39 42.93Q14.92 47.46 11.41 53.69Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M14.82 45.32Q5.88 42.76 6.86 33.51L14.82 45.32Z" fill="#6E48CF"/><path d="M14.82 45.32Q15.8 36.07 6.86 33.51L14.82 45.32Z" fill="#4A2C9E"/><path d="M14.82 45.32Q5.88 42.76 6.86 33.51Q15.8 36.07 14.82 45.32Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M15.96 38.52Q12.41 32.84 17.39 28.36L15.96 38.52Z" fill="#B99FF6"/><path d="M15.96 38.52Q20.94 34.04 17.39 28.36L15.96 38.52Z" fill="#8B68E0"/><path d="M15.96 38.52Q12.41 32.84 17.39 28.36Q20.94 34.04 15.96 38.52Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M21.87 31.68Q14.71 26.75 18.33 18.86L21.87 31.68Z" fill="#8B68E0"/><path d="M21.87 31.68Q25.49 23.78 18.33 18.86L21.87 31.68Z" fill="#6E48CF"/><path d="M21.87 31.68Q14.71 26.75 18.33 18.86Q25.49 23.78 21.87 31.68Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M25.11 25.59Q23.66 19.51 29.4 17.03L25.11 25.59Z" fill="#B99FF6"/><path d="M25.11 25.59Q30.85 23.11 29.4 17.03L25.11 25.59Z" fill="#8B68E0"/><path d="M25.11 25.59Q23.66 19.51 29.4 17.03Q30.85 23.11 25.11 25.59Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M32.89 21Q28.06 14.54 33.58 8.66L32.89 21Z" fill="#6E48CF"/><path d="M32.89 21Q38.41 15.12 33.58 8.66L32.89 21Z" fill="#4A2C9E"/><path d="M32.89 21Q28.06 14.54 33.58 8.66Q38.41 15.12 32.89 21Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M37.91 16.26Q38.43 10.48 44.22 10L37.91 16.26Z" fill="#B99FF6"/><path d="M37.91 16.26Q43.69 15.78 44.22 10L37.91 16.26Z" fill="#8B68E0"/><path d="M37.91 16.26Q38.43 10.48 44.22 10Q43.69 15.78 37.91 16.26Z" fill="none" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><path d="M60 -0.5L61.7 5.8L68 7.5L61.7 9.2L60 15.5L58.3 9.2L52 7.5L58.3 5.8Z" fill="#FFE19A" stroke="#1B1430" stroke-width="1" stroke-linejoin="round"/><circle cx="60" cy="110.5" r="4.2" fill="#EDB64B"/><path d="M62.7 107.28A4.2 4.2 0 0 1 57.3 113.72A6.3 6.3 0 0 0 62.7 107.28Z" fill="#BC8126"/><circle cx="60" cy="110.5" r="4.2" fill="none" stroke="#1B1430" stroke-width="1.1"/>'
  };
  function av(p, mold, fundo, cls) {
    var m = '<svg class="j-av-m" viewBox="0 0 120 120" aria-hidden="true">' + (MOLD[mold] || MOLD["m-base"]) + "</svg>";
    return '<span class="j-av2' + (mold === "m-cristal" ? " hex" : "") + (cls ? " " + cls : "") + '"><span class="j-av-in" style="background-image:url(' + IMG + "fundos/" + fundo + '.webp?v=12)"><img src="' + RT(p.id) + '" alt=""></span>' + m + "</span>";
  }
  function retrato(p, cls) { return av(p, eq("mold"), eq("fundo"), cls); }
  function atualizaAv() { var p = eu(); if (!p) return; [].forEach.call(document.querySelectorAll(".jm, .jf, .jf2, .jb"), function (e) { e.remove(); }); montaTudo(); }

  function diaria() {  // 28/12 (V78): popup pequeno, uma vez por dia. Conta como visto ao abrir; o prêmio entra ao fechar, de qualquer jeito
    if (PG !== "inicio") return;
    if (!eu()) { if ((diaria.n = (diaria.n || 0) + 1) < 12) setTimeout(diaria, 800); return; }
    var j = J(), d = j.dia || {}, h = dstr(new Date()), on = new Date(); on.setDate(on.getDate() - 1);
    if (d.last === h || j.diaV === h || document.querySelector(".j-diaria, .j-sel, .j-faixa, .j-sinal, .pt-modal")) return;
    j.diaV = h; salvaJ(j);
    var seq = d.last === dstr(on) ? (d.seq % 7) + 1 : 1, p = eu(), volta = d.last && d.last !== dstr(on) && d.seq && qtd("ampulheta") > 0 ? (d.seq % 7) + 1 : 0, pago = false;
    function premio(n) { return [["foton", DIA[n - 1]]].concat(n === 7 ? [["pulsar", 1], ["ampulheta", 1]] : [["poeira", n === 3 || n === 6 ? 2 : 1]]); }
    var b = document.createElement("div"); b.className = "j-diaria jdp"; b.setAttribute("role", "dialog"); b.setAttribute("aria-modal", "true"); b.setAttribute("aria-label", "Diário de bordo");
    function pinta() {
      b.innerHTML = '<div class="jdp-c"><button type="button" class="jdp-x" data-jfecha aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' + (p ? '<span class="jdp-av"><img src="' + RT(p.id) + '" alt=""></span>' : "")
        + '<h3>Diário de bordo</h3><p>Dia ' + seq + " de 7. " + (seq === 7 ? "Semana completa!" : "Volte amanhã para seguir a sequência.") + '</p><div class="jdp-l">' + cartoes(premio(seq)) + '</div><ol class="jdp-d" aria-hidden="true">' + DIA.map(function (v, k) { return '<li class="' + (k + 1 < seq ? "ok" : k + 1 === seq ? "hj" : "") + '"></li>'; }).join("") + "</ol>"
        + (volta ? '<button type="button" class="jdp-a" data-jamp>Usar 1 Ampulheta e voltar ao dia ' + volta + "</button>" : "") + '<button type="button" class="jdp-b" data-jrec>Receber</button></div>';
    }
    function recebe() {
      if (pago) return; pago = true; var j2 = J(), d2 = j2.dia || {}; j2.dia = { last: h, seq: seq, tot: (d2.tot || 0) + DIA[seq - 1], pul: (d2.pul || 0) + (seq === 7 ? 1 : 0) };
      j2.inv = j2.inv || {}; premio(seq).forEach(function (x) { if (INV[x[0]]) j2.inv[x[0]] = (j2.inv[x[0]] || 0) + x[1]; }); salvaJ(j2);
    }
    function fecha() { recebe(); document.removeEventListener("keydown", tecla); window.removeEventListener("pagehide", recebe); b.classList.add("sai"); setTimeout(function () { b.remove(); atualizaAv(); }, 240); }
    function tecla(e) { if (e.key === "Escape") fecha(); }
    pinta(); document.body.appendChild(b); setTimeout(function () { b.classList.add("on"); var r = b.querySelector("[data-jrec]"); if (r) r.focus({ preventScroll: true }); }, 30);
    document.addEventListener("keydown", tecla); window.addEventListener("pagehide", recebe);
    b.addEventListener("click", function (e) {
      if (e.target.closest("[data-jamp]")) { if (volta && gasta("ampulheta", 1)) { seq = volta; volta = 0; pinta(); } return; }
      if (e.target === b || e.target.closest("[data-jrec],[data-jfecha]")) fecha();
    });
  }

  // ---------- Sinal da Estrela Negra (gacha): tela de banner, raio caindo e revelação
  function sinal() {
    var m = document.createElement("div"); m.className = "j-sinal"; var hist = [];
    function trancados() { return PERS.filter(function (p) { return !liberado(p); }); }
    function desenha() {
      var L = trancados(), pu = pulsares(), j = J(), falta = GARANTE - (j.pity || 0), dest = L.slice(0, 3);
      m.innerHTML = '<div class="js-in"><header class="js-cab"><span class="js-logo">' + IC.sinal + '</span><div><small>Estação Estrela Negra</small><b>Sinal</b></div><span class="js-saldo"><i class="j-pu"></i>' + pu + ' <em>Pulsares</em></span><span class="js-saldo"><i class="j-po"></i>' + fmt(poeira()) + ' <em>fótons</em></span><button class="j-x" data-jx aria-label="Fechar"></button></header>'
        + '<div class="js-ban"><div class="js-tx"><p class="js-k">Sinal permanente</p><h2>Sinal da<br><em>Estrela Negra</em></h2><p class="js-d">' + (L.length ? "Tripulantes que ainda não chegaram à estação respondem ao sinal. Cada sinal custa 1 Pulsar; a cada " + GARANTE + " sinais, um deles chega com certeza." : "Toda a tripulação já está na estação. Novos sinais chegam nas próximas temporadas.") + "</p>"
        + (L.length ? '<p class="js-gar"><b>' + falta + '</b> ' + (falta > 1 ? "sinais" : "sinal") + " para a garantia</p>" : "")
        + '<div class="js-mini">' + PERS.filter(function (p) { return !INICIAIS[p.id]; }).map(function (p) { var lib = liberado(p); return '<span class="js-m' + (lib ? " lib" : "") + '" title="' + (lib ? esc(p.n) : "Desconhecido") + '"><img' + (lib ? "" : ' class="sil"') + ' src="' + RT(p.id) + '" alt=""></span>'; }).join("") + "</div></div>"
        + '<div class="js-palco">' + dest.map(function (p, i) { return '<img class="js-f sil f' + i + '" src="' + FB(p.id) + '" alt="">'; }).join("") + '<i class="js-anel"></i></div></div>'
        + '<footer class="js-pe"><p class="js-como"><i class="j-pu"></i>Pulsares vêm do 7º dia do diário de bordo, de cada nível novo e de cada semana completa de missões.</p>'
        + '<button class="js-bt" data-jt="1"' + (!L.length || pu < 1 ? " disabled" : "") + '><b>Sinal ×1</b><span><i class="j-pu"></i>1</span></button>'
        + '<button class="js-bt dest" data-jt="' + GARANTE + '"' + (!L.length || pu < GARANTE ? " disabled" : "") + '><b>Sinal ×' + GARANTE + '</b><span><i class="j-pu"></i>' + GARANTE + "</span><small>garante 1 tripulante</small></button></footer></div>";
    }
    function tira(n) {
      var j = J(), res = []; if (pulsares() < n) return;
      j.pulG = (j.pulG || 0) + n; j.tp = j.tp || []; j.pity = j.pity || 0;
      for (var k = 0; k < n; k++) {
        var L = PERS.filter(function (p) { return !INICIAIS[p.id] && j.tp.indexOf(p.id) < 0 && j.p !== p.id; });
        if (L.length && (j.pity >= GARANTE - 1 || Math.random() < 0.26)) { var p = L[Math.floor(Math.random() * L.length)]; j.tp.push(p.id); j.pity = 0; res.push({ p: p }); }
        else { var v = [40, 60, 60, 80, 120][Math.floor(Math.random() * 5)]; j.gFot = (j.gFot || 0) + v; j.pity++; res.push({ f: v }); }
      }
      salvaJ(j); raio(res);
    }
    function raio(res) {
      var ouro = res.some(function (r) { return r.p; });
      var r = document.createElement("div"); r.className = "js-raio" + (ouro ? " ouro" : "");
      r.innerHTML = '<i class="js-r1"></i><i class="js-r2"></i><i class="js-r3"></i><p>' + (ouro ? "Um sinal forte respondeu…" : "O sinal ecoou pela estação…") + "</p>";
      m.appendChild(r); setTimeout(function () { r.remove(); revela(res, 0); }, 2100);
    }
    function revela(res, i) {
      if (i >= res.length) { desenha(); atualizaAv(); return; }
      var x = res[i], v = document.createElement("div"); v.className = "js-rev" + (x.p ? " ouro a-" + x.p.area : "");
      v.innerHTML = x.p ? '<div class="js-rv-fig"><i class="js-anel"></i>' + figuraViva(x.p, "", "p-acao") + '</div><div class="js-rv-tx"><p class="js-k">Novo tripulante · ' + esc(AREA[x.p.area]) + '</p><h2>' + esc(x.p.n) + '</h2><span class="jbk-est big">' + new Array(x.p.e + 1).join("✦") + '</span><p class="js-d">' + esc(x.p.t) + '</p><blockquote>“' + esc(x.p.oi) + '”</blockquote><div class="js-ac"><button class="j-bt" data-jlev="' + x.p.id + '">Levar para a equipe</button><button class="j-bt lin" data-jseg>' + (i < res.length - 1 ? "Próximo sinal" : "Continuar") + "</button></div></div>"
        : '<div class="js-rv-f"><i class="j-po g"></i><b>+' + x.f + '</b><p>fótons recolhidos do sinal</p><button class="j-bt lin" data-jseg>' + (i < res.length - 1 ? "Próximo sinal" : "Continuar") + "</button></div>";
      m.appendChild(v); setTimeout(function () { v.classList.add("on"); }, 30); if (x.p) setTimeout(function () { vozTrip(x.p.id, "oi", null); }, 900);
      v.addEventListener("click", function (e) {
        var lv = e.target.closest("[data-jlev]");
        if (lv) { var j = J(); j.p = lv.getAttribute("data-jlev"); salvaJ(j); marcaVisto(j.p); }
        if (lv || e.target.closest("[data-jseg]")) { v.remove(); revela(res, i + 1); }
      });
    }
    desenha(); document.body.appendChild(m); document.body.classList.add("j-trava");
    m.addEventListener("click", function (e) {
      var t = e.target.closest("[data-jt],[data-jx]"); if (!t || t.disabled) return;
      if (t.hasAttribute("data-jx")) { m.remove(); document.body.classList.remove("j-trava"); atualizaAv(); return; }
      tira(+t.getAttribute("data-jt"));
    });
  }

  function loja(aba) {
    var p = eu(); if (!p) return; aba = aba || "trip";
    var m = document.createElement("div"); m.className = "j-sel j-loja"; var sel = aba === "trip" ? p.id : selDe(aba);
    var filtro = "todos";
    function daAba(i, ab) { return ab === "lem" ? !!i.lem : i.c === ab && !i.lem && !i.so; }
    function lista(ab) { return LOJA.filter(function (i) { return daAba(i, ab) && (filtro === "todos" || (filtro === "falta" ? !tem(i) : rar(i) === +filtro)); }).sort(function (a, b) { return ab === "lem" ? 0 : (a.p === 0 ? -1 : a.p || 5000 + rar(a)) - (b.p === 0 ? -1 : b.p || 5000 + rar(b)); }); }
    function selDe(ab) { if (ab === "lem") { var mine = LM["a-s-" + p.id]; return mine ? mine.id : LOJA.filter(function (i) { return i.lem; })[0].id; } if (ab !== "acc") return eq(ab); var e = eqAcc(), k = Object.keys(e).filter(function (x) { return !LM[e[x]].lem; }); return k.length ? e[k[0]] : lista("acc")[0].id; }
    function accCom(it) { var e = eqAcc(), o = {}; Object.keys(e).forEach(function (k) { o[k] = e[k]; }); o[it.s] = it.id; return o; }
    function cartao(i) {
      var lv = nivel(D.luz);
      if (i.c === "tit") return item(TIMG[i.id] || "t-nivel", { r: i.ex ? 5 : i.p ? 4 : 3, st: 0, cls: "jl-ji" }) + '<span class="jl-tit">' + esc(i.id === "t-nivel" ? titulo(lv) : i.n) + "</span>";
      if (i.c === "acc") return '<span class="jl-pose jl-obj"><img src="' + IMG + "acess/" + i.id.slice(2) + '.webp" alt="" loading="lazy"></span>';
      if (i.c === "roupa" || i.c === "fundo") return '<span class="jl-pose" style="background-image:url(' + IMG + "fundos/" + (i.c === "fundo" ? i.id : eq("fundo")) + '.webp?v=12)"><img src="' + figura(p, "p-base", i.c === "roupa" ? i.id : null) + '" alt="" loading="lazy"></span>';
      return av(p, i.c === "mold" ? i.id : eq("mold"), i.c === "fundo" ? i.id : eq("fundo"));
    }
    var abas = [["trip", "Tripulante"], ["col", "Coleções"], ["roupa", "Roupas"], ["acc", "Acessórios"], ["lem", "Lembranças"], ["mold", "Molduras"], ["fundo", "Cenários"], ["tit", "Títulos"]].filter(function (a) { return !OCULTA[a[0]]; });
    function navAbas() { return '<nav class="j-fil">' + abas.map(function (a) { return '<button data-jab="' + a[0] + '" class="' + (a[0] === aba ? "on" : "") + '">' + a[1] + "</button>"; }).join("") + "</nav>"; }
    function cab(po) { return '<header class="j-cab"><span class="j-logo"></span><div><small>Estação Estrela Negra</small><b>Loja e avatar</b></div><span class="j-idx jl-saldo"><i class="j-po"></i>' + fmt(po) + ' <em>fótons</em></span><button class="j-x" data-jx aria-label="Fechar"></button></header>'; }
    function desenhaTrip() {
      var q = PM[sel] || p, atual = eu(), lv = nivel(D.luz);
      m.innerHTML = '<div class="j-sel-in jl-in">' + cab(poeira()) + navAbas()
        + '<div class="jbk-grade jl-trip">' + PERS.map(function (x) { return cardB(x, x.id === sel, "data-jtp"); }).join("") + "</div>"
        + '<aside class="j-pan jl-pan"><p class="jf-tag">Trocar de tripulante</p><div class="jl-fig" style="background-image:url(' + IMG + "fundos/" + eq("fundo") + '.webp?v=12)"><img' + (liberado(q) ? "" : ' class="sil"') + ' src="' + FB(q.id) + '" alt=""></div><h3>' + (liberado(q) ? esc(q.n) : "Sinal desconhecido") + '</h3><p class="j-t">' + esc(AREA[q.area]) + " · Caminho do " + esc(q.cam) + '</p><p class="j-d">' + esc(q.h) + "</p>"
        + (!liberado(q) ? '<button class="j-bt" data-jsinal>Resgatar no Sinal</button>' : q.id === atual.id ? '<button class="j-bt" disabled>Já está na sua equipe</button>' : '<button class="j-bt" data-jtroc="' + q.id + '">Levar ' + esc(q.n) + " para a equipe</button>")
        + '<p class="j-prox">Trocar é grátis e não perde nada: nível, fótons, molduras e cenários continuam seus.</p></aside></div>';
    }
    function botIt(i) {
      var ok = tem(i), u = usando(i), of = !ok && i.p && oferta() === i.id;
      return '<button class="jl-it r' + rar(i) + " " + (i.id === sel ? "on " : "") + (ok ? "" : "lock") + (i.ex ? " ex" : "") + (of ? " of" : "") + (lj().alvo === i.id && !ok ? " alvo" : "") + '" data-jit="' + i.id + '">' + cartao(i)
        + '<i class="jl-rar">' + RAR[rar(i)] + "</i><b>" + esc(i.n) + "</b><small>" + (i.c === "acc" && !i.lem ? '<em class="jl-slot">' + SLOT[i.s] + "</em>" : "") + (u ? "Em uso" : ok ? "Liberado" : i.req ? reqTxt(i) : (of ? "<s>" + i.p + "</s> " : "") + '<i class="j-po"></i>' + preco(i)) + "</small></button>";
    }
    function desenhaCol() {
      var j = lj(), pg = j.col || {}, feitas = 0, pend = 0;
      var h = COL.map(function (c) {
        var n = colN(c), T = c.it.length, ok = n === T, got = !!pg[c.id]; if (ok) feitas++; if (ok && !got) pend++;
        return '<section class="jl-col' + (ok ? " ok" : "") + '"><header><div><h4>' + esc(c.n) + "</h4><p>" + esc(c.d) + '</p></div><div class="jl-col-r"><span class="j-bar"><i style="width:' + Math.round(100 * n / T) + '%"></i></span><small>' + n + " de " + T + " peças</small></div>"
          + (got ? '<span class="jmi-b feito">Recebido</span>' : ok ? '<button class="jmi-b" data-jcol="' + c.id + '">Receber</button>' : '<span class="jl-col-p"><i class="j-po"></i>' + c.r + " + título</span>") + '</header><div class="jl-grade">'
          + c.it.map(function (id) { return botIt(LM[id]); }).join("") + "</div></section>";
      }).join("");
      m.innerHTML = '<div class="j-sel-in jl-in">' + cab(poeira()) + navAbas() + '<div class="jl-cols">' + h + "</div>"
        + '<aside class="j-pan jl-pan"><p class="jf-tag">Coleções</p><div class="jl-fig" style="background-image:url(' + IMG + "fundos/" + eq("fundo") + '.webp?v=12)"><img src="' + figura(p, "p-base") + '" alt=""></div><h3>' + feitas + " de " + COL.length + ' completas</h3><p class="j-d">Cada coleção junta peças de um mesmo tema: cenário, acessórios, moldura e título. Quem fecha o conjunto recebe fótons e um título exclusivo, que não se compra.</p>'
        + (pend ? '<p class="j-prox"><b>' + pend + (pend === 1 ? " coleção pronta" : " coleções prontas") + "</b> para receber.</p>" : '<p class="j-prox">Toque numa peça para ver como ela fica e comprar.</p>') + "</aside></div>";
    }
    function desenha() {
      if (aba === "trip") return desenhaTrip();
      if (aba === "col") return desenhaCol();
      var it = LM[sel], lv = nivel(D.luz), po = poeira(), usa = usando(it);
      var prev = it.c === "acc" ? '<div class="jl-fig jl-acc" style="background-image:url(' + IMG + "fundos/" + eq("fundo") + '.webp?v=12)">' + figAcc(p, null, accCom(it)) + "</div>" : it.c === "roupa" || it.c === "fundo" ? '<div class="jl-fig" style="background-image:url(' + IMG + "fundos/" + (it.c === "fundo" ? it.id : eq("fundo")) + '.webp?v=12)"><img src="' + figura(p, "p-base", it.c === "roupa" ? it.id : null) + '" alt=""></div>'
        : '<div class="jl-prev">' + av(p, it.c === "mold" ? it.id : eq("mold"), it.c === "fundo" ? it.id : eq("fundo"), "g") + "</div>";
      m.innerHTML = '<div class="j-sel-in jl-in">' + cab(po) + navAbas()
        + '<div class="jl-lista"><div class="jl-filtro">' + [["todos", "Tudo"], ["3", "Comum"], ["4", "Raro"], ["5", "Épico"], ["falta", "Só o que falta"]].map(function (f) { return '<button data-jfi="' + f[0] + '" class="' + (f[0] === filtro ? "on" : "") + (+f[0] ? " r" + f[0] : "") + '">' + f[1] + "</button>"; }).join("") + "</div>"
        + (aba === "lem" ? '<p class="jl-nota">Cada lembrança é o objeto de um tripulante. Não se compra: você ganha ao acertar ' + VIN_N + " exercícios com aquele tripulante na equipe. Depois de ganhar, qualquer tripulante pode usar.</p>" : "")
        + '<div class="jl-grade' + (aba === "roupa" || aba === "fundo" || aba === "acc" || aba === "lem" ? " poses" : "") + '">' + (lista(aba).map(botIt).join("") || '<p class="jl-vazio">Nada aqui com esse filtro.</p>') + "</div></div>"
        + '<aside class="j-pan jl-pan"><p class="jf-tag">' + (it.lem ? "Lembrança de " + esc(PM[it.lem].n) : it.c === "acc" ? "Acessório · " + SLOT[it.s] : it.c === "roupa" ? "Roupa do tripulante" : it.c === "fundo" ? "Cenário do tripulante" : "Seu avatar") + "</p>" + prev + "<h3>" + esc(p.n) + '</h3><p class="j-t">' + esc(it.c === "tit" ? (it.id === "t-nivel" ? titulo(lv) : it.n) : tituloEq(lv)) + "</p>"
        + '<p class="j-d"><em class="jl-rar r' + rar(it) + '">' + RAR[rar(it)] + "</em> " + esc(it.n) + (it.lem ? " · lembrança: só se ganha estudando com " + esc(PM[it.lem].n) + " na equipe." : it.ex ? " · exclusivo: não se compra, só se ganha." : it.req ? " · liberado por progresso." : it.p ? " · " + (oferta() === it.id && !tem(it) ? "oferta de hoje: " + preco(it) + " fótons (era " + it.p + ")." : it.p + " fótons.") : " · padrão.") + (it.c === "roupa" && !it.so ? " Vale para todos os tripulantes." : it.c === "acc" ? " Vale para todos os tripulantes; um acessório por encaixe." : "") + (it.d ? '<small class="jl-cr">' + esc(it.d) + "</small>" : "") + (colDe(it.id) ? '<small class="jl-cr jl-crc">Faz parte da coleção ' + esc(colDe(it.id).n) + " (" + colN(colDe(it.id)) + " de " + colDe(it.id).it.length + ").</small>" : "") + "</p>"
        + (tem(it) ? (it.c === "acc" ? '<button class="j-bt" ' + (usa ? "data-jtira>Tirar" : "data-jeq>Usar") + "</button>" : '<button class="j-bt" data-jeq' + (usa ? " disabled" : "") + ">" + (usa ? "Em uso" : "Usar") + "</button>")
          : it.lem ? '<span class="j-bar jl-vin"><i style="width:' + Math.round(100 * Math.min(vin(it.lem), VIN_N) / VIN_N) + '%"></i></span><button class="j-bt" disabled>' + reqTxt(it) + "</button>" + (it.lem !== p.id && liberado(PM[it.lem]) ? '<button class="j-bt jl-alvo" data-jtroc="' + it.lem + '">Levar ' + esc(PM[it.lem].n) + " para a equipe</button>" : it.lem === p.id ? '<p class="j-prox">' + esc(p.n) + " já está na sua equipe: é só resolver exercícios.</p>" : '<p class="j-prox">Primeiro resgate ' + esc(PM[it.lem].n) + " no Sinal.</p>")
          : it.req ? (it.req.jor || it.req.jorf ? '<a class="j-bt jl-ir" href="' + R + "jornada/" + (it.req.jor ? "#" + it.req.jor : "") + '">Jogar o Modo História</a>' : "") + '<button class="j-bt" disabled>Libera com: ' + reqTxt(it) + "</button>" + (qtd("cartao") ? '<button class="j-bt jl-cartao" data-jcart>' + mini("cartao") + "Liberar agora com 1 Cartão de acesso</button>" : '<p class="j-prox">Ou use um Cartão de acesso do inventário.</p>') : '<button class="j-bt" data-jcomp' + (po < preco(it) ? " disabled" : "") + ">" + (po < preco(it) ? "Faltam " + (preco(it) - po) + " fótons" : "Comprar por " + preco(it) + " fótons") + "</button>"
            + '<button class="j-bt jl-alvo' + (lj().alvo === it.id ? " on" : "") + '" data-jalvo>' + (lj().alvo === it.id ? "Este é o seu objetivo · tirar" : "Definir como meu objetivo") + "</button>")
        + '<p class="j-prox">Fótons se ganham estudando: conteúdos, questões, flashcards, noites seguidas e a recompensa diária.</p></aside></div>';
    }
    desenha(); document.body.appendChild(m); document.body.classList.add("j-trava");
    m.addEventListener("click", function (e) {
      var t = e.target.closest("[data-jab],[data-jit],[data-jeq],[data-jtira],[data-jcomp],[data-jcart],[data-jx],[data-jtp],[data-jtroc],[data-jcol],[data-jalvo],[data-jfi]"); if (!t || t.disabled) return;
      var j = lj();
      if (t.hasAttribute("data-jab")) { aba = t.getAttribute("data-jab"); filtro = "todos"; sel = aba === "trip" ? eu().id : selDe(aba); }
      else if (t.hasAttribute("data-jfi")) { filtro = t.getAttribute("data-jfi"); var Lf = lista(aba); if (Lf.length && Lf.indexOf(LM[sel]) < 0) sel = Lf[0].id; }
      else if (t.hasAttribute("data-jtp")) sel = t.getAttribute("data-jtp");
      else if (t.hasAttribute("data-jtroc")) { j.p = t.getAttribute("data-jtroc"); if (!j.lv) j.lv = nivel(D.luz); salvaJ(j); p = eu(); m.remove(); document.body.classList.remove("j-trava"); atualizaAv(); entrouNaEquipe(p); return; }
      else if (t.hasAttribute("data-jit")) { sel = t.getAttribute("data-jit"); if (aba === "col") { aba = LM[sel].lem ? "lem" : LM[sel].c; filtro = "todos"; } }
      else if (t.hasAttribute("data-jalvo")) { if (j.alvo === sel) delete j.alvo; else j.alvo = sel; salvaJ(j); }
      else if (t.hasAttribute("data-jcol")) { var cc = CM[t.getAttribute("data-jcol")]; j.col = j.col || {}; if (cc && !j.col[cc.id] && colN(cc) === cc.it.length) { j.col[cc.id] = 1; j.gFot = (j.gFot || 0) + cc.r; salvaJ(j); desenha(); obtidos([{ img: "foton", r: 5, q: cc.r, n: "Fótons" }, { img: "r-titulo", r: 5, n: LM[cc.t].n }], "Coleção " + cc.n + " completa", "O título exclusivo já está na aba Títulos."); return; } }
      else if (t.hasAttribute("data-jcomp")) { var it = LM[sel], pr_ = preco(it); if (poeira() >= pr_) { j.loja.tem.push(it.id); j.gasto = (j.gasto || 0) + pr_; if (j.alvo === it.id) delete j.alvo; j.loja.eq[slotK(it)] = it.id; salvaJ(j); } }
      else if (t.hasAttribute("data-jeq")) { j.loja.eq[slotK(LM[sel])] = sel; salvaJ(j); }
      else if (t.hasAttribute("data-jtira")) { delete j.loja.eq[slotK(LM[sel])]; salvaJ(j); }
      else if (t.hasAttribute("data-jcart")) { if (gasta("cartao", 1)) { j = lj(); j.loja.tem.push(sel); j.loja.eq[LM[sel].c] = sel; salvaJ(j); obtidos([{ img: TIMG[sel] || ({ mold: "r-moldura", tit: "r-titulo" })[LM[sel].c] || "r-personagem", r: 5, n: LM[sel].n }], "Item exclusivo liberado", "O Cartão de acesso abriu a porta."); } }
      else { m.remove(); document.body.classList.remove("j-trava"); atualizaAv(); return; }
      desenha();
    });
  }

  // ---------- missões: metas diárias e semanais (HSR "treino diário" + "semanais"), pagam fótons
  function stats() {
    var s = { aulas: D.aulas || 0, q: 0, ok: 0, cards: D.cards || 0, ex: 0 };
    try { var o = JSON.parse(localStorage.getItem("pt_" + (U ? U.uid : "demo")) || "{}"); for (var k in (o.resp || {})) { s.q += o.resp[k][0]; s.ok += o.resp[k][1]; } s.cards = Math.max(s.cards, Object.keys(o.cards || {}).length); s.ex = Object.keys(o.exr || {}).length; } catch (e) {}
    try { var c_ = window.PT_CLASSE && window.PT_CLASSE(); s.cl = c_ ? c_.af : 0; s.clId = c_ ? c_.id : ""; } catch (e) { s.cl = 0; s.clId = ""; }  // V42: missão semanal da classe
    if (!U && window.PT_DEMO) { s.q = Math.max(s.q, D.q || 0); s.ok = Math.max(s.ok, D.ok || 0); }
    // V57 (23/12): o Arcade conta para as missões (estrelas somadas e desafio do dia)
    s.arc = 0; try { var pa = JSON.parse(localStorage.getItem("pt_arc") || "{}"), ja = (J().arc) || {}; [pa, ja].forEach(function (o, n) { var t = 0; for (var g in o) if (g.charAt(0) !== "_") for (var f in o[g]) t += +o[g][f] || 0; s.arc = Math.max(s.arc, t); }); } catch (e) {}
    return s;
  }
  function segunda(d) { var x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dstr(x); }
  function misJ() {
    var j = J(), h = dstr(new Date()), w = segunda(new Date()), s = stats(), m = j.mis || {};
    if (m.d !== h) { m.d = h; m.b = s; m.got = []; m.bau = []; }
    if (m.w !== w) { m.w = w; m.wb = s; m.wgot = []; m.wbonus = 0; }
    if (m.b && m.b.ex == null) m.b.ex = s.ex; if (m.wb && m.wb.ex == null) m.wb.ex = s.ex;  // V34: missões de exercícios
    if (m.b && m.b.arc == null) m.b.arc = s.arc; if (m.wb && m.wb.arc == null) m.wb.arc = s.arc;  // V57: missões do Arcade
    if (m.wb && (m.wb.cl == null || m.wb.clId !== s.clId)) { m.wb.cl = s.cl; m.wb.clId = s.clId; }  // trocou de classe no meio da semana: a contagem recomeça
    m.tot = m.tot || 0; m.semOk = m.semOk || 0; j.mis = m; salvaJ(j); return j;
  }
  var MD = [
    { id: "d-login", t: "Receber a recompensa diária", meta: 1, a: 100, r: 10, f: function (s, b, j) { return j.dia && j.dia.last === dstr(new Date()) ? 1 : 0; } },
    { id: "d-aula", t: "Concluir 1 conteúdo", meta: 1, a: 200, r: 30, it: [["poeira", 1]], f: function (s, b) { return s.aulas - b.aulas; } },
    { id: "d-q", t: "Responder 10 questões", meta: 10, a: 100, r: 20, f: function (s, b) { return s.q - b.q; } },
    { id: "d-ok", t: "Acertar 6 questões", meta: 6, a: 100, r: 20, f: function (s, b) { return s.ok - b.ok; } },
    { id: "d-cards", t: "Estudar 10 flashcards", meta: 10, a: 100, r: 15, f: function (s, b) { return s.cards - b.cards; } },
    { id: "d-ex", t: "Resolver 8 exercícios", meta: 8, a: 100, r: 25, f: function (s, b) { return (s.ex || 0) - (b.ex || 0); } },
    { id: "d-arc", t: "Ganhar 3 estrelas novas no Arcade", meta: 3, a: 100, r: 20, f: function (s, b) { return (s.arc || 0) - (b.arc || 0); } },
    { id: "d-desafio", t: "Vencer o desafio do dia do Arcade", meta: 1, a: 100, r: 15, f: function () { try { var d = JSON.parse(localStorage.getItem("pt_arc_dia") || "{}"); return d.d === dstr(new Date()) && d.ok ? 1 : 0; } catch (e) { return 0; } } }
  ];
  var BAU = [[100, 10], [200, 15], [300, 20], [400, 25], [500, 60]];
  var MW = [
    { id: "w-aulas", t: "Concluir 5 conteúdos", meta: 5, r: 80, it: [["frag", 1]], f: function (s, b) { return s.aulas - b.aulas; } },
    { id: "w-q", t: "Responder 50 questões", meta: 50, r: 60, it: [["frag", 1]], f: function (s, b) { return s.q - b.q; } },
    { id: "w-prec", t: "Acertar 70% em pelo menos 30 questões", meta: 30, r: 80, f: function (s, b) { var q = s.q - b.q, ok = s.ok - b.ok; return q && ok / q >= 0.7 ? q : Math.min(q, 29); } },
    { id: "w-noites", t: "Estudar em 3 dias diferentes", meta: 3, r: 60, it: [["ampulheta", 1]], f: function (s, b, j, m) { return (D.dias || []).filter(function (d) { return d >= m.w; }).length; } },
    { id: "w-cards", t: "Estudar 40 flashcards", meta: 40, r: 50, f: function (s, b) { return s.cards - b.cards; } },
    { id: "w-ex", t: "Resolver 40 exercícios", meta: 40, r: 70, it: [["poeira", 1]], f: function (s, b) { return (s.ex || 0) - (b.ex || 0); } },
    { id: "w-arc", t: "Ganhar 15 estrelas novas no Arcade", meta: 15, r: 70, it: [["poeira", 1]], f: function (s, b) { return (s.arc || 0) - (b.arc || 0); } },
    { id: "w-aula-classe", get t() { var c = null; try { c = window.PT_CLASSE && window.PT_CLASSE(); } catch (e) {} return c ? "Avançar 3 conteúdos na classe " + c.nome : "Escolher uma classe nas Trilhas e avançar 3 conteúdos nela"; }, meta: 3, r: 100, it: [["frag", 1]], f: function (s, b) { return s.clId ? (s.cl || 0) - (b.cl || 0) : 0; } }
  ];
  var WBONUS = 150, ESC_P = 150;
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
      return '<li class="jmi' + (i.got ? " got" : i.ok ? " pronta" : "") + '">' + item(MIMG[x.id] || "m-aula", { r: sem ? 4 : 3, st: 0, cls: "jmi-ic" }) + '<div class="jmi-t"><b>' + esc(x.t) + '</b><span class="j-bar"><i style="width:' + pc + '%"></i></span><small>' + i.v + " / " + x.meta + "</small></div>"
        + '<div class="jmi-r">' + (sem ? "" : '<span class="jmi-a">+' + x.a + "<em>atividade</em></span>") + '<span class="jmi-f"><i class="j-po"></i>' + x.r + "</span>" + (x.it || []).map(function (q) { return '<span class="jmi-f jmi-it" title="' + esc(INV[q[0]].n) + '">' + mini(imgInv(q[0])) + "×" + q[1] + "</span>"; }).join("") + "</div>"
        + (i.got ? '<span class="jmi-b feito">Recebido</span>' : i.ok ? '<button class="jmi-b" data-jmr="' + x.id + '">Receber</button>' : '<a class="jmi-b ir" href="' + R + (/-ex$/.test(x.id) ? "exercicios/" : x.id.indexOf("cards") >= 0 ? "flashcards/" : x.id.indexOf("aula") >= 0 ? "trilhas/" : x.id === "d-login" ? "" : x.id === "w-noites" ? "trilhas/" : "questoes/") + '">Ir</a>') + "</li>";
    }
    function desenha() {
      var e = misEstado(), mm = e.m;
      var cab = '<header class="j-cab"><span class="j-logo"></span><div><small>Estação Estrela Negra</small><b>Missões</b></div><span class="j-idx jl-saldo"><i class="j-po"></i>' + fmt(poeira()) + ' <em>fótons</em></span><button class="j-x" data-jx aria-label="Fechar"></button></header>'
        + '<nav class="j-fil"><button data-jma="d" class="' + (aba === "d" ? "on" : "") + '">Diárias</button><button data-jma="w" class="' + (aba === "w" ? "on" : "") + '">Semanais</button></nav>';
      var corpo;
      if (aba === "d") {
        corpo = '<div class="jm-cx"><div class="jm-atv"><div class="jm-atv-h"><p class="jf-tag">Atividade de hoje</p><b>' + Math.min(500, e.atv) + "<small>/500</small></b><span>Renova em " + falta() + '</span></div><div class="jm-trilho"><i style="width:' + Math.min(100, e.atv / 5) + '%"></i>'
          + BAU.map(function (b) { var ok = e.atv >= b[0], got = mm.bau.indexOf(b[0]) >= 0; return '<button class="jm-bau' + (got ? " got" : ok ? " pronto" : "") + '" style="left:' + b[0] / 5 + '%" ' + (ok && !got ? 'data-jmb="' + b[0] + '"' : "disabled") + '><img class="jm-bau-img" src="' + ITM + 'bau.webp" alt="" loading="lazy"><small>' + b[0] + '</small><em><i class="j-po"></i>' + (b[0] === 500 ? mini("frag") : "") + b[1] + "</em></button>"; }).join("")
          + '</div></div><ul class="jm-lista">' + e.d.map(function (i) { return linha(i); }).join("") + "</ul>"
          + (function () { var E = (J().esc || { n: 0 }), n = E.n || 0, po = poeira(); return '<div class="jm-esc"><span class="jm-esc-i" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l7 2.500v5.500c0 4.500-3 8-7 10-4-2-7-5.500-7-10V5.500z"/><path d="M9 12l2.200 2.200L15.200 10"/></svg></span><div class="jmi-t"><b>Escudo de sequência</b><small>Faltou um dia? O escudo cobre a falta e a sua sequência de noites continua. Você tem ' + n + " de 2.</small></div>"
            + (n >= 2 ? '<span class="jmi-b feito">Estoque cheio</span>' : po >= ESC_P ? '<button class="jmi-b" data-jesc>Comprar · <i class="j-po"></i>' + ESC_P + "</button>" : '<span class="jmi-b feito"><i class="j-po"></i>' + ESC_P + "</span>") + "</div>"; })() + "</div>";
      } else {
        var tudo = e.w.every(function (i) { return i.got; });
        corpo = '<div class="jm-cx"><div class="jm-atv"><div class="jm-atv-h"><p class="jf-tag">Semana de ' + mm.w.split("-").reverse().slice(0, 2).join("/") + "</p><b>" + e.w.filter(function (i) { return i.got; }).length + "<small>/" + MW.length + '</small></b><span>Renova na segunda</span></div></div><ul class="jm-lista">' + e.w.map(function (i) { return linha(i, 1); }).join("")
          + '<li class="jmi bonus' + (mm.wbonus ? " got" : tudo ? " pronta" : "") + '">' + item("t-semana", { r: 5, st: 0, cls: "jmi-ic" }) + '<div class="jmi-t"><b>Semana completa</b><small>Feche as ' + MW.length + ' semanais: ' + WBONUS + ' fótons, 1 Cartão de acesso e o título exclusivo “Tripulante da semana”.</small></div><div class="jmi-r"><span class="jmi-f"><i class="j-po"></i>' + WBONUS + '</span><span class="jmi-f jmi-it">' + mini("cartao") + "×1</span></div>"
          + (mm.wbonus ? '<span class="jmi-b feito">Recebido</span>' : tudo ? '<button class="jmi-b" data-jmw>Receber</button>' : '<span class="jmi-b feito">Bloqueado</span>') + "</li></ul></div>";
      }
      var fala = e.pend ? "Tem recompensa esperando por você. Pega antes que o dia vire!" : aba === "d" ? "Missão diária é treino curto: um conteúdo e dez questões já mudam o dia." : "As semanais pagam melhor. Três noites de estudo e a semana está garantida.";
      m.innerHTML = '<div class="j-sel-in jm-in">' + cab + corpo + '<aside class="j-pan jm-pan"><div class="jm-fig" style="background-image:url(' + IMG + "fundos/" + eq("fundo") + '.webp?v=12)"><img src="' + figura(p) + '" alt=""></div><p class="jb-q"><b>' + esc(p.n) + "</b> " + esc(p.t) + '</p><p class="j-d">' + esc(fala) + '</p><p class="j-prox">Recebidos no total: <b>' + fmt(mm.tot) + " fótons</b></p></aside></div>";
    }
    desenha(); document.body.appendChild(m); document.body.classList.add("j-trava");
    m.addEventListener("click", function (ev) {
      var t = ev.target.closest("[data-jma],[data-jmr],[data-jmb],[data-jmw],[data-jesc],[data-jx]"); if (!t || t.disabled) return;
      var j = misJ(), mm = j.mis;
      if (t.hasAttribute("data-jma")) aba = t.getAttribute("data-jma");
      else if (t.hasAttribute("data-jmr")) { var id = t.getAttribute("data-jmr"), x = MD.concat(MW).filter(function (y) { return y.id === id; })[0]; var lst = id[0] === "d" ? mm.got : mm.wgot; if (lst.indexOf(id) < 0) { lst.push(id); mm.tot += x.r; salvaJ(j); ganha([["foton", x.r]].concat(x.it || []), "Missão cumprida"); } }
      else if (t.hasAttribute("data-jmb")) { var v = +t.getAttribute("data-jmb"); if (mm.bau.indexOf(v) < 0) { var fb_ = BAU.filter(function (b) { return b[0] === v; })[0][1]; mm.bau.push(v); mm.tot += fb_; salvaJ(j); ganha([["foton", fb_]].concat(v === 500 ? [["frag", 1]] : []), "Baú de atividade aberto"); } }
      else if (t.hasAttribute("data-jesc")) { j.esc = j.esc || { n: 0, dias: [] }; if (j.esc.n < 2 && poeira() >= ESC_P) { j.esc.n++; j.gasto = (j.gasto || 0) + ESC_P; salvaJ(j); } }
      else if (t.hasAttribute("data-jmw")) { if (!mm.wbonus) { mm.wbonus = 1; mm.semOk = (mm.semOk || 0) + 1; mm.tot += WBONUS; salvaJ(j); ganha([["foton", WBONUS], ["cartao", 1]], "Semana completa"); } }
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
    troca: '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    sinal: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.6"/><path d="M12 2v5M12 17v5M5 5l3 3M16 16l3 3"/><circle cx="12" cy="12" r="7" stroke-dasharray="2 3"/></svg>',
    cad: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'
  };
  // 28/12 (V75): Jogar = cartão da fase em que o aluno está (cenário do lugar, nome, caminho do planeta) e um botão que já leva para ela
  function jogarCard() {
    var x = null; try { x = JSON.parse(localStorage.getItem("pt_jor_prox") || "null"); } catch (e) {}
    var novo = !x || !x.id; if (novo) x = { id: "abaco", pl: "Ábaco", f: "Mercado das Moedas", i: 0, n: 7, x: 18.5, y: 78, v: [] };
    var s = 2.4, pos = function (v) { return Math.max(0, Math.min(100, (v / 100 * s - .5) / (s - 1) * 100)).toFixed(1) + "%"; }, pt = "";
    for (var k = 0; k < x.n; k++) pt += '<i class="' + (x.v && x.v[k] ? "ok" : k === x.i && x.f ? "at" : "") + '"></i>';
    return '<a class="jplay" href="' + R + "jornada/" + (novo ? "" : x.f ? "#" + x.id : "#c" + (x.cap || 1)) + '"' + (novo || !x.f ? "" : " data-segue") + ">"
      + '<span class="jy-im" style="background-image:url(' + IMG + "jornada/cena-" + x.id + ".webp);background-size:" + s * 100 + "% auto;background-position:" + pos(x.x) + " " + pos(x.y - 8) + '"></span>'
      + '<span class="jy-tx"><small>' + esc(x.pl) + (x.f ? " · fase " + (x.i + 1) + " de " + x.n : " · planeta restaurado") + "</small><b>" + esc(x.f || "História completa") + '</b><span class="jy-pt" aria-hidden="true">' + pt + "</span></span>"
      + '<span class="jy-bt"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.2 5.3c0-.9 1-1.5 1.8-1l9.6 6.7c.7.5.7 1.500 0 2L10 19.700c-.8.5-1.800 0-1.800-1z"/></svg>' + (x.f ? "Jogar" : "Rever") + "</span></a>";
  }
  function painel(p) {
    var lv = nivel(D.luz), tt = teto(lv), xp = D.luz % 100;
    var st = [["Luz", fmt(D.luz)], ["Noites seguidas", D.noites], ["Fótons", fmt(poeira())]];
    var prox = RECOMP.filter(function (r) { return r.lv > lv; })[0];
    return '<section class="jf2 a-' + p.area + '">'
      + '<div class="jf-palco" data-cen="' + eq("fundo") + '" style="--cen:url(' + IMG + 'fundos/' + eq("fundo") + '.webp?v=12);background-image:url(' + IMG + 'fundos/' + eq("fundo") + '.webp?v=12)"><i class="jf-chao"></i>' + figuraViva(p) + '<a class="jf-md" href="' + R + 'ranking/" aria-label="Medalha de ranking: ' + mdNome(lv) + '">' + medalha(lv) + '<span>' + mdNome(lv) + '</span></a><button class="jf-trocar" data-jtroca>' + IC.troca + 'Trocar tripulante</button>' + (function () { var c = null; try { c = window.PT_CLASSE && window.PT_CLASSE(); } catch (e) {} return c ? '<a class="jf-classe" href="' + c.url + '">' + c.ico + "<span><b>" + esc(c.nome) + "</b><small>" + esc(c.pat) + (c.prox ? " · faltam " + c.falta + " para " + esc(c.prox) : " · patente máxima") + '</small><i class="j-bar"><i style="width:' + Math.round(c.p * 100) + '%"></i></i></span></a>' : '<a class="jf-classe vazio" href="' + R + 'trilhas/#classe"><span><b>Escolher uma classe</b><small>Engenheiro, Físico, Professor, Cientista de dados…</small></span></a>'; })() + "</div>"
      + '<div class="jf2-pan"><p class="jf2-tag">' + esc(AREA[p.area]) + " · Caminho do " + esc(p.cam) + "</p>"
      + '<h3>' + esc(p.n) + "</h3>" + '<p class="jf2-sub">' + esc(p.t) + "</p>" + '<div class="jf2-vz">' + btVoz(p.id, "oi", "Ouvir " + p.n) + "</div>"
      + '<div class="jf2-lv"><span class="jf2-nv"><small>Nível</small><b>' + lv + '</b><small class="jf2-md">' + mdNome(lv) + '</small></span><div><p><b>' + esc(tituloEq(lv)) + "</b><span>" + xp + '/100 de luz</span></p><div class="j-bar"><i style="width:' + xp + '%"></i></div>'
      + (prox ? '<small class="jf2-prox">No nível ' + prox.lv + ": " + esc(prox.t + " · " + prox.s) + "</small>" : "") + "</div></div>"
      + '<dl class="jf2-st">' + st.map(function (s) { return "<div><dt>" + s[0] + "</dt><dd>" + s[1] + "</dd></div>"; }).join("") + "</dl>"
      + jogarCard()
      + '<nav class="jf2-ac ac13"><button data-jmis>' + mini("m-acerto") + 'Missões</button><button data-jloja>' + mini("bau") + 'Loja</button><button data-jsinal>' + mini("pulsar") + 'Sinal</button><a href="' + R + 'plano/">' + mini("r-titulo") + 'Passe</a><a href="' + R + 'conquistas/">' + mini("t-semana") + 'Conquistas</a><a href="' + R + 'ranking/">' + mini("t-nivel") + 'Ranking</a><button data-jinv>' + mini("inventario") + 'Inventário</button><a href="' + R + 'arcade/">' + mini("t-pega") + "Arcade</a></nav>"
      + "</div></section>";
  }

  // ---------- cartão do tripulante no topo do menu lateral
  function cartaoMenu(p) {
    var n = document.querySelector(".pt-nav"); if (!n || n.querySelector(".jm")) return;
    var lv = nivel(D.luz), xp = D.luz % 100;
    n.insertAdjacentHTML("afterbegin", '<div class="jm a-' + p.area + '"><button class="jm-b" data-jtroca title="Trocar de tripulante">' + retrato(p, "jm-av") + '<span class="jm-md">' + medalha(lv) + '</span><span class="jm-t"><b>' + esc(p.n) + "</b><small>Nv. " + lv + " · " + esc(tituloEq(lv)) + '</small><i class="j-bar"><i style="width:' + xp + '%"></i></i></span></button><div class="jm-r"><span title="Fótons"><i class="j-po"></i>' + fmt(poeira()) + '</span><button data-jmis>Missões</button><button data-jloja>Loja</button><button data-jinv class="jm-inv" title="Inventário">' + mini("inventario") + '<span>Inventário</span></button><button data-jsinal class="jm-sinal"><i class="j-pu"></i>' + pulsares() + '</button></div></div>'); marcaMis();
  }

  // ---------- o tripulante em cada tela, em posições diferentes
  function falaDaTela(p) {
    var nIns = document.querySelectorAll(".emb.ganha").length, txt = document.body.textContent, pos = (txt.match(/Sua posição\s*#(\d+)/) || [])[1];
    return {
      conquistas: { v: "destaque", k: "Registro de insígnias", big: nIns + "<small>/8</small>", f: nIns >= 8 ? "Todas as insígnias. Você fechou o registro!" : "A próxima insígnia está mais perto do que parece. Um conteúdo por noite já faz a diferença." },
      desempenho: { v: "destaque", k: "Precisão nas questões", big: (D.prec == null ? "—" : D.prec + "<small>%</small>"), f: "Os assuntos com menos de 60% de acerto são o nosso próximo alvo. Bora revisar juntos?" },
      ranking: { v: "esq", k: "Seu nível de tripulante", big: "Nv. " + nivel(D.luz) + "<small>" + fmt(D.luz) + " de luz</small>", f: "Cada conteúdo concluído vale 40 de luz. Dá para subir umas posições ainda essa semana." },
      trilhas: { v: "janela", k: "Caminhos prontos", f: "Escolha o seu caminho e siga etapa por etapa. Eu marco o que você já fez." },
      questoes: { v: "dialogo", f: "Errou? Ótimo. O comentário de cada questão é onde a gente mais aprende. Monta um exame aí embaixo." },
      flashcards: { v: "dialogo", f: D.cards ? D.cards + " cartões esperando revisão hoje. Revisar no dia certo é o truque para não esquecer." : "Revisar no dia certo é o truque para não esquecer. Cada conteúdo concluído libera novos cartões." },
      laboratorio: { v: "dialogo", f: "Mexe nos parâmetros sem medo. Física se entende vendo acontecer." },
      disciplinas: { v: "dialogo", f: "Escolhe uma disciplina e eu vou junto. Começa pelo que está mais fresco na cabeça." },
      glossario: { v: "dialogo", f: "Esqueceu uma fórmula? Normal. Tá tudo aqui, com o significado de cada símbolo." },
      bibliografia: { v: "dialogo", f: "Todos os livros que sustentam os conteúdos. Fonte boa é metade do caminho." },
      oficiais: { v: "dialogo", f: "Módulos do IMPA, experimentos do acervo do MEC e provas do Enem. Escolhe um e bota a mão na massa." }
    }[PG];
  }
  // 19/12 (V23): cartão em que o tripulante resume a página (dados vêm do pt.js em window.PT_RESUMO)
  var JR_LADO = { disciplinas: "", disciplina: " jr-dir", aula: "", exercicios: " jr-dir", questoes: "", flashcards: " jr-dir" };
  // ---------- V26: medalha de ranking (muda de metal a cada 5 níveis; ganha uma estrela a cada nível)
  var MD_T = [["Bronze", "#f6d2ad", "#c9854f", "#6e3c1d"], ["Prata", "#ffffff", "#c7cbd6", "#727a8e"], ["Ouro", "#fff3c2", "#e3b14a", "#8a5c12"], ["Platina", "#f6f3ff", "#c2b9ec", "#665b9f"], ["Estelar", "#efe6ff", "#a184ff", "#4a28b4"]], MD_N = 0;
  function mdTier(lv) { return Math.min(4, Math.floor((Math.max(1, lv) - 1) / 5)); }
  function mdNome(lv) { var t = mdTier(lv), k = lv > 20 ? 5 : (lv - 1) % 5 + 1; return MD_T[t][0] + " " + ["I", "II", "III", "IV", "V"][k - 1]; }
  function medalha(lv, cls) {
    // 18/12: medalhas na identidade das insígnias (gema roxa facetada + aro de metal). O número e as estrelas ficam por cima, em HTML.
    lv = Math.max(1, lv || 1); var t = mdTier(lv), k = lv > 20 ? 5 : (lv - 1) % 5 + 1, est = "";
    for (var i = 0; i < k; i++) est += "<i></i>";
    return '<span class="md md-img ' + (cls || "") + " md-t" + t + '" role="img" aria-label="Medalha nível ' + lv + " · " + mdNome(lv) + '" title="Nível ' + lv + " · " + mdNome(lv) + '"><img src="' + IMG + "medalhas/md-" + ["bronze", "prata", "ouro", "platina", "estelar"][t] + '.webp" alt="" loading="lazy"><b' + (lv > 99 ? ' class="md-3"' : lv > 9 ? ' class="md-2"' : "") + ">" + lv + '</b><span class="md-st">' + est + "</span></span>";
  }

  window.PT_MEDALHA = medalha;
  window.PT_PERS = PERS;
  window.PT_JG = { ganha: function (l, t) { ganha(l, t); }, temItem: function (id) { return !!(LM[id] && tem(LM[id])); }, item: function (id) { return LM[id] || null; }, usa: function (id) { return eq(LM[id] ? LM[id].c : "") === id; }, eu: function () { var p = eu(); return p ? p.id : ""; }, J: function () { return J(); }, salva: function (o) { salvaJ(o); }, fotons: function () { return poeira(); }, pronto: function () { return !!U; }, alvo: function () { return alvo(); }, mis: function () { try { var e = misEstado(); return { n: e.d.length, ok: e.d.filter(function (i) { return i.ok; }).length, pend: e.pend || 0 }; } catch (x) { return null; } }, obtidos: function (l, t, sb) { obtidos(l, t, sb); },
    vinculo: function (j) {  // V43: acerto conta para a lembrança do tripulante atual (antes ficava fora do escopo e travava o acerto)
      var pv = eu(); if (!pv) return; j.vin = j.vin || {}; j.vin[pv.id] = (j.vin[pv.id] || 0) + 1; var it = LM["a-s-" + pv.id];
      if (j.vin[pv.id] === VIN_N && it) setTimeout(function () { obtidos([{ img: "r-personagem", r: 5, n: it.n }], "Lembrança de " + pv.n, "Você acertou " + VIN_N + " exercícios com " + pv.n + " na equipe. A lembrança está na loja, aba Lembranças."); }, 1200);
    } };  // V33: ponte para a camada de exercícios

  // ---------- V26/V27: a Lyra fica no cantinho. Fala sozinha na 1ª vez que a página abre; ao clicar nela, comenta a página (alterna fala e comentário).
  var FALAS = {"disciplinas": "Escolhe o seu ano e abre a aula. Eu separei por ano para você não se perder.", "disciplina": "Essa disciplina tem várias conteúdos em sequência. Vai uma de cada vez, que o conteúdo encaixa direitinho!", "aula": "Hora do conteúdo! Lê com calma, faz os exemplos e depois testa nos exercícios. Eu tô aqui do seu lado!", "exercicios": "Exercícios! Resolve no papel, digita o resultado e aperta Conferir. Você tem duas tentativas, viu?", "questoes": "Simulado é treino de prova de verdade. Respira fundo, lê o enunciado inteiro... você consegue!", "desempenho": "Aqui você vê seus acertos e erros. Errar faz parte, tá? É assim que a gente descobre o que revisar.", "ranking": "O ranking da tripulação! Cada conteúdo concluído te faz subir. E a sua medalha cresce junto!", "conquistas": "Suas conquistas! Cada uma conta um pedacinho da sua jornada. Tô muito orgulhosa de você!", "trilhas": "As trilhas montam o caminho certinho até o seu objetivo. É só seguir as estrelas!", "plano": "Vamos organizar a semana? Um plano de estudos bem feito vale mais que maratona de última hora.", "flashcards": "Flashcards! Vira o cartão, tenta lembrar antes... e repete amanhã. A memória adora repetição.", "laboratorio": "Chegamos ao laboratório! Mexe nos controles e vê a física acontecendo bem na sua frente.", "glossario": "Esqueceu uma fórmula? Tá tudo aqui, explicadinho, com o que cada letra significa.", "formulario": "O formulário junta as fórmulas do conteúdo num lugar só. Ótimo pra revisar antes da prova!", "bibliografia": "Esses são os livros que a gente usa nos conteúdos. Quer se aprofundar? Começa por aqui!", "cursos": "Esses são os cursos completos da Astra Academy. Dá uma olhada e escolhe o seu próximo desafio!", "certificado": "Você terminou! Esse certificado é todinho seu. Parabéns, tripulante!", "acesso": "Oi! Entra com a sua conta Google e vem estudar com a gente. Tem plano grátis pra começar!", "inicio": "Oiê! Eu sou a Lyra! Que bom ter você aqui na Astra Academy! A gente vai estudar física, matemática e astronomia juntinhos, e eu vou estar do seu lado em cada conteúdo. Bora começar?"}, COMENT = {"inicio": "Dica da Lyra: um conteúdo por dia já faz a sua medalha crescer rapidinho. Constância vale mais que pressa!", "disciplinas": "Se tá começando, vai de Matemática básica. É a base de tudo, até da física das estrelas!", "disciplina": "Repara na barrinha de progresso: cada conteúdo concluído acende mais um pedacinho. Bonito, né?", "aula": "Travou em alguma parte? Abre o exemplo resolvido antes de desistir. Às vezes falta só ver alguém fazendo uma vez.", "exercicios": "Errou? Tudo bem! Olha a resolução, entende onde escorregou e tenta o próximo. É assim que a gente aprende de verdade.", "questoes": "Truque de prova: lê as alternativas antes de calcular. Às vezes dá pra eliminar metade só pela unidade!", "desempenho": "O gráfico mostra onde você tá mandando bem e onde vale revisar. Começa pela disciplina com mais erros, tá?", "ranking": "Psiu... um conteúdo concluído vale quarenta de luz. Dá pra passar umas posições ainda essa semana!", "conquistas": "Tem conquista escondida por aí! Estudar à noite, acertar em sequência... vai descobrindo!", "trilhas": "Cada trilha junta as disciplinas na ordem certa. Escolhe uma e deixa que eu te guio!", "plano": "Coloca horários curtinhos e realistas. Vinte minutos todo dia rendem mais que cinco horas no domingo!", "flashcards": "Se lembrou fácil, marca que lembrou. Se demorou, marca de novo. O sistema traz o cartão de volta na hora certa!", "laboratorio": "Experimenta mudar um controle de cada vez. É assim que os cientistas descobrem o que causa o quê!", "glossario": "Toda fórmula conta uma história. Lê o que cada letra significa e ela deixa de ser decoreba!", "formulario": "Salva esse formulário. Revisar as fórmulas antes de dormir ajuda a memória a fixar!", "bibliografia": "Os livros ligados a mais conteúdos são os mais usados. Começa por eles se quiser se aprofundar!", "cursos": "Terminou um curso, ganhou certificado! E cada conteúdo ainda conta luz pro seu ranking.", "certificado": "Pode baixar e compartilhar, viu? Mostra pra todo mundo o que você conquistou!", "acesso": "Escola pública paga metade! E quem assina o plano anual economiza bastante. Vem com a gente!"}, BV_A = null, BV_T = 0, LY_N = 0;
  function lyraMuda() { return localStorage.getItem("pt_lyra_mudo") === "1"; }
  function lyPg() { return FALAS[PG] ? PG : null; }
  function bvFecha() { var c = document.querySelector(".bv"); clearTimeout(BV_T); if (BV_A) BV_A.pause(); if (c) { c.classList.remove("on"); setTimeout(function () { if (!c.classList.contains("on")) c.remove(); }, 450); } }
  function lyDock() {
    if (document.querySelector(".ly") || !lyPg()) return;
    document.body.insertAdjacentHTML("beforeend", '<button type="button" class="ly" data-ly aria-label="Falar com a Lyra" title="Clique para a Lyra comentar esta página"><span class="ly-av"><img src="' + RT("lyra") + '" alt=""></span><i class="ly-on"></i><i class="ly-on"></i><span class="ly-dica">?</span></button>');
    if (PRONTA) { document.querySelector(".ly").classList.add("in", "ly-ja"); return; }  // V86: já estava na tela anterior, continua no lugar
    setTimeout(function () { var d = document.querySelector(".ly"); if (d) d.classList.add("in"); }, 60);
  }
  function lyEstado(falando) { var d = document.querySelector(".ly"); if (d) d.classList.toggle("ly-fala", falando); var c = document.querySelector(".bv"); if (c) c.classList.toggle("bv-fala", falando); }
  function bvToca(arq, auto) {
    clearTimeout(BV_T); if (BV_A) { BV_A.pause(); BV_A = null; }
    var c = document.querySelector(".bv"); if (!c) return;
    if (lyraMuda()) { BV_T = setTimeout(bvFecha, 9000); return; }
    var a = BV_A = new Audio(IMG + "vozes/" + arq); a.volume = .9;
    a.addEventListener("play", function () { lyEstado(true); c.classList.remove("bv-pede"); });
    a.addEventListener("pause", function () { lyEstado(false); });
    a.addEventListener("ended", function () { lyEstado(false); BV_T = setTimeout(bvFecha, 5000); });
    var pr = a.play(); if (pr && pr.catch) pr.catch(function () { lyEstado(false); if (auto) c.classList.add("bv-pede"); BV_T = setTimeout(bvFecha, 12000); });
  }
  function CEL() { return !!((window.PT_CENA && PT_CENA()) || window.matchMedia && matchMedia("(max-width:760px)").matches); }
  function lyDiz(tipo, auto) {
    var pg = lyPg(); if (!pg) return; var tx = tipo === "c" ? COMENT[pg] : FALAS[pg], arq = "lyra_" + (tipo === "c" ? "c_" : "") + pg + ".m4a"; if (!tx) return;
    var old = document.querySelector(".bv"); if (old) old.remove();
    var mudo = lyraMuda();
    document.body.insertAdjacentHTML("beforeend", '<aside class="bv' + (mudo ? " bv-mudo" : "") + (auto && (CEL() || PG === "aula") ? " bv-so-voz" : "") + '" role="status" aria-live="polite"><button type="button" class="bv-x" data-bvx aria-label="Fechar">×</button>'
      + '<p class="bv-k"><b>Lyra</b> · ' + (tipo === "c" ? "comentário" : "Astrônoma da torre norte") + '</p><p class="bv-f">' + esc(tx) + "</p>"
      + '<div class="bv-ac"><button type="button" class="bv-play" data-bvplay data-arq="' + arq + '"><i></i><span>Ouvir de novo</span></button>'
      + '<button type="button" class="bv-som" data-bvmudo aria-pressed="' + mudo + '">' + (mudo ? "Ligar as vozes" : "Silenciar as vozes") + "</button></div></aside>");
    setTimeout(function () { var c = document.querySelector(".bv"); if (c) c.classList.add("on"); }, 30);
    bvToca(arq, auto);
  }
  function lyraFala(pg, forca) {
    lyDock(); if (!lyPg()) return;
    var k = "pt_bv_" + PG; if (!forca && sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1");
    setTimeout(function () { lyDiz("f", true); }, 500);
  }
  window.PT_LYRA = function () { lyraFala(PG, true); };
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest("[data-ly]")) { var c0 = document.querySelector(".bv"); if (c0 && c0.classList.contains("bv-so-voz") && c0.classList.contains("bv-fala")) { c0.classList.remove("bv-so-voz"); return; } if (c0 && c0.classList.contains("bv-fala")) { BV_A.pause(); bvFecha(); return; } LY_N++; lyDiz(LY_N % 2 ? "c" : "f", false); var dc = document.querySelector(".ly-dica"); if (dc) dc.remove(); return; }
    var pl = t.closest("[data-bvplay]"); if (pl) { var c1 = document.querySelector(".bv"); if (c1 && c1.classList.contains("bv-fala")) BV_A.pause(); else bvToca(pl.getAttribute("data-arq"), false); return; }
    var m = t.closest("[data-bvmudo]"); if (m) { var mu = !lyraMuda(); localStorage.setItem("pt_lyra_mudo", mu ? "1" : "0"); m.setAttribute("aria-pressed", mu); m.textContent = mu ? "Ligar as vozes" : "Silenciar as vozes"; if (mu && typeof vozPara === "function") vozPara(); var c2 = m.closest(".bv"); c2.classList.toggle("bv-mudo", mu); if (mu && BV_A) BV_A.pause(); return; }
    if (t.closest("[data-bvx]")) bvFecha();
  });

  // ---------- V27: música ambiente bem baixinha, com botão de mudo fixo no canto. Continua do ponto onde parou ao trocar de página.
  var MUS = { el: null, vol: .08, alvo: .08, t: 0 }, TRILHAS = [["Voyager", "trilha_2.m4a"]];
  function musMuda() { return localStorage.getItem("pt_musica_mudo") === "1"; }
  function musN() { var n = +localStorage.getItem("pt_trilha") || 1; return n >= 1 && n <= TRILHAS.length ? n : 1; }
  function musFilme() { return !!document.querySelector(".pf:not(.sai)"); }  // o prólogo em vídeo tem som próprio
  function musFade(v) { if (musFilme()) v = 0; MUS.alvo = v; clearInterval(MUS.t); var a = MUS.el; if (!a) return; MUS.t = setInterval(function () { var d = MUS.alvo - a.volume; if (Math.abs(d) < .004) { a.volume = MUS.alvo; clearInterval(MUS.t); if (MUS.alvo === 0) a.pause(); return; } a.volume = Math.max(0, Math.min(1, a.volume + d * .12)); }, 50); }
  function musBotao() {
    var b = document.querySelector(".mus"); if (!b) return; var on = !musMuda() && MUS.el && !MUS.el.paused;
    b.classList.toggle("mus-on", on); b.classList.toggle("mus-off", musMuda());
    var t = b.querySelector("[data-mus]"); t.setAttribute("aria-pressed", String(!musMuda())); t.setAttribute("aria-label", musMuda() ? "Ligar a música" : "Silenciar a música"); t.title = musMuda() ? "Música desligada" : "Música: " + TRILHAS[musN() - 1][0];
  }
  window.PT_MUS = { cala: function () { musFade(0); }, volta: function () { if (MUS.el || !musMuda()) musToca(); } };
  function musToca() {
    if (musMuda() || musFilme()) return;
    if (!MUS.el) {
      var n = musN(), a = MUS.el = new Audio(IMG + "musica/" + TRILHAS[n - 1][1]); a.loop = true; a.volume = 0; a.preload = "auto";
      var pos = +sessionStorage.getItem("pt_mus_t_" + n) || 0; a.addEventListener("loadedmetadata", function () { if (pos && pos < a.duration) a.currentTime = pos; });
      a.addEventListener("play", musBotao); a.addEventListener("pause", musBotao);
    }
    var p = MUS.el.play(); if (p && p.then) p.then(function () { musFade(document.querySelector(".ly.ly-fala") ? .025 : MUS.vol); }, function () {}); else musFade(MUS.vol);
  }
  function musTroca(n) { localStorage.setItem("pt_trilha", n); if (MUS.el) { MUS.el.pause(); MUS.el = null; } musToca(); musBotao(); [].forEach.call(document.querySelectorAll("[data-mustr]"), function (x) { x.classList.toggle("on", +x.getAttribute("data-mustr") === n); }); }
  function musMonta() {
    if (document.querySelector(".mus") || document.documentElement.classList.contains("no-quadro")) return;  // no quadro, a música é a do mapa
    document.body.insertAdjacentHTML("beforeend", '<div class="mus"><button type="button" class="mus-b" data-mus><span class="mus-ic"><i></i><i></i><i></i><i></i></span><span class="mus-x"></span></button>'
      + "</div>");
    musBotao(); musToca();
    var primeira = function () { if (!MUS.el || MUS.el.paused) musToca(); if (MUS.el && !MUS.el.paused) ["pointerdown", "pointerup", "touchend", "click", "keydown"].forEach(function (ev) { document.removeEventListener(ev, primeira, true); }); };
    ["pointerdown", "pointerup", "touchend", "click", "keydown"].forEach(function (ev) { document.addEventListener(ev, primeira, true); }); window.addEventListener("focus", function () { if (MUS.el && MUS.el.paused && !musMuda()) musToca(); });
    setInterval(function () { if (MUS.el && !MUS.el.paused) sessionStorage.setItem("pt_mus_t_" + musN(), MUS.el.currentTime.toFixed(1)); }, 2000);
    window.addEventListener("pagehide", function () { if (MUS.el) sessionStorage.setItem("pt_mus_t_" + musN(), MUS.el.currentTime.toFixed(1)); });
    // abaixa a música enquanto a Lyra fala
    new MutationObserver(function () { if (!MUS.el || MUS.el.paused) return; musFade(document.querySelector(".ly.ly-fala, body.voz-fala") ? .025 : MUS.vol); }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"], childList: true });
  }
  document.addEventListener("click", function (e) {
    var t = e.target, pop = document.querySelector(".mus-pop");
    if (t.closest("[data-mus]")) { var mu = !musMuda(); localStorage.setItem("pt_musica_mudo", mu ? "1" : "0"); if (mu) musFade(0); else musToca(); musBotao(); return; }
    if (t.closest("[data-musmenu]")) { if (pop) pop.hidden = !pop.hidden; return; }
    var tr = t.closest("[data-mustr]"); if (tr) { localStorage.setItem("pt_musica_mudo", "0"); musTroca(+tr.getAttribute("data-mustr")); if (pop) pop.hidden = true; return; }
    if (pop && !pop.hidden && !t.closest(".mus")) pop.hidden = true;
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", musMonta); else musMonta();

  // ---------- V28: cada tripulante tem a própria voz (vozes/p/<id>_oi|f1|f2.m4a). Respeita o "Silenciar a voz" da Lyra.
  var VZ_A = null, VZ_N = {};
  function vozPara() { if (VZ_A) { VZ_A.pause(); VZ_A = null; } document.body.classList.remove("voz-fala"); document.querySelectorAll(".vz-on").forEach(function (b) { b.classList.remove("vz-on"); }); }
  function vozTrip(id, k, bt) {
    vozPara(); if (lyraMuda() || !id) return;
    if (BV_A) { BV_A.pause(); }
    var a = VZ_A = new Audio(IMG + "vozes/p/" + id + "_" + k + ".m4a"); a.volume = .95;
    a.addEventListener("play", function () { document.body.classList.add("voz-fala"); if (bt) bt.classList.add("vz-on"); });
    a.addEventListener("ended", vozPara); a.addEventListener("pause", function () { document.body.classList.remove("voz-fala"); if (bt) bt.classList.remove("vz-on"); });
    var pr = a.play(); if (pr && pr.catch) pr.catch(function () { document.body.classList.remove("voz-fala"); });
  }
  function vozDica(id, bt) { VZ_N[id] = ((VZ_N[id] || 0) % 2) + 1; vozTrip(id, "f" + VZ_N[id], bt); return PM[id] ? PM[id].f[VZ_N[id] - 1] : ""; }
  function btVoz(id, k, rot) { return '<button type="button" class="vz-bt" data-vz="' + id + '" data-vzk="' + k + '" aria-label="' + esc(rot) + '" title="' + esc(rot) + '"><i class="vz-ic"><b></b><b></b><b></b></i><span>' + esc(rot) + "</span></button>"; }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-vz]"); if (!b) return; e.preventDefault(); e.stopPropagation();
    if (b.classList.contains("vz-on")) { vozPara(); return; }
    var id = b.getAttribute("data-vz"), k = b.getAttribute("data-vzk");
    if (k === "dica") { var tx = vozDica(id, b), alvo = b.closest(".jr"); if (alvo && tx) { var d = alvo.querySelector(".jr-fala"); if (!d) { alvo.querySelector(".jr-tx").insertAdjacentHTML("beforeend", '<p class="jr-fala"></p>'); d = alvo.querySelector(".jr-fala"); } d.textContent = "“" + tx + "”"; } }
    else vozTrip(id, k, b);
  }, true);
  function cartaoResumo(p, o) {
    var min = localStorage.getItem("pt_jr_min") === "1";
    var semFig = PG === "aula";  // 19/12 (V25): na aula o tripulante já está no canto (dock); o resumo fica só texto, sem personagem repetido
    return '<aside class="jr a-' + p.area + (JR_LADO[PG] || "") + (min ? " jr-min" : "") + (semFig ? " jr-sf" : "") + '" aria-label="Resumo de ' + esc(p.n) + '">' + (semFig ? "" : '<div class="jr-fig"><div class="jr-mov">' + figuraViva(p, "jr-f", "p-" + (o.pose || "fala")) + '</div><span class="jr-md">' + medalha(nivel(D.luz)) + '</span></div>')
      + '<div class="jr-tx"><p class="jr-k">' + (semFig ? '<span class="jr-mdi">' + medalha(nivel(D.luz)) + "</span>" : "") + "<b>" + esc(p.n) + "</b> · " + esc(o.k || "Resumo da página") + '</p><p class="jr-t">' + esc(o.t) + "</p>"
      + '<ul class="jr-l">' + (o.itens || []).filter(Boolean).map(function (t, i) { return '<li style="--i:' + i + '">' + esc(t) + "</li>"; }).join("") + "</ul>" + (o.dica ? '<p class="jr-d">' + esc(o.dica) + "</p>" : "") + btVoz(p.id, "dica", "Dica de " + p.n) + "</div>"
      + '<button type="button" class="jr-x" data-jrx aria-label="' + (min ? "Abrir o resumo" : "Recolher o resumo") + '"><i></i></button></aside>';
  }
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-jrx]"); if (!b) return; var a = b.closest(".jr"), mn = a.classList.toggle("jr-min"); localStorage.setItem("pt_jr_min", mn ? "1" : "0"); b.setAttribute("aria-label", mn ? "Abrir o resumo" : "Recolher o resumo"); });
  document.addEventListener("pt:resumo", function (e) { var p = eu(), v = document.querySelector(".jr"); if (p && v && e.detail) v.outerHTML = cartaoResumo(p, e.detail); });
  function bannerTela(p) {
    var m = document.getElementById("pt"); if (!m || document.querySelector(".jb, .jr")) return;
    var c = falaDaTela(p), rs = window.PT_RESUMO; if (!c && !rs) return;
    var alvo = m.querySelector(".pt-topo, .pt-cab"), h1 = m.querySelector("h1");
    if (!alvo && h1) alvo = h1.nextElementSibling && h1.nextElementSibling.tagName === "P" ? h1.nextElementSibling : h1;
    if (alvo && alvo.closest(".dl-ban,.aula-cab")) alvo = alvo.closest(".dl-ban,.aula-cab");  // 19/12: fala fora do banner escuro
    if (!alvo) return;
    var quem = '<p class="jb-q"><b>' + esc(p.n) + "</b> " + esc(p.t) + "</p>", h; c = c || { v: "dialogo", f: "" };
    if (c.v === "dialogo") h = '<aside class="jb jb-dialogo a-' + p.area + '"><span class="jb-ret"><img src="' + RT(p.id) + '" alt=""></span><div class="jb-tx">' + quem + "<p>" + esc(c.f) + '</p></div><i class="jb-seta"></i></aside>';
    else if (c.v === "janela") h = '<aside class="jb jb-janela a-' + p.area + '"><div class="jb-tx"><p class="jb-k">' + c.k + "</p>" + quem + "<p>" + esc(c.f) + '</p></div><span class="jb-vig"><i></i><img src="' + RT(p.id) + '" alt=""></span></aside>';
    else h = '<aside class="jb jb-' + c.v + " a-" + p.area + '" style="--jx-f:url(' + absIMG() + "fundos/" + FAREA[p.area][0] + '.webp?v=12)"><div class="jb-tx"><p class="jb-k">' + c.k + '</p><p class="jb-big">' + c.big + "</p>" + quem + "<p>" + esc(c.f) + '</p></div><span class="jb-fig"><img src="' + figura(p) + '" alt=""></span></aside>';
    if (rs) h = cartaoResumo(p, rs);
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
  // 22/12: o pt.js redesenha o Início quando os dados reais chegam (depois do retrato da sessão) e levava o painel junto;
  // agora um observador repõe o painel sempre que o herói existir sem ele
  var HOME_OBS = null;
  function poeHome() { var hero = document.querySelector("#pt .hero2"), p = eu(); if (!hero || !p || document.querySelector(".jf, .jf2")) return; hero.insertAdjacentHTML("beforebegin", painel(p)); }
  function montaHome() {
    ja(function () { return document.querySelector("#pt .hero2"); }, poeHome);
    var alvo = document.getElementById("pt"); if (HOME_OBS || !alvo || !window.MutationObserver) return;
    var tH = 0; HOME_OBS = new MutationObserver(function () { clearTimeout(tH); tH = setTimeout(poeHome, 40); }); HOME_OBS.observe(alvo, { childList: true, subtree: true });
  }

  // ---------- passe estelar (Plano de estudos)
  // ícones das recompensas do passe: traço fino, no desenho do Sinal (moldura, título, fala, tripulante)
  var RICO = {
    "Moldura": '<svg class="j-rsvg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="19" stroke-dasharray="2 3"/><path d="M24 3l1.6 3.4L29 8l-3.4 1.6L24 13l-1.6-3.4L19 8l3.4-1.6z" class="ch"/><circle cx="24" cy="24" r="6" class="mi"/></svg>',
    "Título": '<svg class="j-rsvg" viewBox="0 0 48 48"><path d="M6 17h36l-4 7 4 7H6l4-7z"/><path d="M14 24h20" class="mi"/><path d="M24 6l1.4 3 3.2.4-2.4 2.2.6 3.2-2.8-1.6-2.8 1.6.6-3.2-2.4-2.2 3.2-.4z" class="ch"/><path d="M10 31l-3 9 5-3 3 3 2-9" opacity=".5"/><path d="M38 31l3 9-5-3-3 3-2-9" opacity=".5"/></svg>',
    "Fala nova": '<svg class="j-rsvg" viewBox="0 0 48 48"><path d="M8 10h32v22H22l-9 7v-7H8z"/><path d="M15 18h18M15 24h11" class="mi"/><path d="M38 4l1.2 2.6L42 8l-2.8 1.2L38 12l-1.2-2.8L34 8l2.8-1.4z" class="ch"/></svg>',
    "Personagem": '<svg class="j-rsvg" viewBox="0 0 48 48"><circle cx="24" cy="16" r="7"/><path d="M10 42c1-9 7-14 14-14s13 5 14 14"/><path d="M24 28l-3 6 3 3 3-3z" class="mi"/><path d="M40 6l1.2 2.6L44 10l-2.8 1.2L40 14l-1.2-2.8L36 10l2.8-1.4z" class="ch"/></svg>'
  };
  function passe() {
    var lv = nivel(D.luz), xp = D.luz % 100;
    var p = eu();
    return '<section class="j-passe' + (p ? ' com-fig' : '') + '">' + (p ? '<span class="j-passe-fig"><img src="' + figura(p) + '" alt=""></span>' : '') + '<header><div class="j-lvc"><b>' + lv + '</b></div><div class="j-pb"><p>Passe estelar · temporada de dezembro</p><div class="j-bar"><i style="width:' + xp + '%"></i></div><small>' + xp + "/100 de luz para o nível " + (lv + 1) + " · cada conteúdo concluído vale 40 de luz</small></div></header>"
      + '<div class="j-trilho">' + RECOMP.map(function (r) {
        var ok = lv >= r.lv;
        return '<div class="j-niv' + (ok ? " j-ganho" : "") + (r.lv === lv ? " j-atual" : "") + '"><span>Nv. ' + r.lv + '</span><div class="j-rec j-rec13 r' + (r.lv >= 10 ? 5 : r.lv >= 5 ? 4 : 3) + '"><img class="j-rimg" src="' + ITM + (RIMG[r.t] || "r-titulo") + '.webp" alt="" loading="lazy">' + '' + (ok ? '<em class="j-ok">✓</em>' : '<em class="j-cad"></em>') + "</div><b>" + esc(r.t) + "</b><small>" + esc(r.s) + "</small></div>";
      }).join("") + "</div></section>";
  }
  function montaPlano() { espera(function () { var m = document.getElementById("pt"); return m && m.querySelector(".pt-topo") ? m : null; }, function (m) { if (!document.querySelector(".j-passe")) m.querySelector(".pt-topo").insertAdjacentHTML("afterend", passe()); }); }

  // ---------- menus da aula: o menu de navegação e o painel de progresso recolhem para as laterais (abas clicáveis)
  function menusAula() {
    if (PG !== "aula") return;
    var K = "pt_aula_painel", lado = innerWidth >= 1280; try { var g = localStorage.getItem(K); if (g === "0" || g === "1") lado = g === "1"; } catch (e) {}
    var SV = function (d) { return '<svg viewBox="0 0 24 24">' + d + "</svg>"; };
    var ab = document.createElement("div"); ab.className = "j-abas";
    ab.innerHTML = '<button type="button" class="j-ab j-ab-nav" data-jab="nav" aria-expanded="false" title="Abrir o menu">' + SV('<path d="M4 7h16M4 12h16M4 17h10"/>') + "<span>Menu</span></button>"
      + '<button type="button" class="j-ab j-ab-lado" data-jab="lado" title="Mostrar o progresso do conteúdo">' + SV('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 9 9h-9z"/>') + '<span>Progresso <em class="j-ab-pc"></em></span></button>'
      + '<div class="j-veu" data-jab="fecha"></div>';
    B.appendChild(ab);
    function aplica() { B.classList.toggle("aula-lado-off", !lado); }
    function nav(on) { B.classList.toggle("aula-nav-on", on); ab.querySelector(".j-ab-nav").setAttribute("aria-expanded", on ? "true" : "false"); }
    function painel(on) { lado = on; try { localStorage.setItem(K, on ? "1" : "0"); } catch (e) {} aplica(); }
    aplica();
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-jab],[data-jrec],[data-jrecn]"); if (!b) return;
      var k = b.getAttribute("data-jab");
      if (k === "nav") nav(!B.classList.contains("aula-nav-on")); else if (k === "fecha" || b.hasAttribute("data-jrecn")) nav(false);
      else if (k === "lado") painel(true); else if (b.hasAttribute("data-jrec")) painel(false);
    });
    addEventListener("keydown", function (e) { if (e.key === "Escape") nav(false); });
    function poe() {
      var l = document.getElementById("pt-lado"); if (l && !l.querySelector(".j-recolhe")) l.insertAdjacentHTML("afterbegin", '<button type="button" class="j-recolhe" data-jrec title="Recolher o painel">Recolher' + SV('<path d="M9 6l6 6-6 6"/>') + "</button>");
      var n = document.querySelector(".pt-nav"); if (n && !n.querySelector(".j-recolhe-n")) n.insertAdjacentHTML("afterbegin", '<button type="button" class="j-recolhe-n" data-jrecn>' + SV('<path d="M15 6l-6 6 6 6"/>') + "Fechar menu</button>");
      var li = [].map.call(document.querySelectorAll(".pa li"), function (x) { return x.textContent; }).join("|"), pc = (li.match(/Leitura\D*(\d+)%/) || [])[1], em = ab.querySelector(".j-ab-pc");
      if (em) em.textContent = pc != null ? pc + "%" : "";
    }
    poe(); var tP = 0; new MutationObserver(function () { clearTimeout(tP); tP = setTimeout(poe, 80); }).observe(B, { childList: true, subtree: true });
  }

  // ---------- popups (aula concluída, boas-vindas): o tripulante aparece ao lado, como se estivesse falando
  function falaModal(md) {
    var p = eu(), cx = md.querySelector(".pt-mcx"); if (!p || !cx || md.querySelector(".j-fala-w")) return;
    md.classList.add("j-falamod");
    var w = document.createElement("div"); w.className = "j-fala-w a-" + p.area;
    w.innerHTML = '<div class="j-fala-fig"><i class="jf-chao"></i>' + figuraViva(p, "", "p-fala") + '</div><div class="j-fala-col"><span class="j-fala-nm">' + esc(p.n) + "</span></div>";
    cx.parentNode.insertBefore(w, cx); w.querySelector(".j-fala-col").appendChild(cx);
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.classList && n.classList.contains("pt-modal")) falaModal(n); }); }); }).observe(B, { childList: true });

  // ---------- companheiro nas aulas
  function montaAula() {
    var p = eu(); if (!p) return;
    var lado = document.getElementById("pt-lado"); if (!lado) return;
    if (document.querySelector(".j-trip")) return;
    var area = (location.pathname.match(/aula\/([a-z]+)\//) || [])[1], minha = area === p.area;
    // dicas tiradas do próprio conteúdo da aula: erros comuns, fórmulas-chave, exercícios e teste
    function caixa(rot) { var r = [].filter.call(document.querySelectorAll(".materia .box .rot, .box .rot"), function (x) { return x.textContent.trim().indexOf(rot) === 0; })[0]; return r ? r.closest(".box") : null; }
    var hs = [].slice.call(document.querySelectorAll(".materia h2")), cxE = caixa("Erros comuns"), cxF = caixa("Fórmulas-chave"), cxX = caixa("Exercícios");
    var erros = cxE ? [].slice.call(cxE.querySelectorAll("li")) : [], forms = cxF ? [].slice.call(cxF.querySelectorAll("li")) : [];
    var alts = document.querySelector(".alts"), cxQ = alts ? (alts.closest(".box") || alts.parentNode) : null;
    var h1 = document.querySelector(".aula-cab h1, main h1"), nome = h1 ? h1.textContent.trim() : "esse conteúdo";
    var D2 = [];
    D2.push({ k: "Começo do conteúdo", h: esc(minha ? "Essa é comigo! " + nome + " é do meu Caminho, então vou comentando no caminho. Clica em mim quando quiser uma dica." : "Bora para " + nome + "? Não é bem a minha área, mas eu fico aqui do lado. Clica em mim quando quiser uma dica."), alvo: hs[0] || h1 });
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
    var dock = document.createElement("div"); dock.className = "j-trip a-" + p.area;
    dock.innerHTML = '<button type="button" class="j-trip-b" data-jdk aria-label="Dicas de ' + esc(p.n) + '"><span class="j-trip-av"><img src="' + RT(p.id) + '" alt=""></span><span class="j-trip-fig" data-pose="fala">' + figuraViva(p, "", "p-fala") + '</span><span class="j-trip-t"><b>' + esc(p.n) + '</b><em>Dicas · <span class="j-dn">' + D2.length + '</span></em></span><i class="j-nova"></i></button>';
    var pop = document.createElement("div"); pop.className = "j-pop a-" + p.area; document.body.appendChild(pop);
    var pan = document.createElement("div"); pan.className = "j-dicas a-" + p.area; document.body.appendChild(pan);
    document.body.appendChild(dock);
    // o painel da direita termina acima do tripulante (que fica no canto de baixo)
    function ajustaLado() { if (innerWidth < 1100) { lado.style.maxHeight = ""; return; } var t = Math.max(88, lado.getBoundingClientRect().top); lado.style.maxHeight = Math.max(220, innerHeight - t - 268) + "px"; }
    ajustaLado(); addEventListener("scroll", ajustaLado, { passive: true }); addEventListener("resize", ajustaLado);
    var cur = 0, vistos = {}, ultPop = 0, tPop = 0;
    function posiciona(el) {
      el.style.left = ""; el.style.top = ""; el.style.width = ""; // posição fixa no CSS: balão ao lado do tripulante
    }
    function abre(i) {
      cur = (i + D2.length) % D2.length; vistos[cur] = 1; dock.classList.remove("tem"); pop.classList.remove("on");
      var d = D2[cur];
      pan.innerHTML = '<div class="j-dicas-c">' + retrato(p) + '<div><b>' + esc(p.n) + "</b><small>Dica " + (cur + 1) + " de " + D2.length + '</small></div><button class="j-dx" data-jdx aria-label="Fechar">×</button></div><p class="jf-tag">' + esc(d.k) + '</p><div class="j-dicas-t">' + d.h + '</div><div class="j-dicas-n"><button data-jdp aria-label="Anterior">‹</button>' + (d.alvo ? '<button data-jdir>Ir para a parte do conteúdo</button>' : "<span></span>") + '<button data-jdn aria-label="Próxima">›</button></div>';
      pan.classList.add("on"); posiciona(pan);
    }
    function fecha() { pan.classList.remove("on"); }
    function avisa(i, txt, tag) {
      if (pan.classList.contains("on")) return;
      if (CEL()) { if (!txt) dock.classList.add("tem"); return; }  // 24/12: no celular o balão atrapalhava a leitura; a dica abre ao tocar no avatar
      var agora = Date.now(); if (agora - ultPop < 9000) return; ultPop = agora;
      pop.innerHTML = '<p class="jf-tag">' + esc(txt ? (tag || "Tripulante") : "Nova dica") + '</p><p>' + (txt ? esc(txt) : esc(D2[i].k)) + "</p>" + (txt ? "" : "<small>Toque para ler</small>");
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
      else if (e.target.closest("[data-jdir]")) { var a = D2[cur].alvo; if (a && !(window.PT_CENA_VAI && PT_CENA_VAI(a))) { scrollTo({ top: a.getBoundingClientRect().top + scrollY - 90, behavior: "smooth" }); } if (innerWidth <= 900) fecha(); }
    });
    addEventListener("scroll", function () { if (pan.classList.contains("on")) posiciona(pan); if (pop.classList.contains("on")) posiciona(pop); }, { passive: true });
    addEventListener("keydown", function (e) { if (e.key === "Escape") fecha(); });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (!en.isIntersecting) return; D2.forEach(function (d, i) { if (d.alvo === en.target && !vistos[i] && i > 0) { avisa(i); } }); }); }, { rootMargin: "0px 0px -45% 0px" });
      D2.forEach(function (d, i) { if (d.alvo && i > 0) io.observe(d.alvo); });
    }
    setTimeout(function () { if (!window.PT_PASSO) avisa(0); }, 900);
    // V23: a cada passo o tripulante troca de pose e comenta; passo concluído = pulinho
    function poseDock(ps) { var f = dock.querySelector(".j-trip-fig"); if (!f || f.getAttribute("data-pose") === ps) return; f.setAttribute("data-pose", ps); f.classList.add("troca"); setTimeout(function () { f.innerHTML = figuraViva(p, "", "p-" + ps); f.classList.remove("troca"); }, 260); }
    function passo(d) { if (!d) return; poseDock(d.pose); ultPop = 0; setTimeout(function () { avisa(0, d.txt, d.k); }, d.ini ? 1100 : 380); }
    document.addEventListener("pt:passo", function (e) { passo(e.detail); });
    // V37: o tripulante reage a cada exercício (comemora no acerto, pensa no erro) e depois volta à pose do passo
    document.addEventListener("jg:reage", function (e) { var ps = e.detail; if (ps === "comemora") { dock.classList.remove("pula"); void dock.offsetWidth; dock.classList.add("pula"); } poseDock(ps); clearTimeout(poseDock.t); poseDock.t = setTimeout(function () { poseDock((window.PT_PASSO && window.PT_PASSO.pose) || "fala"); }, ps === "comemora" ? 2600 : 3400); });
    if (window.PT_PASSO) passo(window.PT_PASSO);
    var nvP = document.getElementById("au-passos"), oks = nvP ? nvP.querySelectorAll(".ok").length : 0;
    if (nvP) new MutationObserver(function () { var n = nvP.querySelectorAll(".ok").length; if (n > oks) { dock.classList.remove("pula"); void dock.offsetWidth; dock.classList.add("pula"); poseDock("comemora"); clearTimeout(poseDock.t); poseDock.t = setTimeout(function () { if (window.PT_PASSO) poseDock(window.PT_PASSO.pose); }, 3200); } oks = n; }).observe(nvP, { attributes: true, subtree: true, attributeFilter: ["class"] });
    // reações ao progresso
    var ja = {};
    setInterval(function () {
      var L = [].slice.call(document.querySelectorAll(".pa li")), tx = L.map(function (li) { return li.textContent; }).join("|");
      var leit = (tx.match(/Leitura\D*(\d+)%/) || [])[1] | 0, conc = L.some(function (li) { return /conclu/i.test(li.textContent) && li.classList.contains("feito"); });
      var qz = L.some(function (li) { return /Teste/i.test(li.textContent) && li.classList.contains("feito"); });
      var e = conc ? "c" : qz ? "q" : leit >= 100 ? "l100" : leit >= 50 ? "l50" : "";
      if (!e || ja[e]) return; ja[e] = 1; ultPop = 0;
      avisa(0, { l50: "Metade do texto lido. Tá indo muito bem!", l100: "Texto fechado! Agora testa nos exercícios e no teste rápido.", q: "Teste feito. Errou alguma? Lê o comentário: erro também ensina.", c: "Mais uma estrela acesa. Mandou bem demais!" }[e]);
    }, 2000);
  }

  // ---------- títulos de tela no estilo de jogo (ícone + rótulo pequeno + nome)
  function cabecalhos() {
    var nomes = { inicio: ["Terminal", "Resumo"], formulario: ["Arquivo", "Formulário"], arcade: ["Fliperama de bordo", "Arcade"], jornada: ["Campanha principal", "Modo História"], trilhas: ["Caminhos prontos", "Trilhas"], plano: ["Missões", "Plano de estudos"], ranking: ["Classificação", "Ranking"], conquistas: ["Registro", "Conquistas"], desempenho: ["Terminal", "Desempenho"], questoes: ["Treino", "Simulados"], flashcards: ["Treino", "Flashcards"], laboratorio: ["Simulação", "Laboratório"], glossario: ["Banco de dados", "Fórmulas"], bibliografia: ["Banco de dados", "Bibliografia"], oficiais: ["Acervo público", "Materiais oficiais"] };
    var n = nomes[PG]; if (!n || document.querySelector(".j-tela")) return;
    var m = document.getElementById("pt"); if (!m) return;
    m.insertAdjacentHTML("beforebegin", '<div class="j-tela"><span class="j-logo"></span><div><small>' + n[0] + "</small><b>" + n[1] + "</b></div>" + (eu() ? '<button class="j-mini" data-jtroca title="Seu tripulante"><img src="' + RT(eu().id) + '" alt=""></button>' : "") + "</div>");
  }

  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && n.classList && (n.classList.contains("j-sel") || n.classList.contains("j-diaria"))) setTimeout(function () { n.classList.add("j-vis"); }, 950); }); }); }).observe(document.body, { childList: true, subtree: true });
  function anima() {
    if (!document.querySelector(".j-ceu")) document.body.insertAdjacentHTML("afterbegin", '<div class="j-ceu" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // números contam até o valor (V86: só na primeira visita, não a cada troca de página)
    if (!PRONTA) document.querySelectorAll("#pt b, #pt strong, .jm-r > span").forEach(function (e) {
      var t = e.lastChild; if (!t || t.nodeType !== 3 || e.dataset.jc) return;
      var s = t.textContent.trim(); if (!/^(\d{1,3}(\.\d{3})+|\d+)$/.test(s)) return;
      var v = +s.replace(/\./g, ""); if (v < 10 || v > 999999) return; e.dataset.jc = 1;
      var t0 = performance.now(), d = 1000;
      (function f(now) { var k = Math.min(1, (now - t0) / d); k = 1 - Math.pow(1 - k, 3); t.textContent = Math.round(v * k).toLocaleString("pt-BR"); if (k < 1) requestAnimationFrame(f); })(t0);
    });
    // blocos abaixo da dobra entram ao rolar
    var fila = [], vis = {};
    document.querySelectorAll("#pt .dr, #pt .dl-k, #pt .dl-card, #pt .dr-card > header, #pt .cat-area > h3, #pt .bx-aula, #pt .exq, #pt .pt-main section, #pt .pt-main h2, #pt .discs > *, #pt .cons > *, #pt .lab-grade > *, #pt .sims-g > *, #pt .cds-l > *, #pt .emb, #pt .fig, #pt .pt-lado > *, #pt .tri-l > *, #pt .loja > *").forEach(function (el) {
      if (el.classList.contains("j-rev") || el.closest(".j-rev")) return;
      var r = el.getBoundingClientRect(); if (r.top < innerHeight * .92 || r.height === 0) return;
      var pai = el.parentElement, n = vis[pai.className] = (vis[pai.className] || 0) + 1;
      el.style.setProperty("--rd", ((n - 1) % 5) * 70 + "ms"); el.classList.add("j-rev"); fila.push(el);
    });
    if (!fila.length) return;
    var pend = false;
    function confere() {
      pend = false; var lim = innerHeight * .96;
      fila = fila.filter(function (el) {
        if (el.getBoundingClientRect().top > lim) return true;
        el.classList.add("j-rev-on");
        setTimeout(function () { el.classList.remove("j-rev", "j-rev-on"); el.style.removeProperty("--rd"); }, 1300);
        return false;
      });
      if (!fila.length) { removeEventListener("scroll", rola); removeEventListener("resize", rola); }
    }
    function rola() { if (!pend) { pend = true; requestAnimationFrame(confere); } }
    addEventListener("scroll", rola, { passive: true }); addEventListener("resize", rola);
    setTimeout(confere, 120);
  }
  // V86: com o retrato salvo a página já nasce montada; nada entra depois empurrando o resto
  var PRONTA = document.documentElement.classList.contains("pt-cache");
  function ja(teste, fn, max) { var el = teste(); if (el) fn(el); else espera(teste, fn, max); }
  function montaTudo() {
    cabecalhos();
    var p = eu(); if (!p) return;
    var j = J(), lv = nivel(D.luz);
    if (j.lv && lv > j.lv) { var r = RECOMP.filter(function (x) { return x.lv > j.lv && x.lv <= lv; }).pop(); if (r) setTimeout(function () { novoRecurso(r); }, 900); }
    j.lv = lv; salvaJ(j);
    // o seu avatar vira o retrato do tripulante (barra do topo, ranking)
    var troca = function () { [].forEach.call(document.querySelectorAll("#pt-barra .pt-av, .pt-eu .pt-av"), function (a) { if (!a.querySelector(".j-eu-av")) a.innerHTML = '<img class="j-eu-av" src="' + RT(p.id) + '" alt="">'; });
      [].forEach.call(document.querySelectorAll(".rank li, .rank > *, .pod, .rk2-lista li.eu, .rk2-p.eu"), function (r) { if (/(^|\s)Você(\s|$)/.test(r.textContent) || r.classList.contains("eu")) { var a = r.querySelector(".pt-av, .rk2-av, .rk2-a"); if (a && !a.querySelector(".j-eu-av")) { var md = a.querySelector(".rk-med"); a.innerHTML = '<img class="j-eu-av" src="' + RT(p.id) + '" alt="">'; if (md) a.appendChild(md); } } }); };
    troca(); setTimeout(troca, 1500); setTimeout(troca, 4000);
    cartaoMenu(p); setTimeout(function () { cartaoMenu(p); }, 1500);
    setTimeout(diaria, 1400);
    ja(function () { var m = document.getElementById("pt"); return m && m.querySelector("h1, .pt-topo, .pt-cab") ? m : null; }, function () { if (PRONTA) return bannerTela(p); setTimeout(function () { bannerTela(p); }, PG === "conquistas" || PG === "ranking" ? 700 : 0); }, 60);
    guardaPagina(); travas(); var trT = 0; new MutationObserver(function () { clearTimeout(trT); trT = setTimeout(travas, 80); }).observe(document.getElementById("pt") || B, { childList: true, subtree: true });
    setTimeout(checaReliquias, 2600); setTimeout(anima, 60);
    if (PG === "inicio") montaHome();
    if (PRONTA) lyDock();
    setTimeout(function () { lyraFala(PG, false); }, PG === "inicio" ? 1800 : 1200);
    if (PG === "plano") montaPlano();
    if (PG === "aula") espera(function () { return document.querySelector(".pa li"); }, montaAula, 120);
  }
  // ---------- V14: inventário, itens e relíquias (as disciplinas avançadas abrem com a relíquia da disciplina anterior)
  var PC = window.PT_CURSOS || {}, MODS = {};
  Object.keys(PC).forEach(function (c) { (PC[c].modulos || []).forEach(function (m, mi) { MODS[m.slug] = { c: c, mi: mi, m: m }; }); });
  // pré-requisitos: cada disciplina pede a relíquia (aula final concluída) das disciplinas da lista
  var PRE = {
    "mecanica-fisica-i": ["fundamentos-de-fisica"], "oscilacoes-ondas-e-calor-fisica-ii": ["mecanica-fisica-i"], "eletromagnetismo-fisica-iii": ["oscilacoes-ondas-e-calor-fisica-ii"],
    "optica": ["oscilacoes-ondas-e-calor-fisica-ii"], "fisica-experimental": ["fundamentos-de-fisica"], "circuitos-eletricos": ["eletromagnetismo-fisica-iii"],
    "termodinamica": ["oscilacoes-ondas-e-calor-fisica-ii"], "mecanica-dos-fluidos": ["mecanica-fisica-i", "calculo-i"], "fisica-moderna-fisica-iv": ["eletromagnetismo-fisica-iii"],
    "fisica-avancada-analitica-quantica-e-estatistica": ["fisica-moderna-fisica-iv", "equacoes-diferenciais"],
    "calculo-i": ["pre-calculo"], "calculo-ii-e-iii": ["calculo-i"], "algebra-linear": ["pre-calculo"], "equacoes-diferenciais": ["calculo-ii-e-iii"],
    "probabilidade-e-estatistica": ["combinatoria-probabilidade-e-sequencias", "calculo-i"], "calculo-numerico": ["calculo-i", "algebra-linear"], "metodos-matematicos": ["equacoes-diferenciais", "algebra-linear"],
    "mecanica-celeste": ["astronomia-de-posicao", "mecanica-fisica-i"], "radiacao-e-estrelas": ["astronomia-de-posicao"], "galaxias-e-cosmologia": ["radiacao-e-estrelas"],
    "relatividade-geral-e-ondas-gravitacionais": ["fisica-moderna-fisica-iv", "mecanica-celeste"]
  };
  // relíquia de cada disciplina: o objeto da capa
  var RELIQ = {
    "fundamentos-de-fisica": ["Dinamômetro de latão", "Mede força em newtons. Quem segura este aqui já sabe que unidade não é detalhe."],
    "mecanica-fisica-i": ["Plano inclinado", "Rampa, polia e bloco: o laboratório inteiro das leis de Newton numa mesa."],
    "oscilacoes-ondas-e-calor-fisica-ii": ["Diapasão ressonante", "Vibra numa frequência só. Bate nele e a onda aparece."],
    "eletromagnetismo-fisica-iii": ["Ímã de ferradura", "As linhas de campo saem de um polo e voltam no outro. Dá para ver a limalha dançar."],
    "optica": ["Prisma de quartzo", "Separa a luz branca em todas as cores, do jeito que Newton fez em 1666."],
    "fisica-experimental": ["Paquímetro de precisão", "Décimo de milímetro, com incerteza e tudo. Medir bem é metade da física."],
    "circuitos-eletricos": ["Válvula termiônica", "A avó do transistor. Brilha quando a corrente passa."],
    "termodinamica": ["Máquina a pistão", "Calor vira trabalho, e sempre sobra um pouco de entropia."],
    "mecanica-dos-fluidos": ["Tubo de Venturi", "Onde o tubo afina, a velocidade sobe e a pressão cai. Bernoulli explica."],
    "fisica-moderna-fisica-iv": ["Modelo atômico", "Órbitas quantizadas em volta do núcleo: o átomo de Bohr na palma da mão."],
    "fisica-avancada-analitica-quantica-e-estatistica": ["Orbital na esfera", "Uma nuvem de probabilidade presa no vidro. Onde está o elétron? Depende."],
    "pre-calculo": ["Compasso de desenho", "Círculo perfeito, raio constante. Toda a trigonometria começa aqui."],
    "geometria-plana-e-espacial": ["Dodecaedro de ametista", "Doze faces pentagonais, um dos cinco sólidos de Platão."],
    "combinatoria-probabilidade-e-sequencias": ["Dados de cristal", "Um d20 e um d6. Quantas combinações? A combinatória responde."],
    "calculo-i": ["Curva francesa", "A reta tangente encosta num ponto só: é a derivada desenhada."],
    "calculo-ii-e-iii": ["Superfície de fios", "Uma sela feita de retas. Integral dupla nunca mais vai parecer abstrata."],
    "algebra-linear": ["Cubo de vetores", "Três vetores, uma base. Todo o espaço cabe dentro deste cubo."],
    "equacoes-diferenciais": ["Pêndulo duplo", "Determinístico e mesmo assim imprevisível. Bem-vindo ao caos."],
    "probabilidade-e-estatistica": ["Tabuleiro de Galton", "Bolinhas caindo ao acaso formam a curva normal. Sempre."],
    "calculo-numerico": ["Aritmômetro", "A calculadora de manivela. Erro de arredondamento incluso."],
    "metodos-matematicos": ["Engrenagens de Fourier", "Qualquer onda vira soma de senos. As engrenagens fazem a conta."],
    "astronomia-de-posicao": ["Astrolábio", "Mede a altura das estrelas e diz onde e quando você está."],
    "mecanica-celeste": ["Planetário mecânico", "Os planetas girando nas órbitas de Kepler, com engrenagem."],
    "radiacao-e-estrelas": ["Estrela no frasco", "Uma estrela miniatura. O espectro dela diz do que ela é feita."],
    "galaxias-e-cosmologia": ["Galáxia na esfera", "Cem bilhões de estrelas num globo de vidro."],
    "relatividade-geral-e-ondas-gravitacionais": ["Relógio curvado", "Perto da massa o tempo anda mais devagar. Este relógio sabe disso."]
  };
  var INV = {
    poeira: { n: "Poeira estelar", r: 3, t: "Material", d: "Pó de estrela recolhido nas noites de estudo.", como: "Dias 1 a 6 do diário de bordo e a missão diária de concluir 1 conteúdo.", usa: "Junte 10 para montar um Cartão de acesso." },
    frag: { n: "Fragmento de pulsar", r: 4, t: "Material", d: "Um pedaço de anel com luz de estrela de nêutrons.", como: "Semanais de conteúdos e de questões e o baú de 500 de atividade.", usa: "Junte 5 para formar 1 Pulsar, a moeda do Sinal." },
    ampulheta: { n: "Ampulheta estelar", r: 4, img: "m-noites", t: "Consumível", d: "A areia é feita de estrelas e corre ao contrário quando precisa.", como: "Dia 7 do diário de bordo e a semanal de estudar em 3 dias.", usa: "Faltou um dia? Ela segura a sequência do diário de bordo." },
    cartao: { n: "Cartão de acesso", r: 5, t: "Chave", d: "Abre as portas reservadas da estação.", como: "Semana completa de missões ou 10 Poeiras estelares.", usa: "Libera na hora um item exclusivo da Loja: moldura, cenário ou título." }
  };
  function imgInv(id) { return (INV[id] && INV[id].img) || id; }
  function qtd(id) { if (vip()) return 99; return (J().inv || {})[id] || 0; }
  function pk(c, i) { var a = PC[c] && PC[c].aulas[i - 1]; return c + "-" + (a && a[4] || i); }
  function feitaK(c, i) { return !!(D.feitas && D.feitas[pk(c, i)]); }
  function aulaFinal(slug) { var x = MODS[slug]; return x ? x.m.ini + x.m.n - 1 : 0; }
  function temRel(slug) { if (vip()) return true; var x = MODS[slug]; return !!x && feitaK(x.c, aulaFinal(slug)); }
  function iniciada(slug) { var x = MODS[slug]; if (!x) return false; for (var i = x.m.ini; i < x.m.ini + x.m.n; i++) if (feitaK(x.c, i)) return true; return false; }
  // V81 (28/12): a pedido do Bruno nenhuma disciplina fica trancada; as relíquias viram só coleção. Para voltar com a trava: TRAVA = true
  var TRAVA = false;
  function aberta(slug) { if (!TRAVA || vip() || !MODS[slug]) return true; return iniciada(slug) || !!(J().abreD || {})[slug] || (PRE[slug] || []).every(temRel); }
  function custoAbrir(s) { return (PRE[s] || []).filter(function (q) { return !temRel(q); }).length * 150; }  // V46: cada relíquia que falta = 150 fótons
  function prof(slug) { var p = PRE[slug] || []; return p.length ? 1 + Math.max.apply(null, p.map(prof)) : 0; }
  function rRel(slug) { var d = prof(slug); return d >= 3 ? 5 : d >= 1 ? 4 : 3; }
  function liberaQuem(slug) { return Object.keys(PRE).filter(function (k) { return PRE[k].indexOf(slug) >= 0; }); }
  function nomeDisc(slug) { var x = MODS[slug]; return x ? x.m.t : slug; }
  // ganhar itens: guarda no inventário e mostra a tela de itens obtidos
  function ganha(lista, tit) {
    var j = J(); j.inv = j.inv || {};
    lista.forEach(function (x) { if (INV[x[0]]) j.inv[x[0]] = (j.inv[x[0]] || 0) + x[1]; });
    salvaJ(j);
    obtidos(lista.map(function (x) { return x[0] === "foton" ? { img: "foton", r: 3, q: x[1], n: "Fótons" } : x[0] === "pulsar" ? { img: "pulsar", r: 5, q: x[1], n: "Pulsar" } : { img: imgInv(x[0]), r: INV[x[0]].r, q: x[1], n: INV[x[0]].n }; }), tit);
  }
  function gasta(id, q) { if (vip()) return true; var j = J(); j.inv = j.inv || {}; if ((j.inv[id] || 0) < q) return false; j.inv[id] -= q; salvaJ(j); return true; }
  function cartoes(L) { return L.map(function (x) { var f = x[0] === "foton", u = x[0] === "pulsar"; return '<div class="jo-it">' + item(f || u ? x[0] : imgInv(x[0]), { r: f ? 3 : u ? 5 : INV[x[0]].r, q: "×" + x[1] }) + "<b>" + esc(f ? "Fótons" : u ? "Pulsar" : INV[x[0]].n) + "</b></div>"; }).join(""); }
  // itens obtidos: popup pequeno no centro (V78), sem tela cheia
  function obtidos(lista, tit, sub) {
    if (!lista.length) return;
    var o = document.createElement("div"); o.className = "j-obt jdp";
    o.innerHTML = '<div class="jdp-c"><h3>' + esc(tit || "Itens obtidos") + "</h3>" + (sub ? "<p>" + esc(sub) + "</p>" : "")
      + '<div class="jdp-l">' + lista.map(function (x) { return '<div class="jo-it">' + item(x.img, { r: x.r, q: x.q != null ? "×" + x.q : null }) + "<b>" + esc(x.n) + "</b></div>"; }).join("") + '</div><button type="button" class="jdp-b">Continuar</button></div>';
    document.body.appendChild(o); setTimeout(function () { o.classList.add("on"); }, 30);
    o.addEventListener("click", function () { o.classList.add("sai"); setTimeout(function () { o.remove(); }, 240); atualizaAv(); });
  }
  // relíquias novas desde a última visita
  function checaReliquias() {
    if (vip() || !D.feitas) return;
    var j = J(), vis = j.relV || [], nov = Object.keys(MODS).filter(function (s) { return RELIQ[s] && temRel(s) && vis.indexOf(s) < 0; });
    if (!nov.length) return;
    j.relV = vis.concat(nov); salvaJ(j);
    var lib = []; if (TRAVA) nov.forEach(function (s) { liberaQuem(s).forEach(function (k) { if (aberta(k) && lib.indexOf(k) < 0) lib.push(k); }); });
    obtidos(nov.map(function (s) { return { img: s, r: rRel(s), n: RELIQ[s][0] }; }), nov.length > 1 ? "Relíquias obtidas" : "Relíquia obtida",
      lib.length ? "Disciplina liberada: " + lib.map(nomeDisc).join(", ") : "Guardada no inventário.");
    travas();
  }
  // depois de concluir uma aula, relê o progresso e entrega a relíquia na hora
  function releProgresso() {
    var fb = window.firebase; if (!fb || !U) return;
    fb.firestore().doc("progresso_teste/" + U.uid).get().then(function (r) { var p = r.exists ? r.data() : {}; D.feitas = p.aulas || {}; checaReliquias(); });
  }
  // ---------- disciplinas trancadas
  function slugDoLink(h) {
    var m = /\/disciplinas\/([a-z0-9-]+)\/?$/.exec(h || ""); if (m && MODS[m[1]]) return m[1];
    m = /\/aula\/([a-z]+)\/(\d+)\/?$/.exec(h || ""); if (m && PC[m[1]]) { var a = PC[m[1]].aulas[+m[2] - 1]; if (a) return PC[m[1]].modulos[a[2]].slug; }
    return null;
  }
  function travas() {
    if (!TRAVA || vip()) return;
    [].forEach.call(document.querySelectorAll("a.disc"), function (a) {
      var s = slugDoLink(a.getAttribute("href")); if (!s) return;
      var tr = !aberta(s); a.classList.toggle("j-trancada", tr);
      var t = a.querySelector(".j-tranca");
      if (tr && !t) a.querySelector(".capa") && a.querySelector(".capa").insertAdjacentHTML("beforeend", '<span class="j-tranca">' + IC.cad + "<em>Requer</em>" + (PRE[s] || []).map(function (q) { return '<img class="' + (temRel(q) ? "ok" : "") + '" src="' + ITM + q + '.webp" alt="" title="' + esc(RELIQ[q][0]) + '">'; }).join("") + "</span>");
      if (!tr && t) t.remove();
    });
  }
  function telaTranca(s, fixa) {
    var p = eu(), o = document.createElement("div"); o.className = "j-sel j-tr";
    var req = PRE[s] || [];
    o.innerHTML = '<div class="j-sel-in jtr-in">' + (fixa ? "" : '<button class="j-x" data-jx aria-label="Fechar"></button>')
      + (p ? '<div class="jtr-fig">' + figuraViva(p, "", "p-fala") + "</div>" : "")
      + '<div class="jtr-pan"><p class="jf-tag">' + IC.cad + " Disciplina trancada</p><h3>" + esc(nomeDisc(s)) + '</h3><p class="j-d">Para abrir, você precisa ' + (req.length > 1 ? "destas relíquias" : "desta relíquia") + ". Cada relíquia sai no conteúdo final da disciplina anterior.</p>"
      + '<div class="jtr-req">' + req.map(function (q) {
        var ok = temRel(q), x = MODS[q], fin = aulaFinal(q), au = PC[x.c].aulas[fin - 1];
        return '<div class="jtr-r' + (ok ? " ok" : "") + '">' + item(q, { r: rRel(q), st: 0, cls: ok ? "" : "sil-i" }) + '<div><b>' + esc(RELIQ[q][0]) + (ok ? ' <span class="jtr-ok">✓ no inventário</span>' : "") + "</b><small>" + (ok ? "Você já tem." : "Conclua o conteúdo final de " + esc(x.m.t) + ": “" + esc(au ? au[0] : "") + "”") + "</small>"
          + (ok ? "" : '<a class="jtr-ir" href="' + R + "aula/" + x.c + "/" + fin + '/">Ir para o conteúdo final</a> <a class="jtr-ir sec" href="' + R + "disciplinas/" + q + '/">Ver disciplina</a>') + "</div></div>";
      }).join("") + "</div>"
      + (p ? '<p class="jtr-fala"><b>' + esc(p.n) + "</b> “Essa aqui depende da anterior. Fecha a outra primeiro que a gente chega com a base pronta.”</p>" : "")
      + '<div class="jtr-pago"><div><b>Ou abra agora com fótons</b><small>' + custoAbrir(s) + " fótons · você tem " + poeira() + ". Fótons saem de missões, do laço diário e das estrelas do Arcade.</small></div>" + '<button class="j-bt sec" data-jabre="' + s + '"' + (poeira() < custoAbrir(s) ? " disabled" : "") + ">Abrir por " + custoAbrir(s) + " fótons</button></div>"
      + (fixa ? '<a class="j-bt" href="' + R + 'disciplinas/">Voltar para as disciplinas</a>' : '<button class="j-bt" data-jinv>Abrir o inventário</button>') + "</div></div>";
    document.body.appendChild(o); document.body.classList.add("j-trava");
    o.addEventListener("click", function (e) { if (e.target.closest("[data-jx]") || (!fixa && e.target === o)) { o.remove(); document.body.classList.remove("j-trava"); } });
    o.addEventListener("click", function (e) { var b = e.target.closest("[data-jabre]"); if (!b) return; var c = custoAbrir(s), j = J(); if (poeira() < c) return; j.gasto = (j.gasto || 0) + c; j.abreD = j.abreD || {}; j.abreD[s] = 1; salvaJ(j); o.remove(); document.body.classList.remove("j-trava"); travas(); obtidos([{ img: "foton", r: 3, q: null, n: c + " fótons usados" }], "Disciplina aberta", nomeDisc(s) + " está liberada. Bons estudos."); if (fixa) setTimeout(function () { location.reload(); }, 1600); });
  }
  function guardaPagina() {
    if (vip()) return;
    var s = null;
    if (PG === "disciplina") s = slugDoLink(location.pathname);
    else if (PG === "aula") { var c = B.getAttribute("data-curso"), i = +B.getAttribute("data-aula"); if (PC[c] && PC[c].aulas[i - 1]) s = PC[c].modulos[PC[c].aulas[i - 1][2]].slug; }
    if (s && !aberta(s)) { B.classList.add("j-pg-trancada"); telaTranca(s, true); }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href]"); if (!a || vip() || !D.feitas || e.target.closest(".j-tr")) return;
    var s = slugDoLink(a.getAttribute("href")); if (s && !aberta(s)) { e.preventDefault(); e.stopPropagation(); telaTranca(s, false); }
  }, true);
  // ---------- inventário
  function inventario(aba, sel) {
    aba = aba || "tudo";
    var m = document.createElement("div"); m.className = "j-sel j-inv";
    function lista() {
      var mats = Object.keys(INV).map(function (id) { return { id: id, img: imgInv(id), r: INV[id].r, q: qtd(id), n: INV[id].n, tem: qtd(id) > 0 }; });
      var rel = Object.keys(RELIQ).map(function (s) { return { id: s, img: s, r: rRel(s), n: RELIQ[s][0], rel: 1, tem: temRel(s) }; })
        .sort(function (a, b) { return (b.tem - a.tem) || (a.r - b.r); });
      var moe = [{ id: "_foton", img: "foton", r: 3, q: poeira(), n: "Fótons", tem: 1 }, { id: "_pulsar", img: "pulsar", r: 5, q: pulsares(), n: "Pulsar", tem: 1 }];
      return aba === "rel" ? rel : aba === "mat" ? moe.concat(mats) : moe.concat(mats.filter(function (x) { return x.tem; })).concat(rel.filter(function (x) { return x.tem; }));
    }
    function detalhe(x) {
      if (!x) return '<p class="j-d">Seu inventário está vazio por enquanto. Estude, cumpra missões e entre todo dia: os itens chegam sozinhos.</p>';
      var h = '<div class="jinv-big">' + item(x.img, { r: x.r, cls: x.tem ? "" : "sil-i" }) + "</div><h3>" + esc(x.tem || !x.rel ? x.n : "Relíquia desconhecida") + '</h3><p class="j-t">' + (x.rel ? "Relíquia · " + esc(nomeDisc(x.id)) : x.id[0] === "_" ? "Moeda" : esc(INV[x.id].t)) + " · " + new Array(x.r + 1).join("★") + "</p>";
      if (x.rel) {
        var lib = TRAVA ? liberaQuem(x.id) : [];
        h += '<p class="j-d">' + (x.tem ? esc(RELIQ[x.id][1]) : "Conclua o conteúdo final de " + esc(nomeDisc(x.id)) + " para receber esta relíquia.") + "</p>"
          + (lib.length ? '<p class="jinv-k">Libera</p><ul class="jinv-lib">' + lib.map(function (k) { var falta = (PRE[k] || []).filter(function (q) { return !temRel(q); }).length; return '<li class="' + (aberta(k) ? "ok" : "") + '"><img src="' + ITM + k + '.webp" alt="">' + esc(nomeDisc(k)) + (aberta(k) ? " <em>aberta</em>" : falta > 1 || (falta === 1 && x.tem) ? " <em>falta outra relíquia</em>" : "") + "</li>"; }).join("") + "</ul>" : '<p class="jinv-k">É o troféu de quem fechou a disciplina.</p>');
        if (!x.tem) h += '<a class="j-bt" href="' + R + "aula/" + MODS[x.id].c + "/" + aulaFinal(x.id) + '/">Ir para o conteúdo final</a>';
      } else if (x.id === "_foton") h += '<p class="j-d">A moeda da Loja. Vem dos conteúdos, questões, flashcards, missões e do diário de bordo.</p><button class="j-bt" data-jloja>Abrir a Loja</button>';
      else if (x.id === "_pulsar") h += '<p class="j-d">A moeda rara do Sinal. Vem do dia 7 do diário, de cada nível novo, da semana completa e dos fragmentos de pulsar.</p><button class="j-bt" data-jsinal>Abrir o Sinal</button>';
      else {
        var it = INV[x.id];
        h += '<p class="j-d">' + esc(it.d) + '</p><p class="jinv-k">Como conseguir</p><p class="j-d">' + esc(it.como) + '</p><p class="jinv-k">Para que serve</p><p class="j-d">' + esc(it.usa) + "</p>";
        if (x.id === "frag") h += '<button class="j-bt" data-jcraft="frag"' + (qtd("frag") < 5 ? " disabled" : "") + ">" + (qtd("frag") < 5 ? "Faltam " + (5 - qtd("frag")) + " fragmentos" : "Formar 1 Pulsar (5 fragmentos)") + "</button>";
        if (x.id === "poeira") h += '<button class="j-bt" data-jcraft="poeira"' + (qtd("poeira") < 10 ? " disabled" : "") + ">" + (qtd("poeira") < 10 ? "Faltam " + (10 - qtd("poeira")) + " poeiras" : "Montar 1 Cartão de acesso (10 poeiras)") + "</button>";
        if (x.id === "cartao") h += '<button class="j-bt" data-jloja="tit"' + (qtd("cartao") ? "" : " disabled") + ">Usar na Loja</button>";
      }
      return h;
    }
    function desenha() {
      var L = lista(), cur = L.filter(function (x) { return x.id === sel; })[0] || L[0];
      if (cur) sel = cur.id;
      var nRel = Object.keys(RELIQ).filter(temRel).length;
      m.innerHTML = '<div class="j-sel-in jinv-in"><header class="j-cab"><span class="j-logo"></span><div><small>Estação Estrela Negra</small><b>Inventário</b></div><span class="j-idx jl-saldo"><i class="j-pu"></i>' + pulsares() + ' <em>Pulsar</em></span><span class="j-idx jl-saldo"><i class="j-po"></i>' + fmt(poeira()) + ' <em>fótons</em></span><button class="j-x" data-jx aria-label="Fechar"></button></header>'
        + '<nav class="j-fil">' + [["tudo", "Tudo"], ["mat", "Materiais"], ["rel", "Relíquias <small>" + nRel + "/" + Object.keys(RELIQ).length + "</small>"]].map(function (a) { return '<button data-jia="' + a[0] + '" class="' + (a[0] === aba ? "on" : "") + '">' + a[1] + "</button>"; }).join("") + "</nav>"
        + '<div class="jinv-grade j13-st">' + L.map(function (x) { return '<button class="jinv-it' + (x.id === sel ? " on" : "") + (x.tem ? "" : " falta") + '" data-jis="' + x.id + '">' + item(x.img, { r: x.r, q: x.q != null ? fmt(x.q) : x.rel ? (x.tem ? "✓" : "?") : null, cls: x.tem ? "" : "sil-i" }) + "</button>"; }).join("") + "</div>"
        + '<aside class="j-pan jinv-pan">' + detalhe(cur) + "</aside></div>";
    }
    desenha(); document.body.appendChild(m); document.body.classList.add("j-trava");
    m.addEventListener("click", function (e) {
      var t = e.target.closest("[data-jia],[data-jis],[data-jcraft],[data-jx]"); if (!t || t.disabled) return;
      if (t.hasAttribute("data-jia")) { aba = t.getAttribute("data-jia"); sel = null; }
      else if (t.hasAttribute("data-jis")) sel = t.getAttribute("data-jis");
      else if (t.hasAttribute("data-jcraft")) {
        var k = t.getAttribute("data-jcraft");
        if (k === "frag" && gasta("frag", 5)) { var j = J(); j.pulC = (j.pulC || 0) + 1; salvaJ(j); obtidos([{ img: "pulsar", r: 5, q: 1, n: "Pulsar" }], "Pulsar formado", "Cinco fragmentos viraram uma estrela inteira."); }
        if (k === "poeira" && gasta("poeira", 10)) ganha([["cartao", 1]], "Cartão de acesso montado");
      } else { m.remove(); document.body.classList.remove("j-trava"); atualizaAv(); return; }
      desenha();
    });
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
  document.addEventListener("click", function (e) { if (e.target.closest("[data-jtroca]")) { e.preventDefault(); selecao(true); } else if (e.target.closest("[data-jloja]")) { e.preventDefault(); var lb = e.target.closest("[data-jloja]").getAttribute("data-jloja"); [].forEach.call(document.querySelectorAll(".j-sel"), function (x) { x.remove(); }); loja(lb || undefined); } else if (e.target.closest("[data-jinv]")) { e.preventDefault(); [].forEach.call(document.querySelectorAll(".j-sel"), function (x) { x.remove(); }); inventario(); } else if (e.target.closest("[data-concluir]")) { setTimeout(releProgresso, 2600); } else if (e.target.closest("[data-jmis]")) { e.preventDefault(); missoes(); } else if (e.target.closest("[data-jsinal]")) { e.preventDefault(); [].forEach.call(document.querySelectorAll(".j-sel"), function (x) { x.remove(); }); sinal(); } else if (e.target.closest(".jf-fig") && eu()) selecao(true); });

  // no site real o Firebase chega em partes (app, auth, firestore) e o pt.js inicia o app depois: espera tudo pronto
  // V45: com o retrato da última sessão (pt_snap, gravado pelo pt.js) a camada de jogo monta na hora, sem esperar o Firebase;
  // os números de verdade chegam depois e ficam valendo nas próximas telas
  var MONTOU = false, JSN = null; try { JSN = JSON.parse(localStorage.getItem("pt_snap") || "null"); } catch (e) {}
  if (JSN && JSN.v === 1 && JSN.uid && document.documentElement.classList.contains("pt-cache")) {
    try { var dj = JSON.parse(localStorage.getItem("pt_jsnap_" + JSN.uid) || "null"); if (dj) { U = { uid: JSN.uid, email: JSN.email, displayName: JSN.nome, photoURL: JSN.foto }; for (var kd in dj) D[kd] = dj[kd]; MONTOU = true; montaTudo(); } } catch (e) { console.warn("jogo retrato:", e); }
  }
  espera(function () { var f = window.firebase; return f && f.auth && f.firestore && (window.PT_DEMO || (f.apps && f.apps.length)) ? f : null; }, function () {
    carregaDados().then(function () {
      try { localStorage.setItem("pt_jsnap_" + U.uid, JSON.stringify(D)); } catch (e) {}
      if (MONTOU) return; MONTOU = true;
      montaTudo();
      // primeira vez: escolher o tripulante (depois das boas-vindas do pt.js, se estiverem abertas)
      if (!eu() && PG === "inicio") espera(function () { return !document.querySelector(".modal, .ob, [class*=modal].on") ? document.body : null; }, function () { setTimeout(function () { if (!eu()) selecao(false); }, 400); }, 400);
    }).catch(function (e) { console.warn("jogo:", e); });
  }, 400);
})();

/* Acabamento fino (18/12): imagens entram com fade e o conteúdo só anima na primeira montagem */
(function () {
  var H = document.documentElement;
  function marca(img) {
    if (img.dataset.imf || img.closest(".sk")) return; img.dataset.imf = 1;
    if (img.complete && img.naturalWidth) return;
    var feito = false, ok = function () { feito = true; if (img.classList.contains("im-ld")) { img.classList.remove("im-ld"); img.classList.add("im-ok"); } };
    img.addEventListener("load", ok, { once: true }); img.addEventListener("error", ok, { once: true });
    setTimeout(function () { if (!feito && !(img.complete && img.naturalWidth)) img.classList.add("im-ld"); }, 90);  // V45
  }
  function varre(r) { if (r.querySelectorAll) [].forEach.call(r.querySelectorAll("img"), marca); }
  varre(document);
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (n.tagName === "IMG") marca(n); else varre(n); } }); }); }).observe(document.body, { childList: true, subtree: true });
  function assenta() { setTimeout(function () { H.classList.add("pt-ok"); }, 1400); }
  if (document.readyState === "complete") assenta(); else addEventListener("load", assenta);
})();

/* celular: esconde os flutuantes ao rolar para baixo e mostra ao subir ou parar */
(function () {
  var y0 = scrollY, t = 0, B = document.body;
  addEventListener("scroll", function () {
    var y = scrollY, d = y - y0; y0 = y;
    if (Math.abs(d) < 4) return;
    B.classList.toggle("fl-some", d > 0 && y > 160);
    clearTimeout(t); t = setTimeout(function () { B.classList.remove("fl-some"); }, 1100);
  }, { passive: true });
})();

/* menu lateral: abre já mostrando o item ativo */
(function () {
  function foca() { if (document.documentElement.classList.contains("menu-ok")) return; var n = document.querySelector(".pt-nav"), a = n && n.querySelector("a.on"); if (!n || !a || n.scrollHeight <= n.clientHeight) return; var y = a.offsetTop - n.clientHeight / 2 + a.offsetHeight / 2; if (y > 0) n.scrollTop = y; }
  if (document.readyState === "complete") setTimeout(foca, 300); else addEventListener("load", function () { setTimeout(foca, 300); });
})();


/* ===================== V33 · 21/12 · exercícios que dão vontade de continuar =====================
   Cada acerto vale fótons (mais nos difíceis), acertos seguidos viram combo, 10 exercícios fecham a meta do dia
   e cada bloco tem 3 estrelas de maestria. Só o 1º acerto de cada exercício paga: refazer não rende de novo. */
(function () {
  var BASE = [4, 7, 12], META = 10, EST = [[0.4, 30], [0.75, 60], [1, 150]];
  function G() { return window.PT_JG; }
  function dia() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function est() { var j = G().J(), e = j.ex = j.ex || {}; e.pago = e.pago || {}; e.st = e.st || {}; e.combo = e.combo || 0; e.melhor = e.melhor || 0; if (!e.hoje || e.hoje.d !== dia()) { e.hoje = { d: dia(), n: 0, ok: 0, meta: 0 }; e.combo = 0; } return j; }
  function mult(c) { return c >= 10 ? 3 : c >= 5 ? 2 : c >= 3 ? 1.5 : 1; }
  function nivelDe(li) { var s = li.closest("[data-nv]"); if (s) return +s.getAttribute("data-nv") || 0; var t = ((li.querySelector(".nv") || {}).textContent || "").trim().charAt(0).toLowerCase(); return t === "d" ? 2 : t === "m" ? 1 : 0; }
  var FL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 3.500 5 5.500 5 10a5 5 0 0 1-10 0c0-1.800.8-3.200 1.800-4.200.3 1.400 1 2.300 1.900 2.700C10.400 8.700 11 5.500 12 3z"/></svg>';
  function hud() {
    var h = document.querySelector(".vx-hud");
    if (!h) { h = document.createElement("aside"); h.className = "vx-hud"; h.setAttribute("aria-live", "polite"); h.innerHTML = '<span class="vx-anel"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5"/><circle class="vx-arc" cx="18" cy="18" r="15.5" pathLength="100"/></svg><b></b></span><span class="vx-tx"><b></b><small></small></span><span class="vx-combo">' + FL + "<i></i></span>"; document.body.appendChild(h); }
    var e = est().ex, n = e.hoje.n, pc = Math.min(100, Math.round(100 * n / META));
    h.querySelector(".vx-arc").style.strokeDasharray = pc + " 100"; h.querySelector(".vx-anel b").textContent = n;
    h.querySelector(".vx-tx b").textContent = n >= META ? "Meta do dia batida" : "Meta do dia";
    h.querySelector(".vx-tx small").textContent = n >= META ? n + " exercícios hoje" : n + " de " + META + " exercícios";
    var c = h.querySelector(".vx-combo"); c.hidden = e.combo < 2; c.querySelector("i").textContent = "×" + e.combo; c.className = "vx-combo" + (e.combo >= 10 ? " c3" : e.combo >= 5 ? " c2" : e.combo >= 3 ? " c1" : "");
    h.classList.toggle("ok", n >= META); visto(); return h;
  }
  // o anel só aparece enquanto há exercício na tela (não cobre a leitura da teoria)
  function visto() {
    var h = document.querySelector(".vx-hud"); if (!h) return; var L = document.querySelectorAll(".exq"), on = false, H = innerHeight;
    for (var i = 0; i < L.length && !on; i++) { if (!L[i].offsetParent) continue; var r = L[i].getBoundingClientRect(); on = r.bottom > 80 && r.top < H - 80; }
    h.classList.toggle("on", on);
  }
  var vt = 0; addEventListener("scroll", function () { if (vt) return; vt = setTimeout(function () { vt = 0; visto(); }, 160); }, { passive: true });
  function voa(li, txt, cls) {
    var fb = li.querySelector(".exa-fb") || li, r = fb.getBoundingClientRect(), el = document.createElement("span");
    el.className = "vx-voa " + (cls || ""); el.innerHTML = txt; el.style.left = Math.min(innerWidth - 180, r.left + r.width - 150) + "px"; el.style.top = (r.top - 6) + "px";
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 1700);
  }
  function aviso(t, sub) { var el = document.createElement("div"); el.className = "vx-aviso"; el.innerHTML = "<b>" + t + "</b>" + (sub ? "<small>" + sub + "</small>" : ""); document.body.appendChild(el); requestAnimationFrame(function () { el.classList.add("on"); }); setTimeout(function () { el.classList.remove("on"); setTimeout(function () { el.remove(); }, 500); }, 3200); }
  // estrelas de maestria do bloco (página ?b=…)
  function blocoK() { var m = /[?&]b=([^&]+)/.exec(location.search); return m ? decodeURIComponent(m[1]) : null; }
  function estrelasDe(ok, tot) { var n = 0; EST.forEach(function (x) { if (tot && ok / tot >= x[0] - 1e-9) n++; }); return n; }
  function stHtml(n) { var h = ""; for (var i = 0; i < 3; i++) h += '<i class="' + (i < n ? "on" : "") + '"><svg viewBox="0 0 24 24"><path d="M12 2.8l2.85 5.9 6.45.9-4.700 4.550 1.150 6.450L12 17.550 6.250 20.600l1.150-6.450L2.700 9.600l6.450-.9z"/></svg></i>'; return h; }
  function maestria(pagar) {
    var k = blocoK(), ban = document.querySelector(".bx-ban .dl-ban-p"); if (!k || !ban) return;
    var tot = document.querySelectorAll(".bx-l .exq").length, ok = document.querySelectorAll(".bx-l .exq.fez").length; if (!tot) return;
    var n = estrelasDe(ok, tot), box = document.querySelector(".vx-st");
    if (!box) { ban.insertAdjacentHTML("afterend", '<div class="vx-st"><span class="vx-st-e"></span><span class="vx-st-t"></span></div>'); box = document.querySelector(".vx-st"); }
    var prox = EST[n], falta = prox ? Math.max(1, Math.ceil(prox[0] * tot - 1e-9) - ok) : 0;
    box.querySelector(".vx-st-e").innerHTML = stHtml(n);
    box.querySelector(".vx-st-t").innerHTML = n >= 3 ? "<b>Bloco dominado.</b> Todos os exercícios certos." : "<b>" + ok + " de " + tot + " certos.</b> " + (falta === 1 ? "Falta 1 acerto" : "Faltam " + falta + " acertos") + " para a " + (n + 1) + "ª estrela (+" + prox[1] + " fótons).";
    var al = G().alvo && G().alvo(), ab = document.querySelector(".vx-alvo");
    if (al) { if (!ab) { box.insertAdjacentHTML("afterend", '<button type="button" class="vx-alvo" data-jloja></button>'); ab = document.querySelector(".vx-alvo"); } ab.innerHTML = '<span class="vx-alvo-t">' + (al.falta ? "Objetivo: <b>" + al.n + "</b> · faltam " + al.falta + " fótons" : "Você já pode comprar <b>" + al.n + "</b>. Abrir a loja") + '</span><span class="vx-alvo-b"><i style="width:' + al.pc + '%"></i></span>'; } else if (ab) ab.remove();
    document.querySelectorAll(".bx-nv").forEach(function (sc) { var L = sc.querySelectorAll(".exq"), F = sc.querySelectorAll(".exq.fez"); sc.classList.toggle("vx-limpo", L.length > 0 && L.length === F.length); });
    var j = est(), tinha = j.ex.st[k] || 0;
    if (n > tinha) {
      j.ex.st[k] = n; var bonus = 0; for (var i = tinha; i < n; i++) bonus += EST[i][1];
      if (pagar) { j.gFot = (j.gFot || 0) + bonus; G().salva(j); box.classList.remove("ganhou"); void box.offsetWidth; box.classList.add("ganhou"); G().obtidos([{ img: "foton", r: n >= 3 ? 5 : 4, q: bonus, n: "Fótons" }], n >= 3 ? "Bloco dominado" : n + "ª estrela do bloco", n >= 3 ? "Todos os exercícios certos. Três estrelas." : "Continue: a próxima estrela vale mais."); }
      else G().salva(j);  // progresso antigo: registra as estrelas sem pagar de novo
    }
  }
  function cartoes() {  // estrelas nos cartões do catálogo de exercícios
    var st = est().ex.st; document.querySelectorAll("a.bl[href*='?b=']").forEach(function (a) { if (a.querySelector(".vx-mini")) return; var k = decodeURIComponent(a.getAttribute("href").split("?b=")[1] || ""), n = st[k] || 0; var alvo = a.querySelector(".dr-p"); if (alvo) alvo.insertAdjacentHTML("beforeend", '<span class="vx-mini" title="' + n + ' de 3 estrelas">' + stHtml(n) + "</span>"); });
  }
  function proximo(li) {  // botão para pular direto ao próximo exercício sem resposta
    if (window.PT_CENA && PT_CENA()) return;  // no pop-up da fase, o botão de seguir fica no rodapé
    if (li.querySelector(".vx-prox")) return; var L = [].slice.call(document.querySelectorAll(".exq")), i = L.indexOf(li), nx = null;
    for (var a = 1; a < L.length; a++) { var c = L[(i + a) % L.length]; if (!c.hidden && !c.classList.contains("fez") && !c.classList.contains("errou") && c.offsetParent) { nx = c; break; } }
    if (!nx) return; var fb = li.querySelector(".exa-fb"); if (!fb) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "vx-prox"; b.innerHTML = 'Próximo exercício <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    b.onclick = function () { nx.scrollIntoView({ behavior: "smooth", block: "center" }); var inp = nx.querySelector(".exa input"); if (inp) setTimeout(function () { inp.focus({ preventScroll: true }); }, 450); };
    fb.appendChild(b); setTimeout(function () { try { if (li.classList.contains("fez") && (!document.activeElement || document.activeElement === document.body || li.contains(document.activeElement))) b.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  document.addEventListener("pt:ex", function (ev) {
    if (!G() || !document.body.classList.contains("jogo")) return;
    var li = ev.target, d = ev.detail || {}, k = d.k; if (!li || !li.classList || !k) return;
    var j = est(), e = j.ex, lv = nivelDe(li), antes = e.pago[k];
    try { document.dispatchEvent(new CustomEvent("jg:reage", { detail: d.s ? "comemora" : "pensa" })); var ly = document.querySelector(".ly"); if (ly) { ly.classList.remove("vx-feliz", "vx-ops"); void ly.offsetWidth; ly.classList.add(d.s ? "vx-feliz" : "vx-ops"); setTimeout(function () { ly.classList.remove("vx-feliz", "vx-ops"); }, 1400); } } catch (eR) {}
    if (antes == null) e.hoje.n++;
    if (d.s) {
      e.combo++; if (e.combo > e.melhor) e.melhor = e.combo;
      if (antes !== 1) {
        var v = Math.round(BASE[lv] * mult(e.combo) * (antes === 0 ? 0.5 : 1)); e.pago[k] = 1; e.hoje.ok++; j.gFot = (j.gFot || 0) + v;
        try { G().vinculo(j); } catch (eV) {} try { if (antes == null && window.PT_LUZ) window.PT_LUZ([2, 3, 5][lv]); } catch (eL) {}
        voa(li, '<i class="j-po"></i>+' + v + " fótons" + (mult(e.combo) > 1 ? ' <em>combo ×' + e.combo + "</em>" : ""), mult(e.combo) > 1 ? "combo" : "");
      }
      if (e.combo === 3 || e.combo === 5 || e.combo === 10 || (e.combo > 10 && e.combo % 10 === 0)) aviso("Combo de " + e.combo + " acertos", "Cada acerto agora vale ×" + String(mult(e.combo)).replace(".", ",") + " fótons");
    } else {
      if (e.combo >= 3) aviso("Combo encerrado em " + e.combo, "Vê a resolução e começa outro.");
      e.combo = 0; if (antes == null) e.pago[k] = 0;
    }
    var bateu = e.hoje.n >= META && !e.hoje.meta; if (bateu) { e.hoje.meta = 1; j.gFot = (j.gFot || 0) + 50; }
    G().salva(j); var h = hud(); h.classList.remove("pulso"); void h.offsetWidth; h.classList.add("pulso");
    if (bateu) setTimeout(function () { G().obtidos([{ img: "foton", r: 4, q: 50, n: "Fótons" }], "Meta do dia batida", META + " exercícios resolvidos hoje. Amanhã tem de novo."); }, 900);
    setTimeout(function () { maestria(true); proximo(li); }, 60);
  });
  function monta() {
    if (!G() || !document.body.classList.contains("jogo")) return false;
    if (document.querySelector(".exq")) { hud(); maestria(false); }
    cartoes(); return true;
  }
  var t0 = Date.now(), iv = setInterval(function () { monta(); if (Date.now() - t0 > 20000) clearInterval(iv); }, 700);
})();

/* ===================== V34 · 21/12 · ligas =====================
   A luz acumulada põe cada aluno numa liga (Bronze → Estelar). O ranking mostra a sua liga, quanto falta para subir
   e a disputa só entre quem está no mesmo patamar. Subir de liga paga fótons uma única vez. */
(function () {
  var LG = [["Bronze", 0, "#B98562", 0], ["Prata", 200, "#98A1B4", 100], ["Ouro", 800, "#D9A63A", 200], ["Platina", 2000, "#5FB3C6", 400], ["Estelar", 4000, "#8762F3", 800]];
  function ligaDe(l) { var n = 0; LG.forEach(function (x, i) { if ((l || 0) >= x[1]) n = i; }); return n; }
  function selo(i, cls) { return '<span class="lg-selo ' + (cls || "") + '" style="--lg:' + LG[i][2] + '" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 3l17 9.500v19L24 45 7 31.500v-19z"/><path class="lg-s" d="M24 13.500l3.100 6.600 7.100.9-5.200 5 1.300 7.100L24 29.700l-6.300 3.400 1.300-7.100-5.200-5 7.100-.9z"/></svg></span>'; }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function seg() { var x = new Date(); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  window.PT_LIGA = { de: ligaDe, selo: selo, L: LG };
  document.addEventListener("pt:ranking", function (ev) {  // espera o jogo saber quem é o aluno, senão o estado iria para a chave errada
    var t = 0; (function vai() { if (window.PT_JG && window.PT_JG.pronto()) return desenha(ev); if (++t < 60) setTimeout(vai, 150); })();
  });
  function desenha(ev) {
    var G = window.PT_JG, d = ev.detail || {}, L = d.L || [], rk = document.getElementById("rk"), lista = rk && rk.querySelector(".rk2-lista"); if (!G || !lista || rk.querySelector(".lg")) return;
    var me = null; L.forEach(function (x) { if (x.id === d.eu) me = x; });
    var luz = me ? me.luz : 0, n = ligaDe(luz), prox = LG[n + 1], mesma = L.filter(function (x) { return ligaDe(x.luz) === n; }), pos = me ? mesma.indexOf(me) + 1 : 0;
    var j = G.J(), lg = j.liga = j.liga || {}, w = seg(), subiu = 0;
    if (lg.w !== w) { lg.w = w; lg.base = luz; }
    if (lg.max == null) lg.max = n; else if (n > lg.max) { for (var i = lg.max + 1; i <= n; i++) subiu += LG[i][3]; lg.max = n; j.gFot = (j.gFot || 0) + subiu; }
    G.salva(j);
    var sem = Math.max(0, luz - (lg.base || 0)), pc = prox ? Math.max(3, Math.min(100, Math.round(100 * (luz - LG[n][1]) / (prox[1] - LG[n][1])))) : 100;
    var h = '<section class="vp lg"><div class="lg-eu">' + selo(n, "g") + '<div><p class="vk">Sua liga</p><h3>Liga ' + LG[n][0] + "</h3><p>"
      + (pos ? pos + "º lugar entre " + (mesma.length === 1 ? "1 tripulante" : mesma.length + " tripulantes") + " desta liga. " : "Conclua um conteúdo para entrar na disputa. ")
      + "Nesta semana você somou <b>" + fmt(sem) + " de luz</b>.</p></div></div>"
      + '<div class="lg-prog"><span class="vbar"><i style="width:' + pc + '%"></i></span><small>' + (prox ? "Faltam <b>" + fmt(prox[1] - luz) + " de luz</b> para a Liga " + prox[0] + ", que paga " + prox[3] + " fótons na subida." : "Você está na liga mais alta da estação.") + "</small></div>"
      + '<ol class="lg-trilho">' + LG.map(function (x, i) { return '<li class="' + (i === n ? "lg-on" : i < n ? "lg-ok" : "") + '">' + selo(i) + "<b>" + x[0] + "</b><small>" + (i ? fmt(x[1]) + " de luz" : "início") + "</small></li>"; }).join("") + "</ol></section>";
    lista.insertAdjacentHTML("beforebegin", h);
    var lis = lista.querySelectorAll("ol > li");
    [].forEach.call(lis, function (li, i) { var x = L[i]; if (!x) return; var q = ligaDe(x.luz); li.setAttribute("data-lg", q); var nm = li.querySelector(".rk2-nm"); if (nm) nm.insertAdjacentHTML("beforeend", selo(q, "p")); });
    var so = mesma.length >= 3;
    lista.insertAdjacentHTML("afterbegin", '<nav class="lg-fil" aria-label="Filtro do ranking"><button type="button" data-lgf="1">Minha liga · ' + mesma.length + '</button><button type="button" data-lgf="0">Todas as ligas · ' + L.length + "</button></nav>");
    function filtra(v) { [].forEach.call(lis, function (li) { li.hidden = v && +li.getAttribute("data-lg") !== n; }); [].forEach.call(lista.querySelectorAll("[data-lgf]"), function (b) { b.classList.toggle("on", (b.getAttribute("data-lgf") === "1") === !!v); }); }
    lista.addEventListener("click", function (e) { var b = e.target.closest("[data-lgf]"); if (b) filtra(b.getAttribute("data-lgf") === "1"); });
    filtra(so);
    if (subiu) G.obtidos([{ img: "foton", r: n >= 4 ? 5 : 4, q: subiu, n: "Fótons" }], "Você subiu para a Liga " + LG[n][0], prox ? "A próxima é a Liga " + prox[0] + "." : "É a liga mais alta da estação.");
  }
})();

/* ===================== V37 · 21/12 · profundidade: a figura do palco acompanha o mouse em camadas ===================== */
(function () {
  if (!window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(hover: none)").matches) return;
  var raf = 0, x = 0, y = 0;
  addEventListener("mousemove", function (e) {
    x = e.clientX / innerWidth - 0.5; y = e.clientY / innerHeight - 0.5; if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; var L = document.querySelectorAll(".jf2, .jb, .j-trip"); for (var i = 0; i < L.length; i++) { L[i].style.setProperty("--px", x.toFixed(3)); L[i].style.setProperty("--py", y.toFixed(3)); } });
  }, { passive: true });
})();
