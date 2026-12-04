/* Estrela Negra · plataforma de cursos · VERSÃO DE TESTE (04/12/2026)
   Nada é cobrado: "Comprar (teste)" grava matriculas_teste/{uid}_{curso} direto do navegador.
   Coleções: matriculas_teste (privada), progresso_teste/{uid} (privada: aulas concluídas e dias), alunos_teste/{uid} (pública: nome, foto, luz → ranking).
   Gerado junto com o site por novas_i.py; os cursos chegam em window.PT_CURSOS. */
(function () {
  var B = document.body, PG = B.getAttribute("data-pg"), R = B.getAttribute("data-raiz"), S = B.getAttribute("data-site");
  var C = window.PT_CURSOS, ORD = Object.keys(C), LUZ_AULA = 40, LUZ_MAG = 200;
  var main = document.getElementById("pt"), barra = document.getElementById("pt-barra"), lado = document.getElementById("pt-lado"), avs = document.querySelectorAll(".pt-av");
  var auth, db, eu = null, ST = null;
  var QS = new URLSearchParams(location.search), AC = QS.get("c"), AI = parseInt(QS.get("a") || "1", 10);

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return Number(n || 0).toLocaleString("pt-BR"); }
  function dia(d) { d = d || new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function antes(n) { var d = new Date(); d.setDate(d.getDate() - n); return d; }
  function toast(t) { var el = document.createElement("div"); el.className = "toast"; el.textContent = t; document.body.appendChild(el); setTimeout(function () { el.classList.add("on"); }, 20); setTimeout(function () { el.classList.remove("on"); setTimeout(function () { el.remove(); }, 400); }, 2600); }
  function carrega(u) { return new Promise(function (ok, erro) { var s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = erro; document.head.appendChild(s); }); }
  function erro(e) { console.error(e); main.innerHTML = '<div class="msg"><h1>Algo <em>falhou</em></h1><p>' + esc(e && e.message || e) + '</p><a class="bt" href="' + R + '">Voltar à vitrine</a></div>'; }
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
      avs.forEach(function (a) { a.innerHTML = u ? avatar(u.photoURL, u.displayName) : "?"; });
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
    if (!eu) { barra.innerHTML = '<div class="dir"><button class="bt pri" data-entrar>Entrar com Google</button></div>'; return; }
    barra.innerHTML = '<div class="dir"><span class="chip" title="Noites seguidas estudando"><span class="fogo">●</span> ' + noites() + ' noite' + (noites() === 1 ? "" : "s") + ' seguida' + (noites() === 1 ? "" : "s") + '</span>'
      + '<span class="chip" title="Luz acumulada (pontos)"><span class="luz">✦</span> ' + fmt(luz()) + ' de luz</span></div>';
  }
  function desenhaLado() {
    var h = "<h2>" + (PG === "aula" && C[AC] ? esc(C[AC].nome) : "Plataforma") + "</h2><nav>";
    if (PG === "aula" && C[AC]) {
      var f = feitas(AC);
      h += '<div class="aulas">' + C[AC].aulas.map(function (a, i) { return '<a class="' + (i + 1 === AI ? "on " : "") + (f[i] ? "feita" : "") + '" href="?c=' + AC + "&a=" + (i + 1) + '"><span class="ok"></span><span>' + esc(a[0]) + "</span></a>"; }).join("") + "</div>";
    } else {
      h += '<a class="' + (PG === "aluno" ? "on" : "") + '" href="' + R + 'aluno/">Resumo</a><a class="' + (PG === "vitrine" ? "on" : "") + '" href="' + R + '">Vitrine de cursos</a><a href="' + R + 'aluno/#ranking">Ranking</a>';
      meus().forEach(function (c) { h += '<a href="' + R + "aula/?c=" + c + '&a=1">' + esc(C[c].nome) + "<i>" + nFeitas(c) + "/" + C[c].aulas.length + "</i></a>"; });
    }
    h += "</nav>";
    h += '<div class="ia"><span class="rot">Monitor</span><b>Pergunte ao <span>Órion</span></b><p>Na versão oficial, o monitor explica o passo do exercício e passa a dúvida para o professor. Aqui ainda é só a vitrine da ideia.</p><button disabled style="opacity:.5">Em breve</button></div>';
    if (eu) h += '<button class="sair" data-apagar>Apagar meus dados de teste</button><button class="sair" data-sair>Sair da conta</button>';
    lado.innerHTML = h;
  }
  function pedeLogin(t) { main.innerHTML = '<div class="msg"><span class="rot">Versão de teste</span><h1>' + t + '</h1><p>Entre com a sua conta Google. Nada é cobrado: a compra é simulada e serve só para testar a plataforma.</p><button class="bt pri" data-entrar>Entrar com Google</button> <a class="bt" href="' + R + '">Ver a vitrine</a></div>'; }

  // ---------- vitrine
  function vitrine(titulo) {
    var h = '<span class="migalha">Cursos › Vitrine</span><div class="topo"><div><h1>' + (titulo || 'Cursos do <em>Estrela Negra</em>') + '</h1><p>Matemática, física e astronomia, com professores. Cada aula concluída acende uma estrela da constelação do curso.</p></div></div><div class="vit">';
    ORD.forEach(function (c) {
      var x = C[c], tem = ST && ST.mat[c];
      h += '<section class="card">' + constelacao(c, !!tem) + "<span class=\"rot\">" + esc(x.area) + "</span><h3>" + esc(x.nome) + "</h3><p>" + esc(x.desc) + "</p><ol>"
        + x.aulas.map(function (a) { return "<li>" + esc(a[0]) + " · " + a[1] + " min</li>"; }).join("") + "</ol>"
        + '<p style="margin:0 0 12px;font-size:12.5px">' + x.aulas.length + " aulas · " + esc(x.prof) + "</p>"
        + '<div class="preco"><b>R$ 0</b><s>preço a definir</s></div>'
        + (tem ? '<a class="bt" href="' + R + "aula/?c=" + c + '&a=1">Já é seu · abrir o curso</a>' : '<button class="bt pri" data-comprar="' + c + '">Comprar (teste)</button>') + "</section>";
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
    var h = '<span class="migalha">Início › Resumo</span><div class="topo"><div><h1>' + oi + ', <em>' + esc((eu.displayName || "aluno").split(" ")[0]) + "</em>.</h1><p>" + esc(dataTxt) + " · faltam " + Math.ceil(falta / LUZ_AULA) + " aula" + (Math.ceil(falta / LUZ_AULA) === 1 ? "" : "s") + " para você subir de magnitude</p></div>"
      + '<div class="acoes">' + (seg ? '<a class="bt pri" href="' + R + "aula/?c=" + seg.c + "&a=" + seg.i + '">▶ Continuar: ' + esc(seg.a[0]) + "</a>" : "") + '<a class="bt" href="' + R + '">Ver a vitrine</a></div></div>';
    h += '<div class="grade"><div>';
    var dash = 289, off = dash * (1 - pct);
    h += '<section class="card nivel"><div class="estrela-n"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="46" fill="none" stroke="#25222D" stroke-width="6"/><circle cx="52" cy="52" r="46" fill="none" stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + dash + '" stroke-dashoffset="' + off.toFixed(0) + '"/><defs><linearGradient id="g"><stop offset="0" stop-color="#6E4AE0"/><stop offset="1" stop-color="#A88BFF"/></linearGradient></defs></svg><b>' + magTxt(m) + "</b><span>MAG</span></div>"
      + '<div><span class="rot">Seu brilho</span><h4>Estrela de magnitude ' + magTxt(m) + "</h4><p>" + magDesc(m) + " Quanto menor a magnitude, mais brilhante a estrela.</p>"
      + '<div class="xp"><i style="width:' + (pct * 100).toFixed(0) + '%"></i></div><div class="xp-l"><span>' + fmt(l) + " de luz</span><span>faltam " + fmt(falta) + " para a magnitude " + alvo + "</span></div></div></section>";
    h += '<section class="card"><h3>Plano de hoje <small>cada aula vale +' + LUZ_AULA + " de luz</small></h3>";
    if (fe.length) h += '<div class="grupo">Feito hoje</div>' + fe.map(function (t) { return tarefa(t, true); }).join("");
    h += '<div class="grupo">Próximas aulas</div>' + (prox.length ? prox.slice(0, 3).map(function (t) { return tarefa(t, false); }).join("") : '<p class="vazio">Você concluiu todas as aulas dos seus cursos. Que tal outro curso na vitrine?</p>') + "</section>";
    h += '<section class="card"><h3>Suas constelações <small>cada aula concluída acende uma estrela</small></h3><div class="cons">'
      + meus().map(function (c) { var n_ = nFeitas(c), t_ = C[c].aulas.length; return '<a class="con" href="' + R + "aula/?c=" + c + '&a=1">' + constelacao(c, true) + "<b>" + esc(C[c].nome) + "</b><small>" + n_ + " de " + t_ + " aulas · " + esc(C[c].prof) + '</small><div class="p"><i style="width:' + Math.round(100 * n_ / t_) + '%"></i></div></a>'; }).join("") + "</div></section>";
    h += '</div><div>';
    var sem = "";
    for (var i = 6; i >= 0; i--) { var d = antes(i), ds = dia(d), f = ST.prog.dias.indexOf(ds) >= 0; sem += '<div class="' + (f ? "f" : i === 0 ? "h" : "") + '"><i></i>' + "DSTQQSS"[d.getDay()] + "</div>"; }
    h += '<section class="card"><h3>Sua sequência</h3><div class="semana">' + sem + '</div><p style="font-size:12.5px;color:var(--mu);margin-top:12px">' + (n ? "Você está em <b style=\"color:var(--off)\">" + n + " noite" + (n === 1 ? "" : "s") + " seguida" + (n === 1 ? "" : "s") + "</b>." : "Conclua uma aula hoje para começar a sequência.") + " Com 7 noites, você ganha o selo <b style=\"color:var(--off)\">Órbita completa</b>.</p></section>";
    h += '<section class="card" id="ranking"><h3>Ranking da turma <small>alunos de teste</small></h3><div id="pt-rank"><p class="vazio">Carregando…</p></div></section>';
    var mis = [["Conclua 1 aula hoje", hn, 1], ["Conclua 3 aulas hoje", hn, 3], ["Estude 3 noites seguidas", n, 3]];
    h += '<section class="card"><h3>Missões de hoje</h3>' + mis.map(function (x) { var v = Math.min(x[1], x[2]); return '<div class="missao"><div><b>' + x[0] + "</b><small>" + v + " de " + x[2] + (v >= x[2] ? " · cumprida ✓" : "") + '</small><div class="bar"><i style="width:' + Math.round(100 * v / x[2]) + '%"></i></div></div><span class="pts">' + (v >= x[2] ? "✓" : "missão") + "</span></div>"; }).join("") + "</section>";
    var tot = ORD.reduce(function (s, c) { return s + nFeitas(c); }, 0), cursosOk = ORD.filter(function (c) { return nFeitas(c) === C[c].aulas.length; }).length;
    var selos = [["Primeira luz: primeira aula concluída", tot >= 1, '<circle cx="16" cy="16" r="6" fill="#F1EEE9"/><path d="M16 3v5M16 24v5M3 16h5M24 16h5" stroke="#A88BFF" stroke-width="2" stroke-linecap="round"/>'],
      ["Três noites: 3 noites seguidas", n >= 3, '<path d="M20 6a10 10 0 1 0 6 16A8 8 0 0 1 20 6z" fill="#E8C46A"/>'],
      ["Órbita completa: 7 noites seguidas", n >= 7, '<ellipse cx="16" cy="16" rx="12" ry="6" fill="none" stroke="#A88BFF" stroke-width="1.8" transform="rotate(-25 16 16)"/><circle cx="16" cy="16" r="4" fill="#E8C46A"/>'],
      ["Maratona: 5 aulas num só dia", hn >= 5, '<path d="M9 11h14M16 4v14M9 22h14M9 27h14" stroke="#E8C46A" stroke-width="2" stroke-linecap="round"/>'],
      ["Kepler: terminou um curso", cursosOk >= 1, '<circle cx="16" cy="16" r="11" fill="none" stroke="#A88BFF" stroke-width="1.8"/><circle cx="25" cy="12" r="2.6" fill="#F1EEE9"/>'],
      ["Supernova: 1.000 de luz", luz() >= 1000, '<path d="M16 3l3 9 10 1-8 6 3 10-8-6-8 6 3-10-8-6 10-1z" fill="#E8C46A"/>'],
      ["Buraco negro: 30 noites seguidas", n >= 30, '<circle cx="16" cy="16" r="7" fill="#000" stroke="#A88BFF" stroke-width="3"/>'],
      ["Via Láctea: todos os cursos concluídos", cursosOk === ORD.length, '<path d="M5 22c6-2 9-9 22-12" stroke="#F1EEE9" stroke-width="3" stroke-linecap="round" fill="none"/>']];
    h += '<section class="card"><h3>Conquistas <small>' + selos.filter(function (s) { return s[1]; }).length + " de " + selos.length + '</small></h3><div class="selos">' + selos.map(function (s) { return '<div class="selo' + (s[1] ? "" : " off") + '" title="' + s[0] + '"><svg viewBox="0 0 32 32">' + s[2] + "</svg></div>"; }).join("") + "</div></section>";
    h += "</div></div>";
    main.innerHTML = h;
    ranking();
    if (location.hash === "#ranking") setTimeout(function () { var r = document.getElementById("ranking"); if (r) r.scrollIntoView(); }, 50);
  }
  function tarefa(t, ok) { return '<a class="tarefa' + (ok ? " feita" : "") + '" href="' + R + "aula/?c=" + t.c + "&a=" + t.i + '"><span class="ok"></span><div><b>' + esc(t.a[0]) + "</b><small>" + esc(C[t.c].nome) + " · aula " + t.i + " · " + t.a[1] + ' min</small></div><span class="tag t-aula">Aula <b>+' + LUZ_AULA + "</b></span></a>"; }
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
    if (!a) { main.innerHTML = '<div class="msg"><h1>Aula não <em>encontrada</em></h1><a class="bt" href="' + R + '">Voltar à vitrine</a></div>'; return; }
    if (!eu) return pedeLogin("Entre para ver <em>a aula</em>");
    if (!ST.mat[AC]) { main.innerHTML = '<div class="msg"><span class="rot">' + esc(x.nome) + '</span><h1>Esta aula é do <em>curso</em></h1><p>Faça a compra de teste (R$ 0) para liberar as ' + x.aulas.length + ' aulas.</p><button class="bt pri" data-comprar="' + AC + '">Comprar (teste)</button> <a class="bt" href="' + R + '">Ver a vitrine</a></div>'; return; }
    var feita = !!ST.prog.aulas[AC + "-" + AI];
    var h = '<span class="migalha">' + esc(x.nome) + " › Aula " + AI + " de " + x.aulas.length + '</span><div class="topo"><div><h1>' + esc(a[0]) + "</h1><p>" + esc(x.prof) + " · " + a[1] + " min · vídeo de exemplo do canal</p></div></div>";
    h += '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + window.PT_VIDEO + '?rel=0" title="Vídeo de exemplo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>';
    h += '<div class="topo" style="margin-top:22px"><div class="acoes" style="margin-left:0">' + (feita ? '<span class="bt feito">✓ Aula concluída · +' + LUZ_AULA + " de luz</span>" : '<button class="bt pri" data-concluir>✦ Marcar como concluída · +' + LUZ_AULA + " de luz</button>")
      + (AI > 1 ? '<a class="bt" href="?c=' + AC + "&a=" + (AI - 1) + '">← Anterior</a>' : "") + (AI < x.aulas.length ? '<a class="bt" href="?c=' + AC + "&a=" + (AI + 1) + '">Próxima →</a>' : "") + "</div></div>";
    h += '<section class="card"><h3>Constelação do curso <small>' + nFeitas(AC) + " de " + x.aulas.length + ' estrelas acesas</small></h3><div style="max-width:420px;margin-top:10px" class="con">' + constelacao(AC, true) + "</div></section>";
    main.innerHTML = h;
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
