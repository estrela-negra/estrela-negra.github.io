/* Astra Academy · MISSÕES DA EDUCAÇÃO BÁSICA (18/12/2026)
   Cada aula do Fundamental e do Médio ganha uma camada de jogo vinda do campo "missao" do JSON da disciplina:
   gancho com palpite, checagens rápidas entre as seções da teoria, "Brinque" (manipuláveis interativos em SVG)
   e um Desafio relâmpago com combo. Princípios: concreto → desenho → símbolo; blocos curtos; resposta na hora;
   errar não tira nada, só explica. pt.js chama EN_MISSAO.prepara() antes de montar os passos e .depois() no fim. */
(function () {
  if (window.EN_MISSAO) return;
  var M = window.EN_MISSAO = {}, W = M.W = {};
  var ROXO = "#8762F3", LAR = "#D99A1E", AZ = "#3D2A9E", VD = "#2E9E6B";

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n, d) { if (!isFinite(n)) return "–"; var s = (+n).toFixed(d == null ? 2 : d); if (d == null || d > 0) s = s.replace(/\.?0+$/, ""); return s.replace(".", ","); }
  function num(s) { s = String(s).trim().replace(/[−–]/g, "-").replace(/\s/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", "."); if (/^-?\d+\/\d+$/.test(s)) { var p = s.split("/"); return +p[0] / +p[1]; } return s === "" ? NaN : +s; }
  function mistura(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function svg(vb, corpo, cls) { return '<svg class="mx-svg ' + (cls || "") + '" viewBox="' + vb + '" role="img" aria-hidden="true">' + corpo + "</svg>"; }
  function tx(x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" class="mx-t' + (o.c ? " " + o.c : "") + '" text-anchor="' + (o.a || "middle") + '"' + (o.s ? ' font-size="' + o.s + '"' : "") + ">" + t + "</text>"; }
  function seta(x1, y1, x2, y2, cor, w) { var a = Math.atan2(y2 - y1, x2 - x1), L = 9; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + cor + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round"/><path d="M' + x2 + " " + y2 + "L" + (x2 - L * Math.cos(a - .45)) + " " + (y2 - L * Math.sin(a - .45)) + "L" + (x2 - L * Math.cos(a + .45)) + " " + (y2 - L * Math.sin(a + .45)) + 'Z" fill="' + cor + '"/>'; }
  /* controles comuns: [[id, rótulo, min, max, passo, valor, unidade, casas]] */
  function controles(sls) {
    return '<div class="mx-ct">' + sls.map(function (s) { return '<label class="mx-sl"><span>' + s[1] + ' <b data-v="' + s[0] + '"></b>' + (s[6] ? " " + s[6] : "") + '</span><input type="range" data-s="' + s[0] + '" min="' + s[2] + '" max="' + s[3] + '" step="' + s[4] + '" value="' + s[5] + '" data-casas="' + (s[7] == null ? 0 : s[7]) + '"></label>'; }).join("") + "</div>";
  }
  function leSl(el) { var P = {}; el.querySelectorAll("[data-s]").forEach(function (i) { P[i.getAttribute("data-s")] = +i.value; var b = el.querySelector('[data-v="' + i.getAttribute("data-s") + '"]'); if (b) b.textContent = fmt(+i.value, +i.getAttribute("data-casas")); }); return P; }
  function perto(a, b, tol) { return Math.abs(a - b) <= (tol == null ? 1e-6 + Math.abs(b) * 1e-3 : tol); }

  /* ================= ITENS (checagens e desafio) =================
     tipos: escolha {q, alts, c, com, svg?} · vf {q, v, com} · numero {q, r, tol?, un?, com} · ordem {q, itens, com}
            pares {q, pares:[[a,b]], com} · estima {q, min, max, passo?, r, tol, un?, com}                         */
  M.item = function (el, it, fim, salvo) {
    var t = it.tipo || (it.alts ? "escolha" : it.pares ? "pares" : it.itens ? "ordem" : it.v != null ? "vf" : it.min != null ? "estima" : "numero");
    var acabou = false, h = '<div class="mx-q">' + (it.svg ? '<div class="mx-qfig">' + it.svg + "</div>" : "") + "<p>" + it.q + "</p>";
    function fecha(ok, extra) {
      if (acabou) return; acabou = true; el.classList.add(ok ? "mx-ok" : "mx-no");
      var c = el.querySelector(".mx-com"); c.innerHTML = '<b>' + (ok ? ["Isso!", "Mandou bem.", "Certinho.", "Exato."][Math.floor(Math.random() * 4)] : "Quase.") + "</b> " + (extra || "") + (it.com ? " " + it.com : ""); c.hidden = false;
      fim && fim(ok, t);
    }
    if (t === "escolha" || t === "vf") {
      var alts = t === "vf" ? ["Verdadeiro", "Falso"] : it.alts, cert = t === "vf" ? (it.v ? 0 : 1) : it.c;
      h += '<div class="mx-alts' + (t === "vf" ? " vf" : "") + '">' + alts.map(function (a, j) { return '<button type="button" data-j="' + j + '"><i>' + (t === "vf" ? (j ? "✕" : "✓") : "ABCDE"[j]) + "</i><span>" + a + "</span></button>"; }).join("") + "</div>";
      el.innerHTML = h + '<p class="mx-com" hidden></p></div>';
      el.querySelector(".mx-alts").addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b || acabou) return; var j = +b.getAttribute("data-j");
        el.querySelectorAll(".mx-alts button").forEach(function (x, k) { x.disabled = true; if (k === cert) x.classList.add("cert"); }); if (j !== cert) b.classList.add("err");
        fecha(j === cert);
      });
      if (salvo != null) el.querySelector('[data-j="' + salvo + '"]').click();
    } else if (t === "numero") {
      var tent = 0;
      el.innerHTML = h + '<div class="mx-num"><input inputmode="decimal" placeholder="sua resposta" aria-label="Resposta">' + (it.un ? "<span>" + it.un + "</span>" : "") + '<button type="button" class="mx-bt">Conferir</button></div><p class="mx-dica" hidden></p><p class="mx-com" hidden></p></div>';
      var inp = el.querySelector("input"), vai = function () {
        if (acabou) return; var v = num(inp.value); if (isNaN(v)) { inp.focus(); return; }
        var ok = perto(v, it.r, it.tol); tent++;
        if (ok || tent >= 2) { inp.disabled = true; fecha(ok, ok ? "" : "A resposta é <b>" + fmt(it.r, 4) + (it.un ? " " + it.un : "") + "</b>."); }
        else { var d = el.querySelector(".mx-dica"); d.hidden = false; d.textContent = "Ainda não. " + (v > it.r ? "Ficou acima" : "Ficou abaixo") + " do certo. Mais uma tentativa."; el.classList.add("mx-treme"); setTimeout(function () { el.classList.remove("mx-treme"); }, 400); }
      };
      el.querySelector(".mx-bt").onclick = vai; inp.addEventListener("keydown", function (e) { if (e.key === "Enter") vai(); });
      if (salvo != null) { inp.value = fmt(it.r, 4); tent = 1; vai(); }
    } else if (t === "estima") {
      var p = it.passo || (it.max - it.min) / 100, ini = it.min + Math.round((it.max - it.min) / 2 / p) * p;
      el.innerHTML = h + '<div class="mx-est"><input type="range" min="' + it.min + '" max="' + it.max + '" step="' + p + '" value="' + ini + '" aria-label="Seu palpite"><output>' + fmt(ini, 2) + (it.un ? " " + it.un : "") + '</output><button type="button" class="mx-bt">Cravar</button></div><div class="mx-est-r" hidden></div><p class="mx-com" hidden></p></div>';
      var r = el.querySelector("input[type=range]"), o = el.querySelector("output");
      r.oninput = function () { o.textContent = fmt(+r.value, 2) + (it.un ? " " + it.un : ""); };
      el.querySelector(".mx-bt").onclick = function () {
        if (acabou) return; r.disabled = true; var v = +r.value, ok = Math.abs(v - it.r) <= it.tol, er = el.querySelector(".mx-est-r"), pc = function (x) { return (100 * (x - it.min) / (it.max - it.min)) + "%"; };
        er.hidden = false; er.innerHTML = '<i class="voce" style="left:' + pc(v) + '"><span>você</span></i><i class="certo" style="left:' + pc(it.r) + '"><span>' + fmt(it.r, 2) + "</span></i>";
        fecha(ok, ok ? "Chutou perto." : "Faltou " + fmt(Math.abs(v - it.r), 2) + (it.un ? " " + it.un : "") + ".");
      };
      if (salvo != null) { r.value = it.r; el.querySelector(".mx-bt").click(); }
    } else if (t === "ordem") {
      var pool = mistura(it.itens.map(function (x, i) { return [x, i]; })), pos = [];
      el.innerHTML = h + '<ol class="mx-ord-r"></ol><div class="mx-ord-p"></div><button type="button" class="mx-bt lin mx-ord-z" hidden>Recomeçar</button><p class="mx-com" hidden></p></div>';
      var rr = el.querySelector(".mx-ord-r"), pp = el.querySelector(".mx-ord-p"), z = el.querySelector(".mx-ord-z");
      var des = function () {
        rr.innerHTML = pos.map(function (k) { return "<li>" + it.itens[k] + "</li>"; }).join("") + (pos.length < it.itens.length ? '<li class="vz">toque na próxima</li>' : "");
        pp.innerHTML = pool.filter(function (x) { return pos.indexOf(x[1]) < 0; }).map(function (x) { return '<button type="button" data-k="' + x[1] + '">' + x[0] + "</button>"; }).join(""); z.hidden = !pos.length || acabou;
      };
      pp.onclick = function (e) { var b = e.target.closest("button"); if (!b || acabou) return; pos.push(+b.getAttribute("data-k")); des(); if (pos.length === it.itens.length) { var ok = pos.every(function (k, i) { return k === i; }); if (!ok) rr.querySelectorAll("li").forEach(function (li, i) { li.classList.add(pos[i] === i ? "cert" : "err"); }); else rr.classList.add("cert"); fecha(ok, ok ? "" : "A ordem certa: " + it.itens.join(" → ") + "."); z.hidden = true; } };
      z.onclick = function () { pos = []; des(); };
      des(); if (salvo != null) { pos = it.itens.map(function (x, i) { return i; }); des(); fecha(true); }
    } else if (t === "pares") {
      var dir = mistura(it.pares.map(function (x, i) { return [x[1], i]; })), sel = null, feitos = 0, erros = 0;
      el.innerHTML = h + '<div class="mx-par"><div class="mx-par-a">' + it.pares.map(function (x, i) { return '<button type="button" data-a="' + i + '">' + x[0] + "</button>"; }).join("") + '</div><div class="mx-par-b">' + dir.map(function (x) { return '<button type="button" data-b="' + x[1] + '">' + x[0] + "</button>"; }).join("") + '</div></div><p class="mx-com" hidden></p></div>';
      el.querySelector(".mx-par").onclick = function (e) {
        var b = e.target.closest("button"); if (!b || b.disabled || acabou) return;
        if (b.hasAttribute("data-a")) { el.querySelectorAll("[data-a]").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); sel = +b.getAttribute("data-a"); return; }
        if (sel == null) { el.querySelector("[data-a]:not(:disabled)").classList.add("pisca"); return; }
        var k = +b.getAttribute("data-b"), a = el.querySelector('[data-a="' + sel + '"]');
        if (k === sel) { a.disabled = b.disabled = true; a.classList.remove("on"); a.classList.add("cert"); b.classList.add("cert"); a.style.setProperty("--n", feitos); b.style.setProperty("--n", feitos); feitos++; sel = null; if (feitos === it.pares.length) fecha(erros <= 1, erros ? "Errou " + erros + (erros > 1 ? " ligações" : " ligação") + " no caminho." : ""); }
        else { erros++; b.classList.add("err"); setTimeout(function () { b.classList.remove("err"); }, 450); }
      };
      if (salvo != null) { it.pares.forEach(function (x, i) { el.querySelector('[data-a="' + i + '"]').click(); el.querySelector('[data-b="' + i + '"]').click(); }); }
    }
    return t;
  };

  /* ================= BRINQUE: manipuláveis =================
     W.nome(caixa, cfg, ok) desenha e chama ok() quando a missão do card for cumprida. Tudo em SVG, cor do tema. */
  function base(box, sls, extra) { box.innerHTML = '<div class="mx-tela"></div>' + (sls && sls.length ? controles(sls) : "") + (extra || "") + '<p class="mx-leit"></p>'; return { tela: box.querySelector(".mx-tela"), leit: box.querySelector(".mx-leit") }; }
  function liga(box, fn) { box.addEventListener("input", function (e) { if (e.target.matches("[data-s]")) fn(leSl(box)); }); fn(leSl(box)); }

  // Frações: barra ou pizza em n partes; pinte até chegar ao alvo (aceita frações equivalentes se n puder mudar)
  W.fracao = function (box, c, ok) {
    var n = c.n || 8, pint = {}, b = base(box, null, c.ajustaN ? '<div class="mx-bts"><button type="button" class="mx-bt lin" data-n="-1">− partes</button><button type="button" class="mx-bt lin" data-n="1">+ partes</button><button type="button" class="mx-bt lin" data-n="0">Limpar</button></div>' : '<div class="mx-bts"><button type="button" class="mx-bt lin" data-n="0">Limpar</button></div>');
    function k() { return Object.keys(pint).length; }
    function des() {
      var s = "";
      if (c.forma === "pizza") {
        var R = 120, cx = 320, cy = 140;
        for (var i = 0; i < n; i++) { var a0 = -Math.PI / 2 + 2 * Math.PI * i / n, a1 = a0 + 2 * Math.PI / n, gr = (a1 - a0) > Math.PI ? 1 : 0;
          s += '<path data-p="' + i + '" class="mx-pz' + (pint[i] ? " on" : "") + '" d="' + (n === 1 ? "M" + (cx - R) + " " + cy + "a" + R + " " + R + " 0 1 0 " + 2 * R + " 0a" + R + " " + R + " 0 1 0 " + -2 * R + " 0" : "M" + cx + " " + cy + "L" + (cx + R * Math.cos(a0)) + " " + (cy + R * Math.sin(a0)) + "A" + R + " " + R + " 0 " + gr + " 1 " + (cx + R * Math.cos(a1)) + " " + (cy + R * Math.sin(a1)) + "Z") + '"/>'; }
        box.querySelector(".mx-tela").innerHTML = svg("0 0 640 290", s);
      } else {
        var L = 560, w = L / n;
        for (var j = 0; j < n; j++) s += '<rect data-p="' + j + '" class="mx-pz' + (pint[j] ? " on" : "") + '" x="' + (40 + j * w) + '" y="70" width="' + w + '" height="90" rx="' + (n > 16 ? 0 : 3) + '"/>';
        s += tx(40, 196, "0", { a: "start" }) + tx(600, 196, "1 inteiro", { a: "end" });
        box.querySelector(".mx-tela").innerHTML = svg("0 0 640 220", s);
      }
      var kk = k(); b.leit.innerHTML = "Pintado: <b>" + kk + "/" + n + "</b>" + (kk ? " = " + fmt(kk / n, 3) + (c.pct ? " = " + fmt(100 * kk / n, 1) + "%" : "") : "");
      if (c.alvo && kk && kk * c.alvo[1] === n * c.alvo[0] && (!c.exato || n === c.alvo[1])) ok();
    }
    box.querySelector(".mx-tela").addEventListener("click", function (e) { var p = e.target.closest("[data-p]"); if (!p) return; var i = +p.getAttribute("data-p"); if (pint[i]) delete pint[i]; else pint[i] = 1; des(); });
    box.addEventListener("click", function (e) { var bt = e.target.closest("[data-n]"); if (!bt) return; var d = +bt.getAttribute("data-n"); pint = {}; if (d) n = Math.max(1, Math.min(c.maxN || 24, n + d)); des(); });
    des();
  };

  // Reta numérica: arraste o ponto até o número pedido (inteiros, decimais, negativos)
  W.reta = function (box, c, ok) {
    var mn = c.min, mx = c.max, ps = c.passo || 1, cs = (String(ps).split(".")[1] || "").length;
    base(box, [["v", "Ponto em", mn, mx, ps, c.ini != null ? c.ini : mn, c.un || "", cs]]);
    liga(box, function (P) {
      var X = function (v) { return 40 + 560 * (v - mn) / (mx - mn); }, s = '<line x1="30" y1="110" x2="610" y2="110" class="mx-ax"/>', ma = c.marcas || 1, st = Math.max(ps, ma);
      for (var v = mn; v <= mx + 1e-9; v = +(v + st).toFixed(6)) { s += '<line x1="' + X(v) + '" y1="102" x2="' + X(v) + '" y2="118" class="mx-ax"/>'; if (Math.abs(v / ma - Math.round(v / ma)) < 1e-6) s += tx(X(v), 142, fmt(v, cs)); }
      s += '<circle cx="' + X(P.v) + '" cy="110" r="11" fill="' + ROXO + '"/>' + tx(X(P.v), 84, fmt(P.v, cs), { c: "mx-tb" });
      if (c.mostraZero !== false && mn < 0 && mx > 0) s += '<line x1="' + X(0) + '" y1="96" x2="' + X(0) + '" y2="124" stroke="' + LAR + '" stroke-width="2.5"/>';
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 170", s);
      box.querySelector(".mx-leit").innerHTML = c.leit ? c.leit.replace("{v}", fmt(P.v, cs)) : "";
      if (c.alvo != null && perto(P.v, c.alvo, ps / 2)) ok();
    });
  };

  // Balança: resolva ax + b = c tirando o mesmo dos dois lados (a balança tomba se você trapacear)
  W.balanca = function (box, c, ok) {
    var a = c.a, bb = c.b, cc = c.c, tomb = 0, x = (c.c - c.b) / c.a;
    base(box, null, '<div class="mx-bts"><button type="button" class="mx-bt" data-op="tira">Tirar 1 peso dos dois lados</button><button type="button" class="mx-bt" data-op="div">Dividir os dois lados por ' + a + '</button><button type="button" class="mx-bt lin" data-op="trap">Tirar 1 peso só da esquerda</button><button type="button" class="mx-bt lin" data-op="zera">Recomeçar</button></div>');
    var div = false;
    function caixas(nx, nu, x0, y0) { var s = "", k = 0, put = function (h) { var col = k % 4, lin = Math.floor(k / 4); s += h(x0 + col * 36, y0 - 32 - lin * 34); k++; };
      for (var i = 0; i < nx; i++) put(function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="30" height="30" rx="5" fill="' + ROXO + '"/>' + tx(x + 15, y + 20, "x", { c: "mx-tw" }); });
      for (i = 0; i < nu; i++) put(function (x, y) { return '<circle cx="' + (x + 15) + '" cy="' + (y + 16) + '" r="14" fill="' + LAR + '"/>' + tx(x + 15, y + 21, "1", { c: "mx-tw", s: 13 }); });
      return s; }
    function des() {
      var ang = tomb ? -8 : 0, s = '<path d="M294 262h52l-26-92z" class="mx-fill"/>';
      s += '<g transform="rotate(' + ang + ' 320 170)"><line x1="90" y1="170" x2="550" y2="170" class="mx-ax" stroke-width="5" stroke-linecap="round"/>';
      s += '<rect x="64" y="160" width="160" height="9" rx="4" fill="currentColor"/><rect x="416" y="160" width="160" height="9" rx="4" fill="currentColor"/>';
      s += (div ? caixas(1, 0, 76, 158) + caixas(0, cc / a, 428, 158) : caixas(a, bb, 76, 158) + caixas(0, cc, 428, 158)) + "</g>";
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 270", s);
      box.querySelector(".mx-leit").innerHTML = tomb ? "<b>A balança tombou!</b> Tirar só de um lado muda o equilíbrio: a igualdade deixa de valer." : div ? "Sobrou <b>x = " + fmt(x) + "</b>. Missão resolvida." : "Equação: <b>" + (a > 1 ? a : "") + "x" + (bb ? " + " + bb : "") + " = " + cc + "</b>";
    }
    box.addEventListener("click", function (e) {
      var o = e.target.closest("[data-op]"); if (!o) return; o = o.getAttribute("data-op"); tomb = 0;
      if (o === "tira") { if (bb > 0) { bb--; cc--; } else box.querySelector(".mx-leit").textContent = "Não sobrou peso solto na esquerda."; }
      else if (o === "div") { if (bb === 0 && !div) { div = true; ok(); } else if (bb > 0) { des(); box.querySelector(".mx-leit").innerHTML = "Ainda tem peso solto junto do x. Tire primeiro, senão você divide só uma parte."; return; } }
      else if (o === "trap") { tomb = 1; setTimeout(function () { tomb = 0; des(); }, 1600); }
      else { a = c.a; bb = c.b; cc = c.c; div = false; }
      des();
    });
    des();
  };

  // Gráfico: ajuste os parâmetros até a sua curva (roxa) cair em cima da curva-alvo (tracejada)
  var FN = { linear: function (p, x) { return p.a * x + p.b; }, quad: function (p, x) { return p.a * x * x + p.b * x + p.c; }, exp: function (p, x) { return p.a * Math.pow(p.b, x); }, seno: function (p, x) { return p.a * Math.sin(p.b * x) + p.c; } };
  var FT = { linear: function (p) { return "y = " + fmt(p.a) + "x " + (p.b < 0 ? "− " + fmt(-p.b) : "+ " + fmt(p.b)); }, quad: function (p) { return "y = " + fmt(p.a) + "x² " + (p.b < 0 ? "− " + fmt(-p.b) : "+ " + fmt(p.b)) + "x " + (p.c < 0 ? "− " + fmt(-p.c) : "+ " + fmt(p.c)); }, exp: function (p) { return "y = " + fmt(p.a) + " · " + fmt(p.b) + "<sup>x</sup>"; }, seno: function (p) { return "y = " + fmt(p.a) + " sen(" + fmt(p.b) + "x) " + (p.c < 0 ? "− " + fmt(-p.c) : "+ " + fmt(p.c)); } };
  W.grafico = function (box, c, ok) {
    var tp = c.tipo || "linear", ks = tp === "quad" || tp === "seno" ? ["a", "b", "c"] : ["a", "b"], fx = c.faixas || {}, ini = c.ini || {};
    var def = { linear: { a: [-4, 4, .5], b: [-5, 5, .5] }, quad: { a: [-2, 2, .25], b: [-4, 4, .5], c: [-5, 5, .5] }, exp: { a: [.5, 4, .5], b: [.5, 3, .25] }, seno: { a: [0, 4, .5], b: [.5, 3, .5], c: [-3, 3, .5] } }[tp];
    var xr = c.xr || [-5, 5], yr = c.yr || [-6, 6];
    base(box, ks.map(function (k) { var f = fx[k] || def[k]; return [k, k, f[0], f[1], f[2], ini[k] != null ? ini[k] : (k === "a" ? f[2] * 2 : 0), "", 2]; }));
    var X = function (x) { return 40 + 560 * (x - xr[0]) / (xr[1] - xr[0]); }, Y = function (y) { return 290 - 260 * (y - yr[0]) / (yr[1] - yr[0]); };
    function cur(p, cls) { var d = "", ant = false; for (var i = 0; i <= 200; i++) { var x = xr[0] + (xr[1] - xr[0]) * i / 200, y = FN[tp](p, x), den = y >= yr[0] - 1 && y <= yr[1] + 1; if (den) d += (ant ? "L" : "M") + X(x).toFixed(1) + " " + Y(Math.max(yr[0] - 1, Math.min(yr[1] + 1, y))).toFixed(1); ant = den; } return '<path d="' + d + '" class="' + cls + '"/>'; }
    liga(box, function (P) {
      var s = '<clipPath id="mxcl"><rect x="40" y="30" width="560" height="260"/></clipPath>', i;
      var gx = xr[1] - xr[0] > 12 ? 5 : 1, gy = yr[1] - yr[0] > 12 ? 5 : 1;
      for (i = Math.ceil(xr[0] / gx) * gx; i <= xr[1]; i += gx) s += '<line x1="' + X(i) + '" y1="30" x2="' + X(i) + '" y2="290" class="mx-gd"/>' + (gx > 1 && i ? tx(X(i), Y(0) + 16, i, { s: 11 }) : "");
      for (i = Math.ceil(yr[0] / gy) * gy; i <= yr[1]; i += gy) s += '<line x1="40" y1="' + Y(i) + '" x2="600" y2="' + Y(i) + '" class="mx-gd"/>' + (gy > 1 && i ? tx(X(0) - 6, Y(i) + 4, i, { s: 11, a: "end" }) : "");
      s += '<line x1="40" y1="' + Y(0) + '" x2="600" y2="' + Y(0) + '" class="mx-ax"/><line x1="' + X(0) + '" y1="30" x2="' + X(0) + '" y2="290" class="mx-ax"/>' + tx(596, Y(0) - 8, "x", { a: "end" }) + tx(X(0) + 10, 44, "y", { a: "start" });
      s += '<g clip-path="url(#mxcl)">' + (c.alvo ? cur(c.alvo, "mx-alvo") : "") + cur(P, "mx-cur") + "</g>";
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 310", s);
      box.querySelector(".mx-leit").innerHTML = "<b>" + FT[tp](P) + "</b>" + (c.alvo ? ' · alvo tracejado' : "");
      if (c.alvo && ks.every(function (k) { return perto(P[k], c.alvo[k], 1e-6); })) ok();
    });
  };

  // Retângulo na malha: área (quadradinhos) e perímetro (contorno)
  W.retangulo = function (box, c, ok) {
    var mx = c.max || 10; base(box, [["w", "Largura", 1, mx, 1, c.iw || 3, "", 0], ["h", "Altura", 1, Math.min(mx, 7), 1, c.ih || 2, "", 0]]);
    liga(box, function (P) {
      var u = Math.min(52, 540 / mx), s = "", x0 = 320 - P.w * u / 2, y0 = 20;
      for (var i = 0; i < P.w; i++) for (var j = 0; j < P.h; j++) s += '<rect x="' + (x0 + i * u) + '" y="' + (y0 + j * u) + '" width="' + u + '" height="' + u + '" class="mx-cel"/>';
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + P.w * u + '" height="' + P.h * u + '" fill="none" stroke="' + LAR + '" stroke-width="3"/>' + tx(320, y0 + P.h * u + 26, P.w + " unidades") + tx(x0 - 12, y0 + P.h * u / 2 + 5, P.h, { a: "end" });
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 " + Math.max(170, y0 + 7 * u + 40), s);
      var A = P.w * P.h, Pr = 2 * (P.w + P.h); box.querySelector(".mx-leit").innerHTML = 'Área: <b class="c-r">' + A + " quadradinhos</b> · Perímetro: <b class=\"c-l\">" + Pr + " unidades</b>";
      var al = c.alvo || {}; if ((al.area == null || A === al.area) && (al.perim == null || Pr === al.perim) && (al.area != null || al.perim != null)) ok();
    });
  };

  // Arranjo retangular: linhas × colunas de bolinhas (multiplicação, divisores). Missão: achar "jeitos" diferentes do produto.
  W.arranjo = function (box, c, ok) {
    var achou = {}; base(box, [["r", "Linhas", 1, c.max || 12, 1, 1, "", 0], ["k", "Colunas", 1, c.max || 12, 1, c.prod || 1, "", 0]]);
    liga(box, function (P) {
      var u = Math.min(30, 560 / Math.max(P.k, 1), 220 / Math.max(P.r, 1)), s = "", x0 = 320 - P.k * u / 2;
      for (var i = 0; i < P.r; i++) for (var j = 0; j < P.k; j++) s += '<circle cx="' + (x0 + j * u + u / 2) + '" cy="' + (16 + i * u + u / 2) + '" r="' + (u * .36) + '" fill="' + (P.r * P.k === c.prod ? ROXO : "currentColor") + '" opacity="' + (P.r * P.k === c.prod ? 1 : .35) + '"/>';
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 250", s);
      var pr = P.r * P.k; if (c.prod && pr === c.prod) achou[Math.min(P.r, P.k) + "×" + Math.max(P.r, P.k)] = 1;
      var nj = Object.keys(achou).length;
      box.querySelector(".mx-leit").innerHTML = "<b>" + P.r + " × " + P.k + " = " + pr + "</b>" + (c.prod ? " · jeitos de formar " + c.prod + ": " + (nj ? Object.keys(achou).join(", ") : "nenhum ainda") + (c.jeitos ? " (" + nj + "/" + c.jeitos + ")" : "") : "");
      if (c.prod && nj >= (c.jeitos || 1)) ok();
    });
  };

  // Crivo de Eratóstenes: risque os que não são primos
  W.crivo = function (box, c, ok) {
    var N = c.ate || 50, ris = {}, pr = function (n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
    base(box, null, '<div class="mx-bts"><button type="button" class="mx-bt lin" data-cz="1">Limpar</button></div>');
    function des() {
      var s = "", col = 10, u = 56;
      for (var n = 1; n <= N; n++) { var i = (n - 1) % col, j = Math.floor((n - 1) / col); s += '<g data-n="' + n + '" class="mx-cv' + (ris[n] ? " ris" : "") + '"><rect x="' + (40 + i * u) + '" y="' + (10 + j * 44) + '" width="' + (u - 6) + '" height="38" rx="6"/>' + tx(40 + i * u + (u - 6) / 2, 10 + j * 44 + 25, n) + "</g>"; }
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 " + (20 + Math.ceil(N / col) * 44), s);
      var errP = 0, falta = 0; for (var k = 1; k <= N; k++) { if (pr(k) && ris[k]) errP++; if (!pr(k) && !ris[k]) falta++; }
      box.querySelector(".mx-leit").innerHTML = errP ? "<b>Opa:</b> você riscou " + errP + " primo" + (errP > 1 ? "s" : "") + ". Primo só tem dois divisores: 1 e ele mesmo." : falta ? "Faltam <b>" + falta + "</b> números para riscar. Dica: risque os múltiplos de 2, depois de 3, de 5 e de 7 (sem riscar o próprio). E o 1? Ele não é primo." : "<b>Sobraram só os primos.</b>";
      if (!errP && !falta) ok();
    }
    box.addEventListener("click", function (e) { var g = e.target.closest("[data-n]"); if (g) { var n = +g.getAttribute("data-n"); if (ris[n]) delete ris[n]; else ris[n] = 1; des(); } if (e.target.closest("[data-cz]")) { ris = {}; des(); } });
    des();
  };

  // Receita: ajuste cada ingrediente para outro número de pessoas (proporção)
  W.receita = function (box, c, ok) {
    var f = c.alvo / c.base; base(box, c.ing.map(function (g, i) { var a = g[1] * f, pa = c.passo || .5; return ["i" + i, g[0], 0, Math.max(a * 2, g[1] * 2), pa, g[1], g[2], 1]; }));
    liga(box, function (P) {
      var s = tx(320, 34, "Receita para " + c.base + " pessoas → para " + c.alvo, { c: "mx-tb" }), tudo = true;
      c.ing.forEach(function (g, i) { var v = P["i" + i], a = g[1] * f, y = 70 + i * 46, w = 420 * v / Math.max(a * 2, g[1] * 2), cert = perto(v, a, 1e-6); if (!cert) tudo = false;
        s += tx(40, y + 18, g[0], { a: "start" }) + '<rect x="170" y="' + y + '" width="' + w + '" height="26" rx="5" fill="' + (cert ? VD : ROXO) + '" opacity=".85"/>' + '<line x1="' + (170 + 420 * a / Math.max(a * 2, g[1] * 2)) + '" y1="' + (y - 4) + '" x2="' + (170 + 420 * a / Math.max(a * 2, g[1] * 2)) + '" y2="' + (y + 30) + '" stroke="' + LAR + '" stroke-dasharray="4 3" stroke-width="2"/>'; });
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 " + (80 + c.ing.length * 46), s);
      box.querySelector(".mx-leit").innerHTML = tudo ? "<b>Receita certa para " + c.alvo + " pessoas.</b> Tudo foi multiplicado por " + fmt(f, 3) + "." : "Leve cada barra até a linha tracejada. Dica: tudo é multiplicado pelo mesmo fator, " + c.alvo + "/" + c.base + ".";
      if (tudo) ok();
    });
  };

  // Ângulo e círculo trigonométrico
  W.angulo = function (box, c, ok) {
    base(box, [["t", "Ângulo", 0, c.max || 360, c.passo || 5, c.ini || 30, "°", 0]]);
    liga(box, function (P) {
      var cx = 320, cy = 160, R = 120, r = P.t * Math.PI / 180, x = cx + R * Math.cos(r), y = cy - R * Math.sin(r), s = "";
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" class="mx-ax" fill="none"/><line x1="' + (cx - 150) + '" y1="' + cy + '" x2="' + (cx + 150) + '" y2="' + cy + '" class="mx-gd"/><line x1="' + cx + '" y1="' + (cy - 150) + '" x2="' + cx + '" y2="' + (cy + 150) + '" class="mx-gd"/>';
      s += '<path d="M' + (cx + 34) + " " + cy + "A34 34 0 " + (P.t > 180 ? 1 : 0) + " 0 " + (cx + 34 * Math.cos(r)) + " " + (cy - 34 * Math.sin(r)) + '" fill="none" stroke="' + LAR + '" stroke-width="3"/>';
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" stroke="' + ROXO + '" stroke-width="3.5" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="7" fill="' + ROXO + '"/>';
      if (c.trig) s += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + cy + '" stroke="' + AZ + '" stroke-width="3" stroke-dasharray="5 4"/><line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + cy + '" stroke="' + VD + '" stroke-width="4"/>' + tx(x + (Math.cos(r) >= 0 ? 12 : -12), (y + cy) / 2, "sen", { a: Math.cos(r) >= 0 ? "start" : "end", c: "c-a" }) + tx((x + cx) / 2, cy + (Math.sin(r) >= 0 ? 22 : -10), "cos", { c: "c-v" });
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 320", s);
      box.querySelector(".mx-leit").innerHTML = "<b>" + P.t + "°</b>" + (c.trig ? " · sen = " + fmt(Math.sin(r), 3) + " · cos = " + fmt(Math.cos(r), 3) : P.t < 90 ? " · agudo" : P.t === 90 ? " · reto" : P.t < 180 ? " · obtuso" : P.t === 180 ? " · raso" : "");
      if (c.alvo != null && P.t === c.alvo) ok();
    });
  };

  // Triângulo retângulo com os quadrados nos lados (Pitágoras)
  W.triangulo = function (box, c, ok) {
    base(box, [["a", "Cateto a", 1, 12, 1, c.ia || 3, "", 0], ["b", "Cateto b", 1, 12, 1, c.ib || 2, "", 0]]);
    liga(box, function (P) {
      var u = Math.min(26, 190 / (P.a + P.b)), x0 = 250, y0 = 215, A = [x0, y0], Bp = [x0 + P.b * u, y0], Cp = [x0, y0 - P.a * u], hip = Math.hypot(P.a, P.b), s = "";
      var dx = Bp[0] - Cp[0], dy = Bp[1] - Cp[1], B2 = [Bp[0] + dy, Bp[1] - dx], C2 = [Cp[0] + dy, Cp[1] - dx];
      s += '<rect x="' + (x0 - P.a * u) + '" y="' + (y0 - P.a * u) + '" width="' + P.a * u + '" height="' + P.a * u + '" fill="' + AZ + '" fill-opacity=".18" stroke="' + AZ + '" stroke-width="2"/>';
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + P.b * u + '" height="' + P.b * u + '" fill="' + VD + '" fill-opacity=".18" stroke="' + VD + '" stroke-width="2"/>';
      s += '<path d="M' + Cp + "L" + Bp + "L" + B2 + "L" + C2 + 'Z" fill="' + ROXO + '" fill-opacity=".16" stroke="' + ROXO + '" stroke-width="2"/>';
      s += '<path d="M' + A + "L" + Bp + "L" + Cp + 'Z" class="mx-tri"/><path d="M' + x0 + " " + (y0 - 12) + "h12v12" + '" fill="none" stroke="currentColor" stroke-width="1.5"/>';
      s += tx(x0 - P.a * u / 2, y0 - P.a * u / 2 + 6, "a² = " + P.a * P.a, { c: "c-a" }) + tx(x0 + P.b * u / 2, y0 + P.b * u / 2 + 6, "b² = " + P.b * P.b, { c: "c-v" }) + tx((Cp[0] + B2[0]) / 2, (Cp[1] + B2[1]) / 2 + 6, "c² = " + (P.a * P.a + P.b * P.b), { c: "c-r" });
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 " + Math.max(300, y0 + P.b * u + 24), s);
      box.querySelector(".mx-leit").innerHTML = "a² + b² = " + P.a * P.a + " + " + P.b * P.b + " = <b>" + (P.a * P.a + P.b * P.b) + "</b> = c² → hipotenusa c = <b>" + fmt(hip, 3) + "</b>";
      var al = c.alvo || {}; if ((al.c != null && perto(hip, al.c, 1e-6)) || (al.a != null && P.a === al.a && P.b === al.b)) ok();
    });
  };

  // Plano cartesiano: toque para marcar os pontos pedidos
  W.plano = function (box, c, ok) {
    var L = c.lim || 5, pts = c.pontos || [], feitos = [], u = 270 / L;
    base(box, null, '<div class="mx-bts"><button type="button" class="mx-bt lin" data-pz="1">Limpar</button></div>');
    var X = function (x) { return 320 + x * u / 2; }, Y = function (y) { return 150 - y * u / 2; };
    function des() {
      var s = '<rect x="' + X(-L) + '" y="' + Y(L) + '" width="' + L * u + '" height="' + L * u + '" fill="transparent" data-plano="1"/>', i;
      for (i = -L; i <= L; i++) s += '<line x1="' + X(i) + '" y1="' + Y(L) + '" x2="' + X(i) + '" y2="' + Y(-L) + '" class="mx-gd"/><line x1="' + X(-L) + '" y1="' + Y(i) + '" x2="' + X(L) + '" y2="' + Y(i) + '" class="mx-gd"/>' + (i ? tx(X(i), Y(0) + 15, i, { s: 10 }) + tx(X(0) - 7, Y(i) + 4, i, { s: 10, a: "end" }) : "");
      s += '<line x1="' + X(-L) + '" y1="' + Y(0) + '" x2="' + X(L) + '" y2="' + Y(0) + '" class="mx-ax"/><line x1="' + X(0) + '" y1="' + Y(-L) + '" x2="' + X(0) + '" y2="' + Y(L) + '" class="mx-ax"/>';
      feitos.forEach(function (p, k) { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="8" fill="' + (p[2] ? ROXO : LAR) + '"/>' + tx(X(p[0]) + 12, Y(p[1]) - 10, "(" + p[0] + ", " + p[1] + ")", { a: "start", s: 12 }); });
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 300", s);
      var nx = pts[feitos.filter(function (p) { return p[2]; }).length];
      box.querySelector(".mx-leit").innerHTML = nx ? "Marque o ponto <b>(" + nx[0] + ", " + nx[1] + ")</b>. Primeiro anda no x (deitado), depois sobe ou desce no y." : "<b>Todos os pontos no lugar.</b>";
      if (!nx && pts.length) ok();
    }
    box.querySelector(".mx-tela").addEventListener("click", function (e) {
      var sv = box.querySelector("svg"), r = sv.getBoundingClientRect(), k = 640 / r.width, px = (e.clientX - r.left) * k, py = (e.clientY - r.top) * k;
      var x = Math.round((px - 320) / (u / 2)), y = Math.round((150 - py) / (u / 2)); if (Math.abs(x) > L || Math.abs(y) > L) return;
      var nx = pts[feitos.filter(function (p) { return p[2]; }).length]; if (!nx) return;
      feitos = feitos.filter(function (p) { return p[2]; }); var cert = nx[0] === x && nx[1] === y; feitos.push([x, y, cert]);
      if (!cert) { des(); box.querySelector(".mx-leit").innerHTML = "Você marcou (" + x + ", " + y + "). O pedido é <b>(" + nx[0] + ", " + nx[1] + ")</b>: o primeiro número é o x."; return; } des();
    });
    box.addEventListener("click", function (e) { if (e.target.closest("[data-pz]")) { feitos = []; des(); } });
    des();
  };

  // Potências de 10: da escala do átomo à das galáxias
  var ESC = [[-15, "núcleo de um átomo"], [-10, "um átomo"], [-9, "uma molécula pequena"], [-7, "um vírus"], [-5, "uma bactéria"], [-4, "a espessura de um fio de cabelo"], [-3, "um grão de areia fino"], [-2, "uma formiga"], [-1, "a largura da sua mão"], [0, "uma criança pequena"], [1, "uma baleia"], [2, "um campo de futebol"], [3, "um bairro"], [4, "uma cidade pequena"], [5, "a largura de São Paulo"], [6, "o Brasil (ordem de grandeza)"], [7, "o diâmetro da Terra"], [8, "a distância Terra–Lua"], [9, "o diâmetro do Sol"], [11, "a distância Terra–Sol"], [13, "o tamanho do Sistema Solar"], [16, "um ano-luz"], [21, "a Via Láctea"], [26, "o Universo observável"]];
  W.potencias = function (box, c, ok) {
    base(box, [["n", "Expoente n", c.min || -15, c.max || 26, 1, 0, "", 0]]);
    liga(box, function (P) {
      var e = ESC.reduce(function (m, x) { return Math.abs(x[0] - P.n) < Math.abs(m[0] - P.n) ? x : m; }, ESC[0]), s = "";
      for (var i = -15; i <= 26; i++) s += '<rect x="' + (40 + (i + 15) * 13.6) + '" y="' + (i === P.n ? 60 : 80) + '" width="10" height="' + (i === P.n ? 60 : 20) + '" rx="2" fill="' + (i === P.n ? ROXO : "currentColor") + '" opacity="' + (i === P.n ? 1 : .2) + '"/>';
      s += tx(320, 160, "10<tspan baseline-shift='super' font-size='16'>" + P.n + "</tspan> m", { s: 30, c: "mx-tb" }) + tx(320, 196, "≈ " + e[1] + (e[0] !== P.n ? " (perto de 10^" + e[0] + ")" : ""));
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 220", s);
      var v = P.n >= 0 ? "1" + "0".repeat(Math.min(P.n, 30)) : "0," + "0".repeat(-P.n - 1) + "1";
      box.querySelector(".mx-leit").innerHTML = "10<sup>" + P.n + "</sup> = <b>" + (v.length > 34 ? v.slice(0, 32) + "…" : v) + "</b> metro" + (P.n === 0 ? "" : "s");
      if (c.alvo != null && P.n === c.alvo) ok();
    });
  };

  // Movimento uniforme: carro na estrada, s = v · t
  W.movimento = function (box, c, ok) {
    var al = c.alvo || { s: 120, t: 4 }, an = null;
    base(box, [["v", "Velocidade", 0, c.vmax || 60, c.passo || 5, 10, "m/s", 0]], '<div class="mx-bts"><button type="button" class="mx-bt" data-vai="1">Acelerar o tempo: ' + al.t + " s</button></div>");
    var Smax = Math.max(al.s * 1.4, 10);
    function des(P, tt) {
      var X = function (s) { return 40 + 560 * s / Smax; }, s = '<line x1="40" y1="120" x2="600" y2="120" class="mx-ax"/>', pos = P.v * tt;
      for (var m = 0; m <= Smax; m += Smax > 200 ? 50 : Smax > 60 ? 20 : 10) s += '<line x1="' + X(m) + '" y1="114" x2="' + X(m) + '" y2="126" class="mx-ax"/>' + tx(X(m), 146, m + " m", { s: 11 });
      s += '<line x1="' + X(al.s) + '" y1="40" x2="' + X(al.s) + '" y2="126" stroke="' + LAR + '" stroke-width="3" stroke-dasharray="6 4"/>' + tx(X(al.s), 32, "chegada");
      var cx = X(Math.min(pos, Smax)); s += '<g transform="translate(' + (cx - 34) + ' 74)"><rect width="56" height="22" rx="7" fill="' + ROXO + '"/><path d="M10 0l8-14h22l8 14z" fill="' + ROXO + '" opacity=".75"/><circle cx="14" cy="26" r="7" class="mx-roda"/><circle cx="44" cy="26" r="7" class="mx-roda"/></g>';
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 170", s);
      box.querySelector(".mx-leit").innerHTML = "t = " + fmt(tt, 1) + " s · s = v · t = " + fmt(P.v) + " · " + fmt(tt, 1) + " = <b>" + fmt(pos, 1) + " m</b>";
    }
    liga(box, function (P) { if (!an) des(P, 0); });
    box.addEventListener("click", function (e) {
      if (!e.target.closest("[data-vai]") || an) return; var P = leSl(box), t0 = performance.now();
      an = requestAnimationFrame(function f(ts) { var tt = Math.min(al.t, (ts - t0) / 1000 * (al.t / 2)); des(P, tt); if (tt < al.t) an = requestAnimationFrame(f); else { an = null; if (perto(P.v * al.t, al.s, 1e-6)) ok(); else box.querySelector(".mx-leit").innerHTML += P.v * al.t > al.s ? " · passou da chegada" : " · não chegou"; } });
    });
  };

  // Força e aceleração: F − atrito = m · a
  W.forca = function (box, c, ok) {
    var mu = c.mu || 0, g = 10;
    base(box, [["F", "Força", 0, c.Fmax || 100, c.passoF || 2, 20, "N", 0], ["m", "Massa", 1, c.mmax || 20, 1, 5, "kg", 0]]);
    liga(box, function (P) {
      var at = Math.min(P.F, mu * P.m * g), a = (P.F - at) / P.m, s = '<line x1="30" y1="200" x2="610" y2="200" class="mx-ax"/>', w = 50 + P.m * 4;
      s += '<rect x="' + (300 - w / 2) + '" y="' + (200 - w) + '" width="' + w + '" height="' + w + '" rx="6" class="mx-fill"/>' + tx(300, 200 - w / 2 + 5, P.m + " kg", { c: "mx-tb" });
      if (P.F) s += seta(300 + w / 2, 200 - w / 2, 300 + w / 2 + Math.min(200, P.F * 2), 200 - w / 2, ROXO, 4) + tx(300 + w / 2 + Math.min(200, P.F * 2) - 4, 200 - w / 2 - 12, "F = " + P.F + " N", { a: "end" });
      if (mu && at) s += seta(300 - w / 2, 195, 300 - w / 2 - Math.min(160, at * 2), 195, LAR, 3) + tx(300 - w / 2 - 6, 186, "atrito " + fmt(at, 1) + " N", { a: "end", s: 12 });
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 230", s);
      box.querySelector(".mx-leit").innerHTML = "a = (F" + (mu ? " − atrito" : "") + ") / m = " + (mu ? "(" + P.F + " − " + fmt(at, 1) + ")" : P.F) + " / " + P.m + " = <b>" + fmt(a, 2) + " m/s²</b>";
      if (c.alvo && perto(a, c.alvo.a, 1e-6)) ok();
    });
  };

  // Queda livre e energia: Ep = m g h vira Ec = m v²/2
  W.queda = function (box, c, ok) {
    var g = 10, an = null; base(box, [["h", "Altura", 1, c.hmax || 45, 1, 5, "m", 0]], '<div class="mx-bts"><button type="button" class="mx-bt" data-solta="1">Soltar a bola</button></div>');
    function des(P, y) {
      var H = 230, y0 = 20 + H * (1 - P.h / (c.hmax || 45)), yb = y0 + (250 - y0) * y, v = Math.sqrt(2 * g * P.h * y), s = '<line x1="100" y1="252" x2="540" y2="252" class="mx-ax"/><line x1="150" y1="' + y0 + '" x2="150" y2="252" class="mx-gd"/>' + tx(140, (y0 + 252) / 2, P.h + " m", { a: "end" });
      s += '<line x1="180" y1="' + y0 + '" x2="206" y2="' + y0 + '" class="mx-ax" stroke-width="4"/><circle cx="220" cy="' + (yb - 12) + '" r="12" fill="' + ROXO + '"/>';
      var Ep = 1 - y, Ec = y; s += '<rect x="400" y="' + (250 - 180 * Ep) + '" width="40" height="' + 180 * Ep + '" fill="' + AZ + '"/><rect x="460" y="' + (250 - 180 * Ec) + '" width="40" height="' + 180 * Ec + '" fill="' + LAR + '"/>' + tx(420, 272, "Ep", { s: 12 }) + tx(480, 272, "Ec", { s: 12 });
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 280", s);
      box.querySelector(".mx-leit").innerHTML = "Velocidade agora: <b>" + fmt(v, 1) + " m/s</b> · no chão: v = √(2·g·h) = √(2·10·" + P.h + ") = <b>" + fmt(Math.sqrt(2 * g * P.h), 2) + " m/s</b>";
    }
    liga(box, function (P) { if (!an) des(P, 0); });
    box.addEventListener("click", function (e) {
      if (!e.target.closest("[data-solta]") || an) return; var P = leSl(box), T = Math.sqrt(2 * P.h / g), t0 = performance.now();
      an = requestAnimationFrame(function f(ts) { var t = Math.min(T, (ts - t0) / 1000), y = (t / T) * (t / T); des(P, y); if (t < T) an = requestAnimationFrame(f); else { an = null; if (c.alvo && perto(Math.sqrt(2 * g * P.h), c.alvo.v, .05)) ok(); } });
    });
  };

  // Circuito simples: I = U / R, a lâmpada brilha com a potência
  W.circuito = function (box, c, ok) {
    base(box, [["U", "Tensão da pilha", 1, c.Umax || 24, 1, 6, "V", 0], ["R", "Resistência", 1, c.Rmax || 60, 1, 12, "Ω", 0]]);
    liga(box, function (P) {
      var I = P.U / P.R, Pw = P.U * I, br = Math.min(1, Pw / 20), s = '<rect x="120" y="50" width="400" height="170" rx="12" fill="none" class="mx-ax" stroke-width="3"/>';
      s += '<rect x="100" y="110" width="40" height="50" fill="' + LAR + '"/>' + tx(80, 140, P.U + " V", { a: "end" });
      s += '<circle cx="320" cy="50" r="' + (16 + br * 30) + '" fill="#FFC94A" opacity="' + (.15 + br * .6) + '"/><circle cx="320" cy="50" r="16" fill="#FFE08A" stroke="currentColor"/>';
      s += '<path d="M480 120l10 8-20 10 20 10-20 10 20 10-10 8" fill="none" stroke="' + ROXO + '" stroke-width="3"/>' + tx(510, 150, P.R + " Ω", { a: "start" });
      for (var k = 0; k < 8; k++) { var t = ((performance.now() / 1000 * I * 2 + k / 8) % 1), p = t < .25 ? [120 + 1600 * t, 50] : t < .5 ? [520, 50 + 680 * (t - .25)] : t < .75 ? [520 - 1600 * (t - .5), 220] : [120, 220 - 680 * (t - .75)]; s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + AZ + '"/>'; }
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 260", s);
      box.querySelector(".mx-leit").innerHTML = "I = U / R = " + P.U + " / " + P.R + " = <b>" + fmt(I, 3) + " A</b> · potência P = U · I = " + fmt(Pw, 2) + " W";
      if (c.alvo && perto(I, c.alvo.i, 1e-6)) ok();
    });
    setInterval(function () { if (box.isConnected && box.offsetParent) box.querySelector("[data-s]").dispatchEvent(new Event("input", { bubbles: true })); }, 120);
  };

  // Termômetro: Celsius, Fahrenheit e Kelvin lado a lado
  W.termometro = function (box, c, ok) {
    base(box, [["C", "Temperatura", c.min != null ? c.min : -40, c.max || 120, 1, 20, "°C", 0]]);
    liga(box, function (P) {
      var F = P.C * 9 / 5 + 32, K = P.C + 273.15, s = "", y = function (cc) { return 240 - 200 * (cc + 40) / 160; };
      [["°C", P.C, 160], ["°F", F, 320], ["K", K, 480]].forEach(function (x) { s += '<rect x="' + (x[2] - 14) + '" y="30" width="28" height="215" rx="14" class="mx-tubo"/><rect x="' + (x[2] - 8) + '" y="' + y(P.C) + '" width="16" height="' + (240 - y(P.C)) + '" rx="8" fill="' + LAR + '"/><circle cx="' + x[2] + '" cy="248" r="18" fill="' + LAR + '"/>' + tx(x[2], 290, fmt(x[1], 1) + " " + x[0], { c: "mx-tb" }); });
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 310", s);
      box.querySelector(".mx-leit").innerHTML = "F = 1,8 · C + 32 = <b>" + fmt(F, 1) + " °F</b> · K = C + 273,15 = <b>" + fmt(K, 2) + " K</b>";
      var al = c.alvo; if (al && ((al.F != null && perto(F, al.F, .5)) || (al.K != null && perto(K, al.K, .5)) || (al.C != null && P.C === al.C))) ok();
    });
  };

  // Ondas: v = λ · f
  W.onda = function (box, c, ok) {
    base(box, [["f", "Frequência", 1, c.fmax || 10, c.passoF || .5, 2, "Hz", 1], ["v", "Velocidade", 1, c.vmax || 20, 1, c.v0 || 10, "m/s", 0]]);
    var t0 = performance.now();
    function des() {
      var P = leSl(box), lam = P.v / P.f, esc_ = 560 / 20, d = "", tt = (performance.now() - t0) / 1000;
      for (var i = 0; i <= 280; i++) { var x = i * 2, xm = x / esc_; d += (i ? "L" : "M") + (40 + x) + " " + (120 - 60 * Math.sin(2 * Math.PI * (xm / lam - Math.min(P.f, 4) * tt * .25))).toFixed(1); }
      var s = '<line x1="40" y1="120" x2="600" y2="120" class="mx-gd"/><path d="' + d + '" class="mx-cur"/>';
      if (lam * esc_ < 540) s += '<line x1="40" y1="210" x2="' + (40 + lam * esc_) + '" y2="210" stroke="' + LAR + '" stroke-width="3"/>' + tx(40 + lam * esc_ / 2, 234, "λ = " + fmt(lam, 2) + " m");
      for (var m = 0; m <= 20; m += 5) s += tx(40 + m * esc_, 262, m + " m", { s: 11 });
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 275", s);
      box.querySelector(".mx-leit").innerHTML = "λ = v / f = " + fmt(P.v) + " / " + fmt(P.f) + " = <b>" + fmt(lam, 2) + " m</b>";
      if (c.alvo && perto(lam, c.alvo.lambda, 1e-6)) ok();
    }
    box.addEventListener("input", des); (function f() { if (box.isConnected) { if (box.offsetParent) des(); requestAnimationFrame(f); } })();
  };

  // Lente convergente: 1/f = 1/p + 1/p'
  W.lente = function (box, c, ok) {
    var f = c.f || 10; base(box, [["p", "Distância do objeto", 2, c.pmax || 40, 1, 25, "cm", 0]]);
    liga(box, function (P) {
      var cx = 320, k = 7, X = function (d) { return cx + d * k / 1.6; }, s = '<line x1="20" y1="150" x2="620" y2="150" class="mx-gd"/><path d="M320 40q16 110 0 220q-16-110 0-220z" fill="' + AZ + '" fill-opacity=".2" stroke="' + AZ + '"/>';
      s += '<circle cx="' + X(-f) + '" cy="150" r="4" fill="currentColor"/><circle cx="' + X(f) + '" cy="150" r="4" fill="currentColor"/>' + tx(X(f), 172, "F", { s: 12 }) + tx(X(-f), 172, "F", { s: 12 });
      var h = 50, ox = X(-P.p); s += seta(ox, 150, ox, 150 - h, ROXO, 4);
      var den = 1 / f - 1 / P.p, pi = den ? 1 / den : Infinity, aum = -pi / P.p, txt;
      if (isFinite(pi) && Math.abs(pi) < 200) { var ix = X(pi), ih = h * aum; s += seta(ix, 150, ix, 150 - ih, LAR, 4); s += '<line x1="' + ox + '" y1="' + (150 - h) + '" x2="320" y2="' + (150 - h) + '" stroke="' + ROXO + '" stroke-width="1.5"/><line x1="320" y1="' + (150 - h) + '" x2="' + ix + '" y2="' + (150 - ih) + '" stroke="' + ROXO + '" stroke-width="1.5"' + (pi < 0 ? ' stroke-dasharray="5 4"' : "") + '/><line x1="' + ox + '" y1="' + (150 - h) + '" x2="' + ix + '" y2="' + (150 - ih) + '" stroke="' + ROXO + '" stroke-width="1.5" opacity=".6"' + (pi < 0 ? ' stroke-dasharray="5 4"' : "") + "/>"; txt = "p' = <b>" + fmt(pi, 1) + " cm</b> · imagem " + (pi > 0 ? "real e invertida" : "virtual e direita") + " · aumento " + fmt(Math.abs(aum), 2) + "×"; }
      else txt = "Objeto no foco: os raios saem paralelos e a imagem vai para o infinito.";
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 300", s);
      box.querySelector(".mx-leit").innerHTML = "f = " + f + " cm · p = " + P.p + " cm · " + txt;
      if (c.alvo && isFinite(pi) && perto(pi, c.alvo.pi, .05)) ok();
    });
  };

  // Dados: role muitas vezes e veja a frequência chegar perto da probabilidade
  W.dados = function (box, c, ok) {
    var n = c.n || 2, F = {}, tot = 0, mn = n, mx = 6 * n; for (var s0 = mn; s0 <= mx; s0++) F[s0] = 0;
    base(box, null, '<div class="mx-bts"><button type="button" class="mx-bt" data-rola="1">Rolar 1 vez</button><button type="button" class="mx-bt" data-rola="10">Rolar 10</button><button type="button" class="mx-bt lin" data-rola="100">Rolar 100</button><button type="button" class="mx-bt lin" data-rola="0">Zerar</button></div>');
    var P = {}; (function () { var cont = {}, rec = function (k, s) { if (!k) { cont[s] = (cont[s] || 0) + 1; return; } for (var d = 1; d <= 6; d++) rec(k - 1, s + d); }; rec(n, 0); for (var s in cont) P[s] = cont[s] / Math.pow(6, n); })();
    var ult = [];
    function des() {
      var w = 560 / (mx - mn + 1), mp = Math.max.apply(null, Object.keys(P).map(function (k) { return P[k]; })), s = "";
      for (var k = mn; k <= mx; k++) { var x = 40 + (k - mn) * w, fr = tot ? F[k] / tot : 0, hh = 190 * fr / (mp * 1.6), ht = 190 * P[k] / (mp * 1.6); s += '<rect x="' + (x + 4) + '" y="' + (220 - hh) + '" width="' + (w - 8) + '" height="' + hh + '" rx="3" fill="' + ROXO + '" opacity=".85"/><line x1="' + (x + 2) + '" y1="' + (220 - ht) + '" x2="' + (x + w - 2) + '" y2="' + (220 - ht) + '" stroke="' + LAR + '" stroke-width="3"/>' + tx(x + w / 2, 240, k, { s: 12 }); }
      box.querySelector(".mx-tela").innerHTML = svg("0 0 640 255", s);
      box.querySelector(".mx-leit").innerHTML = (ult.length ? "Saiu: <b>" + ult.join(" + ") + (n > 1 ? " = " + ult.reduce(function (a, b) { return a + b; }, 0) : "") + "</b> · " : "") + tot + " rolagens · barras = o que saiu, traço laranja = probabilidade teórica";
      if (tot >= (c.meta || 100)) ok();
    }
    box.addEventListener("click", function (e) { var b = e.target.closest("[data-rola]"); if (!b) return; var q = +b.getAttribute("data-rola"); if (!q) { for (var k in F) F[k] = 0; tot = 0; ult = []; } for (var i = 0; i < q; i++) { ult = []; var sm = 0; for (var d = 0; d < n; d++) { var v = 1 + Math.floor(Math.random() * 6); ult.push(v); sm += v; } F[sm]++; tot++; } des(); });
    des();
  };

  /* ================= montagem na aula ================= */
  M.prepara = function (mat, mx, api) {
    if (!mat || !mx || mat.dataset.mx) return; mat.dataset.mx = 1; M.api = api; var st = api.estado().mx || {};
    // 1) Missão: gancho + palpite
    if (mx.gancho) {
      var g = mx.gancho, d = document.createElement("section"); d.className = "mx-gancho";
      d.innerHTML = '<div class="mx-g-in"><p class="vk">Missão do conteúdo</p><h2>' + g.h + "</h2><p>" + g.p + "</p>" + (g.svg ? '<div class="mx-gfig">' + g.svg + "</div>" : "") + (g.palpite ? '<div class="mx-palp"><span class="rot">Seu palpite antes de estudar</span><p>' + g.palpite.q + '</p><div class="mx-alts">' + g.palpite.alts.map(function (a, j) { return '<button type="button" data-pj="' + j + '"><i>' + "ABCDE"[j] + "</i><span>" + a + "</span></button>"; }).join("") + '</div><p class="mx-pres" hidden></p></div>' : "") + (mx.sabia ? '<p class="mx-sabia"><b>Você sabia?</b> ' + mx.sabia + "</p>" : "") + "</div>";
      mat.insertBefore(d, mat.firstChild);
      var mostraP = function (j, rev) { var pr = d.querySelector(".mx-pres"); d.querySelectorAll("[data-pj]").forEach(function (b, k) { b.classList.toggle("on", k === j); b.disabled = true; if (rev && k === g.palpite.c) b.classList.add("cert"); }); pr.hidden = false; pr.innerHTML = rev ? (j === g.palpite.c ? "<b>Seu palpite estava certo.</b> " : "<b>A resposta é a " + "ABCDE"[g.palpite.c] + ".</b> ") + (g.palpite.rev || "") : "Palpite guardado. No fim do conteúdo, no Desafio, você descobre se acertou."; };
      if (g.palpite) { if (st.pj != null) mostraP(st.pj, !!st.rlFim); d.querySelector(".mx-alts").onclick = function (e) { var b = e.target.closest("[data-pj]"); if (!b || b.disabled) return; var j = +b.getAttribute("data-pj"); api.salva(function (s) { s.mx = s.mx || {}; s.mx.pj = j; }); mostraP(j, false); }; }
      M.revela = function () { if (g.palpite) { var s = api.estado().mx || {}; if (s.pj != null) mostraP(s.pj, true); } };
    }
    // 2) checagens rápidas entre as seções da teoria
    var hs = [].slice.call(mat.querySelectorAll(":scope > h2[id]"));
    (mx.checks || []).forEach(function (ck, i) {
      var h2 = hs[Math.min(hs.length - 1, ck.apos || 0)], fimSec = h2; if (!h2) return;
      for (var n = h2.nextElementSibling; n && !n.matches("h2, .box, #pt-quiz, #pt-cards, .mx-ck") ; n = n.nextElementSibling) fimSec = n;
      while (fimSec.nextElementSibling && fimSec.nextElementSibling.classList.contains("mx-ck")) fimSec = fimSec.nextElementSibling;
      var el = document.createElement("div"); el.className = "mx-ck"; el.innerHTML = '<span class="rot">Checagem rápida</span><div class="mx-it"></div>';
      fimSec.insertAdjacentElement("afterend", el);
      M.item(el.querySelector(".mx-it"), ck, function (ok) { api.salva(function (s) { s.mx = s.mx || {}; s.mx.ck = s.mx.ck || {}; s.mx.ck[i] = ok ? 1 : 0; }); M.libera(el); }, (st.ck || {})[i] != null ? (ck.c != null ? ck.c : ck.v != null ? (ck.v ? 0 : 1) : 1) : null);
    });
    // 3) Brinque: manipuláveis
    if (mx.brinque && mx.brinque.length) {
      var br = document.createElement("section"); br.className = "mx-brinque";
      br.innerHTML = mx.brinque.map(function (b, i) { var feito = (st.br || {})[i]; return '<article class="mx-w' + (feito ? " mx-feito" : "") + '" data-wi="' + i + '"><header><span class="rot">Missão ' + (i + 1) + " de " + mx.brinque.length + '</span><h3>' + b.missao + "</h3>" + (b.dica ? '<button type="button" class="mx-dica-b" aria-expanded="false">Dica</button><p class="mx-dica-t" hidden>' + b.dica + "</p>" : "") + '</header><div class="mx-wb"></div><p class="mx-win"' + (feito ? "" : " hidden") + "><b>Missão cumprida.</b> " + (b.fim || "") + "</p></article>"; }).join("");
      mat.appendChild(br); M._br = mx.brinque;
    }
    // 4) Desafio relâmpago
    if (mx.relampago && mx.relampago.length) {
      var rl = document.createElement("section"); rl.className = "mx-relampago"; rl.innerHTML = '<div class="mx-rl-in"></div>';
      var q = mat.querySelector("#pt-quiz"); mat.insertBefore(rl, q || null); M.rlIni(rl.firstChild, mx.relampago, api);
    }
  };
  M.monta = function (root) {  // manipuláveis só quando o passo aparece (tamanho certo e menos trabalho)
    (root || document).querySelectorAll(".mx-w:not([data-on])").forEach(function (a) {
      if (!a.offsetParent) return; a.setAttribute("data-on", 1); var i = +a.getAttribute("data-wi"), b = M._br[i], fn = W[b.w];
      if (!fn) { a.querySelector(".mx-wb").innerHTML = "<p>Componente em construção.</p>"; return; }
      var mexeu = false; ["pointerdown", "input", "keydown"].forEach(function (ev) { a.addEventListener(ev, function () { mexeu = true; }, true); });
      fn(a.querySelector(".mx-wb"), b.cfg || {}, function () { if (!mexeu || a.classList.contains("mx-feito")) return; a.classList.add("mx-feito", "mx-festa"); a.querySelector(".mx-win").hidden = false; setTimeout(function () { a.classList.remove("mx-festa"); }, 1400); M.api.salva(function (s) { s.mx = s.mx || {}; s.mx.br = s.mx.br || {}; s.mx.br[i] = 1; }); });
      var db = a.querySelector(".mx-dica-b"); if (db) db.onclick = function () { var t = a.querySelector(".mx-dica-t"); t.hidden = !t.hidden; db.setAttribute("aria-expanded", !t.hidden); };
    });
  };
  // teoria em blocos: cada seção aparece depois da anterior (Continuar), checagens no meio
  M.depois = function (main) {
    var sec = main.querySelector(".au-teoria"); if (!sec || sec.dataset.bl || !main.querySelector(".mx-ck,.mx-gancho")) return; sec.dataset.bl = 1;
    var filhos = [].slice.call(sec.children).filter(function (x) { return !x.matches(".au-ph, .au-pf"); }), bl = -1, st = M.api.estado().mx || {}, ate = st.bl || 0;
    filhos.forEach(function (x) { if (x.matches("h2[id]")) bl++; x.setAttribute("data-bl", Math.max(0, bl)); });
    M.nBl = bl + 1; if (M.nBl < 2) return;
    for (var k = 0; k < M.nBl - 1; k++) { var ult = filhos.filter(function (x) { return +x.getAttribute("data-bl") === k; }).pop(); var bt = document.createElement("button"); bt.type = "button"; bt.className = "vpill mx-cont"; bt.setAttribute("data-cont", k + 1); bt.innerHTML = "Continuar <span>" + (k + 2) + "/" + M.nBl + "</span>"; ult.insertAdjacentElement("afterend", bt); if (ult.classList.contains("mx-ck") && !ult.classList.contains("mx-ok") && !ult.classList.contains("mx-no")) bt.disabled = true; }
    ate = M.nBl - 1;  // V81: teoria inteira aberta, sem esperar a resposta das checagens
    M.mostraAte(sec, ate);
    sec.insertAdjacentHTML("afterbegin", ""); var tudo = document.createElement("button"); tudo.type = "button"; tudo.className = "mx-tudo"; tudo.textContent = "Mostrar a teoria inteira"; sec.querySelector(".au-ph").appendChild(tudo); tudo.hidden = ate >= M.nBl - 1;
    tudo.onclick = function () { M.mostraAte(sec, M.nBl - 1); };
    sec.addEventListener("click", function (e) { var b = e.target.closest("[data-cont]"); if (!b) return; var k = +b.getAttribute("data-cont"); M.mostraAte(sec, k); M.api.salva(function (s) { s.mx = s.mx || {}; s.mx.bl = Math.max(s.mx.bl || 0, k); }); var h = sec.querySelector('h2[data-bl="' + k + '"]'); if (h) scrollTo({ top: h.getBoundingClientRect().top + scrollY - 110, behavior: "smooth" }); });
  };
  M.mostraAte = function (sec, k) {
    sec.querySelectorAll("[data-bl]").forEach(function (x) { x.hidden = +x.getAttribute("data-bl") > k; });
    sec.querySelectorAll("[data-cont]").forEach(function (b) { b.hidden = +b.getAttribute("data-cont") !== k + 1; });
    var pf = sec.querySelector(".au-pf"); if (pf) pf.hidden = k < M.nBl - 1;
    var tu = sec.querySelector(".mx-tudo"); if (tu) tu.hidden = k >= M.nBl - 1;
  };
  M.libera = function (ck) { var b = ck.nextElementSibling; if (b && b.matches("[data-cont]")) { b.disabled = false; b.classList.add("mx-pulsa"); } };

  // Desafio relâmpago: uma questão por vez, combo de acertos, estrelas no fim
  M.rlIni = function (el, L, api) {
    var st = api.estado().mx || {};
    el.innerHTML = '<div class="mx-rl-cap"><p class="vk">Desafio relâmpago</p><h2>' + L.length + ' perguntas, uma de cada vez</h2><p>Acertos seguidos viram combo. Errar não tira nada: você vê a explicação e segue.' + (st.rlMelhor != null ? " Seu recorde: <b>" + st.rlMelhor + "/" + L.length + "</b>." : "") + '</p><button type="button" class="vpill" data-rl-vai>' + (st.rlMelhor != null ? "Jogar de novo" : "Começar o desafio") + "</button></div>";
    el.querySelector("[data-rl-vai]").onclick = function () { M.rlJoga(el, L, api); };
  };
  M.rlJoga = function (el, L, api) {
    var ordem = L.map(function (x, i) { return i; }), i = 0, ac = 0, combo = 0, maxC = 0;
    function prox() {
      if (i >= ordem.length) return fim();
      el.innerHTML = '<div class="mx-rl-top"><div class="mx-rl-dots">' + ordem.map(function (x, k) { return "<i class=\"" + (k < i ? "f" : k === i ? "on" : "") + '"></i>'; }).join("") + '</div><span class="mx-combo' + (combo >= 2 ? " on" : "") + '">combo <b>×' + Math.max(1, combo) + "</b></span></div><div class=\"mx-it mx-rl-it\"></div><div class=\"mx-rl-nx\" hidden><button type=\"button\" class=\"vpill\">" + (i === ordem.length - 1 ? "Ver resultado" : "Próxima") + "</button></div>";
      M.item(el.querySelector(".mx-rl-it"), L[ordem[i]], function (ok) { if (ok) { ac++; combo++; maxC = Math.max(maxC, combo); } else combo = 0; var cb = el.querySelector(".mx-combo"); cb.innerHTML = "combo <b>×" + Math.max(1, combo) + "</b>"; cb.classList.toggle("on", combo >= 2); if (ok && combo >= 2) { cb.classList.remove("pop"); void cb.offsetWidth; cb.classList.add("pop"); } var nx = el.querySelector(".mx-rl-nx"); nx.hidden = false; nx.querySelector("button").onclick = function () { i++; prox(); }; nx.querySelector("button").focus({ preventScroll: true }); });
      if (window.renderMathInElement) try { renderMathInElement(el, { delimiters: [{ left: "\\(", right: "\\)", display: false }, { left: "\\[", right: "\\]", display: true }] }); } catch (e) {}
    }
    function fim() {
      var n = ordem.length, est = ac >= n ? 3 : ac >= Math.ceil(n * .7) ? 2 : ac >= Math.ceil(n * .4) ? 1 : 0, st = api.estado().mx || {}, prim = !st.rlFim && est >= 2;
      api.salva(function (s) { s.mx = s.mx || {}; s.mx.rlMelhor = Math.max(s.mx.rlMelhor || 0, ac); if (est >= 1) s.mx.rlFim = 1; });
      el.innerHTML = '<div class="mx-rl-fim"><div class="mx-estrelas">' + [0, 1, 2].map(function (k) { return '<i class="' + (k < est ? "on" : "") + '" style="--k:' + k + '"></i>'; }).join("") + "</div><h2>" + ["Bora de novo?", "Bom começo.", "Mandou bem!", "Perfeito!"][est] + "</h2><p><b>" + ac + " de " + n + "</b> certas · maior combo ×" + Math.max(1, maxC) + (prim ? " · <b>+10 de luz</b>" : "") + '</p><div class="mx-bts"><button type="button" class="vpill lin" data-rl-vai>Jogar de novo</button></div></div>';
      el.querySelector("[data-rl-vai]").onclick = function () { M.rlJoga(el, L, api); };
      if (prim && api.luz) api.luz(10);
      if (est >= 1 && M.revela) M.revela();
    }
    prox();
  };

  /* ================= TREINO (estilo Duolingo, 18/12) =================
     Uma questão por tela, barra de progresso, Verificar → faixa verde/laranja com a explicação → Continuar.
     Errou? A questão volta no fim da fila. Sequência de acertos, XP e tela final com precisão e tempo.
     Tipos: escolha (alts podem ter SVG) · vf · numero (teclado na tela) · montar (peças em ordem) · lacuna (preencher [] com peças)
            pares · ordem · reta (ponto na reta numérica) · widget (um componente do Brinque com alvo)                                     */
  var BASE = (function () { var sc = document.querySelector('script[src*="escola.js"]'); return sc ? sc.src.replace(/escola\.js.*$/, "") : location.origin + "/astra/"; })();
  var KOP = { delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }], throwOnError: false, strict: "ignore",
    macros: { "\\sen": "\\operatorname{sen}", "\\tg": "\\operatorname{tg}", "\\cotg": "\\operatorname{cotg}", "\\cossec": "\\operatorname{cossec}", "\\arcsen": "\\operatorname{arcsen}", "\\arctg": "\\operatorname{arctg}" } };
  function js(u) { return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = u; e.onload = ok; e.onerror = no; document.head.appendChild(e); }); }
  var KX = null;
  M.tex = function (el) {
    if (!KX) KX = (window.renderMathInElement ? Promise.resolve() : (window.katex ? Promise.resolve() : js(BASE + "katex/katex.min.js")).then(function () { return js(BASE + "katex/auto-render.min.js"); }))
      .then(function () { if (!document.querySelector('link[href*="katex.min.css"]')) { var l = document.createElement("link"); l.rel = "stylesheet"; l.href = BASE + "katex/katex.min.css"; document.head.appendChild(l); } });
    return KX.then(function () { try { renderMathInElement(el, KOP); [].forEach.call(el.querySelectorAll(".katex"), function (k) { var n = k.parentNode && k.parentNode.classList.contains("katex-display") ? null : k.nextSibling || (k.parentNode.childNodes.length === 1 && k.parentNode.nextSibling), m = n && n.nodeType === 3 && /^[.,;:!?)]+(?=\s|$)/.exec(n.data), b = k.querySelectorAll(".katex-html>.base"); if (m && b.length) { b[b.length - 1].appendChild(document.createTextNode(m[0])); n.data = n.data.slice(m[0].length); } }); } catch (e) {} }).catch(function () {});
  };
  // sons curtos e discretos (dá para desligar no alto-falante do treino; a escolha fica salva)
  var AC = null, MUDO = localStorage.getItem("astra_tr_mudo") === "1";
  function som(ok) {
    if (MUDO) return; try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime, nts = ok ? [660, 990] : [300, 220];
      nts.forEach(function (f, i) { var o = AC.createOscillator(), g = AC.createGain(); o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + i * .09); g.gain.exponentialRampToValueAtTime(.08, t + i * .09 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .09 + .22); o.connect(g); g.connect(AC.destination); o.start(t + i * .09); o.stop(t + i * .09 + .25); });
    } catch (e) {}
  }
  var ROT = { escolha: "Escolha a resposta", vf: "Verdadeiro ou falso?", numero: "Digite a resposta", montar: "Toque nas peças para montar", lacuna: "Complete as lacunas", pares: "Toque nos pares", ordem: "Coloque na ordem", reta: "Arraste o ponto até o lugar certo", widget: "Mexa e resolva" };
  var TI = { escolha: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>', numero: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h2M14 12h2M8 16h2M14 16h2"/>', montar: '<rect x="2.5" y="8" width="8" height="8" rx="2"/><rect x="13.5" y="8" width="8" height="8" rx="2"/>', reta: '<path d="M3 15h18M6 12.5v5M18 12.5v5"/><circle cx="13" cy="9" r="3"/>', widget: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/>', pares: '<path d="M9.5 14.5l5-5"/><path d="M11 6.5l1.6-1.6a3.5 3.5 0 0 1 5 5L16 11.5M13 17.5l-1.6 1.6a3.5 3.5 0 0 1-5-5L8 12.5"/>', ordem: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h1M4 12h1M4 18h1"/>' };
  TI.vf = TI.escolha; TI.lacuna = TI.montar;
  function tipoIco(t) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (TI[t] || TI.escolha) + "</svg>"; }
  function tipoDe(it) { return it.tipo || (it.w ? "widget" : it.tiles && it.txt ? "lacuna" : it.tiles ? "montar" : it.alts ? "escolha" : it.pares ? "pares" : it.itens ? "ordem" : it.v != null ? "vf" : "numero"); }
  function tile(t, i, extra) { return '<button type="button" class="dz-tl" data-t="' + i + '"' + (extra || "") + ">" + t + "</button>"; }

  // cada tipo devolve { pronto(), confere() → [ok, "resposta certa"], trava() }; chama mudou() quando a resposta muda e auto(ok) quando se corrige sozinho
  M.duo = function (el, it, mudou, auto) {
    var t = tipoDe(it), R_ = { pronto: function () { return false; }, confere: function () { return [false, ""]; }, trava: function () {} };
    var q = '<h2 class="dz-q">' + (it.q || "") + "</h2>" + (it.svg ? '<div class="dz-fig">' + it.svg + "</div>" : "");
    if (t === "escolha" || t === "vf") {
      var alts = t === "vf" ? ["Verdadeiro", "Falso"] : it.alts, cert = t === "vf" ? (it.v ? 0 : 1) : it.c, sel = null, img = alts.some(function (a) { return /<svg/.test(a); });
      el.innerHTML = q + '<div class="dz-alts' + (img ? " img" : "") + (t === "vf" ? " vf" : "") + '">' + alts.map(function (a, j) { return '<button type="button" data-j="' + j + '"><i>' + "ABCDEF"[j] + "</i><span>" + a + "</span></button>"; }).join("") + "</div>";
      el.querySelector(".dz-alts").onclick = function (e) { var b = e.target.closest("[data-j]"); if (!b || b.disabled) return; sel = +b.getAttribute("data-j"); el.querySelectorAll("[data-j]").forEach(function (x) { x.classList.toggle("on", x === b); }); mudou(); };
      R_.tecla = function (k) { var b = el.querySelector('[data-j="' + (k - 1) + '"]'); if (b) b.click(); };
      R_.pronto = function () { return sel != null; };
      R_.confere = function () { var ok = sel === cert; el.querySelectorAll("[data-j]").forEach(function (x, k) { x.disabled = true; if (k === cert) x.classList.add("cert"); else if (k === sel) x.classList.add("err"); }); return [ok, alts[cert]]; };
    } else if (t === "numero") {
      var v = "";
      el.innerHTML = q + '<div class="dz-visor"><span class="dz-val"></span>' + (it.un ? "<small>" + it.un + "</small>" : "") + '<button type="button" data-k="⌫" class="dz-apaga" aria-label="Apagar">⌫</button></div><div class="dz-tec' + (it.fracao ? " fr" : "") + '">' + ["7", "8", "9", "4", "5", "6", "1", "2", "3", "−", "0", ","].concat(it.fracao ? ["/"] : []).map(function (k) { return '<button type="button" data-k="' + k + '">' + k + "</button>"; }).join("") + '</div>';
      el.querySelector(".dz-apaga").onclick = function () { put("⌫"); };
      var vis = el.querySelector(".dz-val"), put = function (k) { if (k === "⌫") v = v.slice(0, -1); else if (k === "−") v = v[0] === "−" ? v.slice(1) : "−" + v; else if (v.length < 10 && !(k === "," && /[,\/]/.test(v))) v += k; vis.textContent = v; vis.classList.toggle("vz", !v); mudou(); };
      vis.classList.add("vz"); el.querySelector(".dz-tec").onclick = function (e) { var b = e.target.closest("[data-k]"); if (b && !b.disabled) put(b.getAttribute("data-k")); };
      R_.tecla = function (k) { if (/^[0-9]$/.test(k)) put(k); else if (k === "," || k === ".") put(","); else if (k === "-") put("−"); else if (k === "/" && it.fracao) put("/"); else if (k === "Backspace") put("⌫"); };
      R_.numerico = true;
      R_.pronto = function () { return v !== "" && v !== "−"; };
      R_.confere = function () { el.querySelectorAll("[data-k]").forEach(function (b) { b.disabled = true; }); var n = num(v.replace("−", "-")); var rt = it.rtxt || fmt(it.r, 4);
        if (!it.rtxt && it.fracao && Math.abs(it.r - Math.round(it.r)) > 1e-9) for (var dd = 2; dd <= 200; dd++) { var nn = Math.round(it.r * dd); if (Math.abs(nn / dd - it.r) < 1e-9) { rt = (nn < 0 ? "−" : "") + Math.abs(nn) + "/" + dd; break; } }
        return [!isNaN(n) && perto(n, it.r, it.tol), rt + (it.un ? " " + it.un : "")]; };
    } else if (t === "montar" || t === "lacuna") {
      var pool = mistura(it.tiles.map(function (x, i) { return [x, i]; })), usado = [], resp = [];
      if (t === "montar") el.innerHTML = q + '<div class="dz-linha"></div><div class="dz-banco"></div>';
      else {
        var partes = it.txt.split("[]"), ng = partes.length - 1; resp = new Array(ng).fill(null);
        el.innerHTML = q + '<div class="dz-frase">' + partes.map(function (p, i) { return "<span>" + p + "</span>" + (i < ng ? '<button type="button" class="dz-gap" data-g="' + i + '"></button>' : ""); }).join("") + '</div><div class="dz-banco"></div>';
      }
      var banco = el.querySelector(".dz-banco"), linha = el.querySelector(".dz-linha");
      var des = function () {
        banco.innerHTML = pool.map(function (x) { return tile(x[0], x[1], usado.indexOf(x[1]) >= 0 ? " disabled data-us" : ""); }).join("");
        if (t === "montar") linha.innerHTML = resp.map(function (i, k) { return tile(it.tiles[i], i, ' data-pos="' + k + '"'); }).join("") || '<span class="dz-dica">toque nas peças abaixo</span>';
        else el.querySelectorAll(".dz-gap").forEach(function (g, k) { g.innerHTML = resp[k] == null ? "" : it.tiles[resp[k]]; g.classList.toggle("on", resp[k] != null); });
        M.tex(el); mudou();
      };
      banco.onclick = function (e) { var b = e.target.closest("[data-t]"); if (!b || b.disabled) return; var i = +b.getAttribute("data-t");
        if (t === "montar") resp.push(i); else { var g = resp.indexOf(null); if (g < 0) return; resp[g] = i; } usado.push(i); des(); };
      el.addEventListener("click", function (e) {
        var b = e.target.closest(".dz-linha [data-pos], .dz-gap.on"); if (!b || b.disabled) return;
        var i = t === "montar" ? resp.splice(+b.getAttribute("data-pos"), 1)[0] : resp[+b.getAttribute("data-g")]; if (t === "lacuna") resp[+b.getAttribute("data-g")] = null;
        usado.splice(usado.indexOf(i), 1); des();
      });
      des();
      var txt = function (L) { return L.map(function (i) { return it.tiles[i]; }); };
      R_.pronto = function () { return t === "montar" ? resp.length > 0 : resp.indexOf(null) < 0; };
      R_.confere = function () {
        el.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
        var dado = txt(resp), certos = [it.r].concat(it.ou || []), ok = certos.some(function (c) { return c.length === dado.length && c.every(function (x, k) { return String(x) === String(dado[k]); }); });
        return [ok, (t === "montar" ? it.r.join(" ") : it.r.join(" · "))];
      };
    } else if (t === "pares") {
      el.innerHTML = q + '<div class="dz-par"></div>';
      var box = el.querySelector(".dz-par"), it2 = {}; for (var kk in it) it2[kk] = it[kk]; it2.svg = null; it2.q = "";
      M.item(box, it2, function (ok) { auto(ok); });
    } else if (t === "ordem") {
      var pool2 = mistura(it.itens.map(function (x, i) { return [x, i]; })), pos = [];
      el.innerHTML = q + '<ol class="dz-ord"></ol><div class="dz-banco"></div>';
      var des2 = function () {
        el.querySelector(".dz-ord").innerHTML = pos.map(function (k, n) { return '<li><button type="button" class="dz-tl" data-pos="' + n + '">' + it.itens[k] + "</button></li>"; }).join("") + (pos.length < it.itens.length ? '<li class="vz">próximo</li>' : "");
        el.querySelector(".dz-banco").innerHTML = pool2.map(function (x) { return tile(x[0], x[1], pos.indexOf(x[1]) >= 0 ? " disabled data-us" : ""); }).join(""); M.tex(el); mudou();
      };
      el.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b || b.disabled) return; if (b.hasAttribute("data-pos")) pos.splice(+b.getAttribute("data-pos"), 1); else if (b.hasAttribute("data-t")) pos.push(+b.getAttribute("data-t")); else return; des2(); });
      des2();
      R_.pronto = function () { return pos.length === it.itens.length; };
      R_.confere = function () { el.querySelectorAll("button").forEach(function (b) { b.disabled = true; }); return [pos.every(function (k, i) { return k === i; }), it.itens.join(" → ")]; };
    } else if (t === "reta") {
      var mn = it.min, mx = it.max, ps = it.passo || 1, cs = (String(ps).split(".")[1] || "").length, val = it.ini != null ? it.ini : mn, mex = false;
      el.innerHTML = q + '<div class="dz-reta"></div><p class="dz-reta-dica">Arraste o ponto ou use as setas ← → do teclado</p>';
      var rr = el.querySelector(".dz-reta"), X = function (x) { return 40 + 560 * (x - mn) / (mx - mn); };
      var des3 = function (fim) {
        var s = '<line x1="30" y1="90" x2="610" y2="90" class="mx-ax"/>', ma = it.marcas || ps, st = ps;
        for (var x = mn; x <= mx + 1e-9; x = +(x + st).toFixed(6)) { var g = Math.abs(x / ma - Math.round(x / ma)) < 1e-6; s += '<line x1="' + X(x) + '" y1="' + (g ? 80 : 85) + '" x2="' + X(x) + '" y2="' + (g ? 100 : 95) + '" class="mx-ax"/>' + (g ? tx(X(x), 124, it.rotulos && it.rotulos[fmt(x, cs)] || fmt(x, cs)) : ""); }
        if (fim != null) s += '<circle cx="' + X(it.r) + '" cy="90" r="10" fill="none" stroke="#2E9E6B" stroke-width="3"/>';
        s += '<g class="dz-pt"><circle cx="' + X(val) + '" cy="90" r="13" fill="' + ROXO + '"/>' + (mex ? tx(X(val), 62, fmt(val, cs), { c: "mx-tb" }) : "") + "</g>";
        rr.innerHTML = svg("0 0 640 140", s);
      };
      var arr = function (e) { var sv = rr.querySelector("svg"), r = sv.getBoundingClientRect(), x = (e.clientX - r.left) * 640 / r.width; val = Math.max(mn, Math.min(mx, mn + Math.round(((x - 40) / 560 * (mx - mn)) / ps) * ps)); val = +val.toFixed(6); mex = true; des3(); mudou(); };
      var drag = false; rr.addEventListener("pointerdown", function (e) { if (rr.dataset.trava) return; drag = true; rr.setPointerCapture(e.pointerId); arr(e); });
      rr.addEventListener("pointermove", function (e) { if (drag) arr(e); }); rr.addEventListener("pointerup", function () { drag = false; });
      R_.tecla = function (k) { if (rr.dataset.trava) return; if (k === "ArrowRight") { val = Math.min(mx, +(val + ps).toFixed(6)); mex = true; } else if (k === "ArrowLeft") { val = Math.max(mn, +(val - ps).toFixed(6)); mex = true; } else return; des3(); mudou(); };
      des3();
      R_.pronto = function () { return mex; };
      R_.confere = function () { rr.dataset.trava = 1; des3(1); return [perto(val, it.r, it.tol != null ? it.tol : ps / 2), fmt(it.r, cs)]; };
    } else if (t === "widget") {
      var feito = false, mexeu = false; el.innerHTML = q + '<div class="mx-w dz-w"><div class="mx-wb"></div></div>';
      var wb = el.querySelector(".mx-wb"); ["pointerdown", "input"].forEach(function (ev) { wb.addEventListener(ev, function () { mexeu = true; setTimeout(mudou, 0); }, true); });
      try { W[it.w](wb, it.cfg || {}, function () { if (mexeu) { feito = true; mudou(); } }); } catch (e) { wb.textContent = "Componente indisponível."; }
      R_.pronto = function () { return mexeu; };
      R_.confere = function () { wb.style.pointerEvents = "none"; return [feito, it.resp || ""]; };
    }
    M.tex(el);
    return R_;
  };

  var ICO_OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9"/></svg>', ICO_NO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v6M12 16.5v.5"/></svg>';
  var ICO_EST = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l1.9 6.4 6.6.1-5.4 3.9 2.1 6.3L12 15.3l-5.2 3.9 2.1-6.3L3.5 9l6.6-.1z"/></svg>';
  var ICO_COMETA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.7 5.6 3.9 8.8 9.5 9.5-5.6.7-8.8 3.9-9.5 9.5-.7-5.6-3.9-8.8-9.5-9.5 5.6-.7 8.8-3.9 9.5-9.5z"/></svg>';
  var ICO_SOM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="on" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/><path class="off" d="M16 9l5 6M21 9l-5 6"/></svg>';
  // constelação: uma estrela por questão; acende quando a questão é resolvida
  function ceu(st, atual, W, H, amp) {
    var n = st.length, P = st.map(function (_, i) { return [n > 1 ? 10 + i * (W - 20) / (n - 1) : W / 2, H / 2 + Math.sin(i * 1.9 + .6) * amp]; }), s = "";
    for (var i = 1; i < n; i++) { var on = /ok/.test(st[i - 1]) && /ok/.test(st[i]); s += '<line x1="' + P[i - 1][0].toFixed(1) + '" y1="' + P[i - 1][1].toFixed(1) + '" x2="' + P[i][0].toFixed(1) + '" y2="' + P[i][1].toFixed(1) + '" class="cl' + (on ? " on" : "") + '"/>'; }
    P.forEach(function (p, i) { var c = st[i] || "", r = c === "ok" ? 5.2 : c === "ok2" ? 4.4 : 3.2;
      if (i === atual) s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="9" class="cs-anel"/>';
      s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r + '" class="cs ' + (c || "vz") + (i === atual ? " at" : "") + '"/>'; });
    return '<svg viewBox="-12 -12 ' + (W + 24) + " " + (H + 24) + '" aria-hidden="true">' + s + "</svg>";
  }
  /* M.treino(itens, { titulo, fim(res) → texto do prêmio, registra(it, ok), saiu() }) abre o treino em tela cheia */
  M.treino = function (L, op) {
    op = op || {}; if (!L || !L.length) return;
    var fila = L.map(function (x, i) { return i; }), total = L.length, feitos = 0, acertos = 0, errosIt = {}, st = L.map(function () { return ""; }), seq = 0, maxSeq = 0, t0 = Date.now(), cur = null, estado = "resp", aberto = document.activeElement, rev = {}, FINO = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
    var d = document.createElement("div"); d.className = "dzt" + (MUDO ? " mudo" : ""); d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", op.titulo || "Treino");
    d.innerHTML = '<header class="dz-top"><button type="button" class="dz-x" aria-label="Sair do treino"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="dz-ceu"></div><span class="dz-cont"></span><span class="dz-cometa" title="Acertos seguidos">' + ICO_COMETA + '<b>0</b></span><button type="button" class="dz-som" aria-label="Som">' + ICO_SOM + "</button></header>"
      + '<main class="dz-corpo"><div class="dz-tipo"></div><div class="dz-it"></div></main>'
      + '<footer class="dz-pe"><div class="dz-pe-in"><div class="dz-fb" aria-live="polite"></div><div class="dz-bts"><button type="button" class="dz-pula">Não sei</button><button type="button" class="dz-bt" disabled>Verificar</button></div></div></footer>';
    var cs = getComputedStyle(document.body); ["--v-pg", "--v-bg", "--v-bg2", "--v-bd", "--v-bd2", "--v-tx", "--v-mu", "--v-mu2", "--v-ok", "--v-er", "--v-ouro", "--w-pill", "--w-pillt", "--w-k", "--w-fio"].forEach(function (v) { var x = cs.getPropertyValue(v); if (x) d.style.setProperty(v, x); });
    if (document.body.classList.contains("tema-escuro")) d.classList.add("dz-escuro");
    d.style.setProperty("--dz-coach", "url(" + BASE + "personagens/traco/" + (op.coach || "lyra") + "_r.webp)");
    document.documentElement.appendChild(d); document.documentElement.classList.add("dz-aberto");
    var bt = d.querySelector(".dz-bt"), pe = d.querySelector(".dz-pe"), fb = d.querySelector(".dz-fb"), corpo = d.querySelector(".dz-it");
    function barra() {
      var cz = d.querySelector(".dz-ceu"); cz.innerHTML = ceu(st, estado === "resp" ? fila[0] : -1, Math.max(120, Math.round(cz.clientWidth || 600) - 24), 16, 5);
      d.querySelector(".dz-cont").innerHTML = "<b>" + feitos + "</b>/" + total;
      var f = d.querySelector(".dz-cometa"); f.querySelector("b").textContent = seq; f.classList.toggle("on", seq >= 2);
    }
    function mostra() {
      if (!fila.length) return final();
      var it = L[fila[0]]; estado = "resp"; pe.className = "dz-pe"; fb.innerHTML = ""; bt.textContent = "Verificar"; bt.disabled = true; d.querySelector(".dz-pula").hidden = false;
      d.querySelector(".dz-tipo").innerHTML = '<span class="dz-coach" aria-hidden="true"></span><span class="dz-tipo-tx"><b>Lyra</b><i></i>' + (it.rot || ROT[tipoDe(it)] || "") + "</span>" + (errosIt[fila[0]] ? '<em class="dz-denovo">revisão</em>' : "");
      corpo.classList.remove("dz-entra", "dz-erro"); void corpo.offsetWidth; corpo.classList.add("dz-entra");
      corpo.scrollTop = 0; cur = null; cur = M.duo(corpo, it, function () { if (estado === "resp" && cur) bt.disabled = !cur.pronto(); }, function (ok) { if (estado === "resp") resolve(ok, ""); });
      if (FINO) { var tp = tipoDe(it), nA = tp === "vf" ? 2 : (it.alts || []).length, k_ = cur && cur.numerico ? "Digite pelo teclado" : (tp === "escolha" || tp === "vf") && nA ? "<kbd>1</kbd>–<kbd>" + Math.min(nA, 6) + "</kbd> escolhe" : tp === "reta" ? "<kbd>←</kbd> <kbd>→</kbd> movem o ponto" : "";
        fb.innerHTML = '<p class="dz-kbd">' + (k_ ? k_ + '<i></i>' : "") + "<kbd>Enter</kbd> verifica<i></i><kbd>Esc</kbd> sai</p>"; }
      barra();
    }
    function resolve(ok, certo) {
      var i = fila.shift(), it = L[i]; estado = "fb"; d.querySelector(".dz-pula").hidden = true;
      if (ok) { acertos++; seq++; maxSeq = Math.max(maxSeq, seq); feitos++; st[i] = errosIt[i] ? "ok2" : "ok"; }
      else { if (!rev[i]) rev[i] = { q: it.q || "", certo: certo || "", com: it.com || "" }; seq = 0; errosIt[i] = (errosIt[i] || 0) + 1; if (errosIt[i] < 2) { fila.push(i); st[i] = "err"; } else { feitos++; st[i] = "no"; } }
      som(ok); pe.className = "dz-pe " + (ok ? "pe-ok" : "pe-no"); if (!ok) corpo.classList.add("dz-erro");
      if (ok) {
        var xp = document.createElement("span"); xp.className = "dz-xp"; xp.textContent = "+10 XP"; d.querySelector(".dz-top").appendChild(xp); setTimeout(function () { xp.remove(); }, 1300);
        var fg = d.querySelector(".dz-cometa"); fg.classList.remove("pulsa"); void fg.offsetWidth; fg.classList.add("pulsa");
        if (seq === 3 || seq === 5 || seq === 8 || (seq > 8 && seq % 5 === 0)) { var av = document.createElement("div"); av.className = "dz-seq"; av.innerHTML = ICO_COMETA + "<span><small>Em sequência</small><b>" + seq + " acertos seguidos</b></span>"; d.appendChild(av); setTimeout(function () { av.remove(); }, 2300); }
      }
      var elog = ["Mandou bem.", "Isso aí.", "Na mosca.", "Exato."];
      fb.innerHTML = '<span class="dz-fb-ic">' + (ok ? ICO_OK : ICO_NO) + '</span><div class="dz-fb-tx"><p class="dz-fb-k">' + (ok ? "Correto" + (seq >= 3 ? " · " + seq + " seguidas" : "") : certo ? "A resposta era" : "Não foi dessa vez") + "</p>"
        + (ok ? "<b>" + elog[Math.floor(Math.random() * elog.length)] + "</b>" : certo ? '<b class="dz-certo">' + certo + "</b>" : "")
        + (it.com ? "<p>" + it.com + "</p>" : "") + (!ok && errosIt[i] < 2 ? '<small>Ela volta no fim do treino.</small>' : "") + "</div>";
      M.tex(fb); bt.textContent = "Continuar"; bt.disabled = false; bt.focus({ preventScroll: true }); barra();
      if (!ok) { var alvo = corpo.querySelector(".cert"); if (alvo && alvo.scrollIntoView) setTimeout(function () { alvo.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 60); }
      if (op.registra) op.registra(it, ok);
    }
    function final() {
      estado = "fim"; var seg = Math.round((Date.now() - t0) / 1000), tent = acertos + Object.keys(errosIt).reduce(function (s_, k) { return s_ + errosIt[k]; }, 0), prec = Math.round(100 * acertos / Math.max(1, tent)), xp = acertos * 10 + (maxSeq >= 5 ? 10 : 0) + (prec === 100 ? 10 : 0);
      barra(); pe.className = "dz-pe pe-fim"; fb.innerHTML = "";
      var tm = Math.floor(seg / 60) + ":" + ("0" + seg % 60).slice(-2), nOk = st.filter(function (x) { return x === "ok"; }).length;
      d.querySelector(".dz-tipo").innerHTML = ""; corpo.classList.remove("dz-erro");
      corpo.innerHTML = '<div class="dz-final"><div class="dz-fin-ceu">' + ceu(st, -1, 600, 150, 46) + '<span class="dz-av"></span></div>'
        + '<p class="dz-fin-k">Treino concluído · ' + nOk + " de " + total + " de primeira</p><h2>" + (prec >= 90 ? "Constelação completa." : prec >= 70 ? "Mandou muito bem." : "Feito. Bora de novo?") + '</h2><p class="dz-fin-s">' + (op.titulo || "") + "</p>"
        + '<dl class="dz-stats"><div><dt>XP</dt><dd data-n="' + xp + '">0</dd></div><div><dt>Precisão</dt><dd data-n="' + prec + '" data-suf="%">0%</dd></div><div><dt>Tempo</dt><dd>' + tm + '</dd></div><div><dt>Sequência</dt><dd data-n="' + maxSeq + '">0</dd></div></dl></div>';
      var t1 = performance.now(); (function conta(t) { var f = Math.min(1, (t - t1) / 900), e = 1 - Math.pow(1 - f, 3); corpo.querySelectorAll("[data-n]").forEach(function (b) { b.textContent = Math.round(+b.getAttribute("data-n") * e) + (b.getAttribute("data-suf") || ""); }); if (f < 1) requestAnimationFrame(conta); })(t1);
      var ks_ = Object.keys(rev);
      if (ks_.length) { corpo.querySelector(".dz-final").insertAdjacentHTML("beforeend", '<details class="dz-rev"><summary><span>Revisar o que errou</span><b>' + ks_.length + '</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><ol>' + ks_.map(function (k) { var r_ = rev[k]; return '<li><p class="dz-rev-q">' + r_.q + '</p>' + (r_.certo ? '<p class="dz-rev-r"><span>Resposta</span>' + r_.certo + "</p>" : "") + (r_.com ? '<p class="dz-rev-c">' + r_.com + "</p>" : "") + '<em class="' + (st[k] === "ok2" ? "ok" : "") + '">' + (st[k] === "ok2" ? "Acertou na segunda" : "Ficou para a próxima") + "</em></li>"; }).join("") + "</ol></details>"); M.tex(corpo.querySelector(".dz-rev")); }
      var pl_ = d.querySelector(".dz-pula"); pl_.hidden = false; pl_.textContent = "Treinar de novo";
      bt.textContent = "Concluir"; bt.disabled = false; bt.focus({ preventScroll: true });
      var premio = op.fim ? op.fim({ xp: xp, prec: prec, seg: seg, acertos: acertos, total: total, seq: maxSeq }) : "";
      if (premio) corpo.querySelector(".dz-fin-s").insertAdjacentHTML("afterend", '<p class="dz-premio">' + ICO_EST + premio + "</p>");
      if (prec >= 70) { var cf = ""; for (var c_ = 0; c_ < 26; c_++) cf += '<i style="--x:' + (Math.random() * 100).toFixed(1) + "%;--y:" + (Math.random() * 45).toFixed(1) + "%;--d:" + (Math.random() * 1.2).toFixed(2) + "s;--t:" + (1.1 + Math.random() * .9).toFixed(2) + "s;--s:" + (.5 + Math.random()).toFixed(2) + '"></i>'; corpo.querySelector(".dz-final").insertAdjacentHTML("afterbegin", '<div class="dz-brilho" aria-hidden="true">' + cf + "</div>"); }
    }
    function sai(semAviso) { d.remove(); document.documentElement.classList.remove("dz-aberto"); document.removeEventListener("keydown", tecla, true); if (aberto && aberto.focus) aberto.focus({ preventScroll: true }); if (op.saiu && !semAviso) op.saiu(); }
    bt.onclick = function () { if (estado === "resp") { if (!cur.pronto()) return; var r = cur.confere(); resolve(r[0], r[1]); } else if (estado === "fb") mostra(); else sai(); };
    d.querySelector(".dz-pula").onclick = function () { if (estado === "fim") { sai(true); M.treino(L, op); return; } if (estado !== "resp") return; var r = cur.confere(); resolve(false, r[1]); };
    function fechaFolha() { var f_ = d.querySelector(".dz-sair"); if (f_) { f_.remove(); d.querySelector(".dz-x").focus({ preventScroll: true }); } }
    function pedeSair() {
      if (estado === "fim" || (feitos === 0 && !Object.keys(errosIt).length)) return sai();
      if (d.querySelector(".dz-sair")) return;
      var f_ = document.createElement("div"); f_.className = "dz-sair";
      f_.innerHTML = '<div class="dz-sair-c" role="alertdialog" aria-modal="true" aria-labelledby="dz-sair-t"><p class="dz-sair-k">Pausa</p><h3 id="dz-sair-t">Sair do treino?</h3><p>' + (feitos ? "Você já fez " + feitos + " de " + total + ". " : "") + 'Se sair agora, este treino não conta.</p><div class="dz-sair-b"><button type="button" class="dz-sair-n">Continuar treinando</button><button type="button" class="dz-sair-s">Sair</button></div></div>';
      d.appendChild(f_); f_.querySelector(".dz-sair-n").focus({ preventScroll: true });
      f_.onclick = function (e) { if (e.target === f_ || e.target.closest(".dz-sair-n")) fechaFolha(); else if (e.target.closest(".dz-sair-s")) sai(); };
    }
    d.querySelector(".dz-x").onclick = pedeSair;
    d.querySelector(".dz-som").onclick = function () { MUDO = !MUDO; localStorage.setItem("astra_tr_mudo", MUDO ? "1" : "0"); d.classList.toggle("mudo", MUDO); };
    function tecla(e) {
      if (d.querySelector(".dz-sair")) { if (e.key === "Escape") { e.preventDefault(); fechaFolha(); } else if (e.key === "Tab") { var bs_ = d.querySelectorAll(".dz-sair button"); if (document.activeElement === bs_[1] && !e.shiftKey) { e.preventDefault(); bs_[0].focus(); } else if (document.activeElement === bs_[0] && e.shiftKey) { e.preventDefault(); bs_[1].focus(); } } return; }
      if (e.target && e.target.tagName === "SUMMARY") return;
      if (e.key === "Escape") { e.preventDefault(); pedeSair(); return; }
      if (e.key === "Enter") { e.preventDefault(); if (!bt.disabled) bt.click(); return; }
      if (estado === "resp" && cur && cur.tecla) { var k = cur.numerico ? e.key : /^[1-6]$/.test(e.key) ? +e.key : e.key; if (cur.numerico || typeof k === "number" || /^Arrow/.test(e.key)) { e.preventDefault(); cur.tecla(k); } }
    }
    document.addEventListener("keydown", tecla, true);
    mostra();
  };
})();
/* V80 slides */
// 28/12 (V80): a aula em slides. Montados na hora a partir do conteúdo da página (não existe arquivo para baixar).
(function () {
  var S = null, I = { v: '<svg viewBox="0 0 24 24"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>', p: '<svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>', c: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>' };
  function esc(t) { var d = document.createElement("i"); d.textContent = t; return d.innerHTML; }
  function lim(el) { var c = el.cloneNode(true); c.removeAttribute("id"); c.querySelectorAll("[id]").forEach(function (x) { if (!x.closest("svg")) x.removeAttribute("id"); }); return c; }
  function passos(h) {  // "Passo 1: … Passo 2: …" vira uma lista que abre de um em um
    var q = h.split(/(?:<br\s*\/?>\s*)?(?:<b>)?Passo \d+(?:<\/b>)?\s*[:.]\s*(?:<\/b>)?\s*/).map(function (x) { return x.trim().replace(/^[a-zà-ú]/, function (l) { return l.toUpperCase(); }); }).filter(Boolean);
    var u = q[q.length - 1], m = q.length > 1 && u && u.match(/^([\s\S]*?)\s*((?:Verificação|Conferência|Resposta|Conferindo)\s*:[\s\S]*)$/); if (m && m[1]) q.splice(q.length - 1, 1, m[1], m[2]);
    return [].concat.apply([], q.map(quebra));
  }
  function tam(h) { var d = document.createElement("div"); d.innerHTML = h; d.querySelectorAll(".katex-mathml").forEach(function (x) { x.remove(); }); return d.textContent.length; }
  function quebra(h) {  // resolução longa: corta no fim de uma frase, nunca dentro de fórmula
    if (tam(h) < 300) return [h]; var d = document.createElement("div"), R = [""], n = 0; d.innerHTML = h;
    [].slice.call(d.childNodes).forEach(function (x) {
      if (x.nodeType !== 3) { var g = x.outerHTML || ""; R[R.length - 1] += g; n += tam(g); return; }
      x.data.split(/(?<=[.;?!])\s+(?=[A-ZÀ-Ú(])/).forEach(function (t, i) { if (i && n > 130) { R.push(""); n = 0; } else if (i) R[R.length - 1] += " "; var e = document.createElement("i"); e.textContent = t; R[R.length - 1] += e.innerHTML; n += t.length; });
    });
    return R.map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function ol(L, frag, um) { return '<ol class="sl-ol">' + L.map(function (x, i) { return "<li" + (frag && (i || !um) ? ' class="fr"' : "") + ">" + x + "</li>"; }).join("") + "</ol>"; }
  function monta(mat, o) {
    var L = [], q = function (s) { return mat.querySelector(s); }, qa = function (s) { return [].slice.call(mat.querySelectorAll(s)); }, inn = q(".sb-in"), at = null;
    function ad(k, t, h, k2) { L.push('<article class="sl sl-' + k + (k2 ? " " + k2 : "") + '"><div class="sl-in">' + (t ? "<h3>" + t + "</h3>" : "") + '<div class="sl-c">' + h + "</div></div></article>"); }
    // V96: no celular, cada quadro da cena vira um slide, para a letra continuar legível
    function um(ce) { return ce.querySelectorAll("svg.il").length < 2 ? "sl-ce sl-ce1" : "sl-ce"; }  // V96: cena única ocupa a altura do slide, com título e legenda ao lado
    function umPor(ce, t, lg) {
      var qd = ce.matches(".ar") && innerWidth <= 640 ? ce.querySelectorAll("svg") : []; if (qd.length < 2) return false;
      [].forEach.call(qd, function (x) { var um = ce.cloneNode(false); um.className = "il-g ar il-1 il-um"; um.appendChild(x.cloneNode(true)); ad("fig", t, um.outerHTML + lg, "sl-ce"); }); return true;
    }
    ad("capa", "", '<p class="sl-k">' + esc(o.area) + (o.ano && o.ano !== o.area ? " · " + esc(o.ano) : "") + "</p><h2>" + esc(o.t) + "</h2><p>" + (inn ? q(".sb-fr").innerHTML : (q(".intro") || { innerHTML: "" }).innerHTML) + "</p>" + ((document.querySelector(".aula-cab .mv") || {}).outerHTML || "").replace(/^(.+)$/, '<span class="sl-art">$1</span>'));
    if (inn) { ad("gan", "Para que serve", "<p>" + q(".sb-ga").innerHTML + "</p>"); ad("pal", "Palavras novas", "<dl>" + inn.querySelector("dl").innerHTML + "</dl>"); }
    [].slice.call(mat.children).forEach(function (el) {
      if (el.matches("h2[id]")) { at = el.innerHTML; el._sl = 0; return; }
      if (!at) return;
      if (el.matches(".sb")) {
        var v = el.querySelector(".sb-v"), ce = v && v.querySelector(".il-g"), s = el.querySelector(".sb-s").innerHTML;
        if (ce) { ad("sec", at, "<div><p>" + s + "</p></div>"); var lg = "<p>" + v.querySelector(".vz-l").innerHTML + "</p>"; if (!umPor(ce, at, lg)) ad("fig", at, ce.outerHTML + lg, um(ce)); }  // V95: a cena ganha um slide só dela
        else ad("sec", at, "<div><p>" + s + "</p></div>" + (v ? '<div class="sl-v">' + v.innerHTML + "</div>" : ""), v ? "tem-v" : "");
        ad("exr", "Exemplo rápido", '<p class="sl-k">' + at + "</p>" + ol([].map.call(el.querySelectorAll(".sb-ex li"), function (x) { return x.innerHTML; }), true, true));
      } else if (el.matches("figure.fig")) { var f = el.querySelector(".il-g") || el.querySelector("svg"), l = el.querySelector("figcaption"); if (f) { var lf = l ? "<p>" + l.innerHTML + "</p>" : ""; if (f.matches(".ar") && !umPor(f, at, lf)) ad("fig", at, f.outerHTML + lf, um(f)); else if (!f.matches(".ar")) ad("fig", at, lim(f).outerHTML + lf); } }
      else if (!inn && el.tagName === "P" && el.previousElementSibling && el.previousElementSibling.matches("h2[id]")) ad("sec", at, "<div><p>" + el.innerHTML + "</p></div>");
      else if (el.matches(".box")) at = null;
    });
    function partes(A, mx, n) { var R = [[]], t = 0; A.forEach(function (x) { var z = tam(x), u = R[R.length - 1]; if (u.length && (t + z > mx || u.length >= n)) { R.push(u = []); t = 0; } u.push(x); t += z; }); return R; }  // o que é longo vira mais de um slide
    function conta(k, t, p, r) {
      var A = Array.isArray(r) ? r : passos(r), tq = tam(p), tr = A.reduce(function (s, x) { return s + tam(x); }, 0), junto = tq + tr < 330 && A.length < 5, P = partes(A, 300, 4), n = 1;
      if (junto) return ad(k, t, '<p class="sl-q">' + p + "</p>" + ol(A, true));
      ad(k, t, '<p class="sl-q">' + p + '</p><p class="sl-t">Tente no papel antes de continuar.</p>');
      P.forEach(function (x, i) { ad(k, i ? "Continuando a conta" : "Passo a passo", '<ol class="sl-ol" style="counter-reset:s ' + (n - 1) + '">' + x.map(function (y) { return '<li class="fr">' + y + "</li>"; }).join("") + "</ol>"); n += x.length; });
    }
    var fx = qa(".box.fx li"); partes(fx.map(function (x) { return x.innerHTML; }), 1e9, 2).forEach(function (P) { if (P.length) ad("for", fx.length > 1 ? "Fórmulas para guardar" : "Fórmula para guardar", '<ul class="sl-fx">' + P.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"); });
    qa(".box.ex:not(.rf-ex)").slice(0, 2).forEach(function (x) { var p = x.querySelector("p"), r = x.querySelector("details p"), li = [].map.call(x.querySelectorAll(".rf-pz li"), function (y) { return y.innerHTML; }); if (p && (r || li.length)) conta("ex", "Vamos resolver juntos", p.innerHTML, li.length ? (r ? [r.innerHTML] : []).concat(li) : r.innerHTML); });
    var er = qa(".box.er li"); partes(er.slice(0, 3).map(function (x) { return x.innerHTML; }), 330, 3).forEach(function (P) { if (P.length) ad("err", "Cuidado com isto", '<ul class="sl-ul">' + P.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"); });
    var eq = qa(".exq"); [eq[0], eq[3]].filter(Boolean).forEach(function (x) { var p = x.querySelector("p"), r = x.querySelector("details p"); if (!p || !r) return; if (tam(p.innerHTML) + tam(r.innerHTML) < 340) ad("vez", "Agora é a sua vez", '<p class="sl-q">' + p.innerHTML + '</p><div class="fr sl-r"><b>Resposta</b><p>' + r.innerHTML + "</p></div>"); else { ad("vez", "Agora é a sua vez", '<p class="sl-q">' + p.innerHTML + '</p><p class="sl-t">Resolva no papel. A resposta está no próximo slide.</p>'); ad("vez", "Confira a sua resposta", '<div class="sl-r"><p>' + r.innerHTML + "</p></div>"); } });
    var re = qa(".sb-re li"); if (re.length) ad("res", "Guarde isto", '<ul class="sl-ul">' + re.map(function (x) { return "<li>" + x.innerHTML + "</li>"; }).join("") + "</ul>");
    return L;
  }
  function cabe(sl) { var a = sl.querySelector(".sl-in"), k = sl.querySelector(".sl-c"), z = 1; if (!a || !a.clientHeight) return; sl.classList.remove('larga', 'rola', 'curta'); sl.style.setProperty("--z", 1); var it = [].slice.call(sl.querySelectorAll('.sl-fx li,.sl-fx .fx-f,.sl-fx .katex-display,.vz-f,.sl-v')); it.concat([].slice.call(sl.querySelectorAll('.sl-q,.sl-ol li,.sl-ul li,.sl-r p'))).forEach(function (x) { var f = 1; x.style.setProperty('--f', 1); while (x.scrollWidth > x.clientWidth + 2 && f > .5) { f -= .06; x.style.setProperty('--f', f.toFixed(2)); } if (x.scrollWidth > x.clientWidth + 2) { sl.classList.add('larga'); if (sl.classList.contains('sl-for')) x.style.setProperty('--f', .82); } }); if (sl.classList.contains('tem-v') && k.scrollHeight > k.clientHeight + 2) sl.classList.add('curta'); while ((a.scrollHeight > a.clientHeight + 2 || k.scrollHeight > k.clientHeight + 2 || k.scrollWidth > k.clientWidth + 2 || a.scrollWidth > a.clientWidth + 2 || it.some(function (x) { return x.scrollWidth > x.clientWidth + 2; })) && z > .52) { z -= .04; sl.style.setProperty("--z", z.toFixed(2)); } sl.classList.toggle("rola", z <= .52); }
  function frs(x) { return [].slice.call(x.querySelectorAll(".fr")); }
  function pinta() {
    var c = S.c; S.L.forEach(function (x, i) { x.classList.toggle("on", i === S.i); x.setAttribute("aria-hidden", S.pg ? "false" : String(i !== S.i)); });
    c.querySelector(".sl-n").textContent = (S.i + 1) + " de " + S.L.length; c.querySelector(".sl-bar i").style.width = (100 * (S.i + 1) / S.L.length) + "%";
    var f = frs(S.L[S.i]).filter(function (x) { return !x.classList.contains("ve"); }).length, b = c.querySelector("[data-sl='1']"), vez = S.L[S.i].matches(".sl-vez"), fim = S.i === S.L.length - 1 && !f;
    b.innerHTML = "<span>" + (f ? (vez ? "Ver a resposta" : "Próximo passo") : fim ? "Rever do começo" : "Avançar") + "</span>" + I.p; c.querySelector("[data-sl='-1']").disabled = S.i === 0;
    if (!S.pg) cabe(S.L[S.i]);
  }
  function anda(d) {
    if (S.pg) return; var f = frs(S.L[S.i]).filter(function (x) { return !x.classList.contains("ve"); });
    if (d > 0 && f.length) { f[0].classList.add("ve"); pinta(); return; }
    if (d > 0 && S.i === S.L.length - 1) { S.L.forEach(function (x) { frs(x).forEach(function (y) { y.classList.remove("ve"); }); }); S.i = 0; return pinta(); }
    S.i = Math.max(0, Math.min(S.L.length - 1, S.i + d)); pinta();
  }
  function modo(pg) { S.pg = pg; S.c.classList.toggle("sl-pg", pg); S.c.querySelectorAll("[data-slm]").forEach(function (b) { var on = (b.getAttribute("data-slm") === "pg") === pg; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); pinta(); if (pg) { S.L.forEach(cabe); S.c.querySelector(".sl-palco").scrollTop = S.L[S.i].offsetTop - 12; } }
  function cheia() {
    var c = S.c, fe = document.fullscreenElement || document.webkitFullscreenElement;
    if (fe) return (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    if (c.classList.contains("cheia")) { c.classList.remove("cheia"); document.documentElement.classList.remove("sl-trava"); return pinta(); }
    var r = c.requestFullscreen || c.webkitRequestFullscreen, no = function () { c.classList.add("cheia"); document.documentElement.classList.add("sl-trava"); pinta(); };
    if (r) { try { var p = r.call(c); if (p && p.catch) p.catch(no); } catch (e) { no(); } } else no();
  }
  window.EN_SLIDES = {
    prepara: function (mat, o) {
      if (!mat || mat.querySelector(".sl-casa")) return; var L = monta(mat, o); if (L.length < 3) return;
      var c = document.createElement("div"); c.className = "sl-casa"; c.tabIndex = 0; c.setAttribute("aria-label", "Aula em slides");
      c.innerHTML = '<div class="sl-topo"><div class="sl-seg"><button type="button" class="on" data-slm="sl" aria-pressed="true">Slides</button><button type="button" data-slm="pg" aria-pressed="false">Páginas</button></div><span class="sl-n"></span><button type="button" class="sl-tela" data-slc aria-label="Tela cheia">' + I.c + '<span>Tela cheia</span></button></div><div class="sl-palco">' + L.join("") + '</div><div class="sl-bar"><i></i></div><div class="sl-pe"><button type="button" data-sl="-1">' + I.v + '<span>Voltar</span></button><button type="button" class="sl-av" data-sl="1"></button></div>';
      mat.appendChild(c); S = { c: c, i: 0, pg: false, L: [].slice.call(c.querySelectorAll(".sl")) };
      c.addEventListener("click", function (e) { var b = e.target.closest("[data-sl],[data-slm],[data-slc]"); if (!b) { if (e.target.closest(".sl.on") && !S.pg && !e.target.closest("a")) anda(1); return; } if (b.hasAttribute("data-sl")) anda(+b.getAttribute("data-sl")); else if (b.hasAttribute("data-slm")) modo(b.getAttribute("data-slm") === "pg"); else cheia(); });
      ["contextmenu", "copy", "cut", "dragstart", "selectstart"].forEach(function (ev) { c.addEventListener(ev, function (e) { e.preventDefault(); }); });
      var x0 = null, y0 = 0; c.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      c.addEventListener("touchend", function (e) { if (x0 == null || S.pg) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 45 && Math.abs(dx) > 1.6 * Math.abs(dy)) anda(dx < 0 ? 1 : -1); });
      ["fullscreenchange", "webkitfullscreenchange"].forEach(function (ev) { document.addEventListener(ev, function () { setTimeout(pinta, 60); }); });
      var refaz = function () { if (S && S.c.getClientRects().length) (S.pg ? S.L : [S.L[S.i]]).forEach(cabe); }; addEventListener("resize", refaz);
      if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", refaz);  // a fonte da matemática chega depois
      addEventListener("keydown", function (e) {
        if (!S || !S.c.getClientRects().length || S.pg || e.metaKey || e.ctrlKey || e.altKey || e.target.closest("input,textarea,select")) return;
        if (e.key === "Escape" && S.c.classList.contains("cheia")) { e.stopImmediatePropagation(); return cheia(); }
        var d = e.key === "ArrowRight" || e.key === "PageDown" ? 1 : e.key === "ArrowLeft" || e.key === "PageUp" ? -1 : 0; if (!d) return;
        e.preventDefault(); e.stopImmediatePropagation(); anda(d);
      }, true);
    },
    mostra: function (sec) { if (S && sec.contains(S.c)) { pinta(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(pinta); } }
  };
})();
