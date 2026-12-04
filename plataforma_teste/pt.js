/* Estrela Negra · Monitoria Exatas · VERSÃO DE TESTE (04/12/2026)
   Acesso: só com a conta Google (Firebase Auth). Entrou, acessa tudo; não há compra.
   Coleções: progresso_teste/{uid} (privada: aulas concluídas e dias), alunos_teste/{uid} (pública: nome, foto, luz → ranking).
   Páginas (data-pg): inicio, disciplinas, disciplina, aula, bibliografia, conquistas. Os cursos chegam em window.PT_CURSOS (novas_i.py). */
(function () {
  var B = document.body, PG = B.getAttribute("data-pg"), R = B.getAttribute("data-raiz");
  var C = window.PT_CURSOS, ORD = Object.keys(C), LUZ_AULA = 40, LUZ_MAG = 200;
  var main = document.getElementById("pt"), barra = document.getElementById("pt-barra"), lado = document.getElementById("pt-lado"), trilhaEl = document.getElementById("pt-trilha");
  var auth, db, eu = null, ST = null;
  var QS = new URLSearchParams(location.search), AC = B.getAttribute("data-curso") || QS.get("c"), AI = parseInt(B.getAttribute("data-aula") || QS.get("a") || "1", 10);
  var MI = B.hasAttribute("data-mod") ? parseInt(B.getAttribute("data-mod"), 10) : (C[AC] && C[AC].aulas[AI - 1] ? C[AC].aulas[AI - 1][2] : 0);
  function aulaUrl(c, i) { return R + "aula/" + c + "/" + i + "/"; }
  function discUrl(c, mi) { return R + "disciplinas/" + C[c].modulos[mi].slug + "/"; }
  if (PG === "aula" && !B.hasAttribute("data-curso") && C[AC]) { location.replace(aulaUrl(AC, AI)); return; }

  // todas as disciplinas, na ordem dos cursos
  var DISC = [];
  ORD.forEach(function (c) { C[c].modulos.forEach(function (m, mi) { DISC.push({ c: c, mi: mi, m: m }); }); });

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function fmt(n) { return Number(n || 0).toLocaleString("pt-BR"); }
  function dur(m) { return m < 60 ? m + " min" : Math.floor(m / 60) + " h" + (m % 60 ? " " + ("0" + m % 60).slice(-2) : ""); }
  function pl(n, s, p) { return n + " " + (n === 1 ? s : (p || s + "s")); }
  function dia(d) { d = d || new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function antes(n) { var d = new Date(); d.setDate(d.getDate() - n); return d; }
  function toast(t) { var el = document.createElement("div"); el.className = "toast"; el.textContent = t; document.body.appendChild(el); setTimeout(function () { el.classList.add("on"); }, 20); setTimeout(function () { el.classList.remove("on"); setTimeout(function () { el.remove(); }, 400); }, 2600); }
  function carrega(u) { return new Promise(function (ok, erro) { var s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = erro; document.head.appendChild(s); }); }
  function erro(e) { console.error(e); main.innerHTML = '<div class="pt-msg"><h2>Algo <em>falhou</em></h2><p>' + esc(e && e.message || e) + '</p><a class="bt lin" href="' + R + '">Voltar ao início</a></div>'; }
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
  function feita(c, i) { return !!(ST && ST.prog.aulas[c + "-" + i]); }
  function feitas(c) { return C[c].aulas.map(function (_, i) { return feita(c, i + 1); }); }
  function nFeitas(c) { return feitas(c).filter(Boolean).length; }
  function discFeitas(c, mi) { var m = C[c].modulos[mi], n = 0; for (var i = m.ini; i < m.ini + m.n; i++) if (feita(c, i)) n++; return n; }
  function hojeN() { var a = ST ? ST.prog.aulas : {}, h = dia(), n = 0; for (var k in a) if (a[k] === h) n++; return n; }
  function noites() {
    var set = {}; (ST ? ST.prog.dias : []).forEach(function (d) { set[d] = 1; });
    var i = set[dia()] ? 0 : 1, n = 0; while (set[dia(antes(i))]) { n++; i++; } return n;
  }
  function total() { return ORD.reduce(function (s, c) { return s + nFeitas(c); }, 0); }
  // próxima aula: no curso estudado mais recentemente, a primeira que falta; sem nada feito, a 1ª de Física
  function proxima() {
    var ult = null, ud = "";
    for (var k in ST.prog.aulas) if (ST.prog.aulas[k] >= ud) { ud = ST.prog.aulas[k]; ult = k.split("-")[0]; }
    var ordem = ult && C[ult] ? [ult].concat(ORD.filter(function (c) { return c !== ult; })) : ORD;
    for (var j = 0; j < ordem.length; j++) { var f = feitas(ordem[j]), i = f.indexOf(false); if (i >= 0) return { c: ordem[j], i: i + 1, a: C[ordem[j]].aulas[i] }; }
    return null;
  }

  function constelacao(c) {
    var p = C[c].pontos, f = feitas(c), s = "";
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
      carregaDados().then(desenha).catch(erro);
    });
  }
  function entrar() { auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(function (e) { if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") alert("Não deu para entrar: " + e.message); }); }
  function carregaDados() {
    return Promise.all([db.doc("progresso_teste/" + eu.uid).get(), db.doc("alunos_teste/" + eu.uid).get(), db.collection("matriculas_teste").where("uid", "==", eu.uid).get().catch(function () { return { forEach: function () {} }; })]).then(function (r) {
      ST = { prog: r[0].exists ? r[0].data() : {}, aluno: r[1].exists ? r[1].data() : null, mat: {} };
      r[2].forEach(function (d) { ST.mat[d.data().curso] = true; });
      ST.prog.aulas = ST.prog.aulas || {}; ST.prog.dias = ST.prog.dias || [];
    });
  }
  function comprar(c, bt) {
    bt.disabled = true;
    db.doc("matriculas_teste/" + eu.uid + "_" + c).set({ uid: eu.uid, curso: c, valor: 0, criado: firebase.firestore.FieldValue.serverTimestamp() })
      .then(garanteAluno).then(function () { ST.mat[c] = true; toast("Compra de teste feita · R$ 0"); desenha(); })
      .catch(function (e) { bt.disabled = false; erro(e); });
  }
  function garanteAluno() {
    if (ST.aluno) return Promise.resolve();
    var a = { nome: nomeCurto(eu), foto: eu.photoURL || "", luz: 0 };
    return db.doc("alunos_teste/" + eu.uid).set(a).then(function () { ST.aluno = a; });
  }
  function concluir(c, i, bt) {
    var k = c + "-" + i; if (ST.prog.aulas[k]) return;
    bt.disabled = true;
    var antesMed = medalhas().filter(function (x) { return x.ok; }).length;
    garanteAluno().then(function () {
      var b = db.batch(), h = dia(), up = { aulas: {}, dias: firebase.firestore.FieldValue.arrayUnion(h) }; up.aulas[k] = h;
      b.set(db.doc("progresso_teste/" + eu.uid), up, { merge: true });
      b.update(db.doc("alunos_teste/" + eu.uid), { luz: firebase.firestore.FieldValue.increment(LUZ_AULA), nome: nomeCurto(eu), foto: eu.photoURL || "" });
      return b.commit().then(function () {
        ST.prog.aulas[k] = h; if (ST.prog.dias.indexOf(h) < 0) ST.prog.dias.push(h); ST.aluno.luz = (ST.aluno.luz || 0) + LUZ_AULA;
        var novas = medalhas().filter(function (x) { return x.ok; });
        toast(novas.length > antesMed ? "Nova medalha: " + novas[novas.length - 1].nome + " ✦" : "+" + LUZ_AULA + " de luz · uma estrela acendeu ✦");
        desenha();
      });
    }).catch(function (e) { bt.disabled = false; erro(e); });
  }
  function apagar() {
    if (!confirm("Apagar todos os SEUS dados de teste (aulas concluídas, noites e luz)? Não dá para desfazer.")) return;
    db.collection("matriculas_teste").where("uid", "==", eu.uid).get().catch(function () { return { forEach: function () {} }; }).then(function (q) {
      var b = db.batch();
      q.forEach(function (d) { b.delete(d.ref); });  // matrículas da versão antiga, se houver
      b.delete(db.doc("progresso_teste/" + eu.uid)); b.delete(db.doc("alunos_teste/" + eu.uid));
      return b.commit();
    }).then(function () { toast("Dados de teste apagados"); setTimeout(function () { location.href = R; }, 900); }).catch(erro);
  }

  // ---------- partes comuns
  function desenhaBarra() {
    if (!eu) { barra.innerHTML = '<button class="bt" data-entrar>Entrar com Google</button>'; return; }
    var n = noites();
    barra.innerHTML = '<a class="pt-chip" href="' + R + 'conquistas/" title="Noites seguidas estudando"><i>☾</i> ' + n + '</a><a class="pt-chip" href="' + R + 'conquistas/" title="Luz acumulada"><i>✦</i> ' + fmt(luz())
      + '</a><a class="pt-eu" href="' + R + 'conquistas/" title="Suas conquistas"><span class="pt-av">' + avatar(eu.photoURL, eu.displayName) + "</span></a>";
  }
  function trilha(itens) {
    trilhaEl.innerHTML = itens.map(function (x, i) { return i === itens.length - 1 ? "<span>" + esc(x[0]) + "</span>" : '<a href="' + x[1] + '">' + esc(x[0]) + "</a>"; }).join("<i>›</i>");
  }
  function gate() {
    var na = DISC.length, nl = ORD.reduce(function (s, c) { return s + C[c].aulas.length; }, 0);
    main.innerHTML = '<div class="pt-login"><div><span class="rot">Monitoria Exatas · versão de teste</span><h2>Entre para <em>estudar</em></h2>'
      + "<p>Física, matemática e astronomia do básico ao fim da graduação, com texto, exemplo resolvido e exercício em cada aula. Acesso gratuito com a sua conta Google.</p>"
      + '<button class="bt bt-g" data-entrar><svg viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.7H9v3.3h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5z"/><path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 0 1 0-3.4V5H.9a9 9 0 0 0 0 8z"/><path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.5 1.4l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.1 6.6 3.6 9 3.6z"/></svg>Entrar com Google</button>'
      + '<small>Só usamos seu nome e foto para o ranking da turma. Dá para apagar tudo depois, em Conquistas.</small></div>'
      + '<ul class="pt-login-n"><li><b>' + ORD.length + "</b>áreas</li><li><b>" + na + "</b>disciplinas</li><li><b>" + nl + '</b>aulas</li><li><b>8</b>medalhas</li></ul></div>';
  }

  // ---------- catálogo de disciplinas (Início e Disciplinas)
  // ---------- capas das disciplinas: um diagrama em traço fino por assunto, no céu escuro do site (240 × 120)
  function P(f, a, b, n) { var s = ""; for (var k = 0; k <= n; k++) { var x = a + (b - a) * k / n, y = f(x); s += (k ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } return s; }
  function seta(x1, y1, x2, y2, cl) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 7, p = function (d) { return (x2 - h * Math.cos(a + d)).toFixed(1) + " " + (y2 - h * Math.sin(a + d)).toFixed(1); };
    return '<path class="' + cl + '" d="M' + x1 + " " + y1 + "L" + x2 + " " + y2 + "M" + p(.45) + "L" + x2 + " " + y2 + "L" + p(-.45) + '"/>';
  }
  var CAPA = {
    "fundamentos-de-fisica": function () { var s = ""; for (var i = 0; i < 9; i++) for (var j = 0; j < 4; j++) s += '<circle class="k4" cx="' + (40 + i * 20) + '" cy="' + (30 + j * 20) + '" r=".9"/>';
      return s + seta(60, 90, 170, 34, "k2") + seta(60, 90, 170, 90, "k1") + seta(170, 90, 170, 34, "k1") + '<path class="k1 tr" d="M160 90V80H170"/>'; },
    "mecanica-fisica-i": function () { var s = '<path class="k1" d="M20 100H220"/><path class="k1 tr" d="M30 100Q120 -40 210 100"/>';
      for (var k = 1; k < 8; k++) { var t = k / 8, x = 30 + 180 * t, y = 100 - 140 * t * (1 - t); s += '<circle class="k3" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (2 + k * .2) + '"/>'; }
      return s + seta(30, 100, 62, 62, "k2"); },
    "oscilacoes-ondas-e-calor-fisica-ii": function () { return '<path class="k1 tr" d="M20 60H220"/>' + '<path class="k1" d="' + P(function (x) { return 60 - 18 * Math.sin((x - 20) / 12); }, 20, 220, 120) + '"/>'
      + '<path class="k2" d="' + P(function (x) { return 60 - 38 * Math.exp(-(x - 20) / 160) * Math.sin((x - 20) / 18); }, 20, 220, 120) + '"/>'; },
    "eletromagnetismo-fisica-iii": function () { var s = ""; for (var k = -3; k <= 3; k++) if (k) s += '<path class="' + (Math.abs(k) === 1 ? "k2" : "k1") + '" d="M78 60Q120 ' + (60 + k * 26) + ' 162 60"/>';
      return s + '<path class="k1" d="M30 60H78M162 60H210"/><circle class="k3" cx="78" cy="60" r="7"/><circle class="k5" cx="162" cy="60" r="7"/>'; },
    "fisica-moderna-fisica-iv": function () { return [0, 60, 120].map(function (r, i) { return '<ellipse class="' + (i ? "k1" : "k2") + '" cx="120" cy="60" rx="74" ry="20" transform="rotate(' + r + ' 120 60)"/>'; }).join("")
      + '<circle class="k3" cx="120" cy="60" r="6"/><circle class="k4" cx="194" cy="60" r="3"/>'; },
    "fisica-avancada-analitica-quantica-e-estatistica": function () { var g = function (x) { return Math.exp(-Math.pow((x - 120) / 38, 2)); };
      return '<path class="k1" d="M20 92H220"/><path class="k1 tr" d="' + P(function (x) { return 92 - 62 * g(x); }, 20, 220, 100) + '"/><path class="k2" d="' + P(function (x) { return 92 - 62 * g(x) * (0.5 + 0.5 * Math.cos((x - 120) / 5)); }, 20, 220, 260) + '"/>'; },
    "pre-calculo": function () { var a = -0.65, x = 120 + 40 * Math.cos(a), y = 60 + 40 * Math.sin(a);
      return '<path class="k1" d="M60 60H180M120 12V108"/><circle class="k1" cx="120" cy="60" r="40"/><path class="k2" d="M120 60L' + x.toFixed(1) + " " + y.toFixed(1) + '"/><path class="k1 tr" d="M' + x.toFixed(1) + " " + y.toFixed(1) + "V60M" + x.toFixed(1) + " " + y.toFixed(1) + 'H120"/><path class="k2" d="M134 60A14 14 0 0 0 ' + (120 + 14 * Math.cos(a)).toFixed(1) + " " + (60 + 14 * Math.sin(a)).toFixed(1) + '"/><circle class="k3" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.5"/>'; },
    "calculo-i": function () { var f = function (x) { return 70 - 34 * Math.sin((x - 30) / 34); }, x0 = 118, d = -Math.cos((x0 - 30) / 34);
      return '<path class="k1" d="M20 104H220M30 112V14"/><path class="k1" d="' + P(f, 30, 215, 120) + '"/><path class="k2" d="M' + (x0 - 60) + " " + (f(x0) - 60 * d).toFixed(1) + "L" + (x0 + 60) + " " + (f(x0) + 60 * d).toFixed(1) + '"/><circle class="k3" cx="' + x0 + '" cy="' + f(x0).toFixed(1) + '" r="3.5"/>'; },
    "calculo-ii-e-iii": function () { var f = function (x) { return 100 - 64 * Math.exp(-Math.pow((x - 125) / 55, 2)); }, s = '<path class="k1" d="M20 100H220"/>';
      for (var x = 45; x < 205; x += 16) s += '<path class="k5r" d="M' + x + " 100V" + f(x + 8).toFixed(1) + "H" + (x + 16) + 'V100"/>';
      return s + '<path class="k1" d="' + P(f, 20, 220, 100) + '"/>'; },
    "algebra-linear": function () { var s = "", u = [26, -9], v = [9, 22], o = [70, 88];
      for (var i = -2; i <= 5; i++) s += '<path class="k1 fino" d="M' + (o[0] + i * u[0] - 3 * v[0]) + " " + (o[1] + i * u[1] - 3 * v[1]) + "L" + (o[0] + i * u[0] + 1 * v[0]) + " " + (o[1] + i * u[1] + 1 * v[1]) + '"/>';
      for (var j = -3; j <= 1; j++) s += '<path class="k1 fino" d="M' + (o[0] - 2 * u[0] + j * v[0]) + " " + (o[1] - 2 * u[1] + j * v[1]) + "L" + (o[0] + 5 * u[0] + j * v[0]) + " " + (o[1] + 5 * u[1] + j * v[1]) + '"/>';
      return s + '<path class="k5" d="M70 88L96 79L105 101L79 110Z" opacity=".35"/>' + seta(70, 88, 122, 70, "k2") + seta(70, 88, 79, 110, "k2"); },
    "equacoes-diferenciais": function () { var s = ""; for (var x = 30; x <= 210; x += 18) for (var y = 22; y <= 100; y += 16) { var m = (y - 60) / 40 - (x - 120) / 160, a = Math.atan(m), dx = 5 * Math.cos(a), dy = 5 * Math.sin(a);
        s += '<path class="k1 fino" d="M' + (x - dx).toFixed(1) + " " + (y - dy).toFixed(1) + "L" + (x + dx).toFixed(1) + " " + (y + dy).toFixed(1) + '"/>'; }
      return s + '<path class="k2" d="' + P(function (x) { return 60 + 30 * Math.sin((x - 20) / 50) - (x - 120) / 8; }, 20, 220, 80) + '"/>'; },
    "metodos-matematicos": function () { var sq = function (x) { return Math.sin((x - 20) / 20) >= 0 ? 36 : 84; }, fo = function (x) { var t = (x - 20) / 20, s = 0; for (var k = 1; k <= 7; k += 2) s += Math.sin(k * t) / k; return 60 - 30 * s; };
      return '<path class="k1 tr" d="' + P(sq, 20, 220, 400) + '"/><path class="k2" d="' + P(fo, 20, 220, 240) + '"/>'; },
    "astronomia-de-posicao": function () { return '<circle class="k1" cx="120" cy="60" r="46"/><ellipse class="k1" cx="120" cy="60" rx="46" ry="12"/><ellipse class="k1 tr" cx="120" cy="60" rx="15" ry="46"/><ellipse class="k2" cx="120" cy="60" rx="46" ry="12" transform="rotate(-23 120 60)"/><circle class="k3" cx="162" cy="43" r="3.5"/><path class="k1" d="M120 6V14M120 106V114"/>'; },
    "mecanica-celeste": function () { var e = function (t) { return [120 + 82 * Math.cos(t), 60 + 38 * Math.sin(t)]; }, A = e(-.35), Bp = e(.35), Cq = e(2.6), D = e(3.1);
      return '<path class="k5r" d="M51 60L' + A.join(" ") + "A82 38 0 0 1 " + Bp.join(" ") + 'Z"/><path class="k5r" d="M51 60L' + Cq.join(" ") + "A82 38 0 0 1 " + D.join(" ") + 'Z"/><ellipse class="k1" cx="120" cy="60" rx="82" ry="38"/><circle class="k3" cx="51" cy="60" r="6"/><circle class="k4" cx="' + A[0].toFixed(1) + '" cy="' + A[1].toFixed(1) + '" r="3"/>'; },
    "radiacao-e-estrelas": function () { var B = function (l, T) { return 1 / (Math.pow(l, 5) * (Math.exp(14388 / (l * T)) - 1)); }, mx = B(2898 / 7000, 7000), s = '<path class="k1" d="M20 104H220M20 112V14"/>';
      [3500, 5000, 7000].forEach(function (T, i) { s += '<path class="' + (i === 2 ? "k2" : "k1") + '" d="' + P(function (x) { return 104 - 82 * B(0.1 + (x - 20) / 200 * 2.4, T) / mx; }, 21, 220, 160) + '"/>'; });
      return s; },
    "galaxias-e-cosmologia": function () { var s = ""; for (var arm = 0; arm < 2; arm++) { var d = ""; for (var t = 0; t <= 9.4; t += .12) { var r = 4 * Math.exp(.3 * t), a = t + arm * Math.PI; d += (t ? "L" : "M") + (120 + r * Math.cos(a)).toFixed(1) + " " + (60 + .5 * r * Math.sin(a)).toFixed(1); } s += '<path class="' + (arm ? "k1" : "k2") + '" d="' + d + '"/>'; }
      return s + '<circle class="k3" cx="120" cy="60" r="5"/>'; }
  };
  function capa(c, mi, larga) {
    var m = C[c].modulos[mi], h = 0; for (var i = 0; i < m.slug.length; i++) h = (h * 31 + m.slug.charCodeAt(i)) >>> 0;
    var ceu = ""; for (var k = 0; k < 22; k++) { h = (h * 1103515245 + 12345) >>> 0; var x = h % 240; h = (h * 1103515245 + 12345) >>> 0; ceu += '<circle class="k4" cx="' + x + '" cy="' + (h % 120) + '" r="' + (k % 5 ? .5 : .9) + '" opacity="' + (k % 3 ? .35 : .7) + '"/>'; }
    var desenho = (CAPA[m.slug] || CAPA["galaxias-e-cosmologia"])();
    return '<div class="capa' + (larga ? " larga" : "") + '"><svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid ' + (larga ? "slice" : "meet") + '" aria-hidden="true">' + ceu + desenho + '</svg><span class="capa-n">' + esc(C[c].sigla) + " · " + ("0" + (mi + 1)).slice(-2) + "</span></div>";
  }
  function capaCurso(c) {
    var p = C[c].pontos, f = ST ? feitas(c) : [], s = "", h = 7;
    for (var k = 0; k < 60; k++) { h = (h * 1103515245 + 12345 + c.length) >>> 0; var x = h % 480; h = (h * 1103515245 + 12345) >>> 0; s += '<circle class="k4" cx="' + x + '" cy="' + (h % 240) + '" r="' + (k % 6 ? .6 : 1.1) + '" opacity="' + (k % 3 ? .3 : .65) + '"/>'; }
    var X = function (q) { return (40 + q[0] * 2).toFixed(1); }, Y = function (q) { return (30 + q[1] * 1.9).toFixed(1); };
    for (var i = 0; i < p.length - 1; i++) s += '<path class="' + (f[i] && f[i + 1] ? "k2" : "k1") + '" d="M' + X(p[i]) + " " + Y(p[i]) + "L" + X(p[i + 1]) + " " + Y(p[i + 1]) + '"/>';
    p.forEach(function (q, i) { s += '<circle class="' + (f[i] ? "k3 brilha" : "k4") + '" cx="' + X(q) + '" cy="' + Y(q) + '" r="' + (q[2] * (f[i] ? 1.3 : .9)).toFixed(1) + '"/>'; });
    var motivo = (CAPA[C[c].modulos[C[c].modulos.length - 1].slug] || function () { return ""; })();
    return '<div class="capa capa-curso a-' + c + '"><svg viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(240 0)" opacity=".28">' + motivo + "</g>" + s + '</svg><span class="capa-sig">' + esc(C[c].sigla) + "</span></div>";
  }
  function cardDisc(d) {
    var c = d.c, m = d.m, f = eu ? discFeitas(c, d.mi) : 0, pct = Math.round(100 * f / m.n), aulas = C[c].aulas.slice(m.ini - 1, m.ini - 1 + m.n);
    var q = norm([m.t, m.nivel, C[c].area, C[c].nome].concat(aulas.map(function (a) { return a[0]; })).join(" "));
    var min = aulas.reduce(function (s, a) { return s + a[1]; }, 0);
    return '<a class="disc a-' + c + '" href="' + discUrl(c, d.mi) + '" data-q="' + esc(q) + '" data-c="' + c + '">' + capa(c, d.mi) + '<span class="niv">' + esc(m.nivel) + "</span>"
      + "<b>" + esc(m.t) + '</b><small class="disc-m">' + pl(m.n, "aula") + " · " + dur(min) + '</small><span class="achou"></span>'
      + '<div class="disc-f"><div class="p"><i style="width:' + pct + '%"></i></div><span>' + (f === m.n ? "Concluída" : f ? f + "/" + m.n : "Começar →") + "</span></div></a>";
  }
  function catalogo(titulo) {
    var h = '<section class="cat" id="catalogo"><div class="cat-cab"><div><h2>' + titulo + '</h2><p>' + DISC.length + " disciplinas em " + ORD.length + ' áreas, do básico ao fim da graduação.</p></div>'
      + '<label class="busca"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" id="pt-busca" placeholder="Buscar disciplina ou aula" autocomplete="off"></label></div>'
      + '<div class="filtros" role="tablist"><button class="on" data-filtro="">Todas <small>' + DISC.length + "</small></button>" + ORD.map(function (c) { return '<button data-filtro="' + c + '" class="a-' + c + '"><i class="dot"></i>' + esc(C[c].area) + " <small>" + C[c].modulos.length + "</small></button>"; }).join("") + "</div>";
    ORD.forEach(function (c) {
      h += '<div class="cat-area a-' + c + '" data-area="' + c + '"><h3><i class="dot"></i>' + esc(C[c].nome) + "<small>" + pl(C[c].modulos.length, "disciplina") + " · " + pl(C[c].aulas.length, "aula") + '</small></h3><div class="discs">'
        + DISC.filter(function (d) { return d.c === c; }).map(cardDisc).join("") + "</div></div>";
    });
    return h + '<p class="vazio cat-nada" hidden>Nada encontrado. Tente outra palavra.</p></section>';
  }
  function filtra() {
    var inp = document.getElementById("pt-busca"); if (!inp) return;
    var q = norm(inp.value.trim()), on = document.querySelector(".filtros .on"), fc = on ? on.getAttribute("data-filtro") : "", vis = 0;
    document.querySelectorAll(".cat-area").forEach(function (sec) {
      var n = 0, c = sec.getAttribute("data-area");
      sec.querySelectorAll(".disc").forEach(function (el) {
        var ok = (!fc || fc === c) && (!q || el.getAttribute("data-q").indexOf(q) >= 0), achou = el.querySelector(".achou");
        el.hidden = !ok; if (ok) n++;
        achou.textContent = "";
        if (ok && q && norm(el.querySelector("b").textContent).indexOf(q) < 0) {
          var d = DISC.filter(function (x) { return discUrl(x.c, x.mi) === el.getAttribute("href"); })[0];
          var hit = d && C[d.c].aulas.slice(d.m.ini - 1, d.m.ini - 1 + d.m.n).filter(function (a) { return norm(a[0]).indexOf(q) >= 0; })[0];
          if (hit) achou.textContent = "Aula: " + hit[0];
        }
      });
      sec.hidden = !n; vis += n;
    });
    document.querySelector(".cat-nada").hidden = vis > 0;
  }

  // ---------- medalhas no estilo emblema de missão espacial
  var FORMAS = [
    (function () { var s = ""; for (var k = 0; k <= 120; k++) { var t = k / 120 * 2 * Math.PI, r = 54 + 3.2 * Math.cos(12 * t); s += (k ? "L" : "M") + (r * Math.sin(t)).toFixed(1) + " " + (-r * Math.cos(t)).toFixed(1); } return s + "Z"; })(),
    "M-50 -54H50V2C50 32 26 52 0 62C-26 52 -50 32 -50 2Z",
    "M-55 0A55 55 0 1 0 55 0A55 55 0 1 0 -55 0Z",
    "M-42 -20A42 42 0 0 1 42 -20V20A42 42 0 0 1 -42 20Z"
  ];
  var ICO = {
    foguete: '<path d="M0 -19C8 -11 9 -1 7 8H-7C-9 -1 -8 -11 0 -19Z" fill="#fff"/><circle cy="-5" r="3.4" fill="#2BA6DF"/><path d="M-7 1-13 11-7 9ZM7 1 13 11 7 9Z" fill="#F26A4B"/><path d="M-4 9 0 18 4 9Z" fill="#F5C54A"/>',
    lua: '<path d="M5 -16A16 16 0 1 0 16 8A13 13 0 1 1 5 -16Z" fill="#fff"/><circle cx="-6" cy="2" r="2.2" fill="#C9D8EE"/><circle cx="-1" cy="9" r="1.5" fill="#C9D8EE"/>',
    planeta: '<circle r="10" fill="#fff"/><path d="M-10 -1H10" stroke="#C9D8EE" stroke-width="2"/><ellipse rx="19" ry="5.5" fill="none" stroke="#F5C54A" stroke-width="2.4" transform="rotate(-18)"/>',
    cometa: '<path d="M2 -2-16 16M-1 -6-17 6M6 1-6 17" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/><circle cx="7" cy="-7" r="7.5" fill="#fff"/><circle cx="7" cy="-7" r="3.4" fill="#F5C54A"/>',
    luneta: '<g transform="rotate(-28)"><rect x="-16" y="-5" width="27" height="10" rx="2" fill="#fff"/><rect x="11" y="-6.5" width="5" height="13" rx="1" fill="#F5C54A"/></g><path d="M-1 4-9 18M-1 4 7 18M-1 4V18" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>',
    supernova: '<path d="M0 -18 4.5 -5.5 17 -6 7.5 2.5 11.5 15 0 7.5-11.5 15-7.5 2.5-17 -6-4.5 -5.5Z" fill="#F5C54A" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>',
    capacete: '<rect x="-9" y="12" width="18" height="6" rx="2" fill="#C9D8EE"/><circle r="15" fill="#fff"/><path d="M-11 -2A11 9 0 0 1 11 -2V3A11 8 0 0 1 -11 3Z" fill="#15325F"/><path d="M-6 -4Q-2 -7 3 -6" stroke="#2BA6DF" stroke-width="2" fill="none" stroke-linecap="round"/>',
    galaxia: '<path d="M0 0C0 -5 7 -6 9 -1S7 11 0 11-12 4-10 -4 1 -13 9 -9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle r="3" fill="#F5C54A"/>'
  };
  function estrela(x, y, r) { var s = ""; for (var k = 0; k < 10; k++) { var a = k * Math.PI / 5, rr = k % 2 ? r * .45 : r; s += (k ? "L" : "M") + (x + rr * Math.sin(a)).toFixed(1) + " " + (y - rr * Math.cos(a)).toFixed(1); } return '<path d="' + s + 'Z" fill="#F5C54A"/>'; }
  function emblema(x, i) {
    var d = FORMAS[i % 4], id = "em" + i + Math.random().toString(36).slice(2, 6), L = x.rot, fs = Math.min(13, 60 / (L.length * .52));
    var faixas = i % 4 === 2 ? '<path d="M-70 40 40 -70M-55 55 55 -55" stroke="#F5C54A" stroke-width="9" opacity=".9"/><path d="M-62 48 48 -62" stroke="#F26A4B" stroke-width="7"/>' : "";
    return '<svg viewBox="0 0 120 134" aria-hidden="true"><defs><clipPath id="' + id + '"><path d="' + d + '" transform="scale(.78)"/></clipPath></defs><g transform="translate(60 66)">'
      + '<path d="' + d + '" fill="#F26A4B"/><path d="' + d + '" transform="scale(.89)" fill="#fff"/>'
      + '<g clip-path="url(#' + id + ')"><rect x="-60" y="-66" width="120" height="134" fill="#2F5DA8"/>' + faixas
      + '<rect x="-60" y="13" width="120" height="19" fill="#2BA6DF"/><rect x="-60" y="32" width="120" height="40" fill="#24508F"/>'
      + estrela(-21, -27, 4) + estrela(0, -33, 5) + estrela(21, -27, 4) + estrela(-30, 42, 2.6) + estrela(30, 42, 2.6)
      + '<g transform="translate(0 -6) scale(.95)">' + ICO[x.ico] + "</g>"
      + '<text y="27.5" text-anchor="middle" font-family="Oswald,\'Space Grotesk\',sans-serif" font-weight="600" font-size="' + fs.toFixed(1) + '" letter-spacing=".6" fill="#fff">' + esc(L) + "</text></g></g></svg>";
  }
  function medalhas() {
    var tot = total(), n = noites(), hn = hojeN(), l = luz();
    var areas = ORD.filter(function (c) { return nFeitas(c) > 0; }).length;
    var discOk = DISC.filter(function (d) { return discFeitas(d.c, d.mi) === d.m.n; }).length;
    var cursoOk = ORD.filter(function (c) { return nFeitas(c) === C[c].aulas.length; }).length;
    return [{ rot: "1ª LUZ", nome: "Primeira luz", desc: "Concluir a primeira aula", v: tot, meta: 1, un: ["aula", "aulas"], ico: "foguete" },
      { rot: "3 NOITES", nome: "Três noites", desc: "Estudar 3 noites seguidas", v: n, meta: 3, un: ["noite", "noites"], ico: "lua" },
      { rot: "ÓRBITA", nome: "Órbita completa", desc: "Estudar 7 noites seguidas", v: n, meta: 7, un: ["noite", "noites"], ico: "planeta" },
      { rot: "MARATONA", nome: "Maratona", desc: "Concluir 5 aulas num só dia", v: hn, meta: 5, un: ["aula", "aulas"], ico: "cometa" },
      { rot: "DISCIPLINA", nome: "Disciplina fechada", desc: "Terminar uma disciplina inteira", v: discOk, meta: 1, un: ["disciplina", "disciplinas"], ico: "luneta" },
      { rot: "SUPERNOVA", nome: "Supernova", desc: "Juntar 1.000 de luz", v: l, meta: 1000, un: ["de luz", "de luz"], ico: "supernova" },
      { rot: "EXPLORADOR", nome: "Explorador", desc: "Estudar nas 3 áreas", v: areas, meta: ORD.length, un: ["área", "áreas"], ico: "capacete" },
      { rot: "VIA LÁCTEA", nome: "Via Láctea", desc: "Terminar um curso inteiro", v: cursoOk, meta: 1, un: ["curso", "cursos"], ico: "galaxia" }]
      .map(function (x) { x.ok = x.v >= x.meta; return x; });
  }
  function medalha(x, i, curta) {
    var falta = x.meta - Math.min(x.v, x.meta), un = falta === 1 ? x.un[0] : x.un[1];
    return '<div class="emb' + (x.ok ? " ganha" : "") + '" title="' + esc(x.nome + ": " + x.desc) + '">' + emblema(x, i) + (x.ok ? "" : '<span class="cad" aria-label="bloqueada"></span>')
      + "<b>" + esc(x.nome) + "</b>" + (curta ? "" : "<small>" + esc(x.desc) + "</small>")
      + (x.ok ? '<em class="m-ok">Conquistada</em>' : '<div class="bar"><i style="width:' + Math.round(100 * Math.min(x.v, x.meta) / x.meta) + '%"></i></div><em>faltam ' + fmt(falta) + " " + un + "</em>") + "</div>";
  }

  // ---------- blocos de gamificação
  function cardNivel() {
    var l = luz(), m = mag(l), alvo = Math.ceil(m - 1e-9) - 1, falta = (6 - alvo) * LUZ_MAG - l, pct = (l % LUZ_MAG) / LUZ_MAG, dash = 289;
    return '<section class="card nivel"><div class="estrela-n"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="46" fill="none" stroke="#25222D" stroke-width="6"/><circle cx="52" cy="52" r="46" fill="none" stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + dash + '" stroke-dashoffset="' + (dash * (1 - pct)).toFixed(0) + '"/><defs><linearGradient id="g"><stop offset="0" stop-color="#6E4AE0"/><stop offset="1" stop-color="#A88BFF"/></linearGradient></defs></svg><b>' + magTxt(m) + "</b><span>MAG</span></div>"
      + '<div><span class="rot">Seu brilho</span><h4>Estrela de magnitude ' + magTxt(m) + "</h4><p>" + magDesc(m) + " Quanto menor a magnitude, mais brilhante.</p>"
      + '<div class="xp"><i style="width:' + (pct * 100).toFixed(0) + '%"></i></div><div class="xp-l"><span>' + fmt(l) + " de luz</span><span>faltam " + fmt(falta) + " para a magnitude " + alvo + "</span></div></div></section>";
  }
  function cardSeq() {
    var n = noites(), sem = "";
    for (var i = 6; i >= 0; i--) { var d = antes(i), f = ST.prog.dias.indexOf(dia(d)) >= 0; sem += '<div class="' + (f ? "f" : i === 0 ? "h" : "") + '"><i></i>' + "DSTQQSS"[d.getDay()] + "</div>"; }
    return '<section class="card"><h3>Sequência</h3><div class="seq-n"><b>' + n + "</b><span>" + pl(n, "noite seguida", "noites seguidas").replace(/^\d+ /, "") + '</span></div><div class="semana">' + sem + '</div><p class="card-p">' + (n ? "Estude hoje para não perder a sequência." : "Conclua uma aula hoje para começar.") + "</p></section>";
  }
  function cardMissoes() {
    var hn = hojeN(), n = noites(), mis = [["Conclua 1 aula hoje", hn, 1], ["Conclua 3 aulas hoje", hn, 3], ["Estude 3 noites seguidas", n, 3]];
    return '<section class="card"><h3>Missões de hoje</h3>' + mis.map(function (x) { var v = Math.min(x[1], x[2]); return '<div class="missao' + (v >= x[2] ? " ok-m" : "") + '"><div><b>' + x[0] + "</b><small>" + v + " de " + x[2] + '</small><div class="bar"><i style="width:' + Math.round(100 * v / x[2]) + '%"></i></div></div><span class="pts">' + (v >= x[2] ? "Cumprida" : "+" + LUZ_AULA * x[2]) + "</span></div>"; }).join("") + "</section>";
  }

  function numeros() {
    var l = luz(), m = mag(l), alvo = Math.ceil(m - 1e-9) - 1, falta = (6 - alvo) * LUZ_MAG - l, n = noites(), hn = hojeN(), med = medalhas(), ganhas = med.filter(function (x) { return x.ok; }).length;
    var mis = [["Conclua 1 aula hoje", hn, 1], ["Conclua 3 aulas hoje", hn, 3], ["Estude 3 noites seguidas", n, 3]], feitasM = mis.filter(function (x) { return x[1] >= x[2]; }).length, prox = mis.filter(function (x) { return x[1] < x[2]; })[0];
    var sem = ""; for (var i = 6; i >= 0; i--) sem += "<i" + (ST.prog.dias.indexOf(dia(antes(i))) >= 0 ? ' class="on"' : "") + "></i>";
    var u = R + "conquistas/";
    return '<div class="nums">'
      + '<a class="num" href="' + u + '"><span class="rot">Magnitude</span><b>' + magTxt(m) + '</b><div class="xp"><i style="width:' + Math.round(100 * (l % LUZ_MAG) / LUZ_MAG) + '%"></i></div><small>faltam ' + fmt(falta) + " de luz para a " + alvo + "</small></a>"
      + '<a class="num" href="' + u + '"><span class="rot">Luz</span><b>' + fmt(l) + "</b><small>+" + LUZ_AULA + " por aula concluída</small></a>"
      + '<a class="num" href="' + u + '"><span class="rot">Noites seguidas</span><b>' + n + '</b><div class="sem7">' + sem + "</div><small>últimos 7 dias</small></a>"
      + '<a class="num" href="' + u + '"><span class="rot">Missões de hoje</span><b>' + feitasM + "<em>/3</em></b><small>" + (prox ? esc(prox[0]) : "Todas cumpridas") + "</small></a>"
      + '<a class="num" href="' + u + '"><span class="rot">Medalhas</span><b>' + ganhas + "<em>/" + med.length + "</em></b><small>ver conquistas →</small></a></div>";
  }

  // ---------- páginas
  function inicio() {
    trilha([["Início"]]);
    var hr = new Date().getHours(), oi = hr < 5 ? "Boa madrugada" : hr < 12 ? "Bom dia" : hr < 18 ? "Boa tarde" : "Boa noite", seg = proxima(), med = medalhas();
    var segD = seg && C[seg.c].modulos[seg.a[2]];
    var h = '<div class="pt-topo"><div><h2>' + oi + ", <em>" + esc((eu.displayName || "aluno").split(" ")[0]) + "</em></h2><p>" + (total() ? "Você já concluiu " + pl(total(), "aula") + "." : "Comece pela primeira aula ou escolha uma disciplina no catálogo.") + "</p></div></div>";
    if (seg) h += '<a class="continua" href="' + aulaUrl(seg.c, seg.i) + '"><span class="cont-play"><svg viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1l10 6-10 6z" fill="currentColor"/></svg></span><div><span class="rot">' + (total() ? "Continuar" : "Primeira aula") + " · " + esc(segD.t) + "</span><b>" + esc(seg.a[0]) + "</b><small>" + esc(C[seg.c].area) + " · " + seg.a[1] + " min · +" + LUZ_AULA + ' de luz</small></div><span class="seta">→</span></a>';
    h += numeros();
    h += '<section class="bloco"><div class="bloco-cab"><h3>Medalhas</h3><a href="' + R + 'conquistas/">Conquistas e ranking →</a></div><div class="embs curta">' + med.map(function (x, i) { return medalha(x, i, true); }).join("") + "</div></section>";
    h += '<section class="bloco"><div class="bloco-cab"><h3>Cursos completos</h3><a href="' + R + 'cursos/">Ver os cursos →</a></div><div class="cursos-mini">' + ORD.map(function (c) { return '<a class="curso-mini a-' + c + '" href="' + R + 'cursos/#c-' + c + '">' + capaCurso(c) + "<div><b>" + esc(C[c].nome) + "</b><small>" + pl(C[c].modulos.length, "disciplina") + " · " + pl(C[c].aulas.length, "aula") + (ST.mat[c] ? " · comprado" : "") + "</small></div></a>"; }).join("") + "</div></section>";
    h += catalogo("Disciplinas");
    h += '<a class="biblio-link" href="' + R + 'bibliografia/"><div><span class="rot">Bibliografia</span><b>Os livros de cada área, num lugar só</b><small>' + ORD.reduce(function (s, c) { return s + C[c].livros.length; }, 0) + ' livros indicados, do Halliday ao Griffiths</small></div><span class="seta">→</span></a>';
    main.innerHTML = h;
  }
  function disciplinas() {
    trilha([["Início", R], ["Disciplinas"]]);
    main.innerHTML = catalogo("Disciplinas");
    var f = QS.get("area"); if (f && C[f]) { var b = document.querySelector('[data-filtro="' + f + '"]'); if (b) b.click(); }
  }
  function livros(c) {
    return '<ul class="livros">' + C[c].livros.map(function (l) { return "<li><b>" + esc(l[0]) + "</b><span>" + esc(l[1]) + " · " + esc(l[2]) + "</span><small>" + esc(l[3]) + "</small></li>"; }).join("") + "</ul>";
  }
  function disciplina() {
    var c = AC, x = C[c], m = x && x.modulos[MI]; if (!m) return erro("Disciplina não encontrada");
    trilha([["Início", R], ["Disciplinas", R + "disciplinas/"], [m.t]]);
    var f = discFeitas(c, MI), prox = 0;
    for (var i = m.ini; i < m.ini + m.n; i++) if (!feita(c, i)) { prox = i; break; }
    var lista = "";
    for (var j = m.ini; j < m.ini + m.n; j++) { var a = x.aulas[j - 1], ok = feita(c, j); lista += '<a class="tarefa' + (ok ? " feita" : "") + '" href="' + aulaUrl(c, j) + '"><span class="ok"></span><div><b>' + esc(a[0]) + "</b><small>Aula " + (j - m.ini + 1) + " de " + m.n + " · " + a[1] + " min" + (a[3] ? " · com vídeo" : "") + '</small></div><span class="tag t-aula">' + (ok ? "Feita" : "+" + LUZ_AULA) + "</span></a>"; }
    var irmas = x.modulos.map(function (mm, k) { return '<a class="' + (k === MI ? "on" : "") + '" href="' + discUrl(c, k) + '"><span>' + (k + 1) + "</span>" + esc(mm.t) + "<i>" + discFeitas(c, k) + "/" + mm.n + "</i></a>"; }).join("");
    main.innerHTML = '<div class="a-' + c + '">' + capa(c, MI, true) + '</div><div class="disc-cab a-' + c + '"><div><span class="rot"><i class="dot"></i>' + esc(x.area) + " · " + esc(m.nivel) + " · disciplina " + (MI + 1) + " de " + x.modulos.length + "</span><h2>" + esc(m.t) + "</h2><p>" + pl(m.n, "aula") + " · " + esc(x.prof) + " · " + f + " de " + m.n + ' feitas</p><div class="xp"><i style="width:' + Math.round(100 * f / m.n) + '%"></i></div></div>'
      + '<div class="pt-acoes"><a class="bt" href="' + aulaUrl(c, prox || m.ini) + '">' + (f === m.n ? "Rever a 1ª aula" : f ? "Continuar" : "Começar") + '</a><a class="bt lin" href="#livros">Livros</a></div></div>'
      + '<div class="disc-corpo"><section class="card"><h3>Aulas <small>cada uma vale +' + LUZ_AULA + " de luz</small></h3>" + lista + "</section>"
      + '<div><section class="card"><h3>' + esc(x.nome) + '</h3><nav class="irmas">' + irmas + '</nav></section><section class="card" id="livros"><h3>Livros indicados <small><a href="' + R + 'bibliografia/#b-' + c + '">ver toda a bibliografia</a></small></h3>' + livros(c) + "</section></div></div>";
  }
  function aula() {
    var x = C[AC], a = x && x.aulas[AI - 1];
    if (!a) return erro("Aula não encontrada");
    var m = x.modulos[a[2]], ok = feita(AC, AI), marca = B.getAttribute("data-marca") || "", n = AI - m.ini + 1;
    trilha([["Início", R], ["Disciplinas", R + "disciplinas/"], [m.t, discUrl(AC, a[2])], ["Aula " + n]]);
    var h = '<div class="aula-cab"><span class="rot">' + esc(x.area) + " · " + esc(m.t) + " · aula " + n + " de " + m.n + "</span><h1>" + esc(a[0]) + "</h1><p>" + a[1] + " min · " + esc(m.nivel) + (ok ? ' · <b class="ok-t">✓ concluída</b>' : "") + "</p></div>";
    h += a[3] ? '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(a[3]) + '?rel=0" title="' + esc(a[0]) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>'
      : '<div class="video vazio-v"><div><span class="rot">Vídeo da aula · a gravar</span><b>Gravação com o professor</b><code>[VÍDEO ' + esc(marca) + ']</code><small>Quando o vídeo estiver pronto, ele entra aqui. Por enquanto, a aula está no texto abaixo.</small></div></div>';
    main.innerHTML = h;
    var tpl = document.getElementById("pt-materia"); if (tpl) main.appendChild(tpl.content.cloneNode(true));
    main.insertAdjacentHTML("beforeend", '<div class="pt-acoes aula-acoes">' + (ok ? '<span class="bt feito">✓ Aula concluída · +' + LUZ_AULA + " de luz</span>" : '<button class="bt" data-concluir>Marcar como concluída · +' + LUZ_AULA + " de luz</button>")
      + (AI > 1 ? '<a class="bt lin" href="' + aulaUrl(AC, AI - 1) + '">← Anterior</a>' : "") + (AI < x.aulas.length ? '<a class="bt lin" href="' + aulaUrl(AC, AI + 1) + '">Próxima →</a>' : "") + "</div>");
    var lista = "";
    for (var j = m.ini; j < m.ini + m.n; j++) lista += '<a class="' + (j === AI ? "on " : "") + (feita(AC, j) ? "feita" : "") + '" href="' + aulaUrl(AC, j) + '"><span class="ok"></span><span>' + esc(x.aulas[j - 1][0]) + "</span></a>";
    lado.innerHTML = '<span class="rot">Disciplina</span><h4><a href="' + discUrl(AC, a[2]) + '">' + esc(m.t) + "</a></h4><small class=\"lado-p\">" + discFeitas(AC, a[2]) + " de " + m.n + ' aulas feitas</small><nav class="mods">' + lista + "</nav>"
      + '<div class="lado-links"><a href="' + R + 'disciplinas/">Todas as disciplinas <span>→</span></a><a href="' + discUrl(AC, a[2]) + '#livros">Livros desta área <span>→</span></a><a href="' + R + 'bibliografia/">Bibliografia completa <span>→</span></a></div>'
      + '<div class="ia"><span class="rot">Monitor · em breve</span><b>Pergunte ao <span>Órion</span></b><p>Na versão oficial, o monitor explica o passo do exercício e passa a dúvida para o professor.</p></div>';
  }
  function cursos() {
    trilha([["Início", R], ["Cursos"]]);
    main.innerHTML = '<div class="pt-topo"><div><h2>Cursos</h2><p>Cada curso reúne as disciplinas de uma área, do básico ao fim da graduação. Nesta versão de teste a compra é simulada: R$ 0, sem cartão.</p></div></div><div class="loja">'
      + ORD.map(function (c) {
        var x = C[c], tem = ST.mat[c], min = x.aulas.reduce(function (s, a) { return s + a[1]; }, 0);
        return '<article class="curso a-' + c + '" id="c-' + c + '">' + capaCurso(c) + '<div class="curso-in"><span class="rot"><i class="dot"></i>' + esc(x.area) + "</span><h3>" + esc(x.nome) + "</h3><p>" + esc(x.desc) + "</p>"
          + '<ul class="inclui"><li><b>' + x.modulos.length + "</b>disciplinas</li><li><b>" + x.aulas.length + "</b>aulas</li><li><b>" + Math.round(min / 60) + " h</b>de conteúdo</li><li><b>" + x.livros.length + "</b>livros indicados</li></ul>"
          + '<ol class="curso-discs">' + x.modulos.map(function (m, mi) { return '<li><a href="' + discUrl(c, mi) + '">' + esc(m.t) + "</a><small>" + esc(m.nivel) + "</small></li>"; }).join("") + "</ol>"
          + '<div class="preco"><div><b>R$ 0</b><small>versão de teste · preço a definir</small></div>'
          + (tem ? '<span class="comprado">✓ Comprado</span><a class="bt lin" href="' + discUrl(c, 0) + '">Abrir o curso</a>' : '<button class="bt" data-comprar="' + c + '">Comprar (teste)</button>') + "</div></div></article>";
      }).join("") + "</div>";
    if (location.hash) setTimeout(function () { var el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }, 30);
  }
  function bibliografia() {
    trilha([["Início", R], ["Bibliografia"]]);
    main.innerHTML = '<div class="pt-topo"><div><h2>Bibliografia</h2><p>Os livros indicados em cada área. Os textos das aulas apontam para eles na seção “Para ler”.</p></div></div>'
      + '<div class="filtros">' + ORD.map(function (c) { return '<a href="#b-' + c + '" class="a-' + c + '"><i class="dot"></i>' + esc(C[c].area) + " <small>" + C[c].livros.length + "</small></a>"; }).join("") + "</div>"
      + ORD.map(function (c) { return '<section class="card biblio a-' + c + '" id="b-' + c + '"><h3><i class="dot"></i>' + esc(C[c].nome) + "<small>" + pl(C[c].livros.length, "livro") + "</small></h3>" + livros(c) + "</section>"; }).join("");
    if (location.hash) setTimeout(function () { var el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }, 30);
  }
  function conquistas() {
    trilha([["Início", R], ["Conquistas"]]);
    var med = medalhas();
    main.innerHTML = '<div class="pt-topo"><div><h2>Conquistas</h2><p>Cada aula concluída vale ' + LUZ_AULA + " de luz e acende uma estrela da constelação do curso.</p></div></div>"
      + '<div class="painel"><div class="c6">' + cardNivel() + '</div><div class="c3">' + cardSeq() + '</div><div class="c3">' + cardMissoes() + "</div></div>"
      + '<section class="card"><h3>Medalhas <small>' + med.filter(function (x) { return x.ok; }).length + " de " + med.length + '</small></h3><div class="embs">' + med.map(function (x, i) { return medalha(x, i); }).join("") + "</div></section>"
      + '<div class="painel"><div class="c8"><section class="card"><h3>Constelações <small>uma estrela por aula</small></h3><div class="cons">'
      + ORD.map(function (c) { var n_ = nFeitas(c), t_ = C[c].aulas.length; return '<a class="con" href="' + R + "disciplinas/?area=" + c + '">' + constelacao(c) + "<b>" + esc(C[c].nome) + "</b><small>" + n_ + " de " + t_ + ' estrelas</small><div class="p"><i style="width:' + Math.round(100 * n_ / t_) + '%"></i></div></a>'; }).join("")
      + '</div></section></div><div class="c4"><section class="card" id="ranking"><h3>Ranking <small>alunos de teste</small></h3><div id="pt-rank"><p class="vazio">Carregando…</p></div></section>'
      + '<section class="card conta"><div class="pt-perfil"><span class="pt-av">' + avatar(eu.photoURL, eu.displayName) + "</span><span>" + esc(eu.displayName || "Aluno") + '</span></div><button class="pt-sair" data-sair>Sair da conta</button><button class="pt-sair" data-apagar>Apagar meus dados de teste</button></section></div></div>';
    ranking();
  }
  function ranking() {
    db.collection("alunos_teste").orderBy("luz", "desc").limit(50).get().then(function (q) {
      var L = [], pos = 0; q.forEach(function (d) { var x = d.data(); L.push({ id: d.id, nome: x.nome, foto: x.foto, luz: x.luz || 0 }); });
      L.forEach(function (x, i) { if (x.id === eu.uid) pos = i + 1; });
      var li = function (x, i) { return '<li class="' + (x.id === eu.uid ? "eu" : "") + '"><span class="pos">' + (i + 1) + '</span><span class="a">' + avatar(x.foto, x.nome) + "</span><span>" + (x.id === eu.uid ? "Você" : esc(x.nome)) + '</span><span class="pts">' + fmt(x.luz) + "</span></li>"; };
      var h = '<div class="rank-top"><b>#' + (pos || "–") + "</b><span>de " + pl(L.length, "aluno") + '</span></div><ul class="rank">' + L.slice(0, 8).map(li).join("");
      if (pos > 8) h += li(L[pos - 1], pos - 1);
      document.getElementById("pt-rank").innerHTML = h + "</ul>";
    }).catch(function (e) { document.getElementById("pt-rank").innerHTML = '<p class="vazio">Ranking indisponível: ' + esc(e.message) + "</p>"; });
  }

  function desenha() {
    desenhaBarra();
    var grid = document.querySelector(".pt-grid");
    if (!eu) { lado.innerHTML = ""; grid.classList.add("so"); trilha([["Entrar"]]); return gate(); }
    if (PG === "aula") grid.classList.remove("so");
    ({ inicio: inicio, disciplinas: disciplinas, disciplina: disciplina, aula: aula, cursos: cursos, bibliografia: bibliografia, conquistas: conquistas }[PG] || inicio)();
  }

  document.addEventListener("click", function (ev) {
    var fb = ev.target.closest("[data-filtro]");
    if (fb) { document.querySelectorAll(".filtros [data-filtro]").forEach(function (b) { b.classList.toggle("on", b === fb); }); return filtra(); }
    var t = ev.target.closest("[data-entrar],[data-comprar],[data-concluir],[data-apagar],[data-sair]"); if (!t) return;
    if (t.hasAttribute("data-comprar")) return comprar(t.getAttribute("data-comprar"), t);
    if (t.hasAttribute("data-entrar")) entrar();
    else if (t.hasAttribute("data-concluir")) concluir(AC, AI, t);
    else if (t.hasAttribute("data-apagar")) apagar();
    else if (t.hasAttribute("data-sair")) auth.signOut();
  });
  document.addEventListener("input", function (ev) { if (ev.target.id === "pt-busca") filtra(); });
})();
