/* Estrela Negra · plataforma de cursos · VERSÃO DE TESTE (04/12/2026)
   Nada é cobrado: "Comprar (teste)" grava matriculas_teste/{uid}_{curso} direto do navegador.
   Coleções: matriculas_teste (privada), progresso_teste/{uid} (privada: aulas concluídas e dias), alunos_teste/{uid} (pública: nome, foto, luz → ranking).
   Gerado junto com o site por novas_i.py; os cursos chegam em window.PT_CURSOS. */
(function () {
  var B = document.body, PG = B.getAttribute("data-pg"), R = B.getAttribute("data-raiz"), S = B.getAttribute("data-site");
  var C = window.PT_CURSOS, ORD = Object.keys(C), LUZ_AULA = 40, LUZ_MAG = 200;
  var main = document.getElementById("pt"), barra = document.getElementById("pt-barra"), lado = document.getElementById("pt-lado");
  var auth, db, eu = null, ST = null;
  var QS = new URLSearchParams(location.search), AC = B.getAttribute("data-curso") || QS.get("c"), AI = parseInt(B.getAttribute("data-aula") || QS.get("a") || "1", 10);
  function aulaUrl(c, i) { return R + "aula/" + c + "/" + i + "/"; }
  if (PG === "aula" && !B.getAttribute("data-curso") && C[AC]) { location.replace(aulaUrl(AC, AI)); return; }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return Number(n || 0).toLocaleString("pt-BR"); }
  function dia(d) { d = d || new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function antes(n) { var d = new Date(); d.setDate(d.getDate() - n); return d; }
  function toast(t) { var el = document.createElement("div"); el.className = "toast"; el.textContent = t; document.body.appendChild(el); setTimeout(function () { el.classList.add("on"); }, 20); setTimeout(function () { el.classList.remove("on"); setTimeout(function () { el.remove(); }, 400); }, 2600); }
  function carrega(u) { return new Promise(function (ok, erro) { var s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = erro; document.head.appendChild(s); }); }
  function erro(e) { console.error(e); main.innerHTML = '<div class="pt-msg"><h2>Algo <em>falhou</em></h2><p>' + esc(e && e.message || e) + '</p><a class="bt lin" href="' + R + '">Voltar à vitrine</a></div>'; }
  function iniciais(n) { return (n || "?").split(/\s+/).filter(Boolean).slice(0, 2).map(function (p) { return p[0]; }).join("").toUpperCase(); }
  function avatar(foto, nome) { return foto ? '<img src="' + esc(foto) + '" alt="" referrerpolicy="no-referrer">' : esc(iniciais(nome)); }
  function nomeCurto(u) { var p = (u.displayName || "Aluno").trim().split(/\s+/); return p[0] + (p.length > 1 ? " " + p[p.length - 1][0] + "." : ""); }

  // ---------- contas da gamificação
  function luz() { return ST && ST.aluno ? ST.aluno.luz || 0 : 0; }
  function mag(l) { return Math.max(-1.5, 6 - l / LUZ_MAG); }
  function magTxt(m) { return m.toFixed(1).replace(".", ","); }
  function magDesc(m) {
    return m > 5 ? "Só aparece longe da cidade, num céu bem escuro. Toda estrela começa assim." : m > 4 ? "Já aparece num céu de subúrbio." : m > 3 ? "Já dá para ver da cidade."
      : m > 2 ? "Visível de quase qualquer lugar." : m > 1 ? "Entre as estrelas mais brilhantes do céu." : "Brilho de Sirius: ninguém deixa de ver.";
  }
  function feitas(c) { var a = ST ? ST.prog.aulas : {}; return C[c].aulas.map(function (_, i) { return !!a[c + "-" + (i + 1)]; }); }
  function nFeitas(c) { return feitas(c).filter(Boolean).length; }
  function hojeN() { var a = ST ? ST.prog.aulas : {}, h = dia(), n = 0; for (var k in a) if (a[k] === h) n++; return n; }
  function noites() {
    var set = {}; (ST ? ST.prog.dias : []).forEach(function (d) { set[d] = 1; });
    var i = set[dia()] ? 0 : 1, n = 0; while (set[dia(antes(i))]) { n++; i++; } return n;
  }
  function meus() { return ORD.filter(function (c) { return ST && ST.mat[c]; }); }

  // ---------- constelação de um curso (uma estrela por aula)
  function constelacao(c, comLuz) {
    var p = C[c].pontos, f = comLuz ? feitas(c) : [], s = "";
    for (var i = 0; i < p.length - 1; i++) s += '<path class="l' + (f[i] && f[i + 1] ? " on" : "") + '" d="M' + p[i][0] + " " + p[i][1] + " " + p[i + 1][0] + " " + p[i + 1][1] + '"/>';
    p.forEach(function (q, i) { s += '<circle class="s' + (f[i] ? " on" : "") + '" cx="' + q[0] + '" cy="' + q[1] + '" r="' + (q[2] || 3.4) + '"/>'; });
    return '<svg viewBox="0 0 200 92" aria-hidden="true">' + s + "</svg>";
  }

  // ---------- Firebase
  carrega("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js")
    .then(function () { return Promise.all([carrega("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"), carrega("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js")]); })
    .then(inicia).catch(erro);

  function inicia() {
    firebase.initializeApp(window.EN_FIREBASE); auth = firebase.auth(); db = firebase.firestore();
    auth.onAuthStateChanged(function (u) {
      eu = u; ST = null;
            if (!u) return desenha();
      carregaDados().then(function () {
        var pend = null; try { pend = sessionStorage.getItem("pt_compra"); sessionStorage.removeItem("pt_compra"); } catch (e) {}
        if (pend && C[pend] && !ST.mat[pend]) return comprar(pend);
        desenha();
      }).catch(erro);
    });
  }
  function entrar() { auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(function (e) { if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") alert("Não deu para entrar: " + e.message); }); }
  function carregaDados() {
    return Promise.all([db.collection("matriculas_teste").where("uid", "==", eu.uid).get(), db.doc("progresso_teste/" + eu.uid).get(), db.doc("alunos_teste/" + eu.uid).get()])
      .then(function (r) {
        ST = { mat: {}, prog: r[1].exists ? r[1].data() : {}, aluno: r[2].exists ? r[2].data() : null };
        r[0].forEach(function (d) { ST.mat[d.data().curso] = true; });
        ST.prog.aulas = ST.prog.aulas || {}; ST.prog.dias = ST.prog.dias || [];
      });
  }
  function garanteAluno() {
    if (ST.aluno) return Promise.resolve();
    var a = { nome: nomeCurto(eu), foto: eu.photoURL || "", luz: 0 };
    return db.doc("alunos_teste/" + eu.uid).set(a).then(function () { ST.aluno = a; });
  }
  function comprar(c) {
    if (!eu) { try { sessionStorage.setItem("pt_compra", c); } catch (e) {} return entrar(); }
    if (!ST) return;
    return db.doc("matriculas_teste/" + eu.uid + "_" + c).set({ uid: eu.uid, curso: c, valor: 0, criado: firebase.firestore.FieldValue.serverTimestamp() })
      .then(garanteAluno).then(function () { ST.mat[c] = true; toast("Matrícula de teste feita · R$ 0"); setTimeout(function () { location.href = R + "aluno/"; }, 900); })
      .catch(erro);
  }
  function concluir(c, i, bt) {
    var k = c + "-" + i; if (ST.prog.aulas[k]) return;
    bt.disabled = true;
    garanteAluno().then(function () {
      var b = db.batch(), h = dia(), up = { aulas: {}, dias: firebase.firestore.FieldValue.arrayUnion(h) }; up.aulas[k] = h;
      b.set(db.doc("progresso_teste/" + eu.uid), up, { merge: true });
      b.update(db.doc("alunos_teste/" + eu.uid), { luz: firebase.firestore.FieldValue.increment(LUZ_AULA), nome: nomeCurto(eu), foto: eu.photoURL || "" });
      return b.commit().then(function () {
        ST.prog.aulas[k] = h; if (ST.prog.dias.indexOf(h) < 0) ST.prog.dias.push(h); ST.aluno.luz = (ST.aluno.luz || 0) + LUZ_AULA;
        toast("+" + LUZ_AULA + " de luz · uma estrela acendeu ✦"); desenha();
      });
    }).catch(function (e) { bt.disabled = false; erro(e); });
  }
  function apagar() {
    if (!confirm("Apagar todos os SEUS dados de teste (matrículas, aulas concluídas e luz)?")) return;
    var b = db.batch();
    ORD.forEach(function (c) { if (ST.mat[c]) b.delete(db.doc("matriculas_teste/" + eu.uid + "_" + c)); });
    b.delete(db.doc("progresso_teste/" + eu.uid)); b.delete(db.doc("alunos_teste/" + eu.uid));
    b.commit().then(function () { toast("Dados de teste apagados"); setTimeout(function () { location.href = R; }, 900); }).catch(erro);
  }

  // ---------- partes comuns
  function desenhaBarra() {
    if (!eu) { barra.innerHTML = '<button class="bt" data-entrar>Entrar com Google</button>'; return; }
    var n = noites();
    barra.innerHTML = '<span class="pt-chip" title="Noites seguidas estudando"><i>●</i> ' + n + " noite" + (n === 1 ? "" : "s") + " seguida" + (n === 1 ? "" : "s") + '</span><span class="pt-chip" title="Luz acumulada (pontos)"><i>✦</i> ' + fmt(luz()) + " de luz</span>";
  }
  function desenhaLado() {
    var grid = document.querySelector(".pt-grid"); if (grid) grid.classList.toggle("so", PG !== "aula");
    if (PG !== "aula") { lado.innerHTML = ""; return; }
    var h = "";
    if (eu) h += '<div class="pt-perfil"><span class="pt-av">' + avatar(eu.photoURL, eu.displayName) + "</span><span>" + esc(eu.displayName || "Aluno") + "</span></div>";
    if (PG === "aula" && C[AC]) {
      var f = feitas(AC);
      h += "<h4>" + esc(C[AC].nome) + '</h4><nav class="mods">' + C[AC].aulas.map(function (a, i) {
        var cab = (i === 0 || C[AC].aulas[i - 1][2] !== a[2]) ? '<span class="mod-t">Módulo ' + (a[2] + 1) + " · " + esc(C[AC].modulos[a[2]].t) + "</span>" : "";
        return cab + '<a class="' + (i + 1 === AI ? "on " : "") + (f[i] ? "feita" : "") + '" href="' + aulaUrl(AC, i + 1) + '"><span class="ok"></span><span>' + esc(a[0]) + "</span></a>"; }).join("") + "</nav>";
    } else {
      h += '<h4>Plataforma</h4><nav><a class="' + (PG === "aluno" ? "on" : "") + '" href="' + R + 'aluno/">Minha área</a><a class="' + (PG === "vitrine" ? "on" : "") + '" href="' + R + '">Vitrine de cursos</a><a href="' + R + 'aluno/#ranking">Ranking</a>';
      meus().forEach(function (c) { h += '<a href="' + aulaUrl(c, 1) + '">' + esc(C[c].nome) + "<i>" + nFeitas(c) + "/" + C[c].aulas.length + "</i></a>"; });
      h += "</nav>";
    }
    h += '<div class="ia"><span class="rot">Monitor · em breve</span><b>Pergunte ao <span>Órion</span></b><p>Na versão oficial, o monitor explica o passo do exercício e passa a dúvida para o professor.</p></div>';
    if (eu) h += '<button class="pt-sair" data-apagar>Apagar meus dados de teste</button><button class="pt-sair" data-sair>Sair da conta</button>';
    lado.innerHTML = h;
  }
  function pedeLogin(t) { main.innerHTML = '<div class="pt-msg"><span class="rot">Versão de teste</span><h2>' + t + '</h2><p>Entre com a sua conta Google. Nada é cobrado: a compra é simulada e serve só para testar a plataforma.</p><div class="pt-acoes"><button class="bt" data-entrar>Entrar com Google</button><a class="bt lin" href="' + R + '">Ver a vitrine</a></div></div>'; }

  // ---------- vitrine
  function vitrine(titulo) {
    var h = '<div class="pt-topo"><div><h2>' + (titulo || 'Escolha um <em>curso</em>') + '</h2><p>Um curso de cada área. A compra é de teste: R$ 0, sem cartão.</p></div></div><div class="vit">';
    ORD.forEach(function (c) {
      var x = C[c], tem = ST && ST.mat[c];
      h += '<section class="card">' + constelacao(c, !!tem) + "<span class=\"rot\">" + esc(x.area) + "</span><h3>" + esc(x.nome) + "</h3><p>" + esc(x.desc) + "</p><ol>"
        + x.modulos.map(function (m) { return "<li>" + esc(m.t) + " <small>· " + esc(m.nivel) + " · " + m.n + " aulas</small></li>"; }).join("") + "</ol>"
        + '<p class="info">' + x.aulas.length + " aulas · " + esc(x.prof) + ' · <a href="' + R + "plano/#curso-" + c + '">ver o plano</a></p>'
        + '<div class="preco"><b>R$ 0</b><s>preço a definir</s></div>'
        + (tem ? '<a class="bt lin" href="' + aulaUrl(c, 1) + '">Já é seu · abrir o curso</a>' : '<button class="bt" data-comprar="' + c + '">Comprar (teste)</button>') + "</section>";
    });
    return h + "</div>";
  }

  // ---------- área do aluno
  function painel() {
    var l = luz(), m = mag(l), alvo = Math.ceil(m - 1e-9) - 1, falta = (6 - alvo) * LUZ_MAG - l, pct = (l % LUZ_MAG) / LUZ_MAG, n = noites(), hn = hojeN();
    var hr = new Date().getHours(), oi = hr < 5 ? "Boa madrugada" : hr < 12 ? "Bom dia" : hr < 18 ? "Boa tarde" : "Boa noite";
    var dataTxt = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
    var prox = [], fe = [];
    meus().forEach(function (c) { feitas(c).forEach(function (f, i) { var t = { c: c, i: i + 1, a: C[c].aulas[i] }; if (!f) prox.push(t); else if (ST.prog.aulas[c + "-" + (i + 1)] === dia()) fe.push(t); }); });
    var seg = prox[0];
    var h = '<span class="pt-migalha">Início › Resumo</span><div class="pt-topo"><div><h2>' + oi + ', <em>' + esc((eu.displayName || "aluno").split(" ")[0]) + "</em>.</h2><p>" + esc(dataTxt) + " · faltam " + Math.ceil(falta / LUZ_AULA) + " aula" + (Math.ceil(falta / LUZ_AULA) === 1 ? "" : "s") + " para você subir de magnitude</p></div>"
      + '<div class="pt-acoes">' + (seg ? '<a class="bt" href="' + aulaUrl(seg.c, seg.i) + '">▶ Continuar: ' + esc(seg.a[0]) + "</a>" : "") + '<a class="bt lin" href="' + R + '">Ver a vitrine</a></div></div>';
    var dash = 289, off = dash * (1 - pct);
    var nivel = '<section class="card nivel"><div class="estrela-n"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="46" fill="none" stroke="#25222D" stroke-width="6"/><circle cx="52" cy="52" r="46" fill="none" stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + dash + '" stroke-dashoffset="' + off.toFixed(0) + '"/><defs><linearGradient id="g"><stop offset="0" stop-color="#6E4AE0"/><stop offset="1" stop-color="#A88BFF"/></linearGradient></defs></svg><b>' + magTxt(m) + "</b><span>MAG</span></div>"
      + '<div><span class="rot">Seu brilho</span><h4>Estrela de magnitude ' + magTxt(m) + "</h4><p>" + magDesc(m) + " Quanto menor a magnitude, mais brilhante a estrela.</p>"
      + '<div class="xp"><i style="width:' + (pct * 100).toFixed(0) + '%"></i></div><div class="xp-l"><span>' + fmt(l) + " de luz</span><span>faltam " + fmt(falta) + " para a magnitude " + alvo + "</span></div></div></section>";
    var sem = "";
    for (var i = 6; i >= 0; i--) { var d = antes(i), ds = dia(d), f = ST.prog.dias.indexOf(ds) >= 0; sem += '<div class="' + (f ? "f" : i === 0 ? "h" : "") + '"><i></i>' + "DSTQQSS"[d.getDay()] + "</div>"; }
    var seq = '<section class="card"><h3>Sua sequência</h3><div class="seq-n"><b>' + n + '</b><span>noite' + (n === 1 ? "" : "s") + " seguida" + (n === 1 ? "" : "s") + '</span></div><div class="semana">' + sem + '</div><p class="card-p">' + (n ? "Estude hoje para não perder a sequência." : "Conclua uma aula hoje para começar a sequência.") + " Com 7 noites, vem a medalha <b>Órbita completa</b>.</p></section>";
    var plano = '<section class="card"><h3>Plano de hoje <small>cada aula vale +' + LUZ_AULA + " de luz</small></h3>"
      + (fe.length ? '<div class="grupo">Feito hoje</div>' + fe.map(function (t) { return tarefa(t, true); }).join("") : "")
      + '<div class="grupo">Próximas aulas</div>' + (prox.length ? prox.slice(0, 3).map(function (t) { return tarefa(t, false); }).join("") : '<p class="vazio">Você concluiu todas as aulas dos seus cursos. Que tal outro curso na vitrine?</p>') + "</section>";
    var mis = [["Conclua 1 aula hoje", hn, 1], ["Conclua 3 aulas hoje", hn, 3], ["Estude 3 noites seguidas", n, 3]];
    var missoes = '<section class="card"><h3>Missões de hoje</h3>' + mis.map(function (x) { var v = Math.min(x[1], x[2]); return '<div class="missao' + (v >= x[2] ? " ok-m" : "") + '"><div><b>' + x[0] + "</b><small>" + v + " de " + x[2] + '</small><div class="bar"><i style="width:' + Math.round(100 * v / x[2]) + '%"></i></div></div><span class="pts">' + (v >= x[2] ? "Cumprida" : "Missão") + "</span></div>"; }).join("") + "</section>";
    var cons = '<section class="card"><h3>Suas constelações <small>cada aula concluída acende uma estrela</small></h3><div class="cons">'
      + meus().map(function (c) { var n_ = nFeitas(c), t_ = C[c].aulas.length; return '<a class="con" href="' + aulaUrl(c, 1) + '">' + constelacao(c, true) + "<b>" + esc(C[c].nome) + "</b><small>" + n_ + " de " + t_ + " aulas · " + esc(C[c].prof) + '</small><div class="p"><i style="width:' + Math.round(100 * n_ / t_) + '%"></i></div></a>'; }).join("")
      + '<a class="con con-mais" href="' + R + '"><span>+</span><b>Outro curso</b><small>ver a vitrine</small></a></div></section>';
    var tot = ORD.reduce(function (s, c) { return s + nFeitas(c); }, 0), cursosOk = ORD.filter(function (c) { return nFeitas(c) === C[c].aulas.length; }).length;
    var med = medalhas(tot, n, hn, cursosOk, l), ganhas = med.filter(function (x) { return x.v >= x.meta; }).length;
    var conq = '<section class="card" id="conquistas"><h3>Conquistas <small>' + ganhas + " de " + med.length + ' medalhas</small></h3><div class="medalhas">' + med.map(medalha).join("") + "</div></section>";
    var rank = '<section class="card" id="ranking"><h3>Ranking da turma <small>alunos de teste</small></h3><div id="pt-rank"><p class="vazio">Carregando…</p></div></section>';
    var orion = '<section class="card ia"><span class="rot">Monitor · em breve</span><b>Pergunte ao <span>Órion</span></b><p>Na versão oficial, o monitor explica o passo do exercício e passa a dúvida para o professor.</p></section>';
    var conta = '<section class="card conta"><div class="pt-perfil"><span class="pt-av">' + avatar(eu.photoURL, eu.displayName) + "</span><span>" + esc(eu.displayName || "Aluno") + '</span></div><button class="pt-sair" data-apagar>Apagar meus dados de teste</button><button class="pt-sair" data-sair>Sair da conta</button></section>';
    h += '<div class="painel"><div class="c8">' + nivel + '</div><div class="c4">' + seq + '</div><div class="c8">' + plano + '</div><div class="c4">' + missoes + '</div><div class="c12">' + cons
      + '</div><div class="c8">' + conq + '</div><div class="c4">' + rank + '</div><div class="c8">' + orion + '</div><div class="c4">' + conta + "</div></div>";
    main.innerHTML = h;
    ranking();
    if (location.hash === "#ranking") setTimeout(function () { var r = document.getElementById("ranking"); if (r) r.scrollIntoView(); }, 50);
  }
  // ---------- medalhas: bronze, prata, ouro e nebulosa; bloqueadas mostram o que falta
  var TIER = { bronze: ["#E7B08A", "#9A5B33", "Bronze"], prata: ["#F4F3F7", "#8E8B98", "Prata"], ouro: ["#F6DE92", "#B07F22", "Ouro"], nebulosa: ["#CDBDFF", "#5B3CC9", "Nebulosa"] };
  var ICO = {
    luz: '<circle cx="16" cy="16" r="5" fill="#fff"/><path d="M16 4v6M16 22v6M4 16h6M22 16h6M8 8l3 3M21 21l3 3M24 8l-3 3M8 24l3-3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
    lua: '<path d="M20 5a11 11 0 1 0 7 17A9 9 0 0 1 20 5z" fill="#fff"/>',
    orbita: '<ellipse cx="16" cy="16" rx="13" ry="6" fill="none" stroke="#fff" stroke-width="1.6" transform="rotate(-25 16 16)"/><circle cx="16" cy="16" r="4.5" fill="#fff"/><circle cx="27" cy="11" r="2" fill="#fff"/>',
    raio: '<path d="M18 3 8 18h7l-2 11 11-16h-7z" fill="#fff"/>',
    kepler: '<ellipse cx="16" cy="16" rx="12" ry="8" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="11" cy="16" r="3" fill="#fff"/><circle cx="28" cy="16" r="2" fill="#fff"/>',
    supernova: '<path d="M16 2l3 9 9-3-6 8 6 8-9-3-3 9-3-9-9 3 6-8-6-8 9 3z" fill="#fff"/>',
    buraco: '<circle cx="16" cy="16" r="6" fill="#0A090E" stroke="#fff" stroke-width="2.4"/><ellipse cx="16" cy="16" rx="14" ry="3.5" fill="none" stroke="#fff" stroke-width="1.4" opacity=".8"/>',
    galaxia: '<path d="M16 16c0-4 6-5 8-1s-2 10-8 10-11-6-9-12 10-8 15-4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="16" cy="16" r="2.4" fill="#fff"/>'
  };
  function medalhas(tot, n, hn, cursosOk, l) {
    return [{ nome: "Primeira luz", desc: "Concluir a primeira aula", v: tot, meta: 1, un: "aula", tier: "bronze", ico: "luz" },
      { nome: "Três noites", desc: "Estudar 3 noites seguidas", v: n, meta: 3, un: "noite", tier: "bronze", ico: "lua" },
      { nome: "Órbita completa", desc: "Estudar 7 noites seguidas", v: n, meta: 7, un: "noite", tier: "prata", ico: "orbita" },
      { nome: "Maratona", desc: "Concluir 5 aulas num só dia", v: hn, meta: 5, un: "aula", tier: "prata", ico: "raio" },
      { nome: "Kepler", desc: "Terminar um curso inteiro", v: cursosOk, meta: 1, un: "curso", tier: "ouro", ico: "kepler" },
      { nome: "Supernova", desc: "Juntar 1.000 de luz", v: l, meta: 1000, un: "de luz", tier: "ouro", ico: "supernova" },
      { nome: "Buraco negro", desc: "Estudar 30 noites seguidas", v: n, meta: 30, un: "noite", tier: "nebulosa", ico: "buraco" },
      { nome: "Via Láctea", desc: "Terminar os 3 cursos", v: cursosOk, meta: ORD.length, un: "curso", tier: "nebulosa", ico: "galaxia" }];
  }
  function medalha(x, i) {
    var ok = x.v >= x.meta, t = TIER[x.tier], g = "md" + i, falta = x.meta - Math.min(x.v, x.meta);
    var un = x.un === "de luz" ? " de luz" : " " + x.un + (falta === 1 ? "" : "s");
    var svg = '<svg viewBox="0 0 80 100" aria-hidden="true"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + t[0] + '"/><stop offset="1" stop-color="' + t[1] + '"/></linearGradient></defs>'
      + '<path d="M24 0h14l8 34H32z" fill="#8762F3"/><path d="M56 0H42l-8 34h14z" fill="#5B3CC9"/>'
      + '<circle cx="40" cy="62" r="34" fill="url(#' + g + ')"/><circle cx="40" cy="62" r="34" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1"/>'
      + '<circle cx="40" cy="62" r="26" fill="#0A090E"/><circle cx="40" cy="62" r="26" fill="none" stroke="url(#' + g + ')" stroke-width="2" stroke-dasharray="2 3"/>'
      + '<g transform="translate(24 46)">' + ICO[x.ico] + "</g>" + (ok ? "" : '<g transform="translate(52 80)"><circle r="9" fill="#fff" stroke="#E3E1E8"/><path d="M-3.5 -1v-2a3.5 3.5 0 0 1 7 0v2" fill="none" stroke="#6F6B77" stroke-width="1.6"/><rect x="-5" y="-1" width="10" height="7" rx="1.5" fill="#6F6B77"/></g>') + "</svg>";
    return '<div class="medalha' + (ok ? " ganha" : "") + '">' + svg + '<span class="tier">' + t[2] + "</span><b>" + x.nome + "</b><small>" + x.desc + "</small>"
      + (ok ? '<em class="m-ok">Conquistada</em>' : '<div class="bar"><i style="width:' + Math.round(100 * Math.min(x.v, x.meta) / x.meta) + '%"></i></div><em>faltam ' + fmt(falta) + un + "</em>") + "</div>";
  }
  function tarefa(t, ok) { return '<a class="tarefa' + (ok ? " feita" : "") + '" href="' + aulaUrl(t.c, t.i) + '"><span class="ok"></span><div><b>' + esc(t.a[0]) + "</b><small>" + esc(C[t.c].nome) + " · aula " + t.i + " · " + t.a[1] + ' min</small></div><span class="tag t-aula">Aula <b>+' + LUZ_AULA + "</b></span></a>"; }
  function ranking() {
    db.collection("alunos_teste").orderBy("luz", "desc").limit(50).get().then(function (q) {
      var L = [], pos = 0; q.forEach(function (d) { var x = d.data(); L.push({ id: d.id, nome: x.nome, foto: x.foto, luz: x.luz || 0 }); });
      L.forEach(function (x, i) { if (x.id === eu.uid) pos = i + 1; });
      var li = function (x, i) { return '<li class="' + (x.id === eu.uid ? "eu" : "") + '"><span class="pos">' + (i + 1) + '</span><span class="a">' + avatar(x.foto, x.nome) + "</span><span>" + (x.id === eu.uid ? "Você" : esc(x.nome)) + '</span><span class="pts">' + fmt(x.luz) + "</span></li>"; };
      var h = '<div class="rank-top"><b>#' + (pos || "–") + "</b><span>de " + L.length + " aluno" + (L.length === 1 ? "" : "s") + " de teste</span></div><ul class=\"rank\">" + L.slice(0, 5).map(li).join("");
      if (pos > 5) h += li(L[pos - 1], pos - 1);
      document.getElementById("pt-rank").innerHTML = h + "</ul>";
    }).catch(function (e) { document.getElementById("pt-rank").innerHTML = '<p class="vazio">Ranking indisponível: ' + esc(e.message) + "</p>"; });
  }

  // ---------- aula
  function aula() {
    var x = C[AC], a = x && x.aulas[AI - 1];
    if (!a) { main.innerHTML = '<div class="pt-msg"><h2>Aula não <em>encontrada</em></h2><a class="bt lin" href="' + R + '">Voltar aos cursos</a></div>'; return; }
    if (!eu) return pedeLogin("Entre para ver <em>a aula</em>");
    if (!ST.mat[AC]) { main.innerHTML = '<div class="pt-msg"><span class="rot">' + esc(x.nome) + '</span><h2>Esta aula é do <em>curso</em></h2><p>Faça a compra de teste (R$ 0) para liberar as ' + x.aulas.length + ' aulas.</p><div class="pt-acoes"><button class="bt" data-comprar="' + AC + '">Comprar (teste)</button><a class="bt lin" href="' + R + '">Ver os cursos</a></div></div>'; return; }
    var feita = !!ST.prog.aulas[AC + "-" + AI], marca = B.getAttribute("data-marca") || "";
    var h = a[3] ? '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(a[3]) + '?rel=0" title="' + esc(a[0]) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>'
      : '<div class="video vazio-v"><div><span class="rot">Vídeo da aula · a gravar</span><b>Gravação com o professor</b><code>[VÍDEO ' + esc(marca) + ']</code><small>Quando o vídeo estiver pronto, ele entra aqui. Por enquanto, a aula está no texto abaixo.</small></div></div>';
    var acoes = '<div class="pt-acoes aula-acoes">' + (feita ? '<span class="bt feito">✓ Aula concluída · +' + LUZ_AULA + " de luz</span>" : '<button class="bt" data-concluir>✦ Marcar como concluída · +' + LUZ_AULA + " de luz</button>")
      + (AI > 1 ? '<a class="bt lin" href="' + aulaUrl(AC, AI - 1) + '">← Anterior</a>' : "") + (AI < x.aulas.length ? '<a class="bt lin" href="' + aulaUrl(AC, AI + 1) + '">Próxima →</a>' : "") + "</div>";
    main.innerHTML = h;
    var tpl = document.getElementById("pt-materia"); if (tpl) main.appendChild(tpl.content.cloneNode(true));
    main.insertAdjacentHTML("beforeend", acoes + '<section class="card" style="margin-top:28px"><h3>Constelação do curso <small>' + nFeitas(AC) + " de " + x.aulas.length + ' estrelas acesas</small></h3><div class="pt-ceu" style="margin-top:12px">' + constelacao(AC, true) + "</div></section>");
  }

  function desenha() {
    desenhaBarra(); desenhaLado();
    if (PG === "vitrine") main.innerHTML = vitrine();
    else if (PG === "aluno") { if (!eu) pedeLogin("Sua área de <em>aluno</em>"); else if (!meus().length) main.innerHTML = vitrine('Escolha um curso <em>para testar</em>'); else painel(); }
    else if (PG === "aula") aula();
  }

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest("[data-entrar],[data-comprar],[data-concluir],[data-apagar],[data-sair]"); if (!t) return;
    if (t.hasAttribute("data-entrar")) entrar();
    else if (t.hasAttribute("data-comprar")) { t.disabled = true; comprar(t.getAttribute("data-comprar")); }
    else if (t.hasAttribute("data-concluir")) concluir(AC, AI, t);
    else if (t.hasAttribute("data-apagar")) apagar();
    else if (t.hasAttribute("data-sair")) auth.signOut();
  });
})();
