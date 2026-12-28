/* Astra Academy · Arcade (V46, 22/12/2026)
   Seis jogos originais de matemática e física, cada um com 10 fases, 1 a 3 estrelas por fase e uma fase-chefe a cada 5.
   Mecânicas escolhidas pelo que a pesquisa em jogos educativos aponta como mais eficaz: quebra-cabeça e simulação com
   andaime (fases que sobem aos poucos), sem cronômetro punitivo. Estrelas novas valem fótons (loja) e luz (ranking). */
(function () {
  "use strict";
  var ARC = {};
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function fr(n) { return (Math.round(n * 100) / 100).toString().replace(".", ","); }

  // ---------- progresso, desbloqueio e prêmios ----------
  var LSK = "pt_arc";
  function JG() { var g = window.PT_JG; return g && g.pronto && g.pronto() ? g : null; }
  function prog() {
    var a = {}, b = {}; try { a = JSON.parse(localStorage.getItem(LSK) || "{}"); } catch (e) {}
    var g = JG(); if (g) b = g.J().arc || {};
    [a, b].forEach(function (o) { Object.keys(o).forEach(function (k) { if (k === "_abre") { a._abre = a._abre || {}; for (var q in o._abre) a._abre[q] = 1; return; } a[k] = a[k] || {}; for (var f in o[k]) a[k][f] = Math.max(a[k][f] || 0, o[k][f]); }); });
    return a;
  }
  function salva(P) { try { localStorage.setItem(LSK, JSON.stringify(P)); } catch (e) {} var g = JG(); if (g) { var j = g.J(); j.arc = P; g.salva(j); } }
  function estrelasDe(P, id) { var o = P[id] || {}, s = 0; for (var f in o) s += o[f]; return s; }
  function total(P) { return JOGOS.reduce(function (s, j) { return s + estrelasDe(P, j.id); }, 0); }
  var ARC_LIVRE = true;  // V81 (28/12): todos os jogos abertos. false = volta a abrir por estrelas
  function aberto(P, j) { return ARC_LIVRE || !j.req || total(P) >= j.req || !!(P._abre && P._abre[j.id]); }
  function faseAberta(P, j, f) { return f === 0 || ((P[j.id] || {})[f - 1] || 0) > 0; }
  function chefe(f) { return f % 5 === 4; }
  function fotons() { var g = JG(); return g ? g.fotons() : 0; }
  function premia(j, f, est) {
    var P = prog(), o = P[j.id] = P[j.id] || {}, ant = o[f] || 0; if (est <= ant) return null;
    o[f] = est; salva(P);
    var nov = est - ant, fot = nov * (chefe(f) ? 20 : 10), g = JG();
    if (g) { var jj = g.J(); jj.gFot = (jj.gFot || 0) + fot; jj.arc = P; g.salva(jj); }
    try { if (window.PT_LUZ) window.PT_LUZ(nov * 5); } catch (e) {}
    return { nov: nov, fot: fot };
  }
  // ---------- V57 (23/12): desafio do dia, último jogo e volta ao Modo História ----------
  function hoje() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function ontem() { var d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function diaJ() { var o = {}; try { o = JSON.parse(localStorage.getItem("pt_arc_dia") || "{}"); } catch (e) {} var g = JG(); if (g) { var a = g.J().arcDia; if (a && (!o.d || a.d > o.d || (a.d === o.d && a.ok && !o.ok))) o = a; } return o; }
  function desafio(P) {
    var h = hoje(), n = 0; for (var i = 0; i < h.length; i++) n = (n * 31 + h.charCodeAt(i)) % 100003;
    var ab = JOGOS.filter(function (j) { return aberto(P, j); }), j = ab[n % ab.length], fs = []; for (var f = 0; f < 10; f++) if (faseAberta(P, j, f)) fs.push(f);
    var d = diaJ(), seq = d.d === h ? d.seq || 1 : d.d === ontem() && d.ok ? (d.seq || 0) + 1 : 1;
    return { j: j, f: fs[Math.floor(n / 7) % fs.length], ok: d.d === h && !!d.ok, seq: seq, fot: Math.min(60, 20 + seq * 10), luz: 10 };
  }
  function premiaDia(j, f) {
    var P = prog(), d = desafio(P); if (d.ok || d.j.id !== j.id || d.f !== f) return null;
    var o = { d: hoje(), ok: 1, seq: d.seq }; try { localStorage.setItem("pt_arc_dia", JSON.stringify(o)); } catch (e) {}
    var g = JG(); if (g) { var jj = g.J(); jj.gFot = (jj.gFot || 0) + d.fot; jj.arcDia = o; g.salva(jj); }
    try { if (window.PT_LUZ) window.PT_LUZ(d.luz); } catch (e) {}
    return d;
  }
  function ultimo(P) { try { var u = JSON.parse(localStorage.getItem("pt_arc_ult") || "null"), j = u && JOGOS.filter(function (x) { return x.id === u.id; })[0]; if (!j || !aberto(P, j)) return null; var o = P[j.id] || {}, f = 0; while (f < 9 && (o[f] || 0) > 0) f++; return { j: j, f: f, fim: (o[9] || 0) > 0 }; } catch (e) { return null; } }
  function volta() { try { var v = JSON.parse(sessionStorage.getItem("pt_volta") || "null"); return v && v.url ? v : null; } catch (e) { return null; } }
  window.PT_ARCADE_DIA = function () { try { var d = desafio(prog()); return { id: d.j.id, n: d.j.n, tema: d.j.tema, f: d.f, ok: d.ok, seq: d.seq, fot: d.fot, luz: d.luz }; } catch (e) { return null; } };
  function compra(j) {
    var g = JG(); if (!g) return false; if (g.fotons() < j.custo) return false;
    var jj = g.J(); jj.gasto = (jj.gasto || 0) + j.custo; var P = prog(); P._abre = P._abre || {}; P._abre[j.id] = 1; jj.arc = P; g.salva(jj); salva(P); return true;
  }

  // ---------- 1. Balança (álgebra: o mesmo nos dois lados) ----------
  var BAL = [[1, 3, 0, 7], [1, -4, 0, 5], [2, 0, 0, 12], [3, 1, 0, 10], [2, 5, 1, 9], [4, -3, 2, 7], [5, 2, 3, -6], [-2, 8, 0, 2], [6, -4, 2, 12], [3, 7, -1, -5]];
  function lin(a, b) {
    var s = a === 0 ? "" : (a === 1 ? "x" : a === -1 ? "−x" : String(a).replace("-", "−") + "x");
    if (b !== 0 || !s) s += (s ? (b < 0 ? " − " : " + ") + Math.abs(b) : String(b).replace("-", "−"));
    return s;
  }
  function pratos(a, b) {
    var h = "", t = function (n, cls, rot) { var m = Math.min(Math.abs(n), 12); for (var i = 0; i < m; i++) h += '<i class="' + cls + (n < 0 ? " neg" : "") + '">' + rot + "</i>"; if (Math.abs(n) > 12) h += '<em>×' + Math.abs(n) + "</em>"; };
    t(a, "bx", (a < 0 ? "−" : "") + "x"); t(b, "b1", b < 0 ? "−1" : "1"); return h || '<i class="b0">0</i>';
  }
  ARC.balanca = function (box, f, fim) {
    var q = BAL[f], s = { a1: q[0], b1: q[1], a2: q[2], b2: q[3] }, hist = [], mov = 0;
    var opt = (q[2] ? 1 : 0) + (q[1] ? 1 : 0) + ((q[0] - q[2]) !== 1 ? 1 : 0);
    box.innerHTML = '<div class="ab"><p class="ab-eq" aria-live="polite"></p><div class="ab-bal"><div class="ab-p"><div class="ab-t" data-l></div></div><span class="ab-fu"></span><div class="ab-p"><div class="ab-t" data-r></div></div></div>'
      + '<div class="ab-ops"><span>Faça nos dois lados:</span><select class="ab-op"><option value="+">somar</option><option value="-" selected>subtrair</option><option value="*">multiplicar por</option><option value="/">dividir por</option></select>'
      + '<input class="ab-v" value="1" inputmode="text" aria-label="valor (número ou x)"><button class="ab-ok">Aplicar</button><button class="ab-un" title="Desfazer">Desfazer</button></div>'
      + '<p class="ab-msg">Deixe o <b>x</b> sozinho de um lado. Para somar ou subtrair, o valor pode ser um número ou <b>x</b>. Meta: ' + opt + " " + (opt === 1 ? "passo" : "passos") + ".</p></div>";
    var msg = box.querySelector(".ab-msg");
    function desenha() {
      box.querySelector(".ab-eq").textContent = lin(s.a1, s.b1) + " = " + lin(s.a2, s.b2);
      box.querySelector("[data-l]").innerHTML = pratos(s.a1, s.b1); box.querySelector("[data-r]").innerHTML = pratos(s.a2, s.b2);
      var x = (s.a1 === 1 && s.b1 === 0 && s.a2 === 0) ? s.b2 : (s.a2 === 1 && s.b2 === 0 && s.a1 === 0) ? s.b1 : null;
      if (x !== null) { msg.innerHTML = "<b>x = " + String(x).replace("-", "−") + "</b> em " + mov + " " + (mov === 1 ? "passo" : "passos") + "."; fim(mov <= opt ? 3 : mov <= opt + 2 ? 2 : 1, "x = " + x); }
    }
    box.querySelector(".ab-ok").onclick = function () {
      var op = box.querySelector(".ab-op").value, v = box.querySelector(".ab-v").value.trim().replace(",", ".").replace("−", "-"), ehx = /^-?x$/i.test(v), n = ehx ? (v.charAt(0) === "-" ? -1 : 1) : parseFloat(v);
      if (!ehx && (isNaN(n) || Math.round(n) !== n)) { msg.textContent = "Use um número inteiro ou x."; return; }
      var t = { a1: s.a1, b1: s.b1, a2: s.a2, b2: s.b2 };
      if (op === "+" || op === "-") { var sg = op === "+" ? 1 : -1; if (ehx) { t.a1 += sg * n; t.a2 += sg * n; } else { t.b1 += sg * n; t.b2 += sg * n; } }
      else { if (ehx) { msg.textContent = "Multiplicar ou dividir por x muda o problema. Use um número."; return; } if (n === 0) { msg.textContent = op === "/" ? "Dividir por zero não existe." : "Multiplicar por zero apaga a equação inteira."; return; }
        if (op === "*") { t.a1 *= n; t.b1 *= n; t.a2 *= n; t.b2 *= n; } else { if ([t.a1, t.b1, t.a2, t.b2].some(function (z) { return z % n !== 0; })) { msg.textContent = "Dividir por " + n + " deixaria frações. Tente outro passo antes."; return; } t.a1 /= n; t.b1 /= n; t.a2 /= n; t.b2 /= n; } }
      hist.push(s); s = t; mov++; msg.textContent = "Passo " + mov + ". A balança continua em equilíbrio."; box.querySelector(".ab-bal").classList.remove("pul"); void box.offsetWidth; box.querySelector(".ab-bal").classList.add("pul"); desenha();
    };
    box.querySelector(".ab-un").onclick = function () { if (hist.length) { s = hist.pop(); mov++; msg.textContent = "Desfeito (conta como passo)."; desenha(); } };
    desenha();
  };

  // ---------- 2. Alvo (operações com números dados) ----------
  var ALV = [[[1, 2, 3, 4], 10], [[2, 3, 4, 5], 9], [[1, 2, 6, 8], 24], [[3, 5, 6, 7], 20], [[2, 4, 5, 10], 100], [[1, 3, 4, 6], 24], [[2, 3, 7, 9], 50], [[4, 6, 8, 9], 72], [[3, 3, 7, 8], 48], [[1, 5, 5, 9], 99]];
  function melhor(ns, alvo) {  // maior quantidade de números que dá para usar e chegar no alvo (só inteiros)
    var best = 0;
    (function r(L) {
      L.forEach(function (x) { if (x.v === alvo && x.u > best) best = x.u; });
      if (L.length < 2 || best === ns.length) return;
      for (var i = 0; i < L.length; i++) for (var j = 0; j < L.length; j++) if (i !== j) {
        var a = L[i], b = L[j], rest = L.filter(function (_, k) { return k !== i && k !== j; }), u = a.u + b.u, rs = [a.v + b.v, a.v - b.v, a.v * b.v];
        if (b.v !== 0 && a.v % b.v === 0) rs.push(a.v / b.v);
        rs.forEach(function (v) { r(rest.concat([{ v: v, u: u }])); });
      }
    })(ns.map(function (v) { return { v: v, u: 1 }; }));
    return best;
  }
  ARC.alvo = function (box, f, fim) {
    var q = ALV[f], max = melhor(q[0], q[1]), L, sel = null, op = null, hist = [], done = false;
    function zera() { L = q[0].map(function (v, i) { return { v: v, u: 1, id: i }; }); sel = op = null; hist = []; desenha(); }
    box.innerHTML = '<div class="aa"><p class="aa-alvo"><small>Alvo</small><b>' + q[1] + '</b></p><div class="aa-ns"></div><div class="aa-ops">' + ["+", "−", "×", "÷"].map(function (o) { return '<button data-o="' + o + '">' + o + "</button>"; }).join("") + '</div><div class="aa-bt"><button data-un>Desfazer</button><button data-zr>Recomeçar</button></div><p class="aa-msg">Toque num número, numa operação e em outro número. Usar ' + (max === 4 ? "os quatro números" : max + " números") + " vale 3 estrelas.</p></div>";
    var msg = box.querySelector(".aa-msg");
    function desenha() {
      box.querySelector(".aa-ns").innerHTML = L.map(function (x, i) { return '<button class="aa-n' + (sel === i ? " on" : "") + (x.v === q[1] ? " hit" : "") + (x.u > 1 ? " comp" : "") + '" data-i="' + i + '">' + String(x.v).replace("-", "−") + "</button>"; }).join("");
      box.querySelectorAll(".aa-ops button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-o") === op); });
      var hit = L.filter(function (x) { return x.v === q[1]; }).sort(function (a, b) { return b.u - a.u; })[0];
      if (hit && !done) { var u = hit.u, e = u >= max ? 3 : u >= max - 1 ? 2 : 1; msg.innerHTML = "<b>Chegou em " + q[1] + "</b> usando " + u + " " + (u === 1 ? "número" : "números") + "." + (e < 3 ? " Dá para usar " + max + ": tente de novo para 3 estrelas." : ""); fim(e, q[1] + " com " + u + " números"); if (e === 3) done = true; }
    }
    box.querySelector(".aa-ns").onclick = function (ev) {
      var b = ev.target.closest("[data-i]"); if (!b) return; var i = +b.getAttribute("data-i");
      if (sel === null || op === null) { sel = sel === i ? null : i; desenha(); return; }
      if (i === sel) { sel = null; op = null; desenha(); return; }
      var a = L[sel], c = L[i], v;
      if (op === "+") v = a.v + c.v; else if (op === "−") v = a.v - c.v; else if (op === "×") v = a.v * c.v; else { if (c.v === 0 || a.v % c.v) { msg.textContent = "Essa divisão não dá inteiro. Escolha outra."; return; } v = a.v / c.v; }
      hist.push(L); L = L.filter(function (_, k) { return k !== sel && k !== i; }).concat([{ v: v, u: a.u + c.u }]); sel = null; op = null;
      msg.textContent = String(a.v) + " " + (ev.op || "") + " → " + v; msg.textContent = "Novo número: " + String(v).replace("-", "−"); desenha();
    };
    box.querySelector(".aa-ops").onclick = function (ev) { var b = ev.target.closest("[data-o]"); if (b && sel !== null) { op = b.getAttribute("data-o"); desenha(); } else if (b) msg.textContent = "Primeiro escolha um número."; };
    box.querySelector("[data-un]").onclick = function () { if (hist.length) { L = hist.pop(); sel = op = null; desenha(); } };
    box.querySelector("[data-zr]").onclick = function () { done = false; zera(); };
    zera();
  };

  // ---------- 3. Equação secreta (8 casas, 6 tentativas) ----------
  var EQS = ["12+35=47", "64-28=36", "9*7+1=64", "6+8*7=62", "7*8-6=50", "3*4*5=60", "56/8+2=9", "9*6/2=27", "45-9*4=9", "72/8-3=6"];
  function avalia(s) {
    if (!/^[0-9+\-*/=]{8}$/.test(s)) return null; var p = s.split("="); if (p.length !== 2 || !/^\d+$/.test(p[1])) return null;
    var tk = p[0].match(/\d+|[+\-*/]/g); if (!tk || tk.join("") !== p[0] || !/^\d/.test(p[0]) || !/\d$/.test(p[0])) return null;
    for (var i = 0; i < tk.length; i++) if ((i % 2 === 0) !== /^\d+$/.test(tk[i])) return null;
    var t = [+tk[0]], o = [];
    for (i = 1; i < tk.length; i += 2) { var n = +tk[i + 1], op = tk[i];
      if (op === "*") t.push(t.pop() * n); else if (op === "/") { var a = t.pop(); if (n === 0 || a % n) return null; t.push(a / n); } else { o.push(op); t.push(n); } }
    var v = t[0]; o.forEach(function (op, k) { v = op === "+" ? v + t[k + 1] : v - t[k + 1]; });
    return v === +p[1] ? v : false;
  }
  ARC.equacao = function (box, f, fim) {
    var alvo = EQS[f], tent = [], cur = "", acab = false, cores = {};
    box.innerHTML = '<div class="ae"><div class="ae-g"></div><p class="ae-msg">Descubra a conta secreta em até 6 tentativas. Cada palpite precisa ser uma conta verdadeira com 8 casas (ex.: 10+20=30). Verde: lugar certo. Amarelo: existe, em outro lugar. Cinza: não tem.</p><div class="ae-k"></div></div>';
    var msg = box.querySelector(".ae-msg");
    function cor(g) {
      var r = Array(8).fill("n"), sobra = {};
      for (var i = 0; i < 8; i++) if (g[i] === alvo[i]) r[i] = "v"; else sobra[alvo[i]] = (sobra[alvo[i]] || 0) + 1;
      for (i = 0; i < 8; i++) if (r[i] !== "v" && sobra[g[i]]) { r[i] = "a"; sobra[g[i]]--; }
      return r;
    }
    function desenha() {
      var h = ""; for (var l = 0; l < 6; l++) { var g = tent[l], rr = g ? cor(g) : null, s = g || (l === tent.length ? cur : "");
        h += '<div class="ae-l' + (l === tent.length && !acab ? " at" : "") + '">'; for (var i = 0; i < 8; i++) h += '<span class="' + (rr ? rr[i] : "") + '">' + (s[i] || "").replace("*", "×").replace("/", "÷").replace("-", "−") + "</span>"; h += "</div>"; }
      box.querySelector(".ae-g").innerHTML = h;
      box.querySelector(".ae-k").innerHTML = ["1234567890", "+-*/="].map(function (r) { return '<div>' + r.split("").map(function (c) { return '<button data-k="' + c + '" class="' + (cores[c] || "") + '">' + c.replace("*", "×").replace("/", "÷").replace("-", "−") + "</button>"; }).join("") + (r === "+-*/=" ? '<button data-k="del" class="lg">Apagar</button><button data-k="ok" class="lg ok">Testar</button>' : "") + "</div>"; }).join("");
    }
    function tecla(k) {
      if (acab) return;
      if (k === "del") cur = cur.slice(0, -1);
      else if (k === "ok") {
        if (cur.length < 8) { msg.textContent = "Faltam casas: são 8."; return; }
        var v = avalia(cur); if (v === null) { msg.textContent = "Isso não é uma conta válida (sem divisão quebrada, um sinal de igual, resultado inteiro)."; return; } if (v === false) { msg.textContent = "A conta não fecha: o lado esquerdo não dá o resultado."; return; }
        tent.push(cur); var rr = cor(cur); cur.split("").forEach(function (c, i) { var o = { v: 3, a: 2, n: 1 }, at = { v: 3, a: 2, n: 1 }[cores[c]] || 0; if (o[rr[i]] > at) cores[c] = rr[i]; });
        cur = "";
        if (tent[tent.length - 1] === alvo) { acab = true; var n = tent.length; msg.innerHTML = "<b>Achou em " + n + " " + (n === 1 ? "tentativa" : "tentativas") + ".</b>"; desenha(); fim(n <= 3 ? 3 : n <= 5 ? 2 : 1, alvo); return; }
        if (tent.length === 6) { acab = true; msg.innerHTML = "Era <b>" + alvo.replace("*", "×").replace("/", "÷") + "</b>. Tente a fase de novo."; desenha(); fim(0); return; }
        msg.textContent = "Tentativa " + tent.length + " de 6.";
      } else if (cur.length < 8) cur += k;
      desenha();
    }
    box.querySelector(".ae-k").onclick = function (e) { var b = e.target.closest("[data-k]"); if (b) tecla(b.getAttribute("data-k")); };
    ARC._tecla = function (e) { var k = e.key; if (e.metaKey || e.ctrlKey || /input|select|textarea/i.test((e.target || {}).tagName)) return; if (/^[0-9+\-*/=]$/.test(k)) tecla(k); else if (k === "x" || k === "X") tecla("*"); else if (k === "Backspace") tecla("del"); else if (k === "Enter") tecla("ok"); else return; e.preventDefault(); };
    desenha();
  };

  // ---------- 4. Canhão (lançamento oblíquo, com a gravidade de cada mundo) ----------
  var CAN = [
    { d: 20, w: 4, ht: 0, g: 9.8, m: "Terra" }, { d: 35, w: 3.5, ht: 0, g: 9.8, m: "Terra" }, { d: 25, w: 3, ht: 6, g: 9.8, m: "Terra" },
    { d: 30, w: 3, ht: 0, g: 9.8, m: "Terra", pw: 15, ph: 10 }, { d: 40, w: 2.5, ht: 4, g: 9.8, m: "Terra", pw: 20, ph: 14 },
    { d: 60, w: 4, ht: 0, g: 1.62, m: "Lua" }, { d: 30, w: 3, ht: 0, g: 9.8, m: "Terra", h0: 15 }, { d: 70, w: 4, ht: 0, g: 3.71, m: "Marte", pw: 35, ph: 25 },
    { d: 45, w: 2.5, ht: 10, g: 9.8, m: "Terra", pw: 25, ph: 18 }, { d: 25, w: 2.5, ht: 0, g: 24.8, m: "Júpiter", pw: 12, ph: 6 }];
  function voo(L, ang, v, cb) {  // integra a trajetória; devolve os pontos e o resultado
    var th = ang * Math.PI / 180, vx = v * Math.cos(th), vy = v * Math.sin(th), x = 0, y = L.h0 || 0, dt = 0.004, pts = [[x, y]], res = "chao", xa = L.d - L.w / 2, xb = L.d + L.w / 2;
    for (var t = 0; t < 60; t += dt) {
      var px = x, py = y; x += vx * dt; vy -= L.g * dt; y += vy * dt; pts.push([x, y]);
      if (L.pw && px < L.pw && x >= L.pw && y < L.ph) { res = "muro"; break; }
      if (x >= xa && x <= xb && y <= L.ht) { res = py > L.ht ? "alvo" : "lado"; if (res === "alvo") pts[pts.length - 1][1] = L.ht; break; }
      if (L.ht > 0 && px < xa && x >= xa && y < L.ht) { res = "lado"; break; }
      if (y <= 0) { pts[pts.length - 1][1] = 0; break; }
    }
    return { pts: pts, res: res, x: x, ymax: Math.max.apply(null, pts.map(function (p) { return p[1]; })) };
  }
  ARC.canhao = function (box, f, fim) {
    var L = CAN[f], tiros = 0, rastros = [], anim = null, venceu = false;
    var W = Math.max(L.d + 12, 30), H = W * 0.48;
    box.innerHTML = '<div class="ac"><div class="ac-tela"><canvas></canvas><span class="ac-mundo">' + L.m + " · g = " + fr(L.g) + ' m/s²</span><span class="ac-info" aria-live="polite"></span></div>'
      + '<div class="ac-ct"><label>Ângulo <b data-va>45°</b><input type="range" min="5" max="85" step="1" value="45" data-a></label><label>Velocidade <b data-vv>15 m/s</b><input type="range" min="5" max="40" step="0.5" value="15" data-v></label><button class="ac-go">Lançar</button></div>'
      + '<p class="ac-msg">Acerte o alvo a ' + L.d + " m" + (L.ht ? ", em cima da plataforma de " + L.ht + " m" : "") + (L.pw ? ", passando por cima do muro" : "") + (L.h0 ? ", lançando de um penhasco de " + L.h0 + " m" : "") + ". Acertar no 1º lançamento vale 3 estrelas.</p></div>";
    var cv = box.querySelector("canvas"), cx = cv.getContext("2d"), info = box.querySelector(".ac-info"), msg = box.querySelector(".ac-msg");
    var ia = box.querySelector("[data-a]"), iv = box.querySelector("[data-v]");
    function tam() { var r = cv.getBoundingClientRect(), dp = window.devicePixelRatio || 1; cv.width = Math.max(300, r.width) * dp; cv.height = Math.max(300, r.width) * 0.48 * dp; cx.setTransform(dp, 0, 0, dp, 0, 0); }
    function X(x) { return 24 + x / W * (cv.width / (window.devicePixelRatio || 1) - 48); }
    function Y(y) { var h = cv.height / (window.devicePixelRatio || 1); return h - 22 - y / H * (h - 44); }
    function cena(pts) {
      var w = cv.width, h = cv.height; cx.clearRect(0, 0, w, h);
      var cs = getComputedStyle(box), tx = cs.getPropertyValue("--ac-tx") || "#14121A";
      cx.strokeStyle = "rgba(127,120,150,.25)"; cx.lineWidth = 1; cx.font = "11px Space Grotesk, sans-serif"; cx.fillStyle = "rgba(127,120,150,.9)";
      for (var m = 0; m <= W; m += (W > 60 ? 10 : 5)) { cx.beginPath(); cx.moveTo(X(m), Y(0)); cx.lineTo(X(m), Y(0) + 5); cx.stroke(); cx.fillText(m + " m", X(m) - 8, Y(0) + 17); }
      cx.strokeStyle = "rgba(127,120,150,.6)"; cx.beginPath(); cx.moveTo(X(0) - 20, Y(0)); cx.lineTo(X(W), Y(0)); cx.stroke();
      if (L.h0) { cx.fillStyle = "rgba(127,120,150,.35)"; cx.fillRect(X(0) - 24, Y(L.h0), X(0) - (X(0) - 24) + 6, Y(0) - Y(L.h0)); }
      if (L.pw) { cx.fillStyle = "rgba(90,84,104,.75)"; cx.fillRect(X(L.pw) - 4, Y(L.ph), 8, Y(0) - Y(L.ph)); }
      var xa = X(L.d - L.w / 2), xb = X(L.d + L.w / 2);
      if (L.ht) { cx.fillStyle = "rgba(135,98,243,.22)"; cx.fillRect(xa, Y(L.ht), xb - xa, Y(0) - Y(L.ht)); }
      cx.fillStyle = venceu ? "#2bb673" : "#8762F3"; cx.fillRect(xa, Y(L.ht) - 4, xb - xa, 5);
      cx.beginPath(); cx.arc((xa + xb) / 2, Y(L.ht) - 16, 7, 0, 7); cx.strokeStyle = venceu ? "#2bb673" : "#8762F3"; cx.lineWidth = 2; cx.stroke(); cx.beginPath(); cx.arc((xa + xb) / 2, Y(L.ht) - 16, 2.5, 0, 7); cx.fill();
      rastros.forEach(function (r) { cx.strokeStyle = "rgba(135,98,243,.25)"; cx.setLineDash([3, 4]); cx.lineWidth = 1.5; cx.beginPath(); r.forEach(function (p, i) { if (i % 6 === 0) cx[i ? "lineTo" : "moveTo"](X(p[0]), Y(p[1])); }); cx.stroke(); cx.setLineDash([]); });
      var th = ia.value * Math.PI / 180, y0 = L.h0 || 0;
      cx.strokeStyle = tx.trim() || "#14121A"; cx.lineWidth = 6; cx.lineCap = "round"; cx.beginPath(); cx.moveTo(X(0), Y(y0)); cx.lineTo(X(0) + Math.cos(th) * 26, Y(y0) - Math.sin(th) * 26); cx.stroke();
      cx.fillStyle = tx.trim() || "#14121A"; cx.beginPath(); cx.arc(X(0), Y(y0), 8, 0, 7); cx.fill();
      if (pts) { cx.strokeStyle = "#8762F3"; cx.lineWidth = 2.5; cx.beginPath(); pts.forEach(function (p, i) { if (i % 3 === 0 || i === pts.length - 1) cx[i ? "lineTo" : "moveTo"](X(p[0]), Y(p[1])); }); cx.stroke();
        var u = pts[pts.length - 1]; cx.fillStyle = "#C9B5FF"; cx.beginPath(); cx.arc(X(u[0]), Y(u[1]), 5, 0, 7); cx.fill(); }
    }
    function rot() { box.querySelector("[data-va]").textContent = ia.value + "°"; box.querySelector("[data-vv]").textContent = fr(+iv.value) + " m/s"; if (!anim) cena(); }
    ia.oninput = iv.oninput = rot;
    box.querySelector(".ac-go").onclick = function () {
      if (anim) return; tiros++; var r = voo(L, +ia.value, +iv.value), k = 0, t0 = performance.now(), dur = Math.min(2200, 500 + r.pts.length * 1.6);
      (function an() { k = Math.max(2, Math.min(r.pts.length, Math.round(r.pts.length * (performance.now() - t0) / dur))); cena(r.pts.slice(0, k)); if (k < r.pts.length) anim = requestAnimationFrame(an); else { anim = null; rastros.push(r.pts); if (rastros.length > 4) rastros.shift(); fim2(r); } })();
    };
    function fim2(r) {
      info.textContent = "Altura máxima " + fr(r.ymax) + " m · parou em " + fr(r.x) + " m";
      if (r.res === "alvo") { venceu = true; cena(r.pts); msg.innerHTML = "<b>Acertou no " + tiros + "º lançamento.</b> Alcance na horizontal sem obstáculos: R = v²·sen(2θ)/g."; fim(tiros === 1 ? 3 : tiros <= 3 ? 2 : 1, tiros + " lançamentos"); return; }
      var dif = r.x - L.d; msg.textContent = r.res === "muro" ? "Bateu no muro. Precisa subir mais: aumente o ângulo ou a velocidade." : r.res === "lado" ? "Bateu na lateral da plataforma: chegou baixo demais." : (dif < 0 ? "Caiu " + fr(-dif) + " m antes do alvo." : "Passou " + fr(dif) + " m do alvo.");
    }
    tam(); rot(); ARC._resize = function () { tam(); cena(); };
  };

  // ---------- 5. Raio (óptica: espelhos planos a 45°) ----------
  // > < ^ v fonte · o alvo · # parede · / e \ espelhos fixos · . livre (o aluno põe espelhos)
  var RAI = [
    { m: ["........", ">.....#.", "......#.", "......o.", "........"], n: 2, min: 2 },
    { m: ["...o....", "........", ">....#..", "........", "........"], n: 1, min: 1 },
    { m: ["o.......", "........", "..####..", "........", ">......."], n: 3, min: 2 },
    { m: ["........", ".o..#...", "....#...", ">...#...", "........", "........"], n: 3, min: 1 },
    { m: ["v.......", "........", "...#....", "...#..o.", "........", "o......."], n: 4, min: 3 },
    { m: ["...#....", ".>.#..o.", "...#....", "........", "........"], n: 4, min: 3 },
    { m: ["........", "o..#....", "...#.\\..", ">..#....", "........", "........"], n: 3, min: 2 },
    { m: ["#.o.....", "........", "....#...", "^...#..o", "........"], n: 4, min: 4 },
    { m: ["..o.#...", "....#...", "........", "##.###.#", "........", ">.....o."], n: 4, min: 3 },
    { m: [".......v", "o.#.....", "..#..#..", "..#..#.o", ".....#..", "o......."], n: 5, min: 4 }];
  var DIRS = { ">": [1, 0], "<": [-1, 0], "^": [0, -1], "v": [0, 1] };
  function traca(M) {
    var h = M.length, w = M[0].length, x, y, d, cam = [], vis = {}, acesos = {};
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) if (DIRS[M[j][i]]) { x = i; y = j; d = DIRS[M[j][i]]; }
    while (true) {
      x += d[0]; y += d[1]; if (x < 0 || y < 0 || x >= w || y >= h) break; var c = M[y][x], k = x + "," + y + "," + d; if (vis[k]) break; vis[k] = 1;
      cam.push([x, y, d[0], d[1]]); if (c === "#" || DIRS[c]) break; if (c === "o") acesos[x + "," + y] = 1;
      if (c === "/" || c === "F") d = [-d[1], -d[0]]; else if (c === "\\" || c === "G") d = [d[1], d[0]];
    }
    return { cam: cam, acesos: acesos };
  }
  function nAlvos(M) { return M.join("").split("o").length - 1; }
  ARC.raio = function (box, f, fim) {
    var Lv = RAI[f], M = Lv.m.map(function (r) { return r.split(""); }), ok = false;
    box.innerHTML = '<div class="ar"><div class="ar-g" style="--c:' + M[0].length + '"></div><p class="ar-msg"></p><div class="ar-bt"><button data-zr>Tirar todos os espelhos</button></div></div>';
    var msg = box.querySelector(".ar-msg"), g = box.querySelector(".ar-g");
    function usados() { var n = 0; M.forEach(function (r) { r.forEach(function (c) { if (c === "F" || c === "G") n++; }); }); return n; }
    function desenha() {
      var t = traca(M), na = nAlvos(Lv.m), la = Object.keys(t.acesos).length, on = {};
      t.cam.forEach(function (p) { var k = p[0] + "," + p[1]; on[k] = (on[k] || "") + (p[2] ? "h" : "v"); });
      var h = ""; M.forEach(function (r, y) { r.forEach(function (c, x) { var k = x + "," + y, cls = c === "#" ? "pa" : DIRS[c] ? "fo fo-" + ({ ">": "d", "<": "e", "^": "c", "v": "b" })[c] : c === "o" ? "al" + (t.acesos[k] ? " on" : "") : c === "/" || c === "\\" ? "fx" : c === "F" || c === "G" ? "es" : "li";
        h += '<button class="ar-c ' + cls + (on[k] ? " lz lz-" + (on[k].indexOf("h") >= 0 ? "h" : "") + (on[k].indexOf("v") >= 0 ? "v" : "") : "") + '" data-x="' + x + '" data-y="' + y + '"' + (cls === "li" || cls === "es" ? "" : " disabled") + ">" + (c === "/" || c === "F" ? '<i class="m1"></i>' : c === "\\" || c === "G" ? '<i class="m2"></i>' : "") + "</button>"; }); });
      g.innerHTML = h;
      var u = usados(); msg.innerHTML = "Espelhos: <b>" + u + " de " + Lv.n + "</b> · alvos acesos: <b>" + la + " de " + na + "</b>. Toque numa casa livre para pôr um espelho e toque de novo para girar ou tirar.";
      if (la === na && !ok) { ok = true; msg.innerHTML = "<b>Todos os alvos acesos com " + u + " " + (u === 1 ? "espelho" : "espelhos") + ".</b> O ângulo de incidência é igual ao de reflexão."; fim(u <= Lv.min ? 3 : u <= Lv.min + 1 ? 2 : 1, u + " espelhos"); }
      else if (la < na) ok = false;
    }
    g.onclick = function (e) {
      var b = e.target.closest("[data-x]"); if (!b || b.disabled) return; var x = +b.getAttribute("data-x"), y = +b.getAttribute("data-y"), c = M[y][x];
      if (c === ".") { if (usados() >= Lv.n) { msg.textContent = "Você já usou os " + Lv.n + " espelhos. Tire ou gire um deles."; return; } M[y][x] = "F"; } else if (c === "F") M[y][x] = "G"; else M[y][x] = ".";
      desenha();
    };
    box.querySelector("[data-zr]").onclick = function () { M = Lv.m.map(function (r) { return r.split(""); }); ok = false; desenha(); };
    desenha();
  };

  // ---------- 6. Gráfico (cinemática: posição × tempo) ----------
  var GRA = [{ x0: 2, v0: 1, a: [0, 0, 0] }, { x0: 0, v: [2, 0, 1] }, { x0: 8, v: [-1, -1.5, 0] }, { x0: 1, v: [1.5, -0.5, 2] }, { x0: 6, v: [-2, 1.5, -0.5] },
    { x0: 0, v0: 0, a: [1, 0, 0] }, { x0: 0, v0: 2, a: [0, -1, 0] }, { x0: 10, v0: 0, a: [-1, 0, 1] }, { x0: 5, v0: -1, a: [1, -1, 0] }, { x0: 2, v0: 0, a: [1.5, -1.5, 0.5] }];
  function curva(p) {  // posição a cada 0,05 s, 3 trechos de 2 s
    var out = [], x = p.x0, v = p.v ? p.v[0] : p.v0;
    for (var s = 0; s < 3; s++) { var a = p.v ? 0 : p.a[s]; if (p.v) v = p.v[s];
      for (var k = 0; k < 40; k++) { out.push(x + v * k * 0.05 + a * Math.pow(k * 0.05, 2) / 2); } x = x + v * 2 + a * 2; v = v + a * 2; }
    out.push(x); return out;
  }
  ARC.grafico = function (box, f, fim) {
    var T = GRA[f], acel = !T.v && !!T.a && f >= 5, alvo = curva(T), meu = null;
    var P = acel ? { x0: 5, v0: 0, a: [0, 0, 0] } : { x0: 5, v: [0, 0, 0] };
    var sl = '<label>Posição inicial <b data-o="x0"></b><input type="range" min="0" max="10" step="1" data-k="x0"></label>'
      + (acel ? '<label>Velocidade inicial <b data-o="v0"></b><input type="range" min="-3" max="3" step="0.5" data-k="v0"></label>' : "")
      + [0, 1, 2].map(function (i) { return '<label>' + (acel ? "Aceleração" : "Velocidade") + " de " + (2 * i) + " a " + (2 * i + 2) + ' s <b data-o="' + i + '"></b><input type="range" min="' + (acel ? -2 : -3) + '" max="' + (acel ? 2 : 3) + '" step="0.5" data-k="' + i + '"></label>'; }).join("");
    box.innerHTML = '<div class="ag"><svg class="ag-svg" viewBox="0 0 640 300" role="img" aria-label="Gráfico posição por tempo"></svg><div class="ag-pista"><i></i><b></b></div><div class="ag-sl">' + sl + '</div><button class="ag-go">Rodar o carrinho</button>'
      + '<p class="ag-msg">' + (acel ? "Agora o carrinho acelera: curva para cima é aceleração positiva, para baixo é negativa." : "Linha reta é velocidade constante: quanto mais inclinada, mais rápido. Descendo, a velocidade é negativa.") + " Ajuste os controles até a linha roxa cobrir a tracejada.</p></div>";
    var svg = box.querySelector("svg"), msg = box.querySelector(".ag-msg");
    function sx(t) { return 50 + t / 6 * 570; } function sy(x) { return 270 - x / 10 * 250; }
    function caminho(c) { return c.map(function (x, i) { return (i ? "L" : "M") + sx(i * 0.05).toFixed(1) + " " + sy(Math.max(-1, Math.min(11, x))).toFixed(1); }).join(""); }
    function lePar() { box.querySelectorAll("[data-k]").forEach(function (i) { var k = i.getAttribute("data-k"), v = +i.value; if (k === "x0" || k === "v0") P[k] = v; else (acel ? P.a : P.v)[+k] = v; });
      box.querySelectorAll("[data-o]").forEach(function (b) { var k = b.getAttribute("data-o"), v = k === "x0" || k === "v0" ? P[k] : (acel ? P.a : P.v)[+k]; b.textContent = fr(v) + (k === "x0" ? " m" : acel && k !== "v0" ? " m/s²" : " m/s"); }); }
    function desenha(k) {
      var h = ""; for (var t = 0; t <= 6; t++) h += '<line x1="' + sx(t) + '" y1="20" x2="' + sx(t) + '" y2="270" class="gl' + (t % 2 ? "" : " gt") + '"/><text x="' + sx(t) + '" y="290" class="gx">' + t + " s</text>";
      for (var x = 0; x <= 10; x += 2) h += '<line x1="50" y1="' + sy(x) + '" x2="620" y2="' + sy(x) + '" class="gl"/><text x="40" y="' + (sy(x) + 4) + '" class="gy">' + x + "</text>";
      h += '<text x="14" y="16" class="gy" text-anchor="start">x (m)</text><path d="' + caminho(alvo) + '" class="ga"/>';
      if (meu) h += '<path d="' + caminho(meu.slice(0, k == null ? meu.length : k)) + '" class="gm"/>';
      svg.innerHTML = h;
    }
    box.querySelectorAll("[data-k]").forEach(function (i) { var k = i.getAttribute("data-k"); i.value = k === "x0" || k === "v0" ? P[k] : 0; i.oninput = function () { lePar(); }; });
    lePar(); desenha();
    var car = box.querySelector(".ag-pista b"), rodando = false;
    box.querySelector(".ag-go").onclick = function () {
      if (rodando) return; rodando = true; meu = curva(P); var k = 0, t0 = performance.now();
      (function an() { k = Math.max(1, Math.min(meu.length, Math.round(meu.length * (performance.now() - t0) / 1800))); desenha(k); car.style.left = (Math.max(0, Math.min(10, meu[k - 1])) * 10) + "%"; if (k < meu.length) requestAnimationFrame(an); else { rodando = false; nota(); } })();
    };
    function nota() {
      var e = 0; for (var i = 0; i < alvo.length; i++) e += Math.abs(alvo[i] - meu[i]); e /= alvo.length;
      if (e < 0.05) { msg.innerHTML = "<b>Em cima da linha.</b> Erro médio de " + fr(e) + " m."; fim(3, "erro " + fr(e) + " m"); }
      else if (e < 0.4) { msg.innerHTML = "<b>Quase.</b> Erro médio de " + fr(e) + " m. Ajuste fino para 3 estrelas."; fim(e < 0.2 ? 2 : 1, "erro " + fr(e) + " m"); }
      else msg.innerHTML = "Erro médio de " + fr(e) + " m. Compare a inclinação" + (acel ? " e a curvatura" : "") + " de cada trecho e tente de novo.";
    }
  };


  // =====================================================================
  // V47 (22/12): mais seis jogos, a partir de referências com evidência
  // =====================================================================
  function agora() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
  function anima(dur, cada, fim) { var t0 = agora(); (function f() { var p = Math.min(1, (agora() - t0) / dur); cada(p); if (p < 1) requestAnimationFrame(f); else if (fim) fim(); })(); }
  function slider(k, rot, min, max, step, val, un) { return '<label class="ax-sl"><span>' + rot + ' <b data-o="' + k + '">' + fr(val) + (un || "") + '</b></span><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" data-k="' + k + '" data-un="' + (un || "") + '"></label>'; }
  function leSl(box, P) { box.querySelectorAll("[data-k]").forEach(function (i) { var k = i.getAttribute("data-k"); P[k] = +i.value; var o = box.querySelector('[data-o="' + k + '"]'); if (o) o.textContent = fr(+i.value) + i.getAttribute("data-un"); }); return P; }

  // ---------- 7. Reta numérica (frações, decimais, porcentagem) ----------
  // Base: jogos de estimar frações na reta com retorno do erro (Siegler; Fazio e colegas; Braithwaite e Siegler, 2021)
  var RET = [
    { lo: 0, hi: 1, it: ["1/2", "1/4", "3/4", "1/3", "2/3", "1/5", "4/5", "1/10"] },
    { lo: 0, hi: 1, it: ["3/8", "5/6", "2/5", "7/10", "1/6", "5/8", "3/5", "9/10"] },
    { lo: 0, hi: 2, it: ["3/2", "5/4", "7/4", "4/3", "1/2", "9/5", "5/3", "11/8"] },
    { lo: 0, hi: 1, it: ["0,25", "0,6", "75%", "0,125", "40%", "0,9", "5%", "0,35"] },
    { lo: 0, hi: 2, it: ["7/4", "0,35", "120%", "2/3", "13/8", "0,05", "5/3", "180%"] },
    { lo: -1, hi: 1, it: ["-1/2", "1/4", "-3/4", "2/3", "-1/3", "-0,2", "0,8", "-5/6"] },
    { lo: 0, hi: 2, it: ["1/2+1/4", "1/3+1/3", "3/4+1/2", "2/5+1/2", "1/6+2/3", "5/8+3/4", "1/2+1/3", "7/10+4/5"] },
    { lo: 0, hi: 1, it: ["1/2x1/2", "2/3x3/4", "1/3x3/5", "3/4x2/3", "1/2x4/5", "5/6x3/5", "1/4x2/3", "7/8x1/2"] },
    { lo: 0, hi: 5, it: ["7/2", "9/4", "13/3", "11/5", "17/4", "5/2", "23/6", "3/8"] },
    { lo: -2, hi: 2, it: ["-3/2", "5/4", "-0,75", "150%", "-7/4", "1/3+1/2", "-2/5", "19/10"] }];
  function numV(t) {
    t = t.replace(",", "."); var m;
    if ((m = t.match(/^(-?\d+)\/(\d+)\+(\d+)\/(\d+)$/))) return m[1] / m[2] + m[3] / m[4];
    if ((m = t.match(/^(\d+)\/(\d+)x(\d+)\/(\d+)$/))) return m[1] / m[2] * (m[3] / m[4]);
    if ((m = t.match(/^(-?\d+)\/(\d+)$/))) return m[1] / m[2];
    if ((m = t.match(/^(-?[\d.]+)%$/))) return m[1] / 100;
    return +t;
  }
  function numH(t) {
    var fq = function (a, b) { return '<span class="fq"><i>' + a + "</i><i>" + b + "</i></span>"; }, m, sg = t.charAt(0) === "-" ? "−" : "", u = t.replace(/^-/, "");
    if ((m = u.match(/^(\d+)\/(\d+)\+(\d+)\/(\d+)$/))) return fq(m[1], m[2]) + " + " + fq(m[3], m[4]);
    if ((m = u.match(/^(\d+)\/(\d+)x(\d+)\/(\d+)$/))) return fq(m[1], m[2]) + " de " + fq(m[3], m[4]);
    if ((m = u.match(/^(\d+)\/(\d+)$/))) return sg + fq(m[1], m[2]);
    return sg + u;
  }
  ARC.reta = function (box, f, fim) {
    var F = RET[f], k = 0, erros = [], esp = false;
    box.innerHTML = '<div class="an"><p class="an-q"><small>Onde fica</small><b></b><span class="an-c"></span></p><div class="an-r"><div class="an-l"></div></div><p class="an-msg">Toque na reta onde fica o número. Depois de cada toque aparece o lugar certo e o seu erro. A média dos 8 dá as estrelas: até 2,5% do tamanho da reta vale 3.</p></div>';
    var L = box.querySelector(".an-l"), msg = box.querySelector(".an-msg");
    function marcas() {
      var h = "", n = F.hi - F.lo, passo = n <= 2 ? 0.5 : 1;
      for (var v = F.lo; v <= F.hi + 1e-9; v += passo) { var big = Math.abs(v - Math.round(v)) < 1e-9; h += '<span class="an-t' + (big ? " big" : "") + '" style="left:' + (100 * (v - F.lo) / n) + '%"><em>' + (big ? String(Math.round(v)).replace("-", "−") : "") + "</em></span>"; }
      return h;
    }
    function pede() { box.querySelector(".an-q small").textContent = "Onde fica"; box.querySelector(".an-q b").innerHTML = numH(F.it[k]); box.querySelector(".an-c").textContent = (k + 1) + " de 8"; L.innerHTML = marcas(); esp = false; }
    L.onclick = function (e) {
      if (esp || k >= 8) return; esp = true;
      var r = L.getBoundingClientRect(), p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), v = numV(F.it[k]), pv = (v - F.lo) / (F.hi - F.lo), er = Math.abs(p - pv);
      erros.push(er);
      L.insertAdjacentHTML("beforeend", '<span class="an-pal" style="left:' + p * 100 + '%"></span><span class="an-ok" style="left:' + pv * 100 + '%"><em>' + numH(F.it[k]) + "</em></span>");
      msg.innerHTML = (er < 0.025 ? "<b>Na mosca.</b> " : er < 0.06 ? "<b>Perto.</b> " : "Longe. ") + "Erro de " + fr(er * 100) + "% da reta. O valor é " + fr(v) + ".";
      k++;
      setTimeout(function () {
        if (k < 8) { pede(); return; }
        var m = erros.reduce(function (a, b) { return a + b; }, 0) / 8, e2 = m <= 0.025 ? 3 : m <= 0.05 ? 2 : m <= 0.09 ? 1 : 0;
        box.querySelector(".an-q small").textContent = "Fim da rodada"; box.querySelector(".an-q b").textContent = ""; box.querySelector(".an-c").textContent = "";
        msg.innerHTML = "Erro médio de <b>" + fr(m * 100) + "%</b> da reta." + (e2 ? "" : " Passa com até 9%: tente de novo.") + '<button class="an-de">Jogar de novo</button>';
        msg.querySelector(".an-de").onclick = function () { k = 0; erros = []; pede(); msg.textContent = "Toque na reta onde fica o número."; };
        fim(e2, "erro médio " + fr(m * 100) + "%");
      }, 1300);
    };
    pede();
  };

  // ---------- 8. Cometa (funções: passe a curva pelas estrelas) ----------
  // Base: atividades de "acertar os alvos com o gráfico" mexendo nos parâmetros da função (estilo das atividades Desmos de transformações)
  var FUN = [
    { t: "lin", s: { a: 1, b: 0 }, x: [-3, 0, 3] }, { t: "lin", s: { a: 2, b: -1 }, x: [-1, 0, 1, 2] }, { t: "lin", s: { a: -0.5, b: 2 }, x: [-4, 0, 4] },
    { t: "quad", s: { a: 1, h: 0, k: -3 }, x: [-2, -1, 0, 1, 2] }, { t: "quad", s: { a: -0.5, h: 2, k: 3 }, x: [-1, 0, 2, 4] },
    { t: "quad", s: { a: 2, h: -1, k: -2 }, x: [-2, -1.5, -1, 0] }, { t: "abs", s: { a: 1, h: 1, k: -1 }, x: [-2, 0, 1, 4] },
    { t: "abs", s: { a: -2, h: -1, k: 3 }, x: [-2, -1, -0.5, 0] }, { t: "sen", s: { A: 2, B: 1, k: 0 }, x: [-Math.PI / 2, 0, Math.PI / 2, Math.PI] },
    { t: "sen", s: { A: 1.5, B: 2, k: 1 }, x: [-Math.PI / 4, 0, Math.PI / 4, Math.PI / 2] }];
  var FAM = {
    lin: { f: function (p, x) { return p.a * x + p.b; }, sl: [["a", "a", -3, 3, 0.5, 0], ["b", "b", -4, 4, 0.5, 0]], ex: function (p) { return "y = " + fr(p.a) + "x " + (p.b < 0 ? "− " + fr(-p.b) : "+ " + fr(p.b)); } },
    quad: { f: function (p, x) { return p.a * (x - p.h) * (x - p.h) + p.k; }, sl: [["a", "a", -2, 2, 0.25, 0.5], ["h", "h", -5, 5, 0.5, 0], ["k", "k", -4, 4, 0.5, 0]], ex: function (p) { return "y = " + fr(p.a) + "(x " + (p.h < 0 ? "+ " + fr(-p.h) : "− " + fr(p.h)) + ")² " + (p.k < 0 ? "− " + fr(-p.k) : "+ " + fr(p.k)); } },
    abs: { f: function (p, x) { return p.a * Math.abs(x - p.h) + p.k; }, sl: [["a", "a", -3, 3, 0.5, 0.5], ["h", "h", -5, 5, 0.5, 0], ["k", "k", -4, 4, 0.5, 0]], ex: function (p) { return "y = " + fr(p.a) + "·|x " + (p.h < 0 ? "+ " + fr(-p.h) : "− " + fr(p.h)) + "| " + (p.k < 0 ? "− " + fr(-p.k) : "+ " + fr(p.k)); } },
    sen: { f: function (p, x) { return p.A * Math.sin(p.B * x) + p.k; }, sl: [["A", "A", 0, 3, 0.5, 1], ["B", "B", 0.5, 3, 0.5, 0.5], ["k", "k", -3, 3, 0.5, 0]], ex: function (p) { return "y = " + fr(p.A) + "·sen(" + fr(p.B) + "x) " + (p.k < 0 ? "− " + fr(-p.k) : "+ " + fr(p.k)); } } };
  ARC.funcao = function (box, f, fim) {
    var F = FUN[f], Fm = FAM[F.t], P = {}, tiros = 0, ok = false;
    var est = F.x.map(function (x) { return [x, Fm.f(F.s, x)]; });
    box.innerHTML = '<div class="af"><svg class="af-svg" viewBox="0 0 640 430" role="img" aria-label="Plano cartesiano com estrelas"></svg><p class="af-ex"></p><div class="af-sl">' + Fm.sl.map(function (s) { return slider(s[0], s[1], s[2], s[3], s[4], s[5]); }).join("") + '</div><button class="ax-go">Lançar o cometa</button><p class="af-msg">O cometa corre pela sua curva da esquerda para a direita. Ajuste os parâmetros para ele passar por todas as estrelas. Acertar no 1º lançamento vale 3.</p></div>';
    var svg = box.querySelector("svg"), msg = box.querySelector(".af-msg");
    function X(x) { return 320 + x * 50; } function Y(y) { return 215 - y * 50; }
    function caminho() { var d = ""; for (var x = -6.2; x <= 6.2; x += 0.05) { var y = Fm.f(P, x); if (y < -5 || y > 5) { d += ""; } d += (d ? "L" : "M") + X(x).toFixed(1) + " " + Y(Math.max(-4.6, Math.min(4.6, y))).toFixed(1); } return d; }
    function desenha(px, pegas) {
      var h = ""; for (var i = -6; i <= 6; i++) h += '<line class="gl" x1="' + X(i) + '" y1="15" x2="' + X(i) + '" y2="415"/>'; for (i = -4; i <= 4; i++) h += '<line class="gl" x1="20" y1="' + Y(i) + '" x2="620" y2="' + Y(i) + '"/>';
      h += '<line class="gx0" x1="20" y1="' + Y(0) + '" x2="620" y2="' + Y(0) + '"/><line class="gx0" x1="' + X(0) + '" y1="15" x2="' + X(0) + '" y2="415"/>';
      for (i = -6; i <= 6; i += 2) if (i) h += '<text class="gn" x="' + X(i) + '" y="' + (Y(0) + 16) + '">' + String(i).replace("-", "−") + "</text>"; for (i = -4; i <= 4; i += 2) if (i) h += '<text class="gn" x="' + (X(0) - 10) + '" y="' + (Y(i) + 4) + '">' + String(i).replace("-", "−") + "</text>";
      h += '<path class="af-c" d="' + caminho() + '"/>';
      est.forEach(function (e, j) { var on = pegas && pegas[j]; h += '<g class="af-e' + (on ? " on" : "") + '" transform="translate(' + X(e[0]).toFixed(1) + " " + Y(e[1]).toFixed(1) + ')"><path d="M0 -11 L3 -3.5 11 -3.5 4.5 1.5 7 9.5 0 4.5 -7 9.5 -4.5 1.5 -11 -3.5 -3 -3.5Z"/></g>'; });
      if (px != null) h += '<circle class="af-cm" r="8" cx="' + X(px).toFixed(1) + '" cy="' + Y(Math.max(-4.6, Math.min(4.6, Fm.f(P, px)))).toFixed(1) + '"/>';
      svg.innerHTML = h; box.querySelector(".af-ex").textContent = Fm.ex(P);
    }
    box.querySelectorAll("[data-k]").forEach(function (i) { i.oninput = function () { leSl(box, P); if (F.t !== "sen" && P.a === 0 && F.t !== "lin") P.a = 0.25; desenha(); }; });
    leSl(box, P); desenha();
    box.querySelector(".ax-go").onclick = function () {
      if (ok) return; tiros++; var peg = est.map(function () { return false; });
      anim(2000, function (p) { var x = -6.2 + 12.4 * p; est.forEach(function (e, j) { if (!peg[j] && x >= e[0] && Math.abs(Fm.f(P, e[0]) - e[1]) <= 0.25) peg[j] = true; }); desenha(x, peg); }, function () {
        var n = peg.filter(Boolean).length;
        if (n === est.length) { ok = true; msg.innerHTML = "<b>Todas as estrelas no " + tiros + "º lançamento.</b> " + Fm.ex(P); fim(tiros === 1 ? 3 : tiros <= 3 ? 2 : 1, Fm.ex(P)); }
        else msg.innerHTML = "Pegou " + n + " de " + est.length + " estrelas. " + (F.t === "lin" ? "a muda a inclinação, b sobe e desce a reta." : F.t === "sen" ? "A é a altura da onda, B aperta a onda, k sobe e desce." : "a abre, fecha ou vira a curva; h anda para os lados; k sobe e desce.");
      });
    };
    function anim(d, c, f2) { anima(d, c, f2); }
  };

  // ---------- 9. Vetores (soma de vetores ponta com cauda) ----------
  var VET = [
    { t: [5, 3], c: [[2, 1], [3, 2], [1, 4], [-1, 1]], o: [] },
    { t: [6, 0], c: [[3, 3], [3, -3], [6, 2], [1, 2], [5, -1]], o: [[3, 0], [3, -1]] },
    { t: [7, 4], c: [[4, 0], [3, 4], [0, 4], [5, 2], [2, 2]], o: [[3, 1], [4, 1], [3, 2]] },
    { t: [8, 1], c: [[2, 3], [3, 0], [3, -2], [4, 4], [1, -4], [2, 0]], o: [[4, 0], [4, 1], [4, 2], [5, 0], [5, 1], [5, 2]] },
    { t: [9, 6], c: [[1, 4], [3, 2], [5, 0], [2, -1], [4, 3], [-1, 2]], o: [[3, 1], [4, 1], [3, 2], [4, 2], [7, 4]] },
    { t: [-4, 5], c: [[-2, 3], [3, 1], [-5, 0], [1, 2], [-3, 2], [2, -1]], o: [[-2, 1], [-2, 2], [-1, 2]] },
    { t: [6, -3], c: [[4, 2], [2, -5], [-1, -2], [3, -1], [0, -3], [3, 0]], o: [[1, -2], [2, -2], [3, -2], [1, -1]] },
    { t: [10, 2], c: [[3, 4], [4, -2], [3, 0], [-2, 3], [5, 1], [2, -3]], o: [[2, 0], [2, 1], [2, 2], [6, 2], [6, 3], [6, 1]] },
    { t: [0, 6], c: [[4, 3], [-4, 3], [2, 2], [-3, 1], [1, 3], [0, 2]], o: [[-1, 1], [0, 1], [-1, 2], [0, 2], [0, 3], [-1, 3]] },
    { t: [8, 6], c: [[2, 5], [5, -1], [-2, 3], [3, 3], [4, 0], [1, -2], [0, 4]], o: [[2, 2], [3, 2], [4, 2], [2, 3], [5, 4], [6, 4], [6, 5], [1, 0], [1, 1]] }];
  function bate(a, b, O) {  // o segmento a→b passa por alguma casa de asteroide?
    if (!O.length) return false; for (var s = 0; s <= 1.0001; s += 0.01) { var x = a[0] + (b[0] - a[0]) * s, y = a[1] + (b[1] - a[1]) * s;
      for (var i = 0; i < O.length; i++) if (x > O[i][0] + 0.02 && x < O[i][0] + 0.98 && y > O[i][1] + 0.02 && y < O[i][1] + 0.98) return true; }
    return false;
  }
  function vetMin(F) {
    var best = 99, n = F.c.length;
    (function r(pos, usado, k) {
      if (pos[0] === F.t[0] && pos[1] === F.t[1] && k) { if (k < best) best = k; return; }
      if (k >= best - 1 && !(k + 1 < best)) return;
      for (var i = 0; i < n; i++) if (!(usado & (1 << i))) { var nx = [pos[0] + F.c[i][0], pos[1] + F.c[i][1]]; if (!bate(pos, nx, F.o)) r(nx, usado | (1 << i), k + 1); }
    })([0, 0], 0, 0);
    return best;
  }
  ARC.vetores = function (box, f, fim) {
    var F = VET[f], cam = [[0, 0]], usa = [], min = vetMin(F), ok = false;
    var xs = [0, F.t[0]].concat(F.c.map(function () { return 0; })), x0 = Math.min(-1, F.t[0] - 1, Math.min.apply(null, F.o.map(function (o) { return o[0]; }).concat([0])) - 1), x1 = Math.max(11, F.t[0] + 2), y0 = Math.min(-2, F.t[1] - 2), y1 = Math.max(7, F.t[1] + 2);
    if (F.t[0] < 0) { x0 = F.t[0] - 2; x1 = 7; }
    var U = 560 / (x1 - x0); if ((y1 - y0) * U > 380) U = 380 / (y1 - y0);
    box.innerHTML = '<div class="av"><svg class="av-svg" viewBox="0 0 ' + Math.round((x1 - x0) * U + 40) + " " + Math.round((y1 - y0) * U + 40) + '"></svg><div class="av-pn"><p class="av-r"></p><div class="av-cs"></div><div class="aa-bt"><button data-un>Desfazer</button><button data-zr>Recomeçar</button></div></div><p class="av-msg">Leve a sonda da origem até o planeta somando vetores: cada cartão é um vetor e só pode ser usado uma vez. Não passe pelos asteroides. Usar o mínimo de cartões vale 3.</p></div>';
    var svg = box.querySelector("svg"), msg = box.querySelector(".av-msg");
    function X(x) { return 20 + (x - x0) * U; } function Y(y) { return 20 + (y1 - y) * U; }
    function vt(v) { return "(" + String(v[0]).replace("-", "−") + ", " + String(v[1]).replace("-", "−") + ")"; }
    function desenha() {
      var h = "", i; for (i = Math.ceil(x0); i <= x1; i++) h += '<line class="gl' + (i === 0 ? " g0" : "") + '" x1="' + X(i) + '" y1="' + Y(y1) + '" x2="' + X(i) + '" y2="' + Y(y0) + '"/>';
      for (i = Math.ceil(y0); i <= y1; i++) h += '<line class="gl' + (i === 0 ? " g0" : "") + '" x1="' + X(x0) + '" y1="' + Y(i) + '" x2="' + X(x1) + '" y2="' + Y(i) + '"/>';
      F.o.forEach(function (o) { h += '<rect class="av-a" x="' + (X(o[0]) + 3) + '" y="' + (Y(o[1] + 1) + 3) + '" width="' + (U - 6) + '" height="' + (U - 6) + '" rx="' + U / 3 + '"/>'; });
      h += '<circle class="av-p" cx="' + X(F.t[0]) + '" cy="' + Y(F.t[1]) + '" r="' + U * 0.42 + '"/><circle class="av-o" cx="' + X(0) + '" cy="' + Y(0) + '" r="5"/>';
      for (i = 1; i < cam.length; i++) { var a = cam[i - 1], b = cam[i], ba = bate(a, b, F.o); h += '<line class="av-v' + (ba ? " x" : "") + '" x1="' + X(a[0]) + '" y1="' + Y(a[1]) + '" x2="' + X(b[0]) + '" y2="' + Y(b[1]) + '" marker-end="url(#av-m' + (ba ? "x" : "") + ')"/>'; }
      if (cam.length > 2) { var u = cam[cam.length - 1]; h += '<line class="av-s" x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(u[0]) + '" y2="' + Y(u[1]) + '"/>'; }
      var p = cam[cam.length - 1]; h += '<g class="av-n" transform="translate(' + X(p[0]) + " " + Y(p[1]) + ')"><circle r="7"/></g>';
      svg.innerHTML = '<defs><marker id="av-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#8762F3"/></marker><marker id="av-mx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#d0475f"/></marker></defs>' + h;
      box.querySelector(".av-cs").innerHTML = F.c.map(function (v, i) { return '<button class="av-c' + (usa.indexOf(i) >= 0 ? " us" : "") + '" data-c="' + i + '"' + (usa.indexOf(i) >= 0 ? " disabled" : "") + '><svg viewBox="-12 -12 24 24"><line x1="0" y1="0" x2="' + (v[0] / Math.hypot(v[0], v[1]) * 9).toFixed(1) + '" y2="' + (-v[1] / Math.hypot(v[0], v[1]) * 9).toFixed(1) + '"/></svg>' + vt(v) + "</button>"; }).join("");
      box.querySelector(".av-r").innerHTML = "Soma até agora: <b>" + vt(p) + "</b> · falta: <b>" + vt([F.t[0] - p[0], F.t[1] - p[1]]) + "</b>";
    }
    box.querySelector(".av-cs").onclick = function (e) {
      var b = e.target.closest("[data-c]"); if (!b || ok) return; var i = +b.getAttribute("data-c"), p = cam[cam.length - 1], nx = [p[0] + F.c[i][0], p[1] + F.c[i][1]];
      if (cam.length > 1 && bate(cam[cam.length - 2], p, F.o)) { msg.textContent = "A sonda bateu num asteroide. Desfaça o último vetor."; return; }
      cam.push(nx); usa.push(i); desenha();
      if (bate(p, nx, F.o)) { msg.innerHTML = "<b>Bateu num asteroide.</b> Desfaça e tente outra ordem: a soma não muda com a ordem, o caminho muda."; return; }
      if (nx[0] === F.t[0] && nx[1] === F.t[1]) { ok = true; var n = usa.length; msg.innerHTML = "<b>Chegou com " + n + " " + (n === 1 ? "vetor" : "vetores") + ".</b> A resultante é " + vt(F.t) + ": somam-se os x e somam-se os y."; fim(n <= min ? 3 : n <= min + 1 ? 2 : 1, n + " vetores"); }
      else msg.textContent = "Vetor " + vt(F.c[i]) + " somado.";
    };
    box.querySelector("[data-un]").onclick = function () { if (usa.length && !ok) { cam.pop(); usa.pop(); desenha(); } };
    box.querySelector("[data-zr]").onclick = function () { cam = [[0, 0]]; usa = []; ok = false; desenha(); };
    desenha();
  };

  // ---------- 10. Órbita (gravitação: velocidade certa para cada órbita) ----------
  var GM = 10000;
  var ORB = [
    { r0: 100, g: "circ", R: 100, d: "Entre em órbita circular a 100 km de altura do centro (o anel tracejado)." },
    { r0: 100, g: "apo", R: 150, d: "Faça uma órbita elíptica cujo ponto mais distante toque o anel de 150." },
    { r0: 70, g: "circ", R: 70, d: "Órbita circular mais baixa, no anel de 70. Mais perto, mais rápido." },
    { r0: 100, g: "alvo", alvo: [-3, -177], d: "Encontre a estação do outro lado do planeta." },
    { r0: 100, g: "apo", R: 220, d: "Fase-chefe: ponto mais distante no anel de 220." },
    { r0: 100, g: "fuga", d: "Escape da gravidade do planeta: a sonda não pode voltar." },
    { r0: 80, g: "alvo", alvo: [42, -86], d: "Alcance a estação embaixo, perto do planeta." },
    { r0: 120, g: "circ", R: 120, d: "Órbita circular alta, no anel de 120." },
    { r0: 100, g: "peri", R: 60, d: "Desça: ponto mais próximo no anel de 60, sem tocar o planeta." },
    { r0: 90, g: "alvo", alvo: [-110, -153], d: "Fase-chefe: a estação está longe, quase do lado oposto." }];
  function orbita(L, v, ang) {  // integra (Verlet); a sonda sai do alto, para a direita
    var th = ang * Math.PI / 180, x = 0, y = L.r0, vx = v * Math.cos(th), vy = v * Math.sin(th), dt = 0.02, pts = [[x, y]], rmin = 1e9, rmax = 0, giro = 0, a0 = Math.atan2(y, x), aa = a0, res = null, perto = 1e9;
    var ax = -GM * x / Math.pow(L.r0, 3), ay = -GM * y / Math.pow(L.r0, 3);
    for (var t = 0; t < 400; t += dt) {
      x += vx * dt + ax * dt * dt / 2; y += vy * dt + ay * dt * dt / 2; var r = Math.hypot(x, y), nax = -GM * x / (r * r * r), nay = -GM * y / (r * r * r);
      vx += (ax + nax) / 2 * dt; vy += (ay + nay) / 2 * dt; ax = nax; ay = nay;
      if (Math.round(t / dt) % 5 === 0) pts.push([x, y]);
      rmin = Math.min(rmin, r); rmax = Math.max(rmax, r);
      var an = Math.atan2(y, x), da = an - aa; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; giro += da; aa = an;
      if (L.alvo) perto = Math.min(perto, Math.hypot(x - L.alvo[0], y - L.alvo[1]));
      if (r < 30) { res = "bateu"; break; }
      if (L.alvo && perto < 12) { res = "alvo"; break; }
      if (r > 330) { res = "fora"; break; }
      if (Math.abs(giro) > 2 * Math.PI * 1.02) { res = "volta"; break; }
    }
    pts.push([x, y]);
    return { pts: pts, rmin: rmin, rmax: rmax, res: res || "tempo", perto: perto };
  }
  function orbOk(L, o) {
    if (o.res === "bateu") return false;
    if (L.g === "circ") return o.res === "volta" && o.rmax <= L.R * 1.06 && o.rmin >= L.R * 0.94;
    if (L.g === "apo") return o.res === "volta" && Math.abs(o.rmax - L.R) <= L.R * 0.07;
    if (L.g === "peri") return o.res === "volta" && Math.abs(o.rmin - L.R) <= L.R * 0.07;
    if (L.g === "fuga") return o.res === "fora";
    return o.res === "alvo";
  }
  ARC.orbita = function (box, f, fim) {
    var L = ORB[f], tiros = 0, ok = false, ant = [], vc = Math.sqrt(GM / L.r0);
    box.innerHTML = '<div class="ao"><svg class="ao-svg" viewBox="-245 -245 490 490" role="img" aria-label="Planeta e trajetória da sonda"></svg><div class="ao-ct">' + slider("v", "Velocidade", 4, 20, 0.1, 8, " km/s") + slider("ang", "Inclinação", -40, 40, 1, 0, "°") + '<button class="ax-go">Lançar</button></div><p class="ao-msg">' + esc(L.d) + " A sonda sai do ponto no alto, para a direita. Acertar no 1º lançamento vale 3.</p></div>";
    var svg = box.querySelector("svg"), msg = box.querySelector(".ao-msg"), P = {};
    function Y(y) { return -y; }
    function fundo() {
      var h = '<circle class="ao-pl" r="30"/><circle class="ao-at" r="36"/>';
      if (L.R) h += '<circle class="ao-an" r="' + L.R + '"/>';
      if (L.alvo) h += '<g class="ao-al" transform="translate(' + L.alvo[0] + " " + Y(L.alvo[1]) + ')"><circle r="12"/><path d="M-6 0h12M0 -6v12"/></g>';
      if (L.g === "fuga") h += '<circle class="ao-an fuga" r="238"/>';
      ant.forEach(function (p) { h += '<path class="ao-ant" d="' + p + '"/>'; });
      return h;
    }
    function trilha(pts, k) { return pts.slice(0, k).map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + Y(p[1]).toFixed(1); }).join(""); }
    function desenha(pts, k) {
      var h = fundo(); if (pts) h += '<path class="ao-tr" d="' + trilha(pts, k) + '"/>';
      var u = pts ? pts[Math.max(0, k - 1)] : [0, L.r0]; h += '<circle class="ao-sd" cx="' + u[0].toFixed(1) + '" cy="' + Y(u[1]).toFixed(1) + '" r="6"/>';
      if (!pts) { var th = (P.ang || 0) * Math.PI / 180, s = (P.v || 8) * 4; h += '<line class="ao-vel" x1="0" y1="' + Y(L.r0) + '" x2="' + (Math.cos(th) * s).toFixed(1) + '" y2="' + Y(L.r0 + Math.sin(th) * s).toFixed(1) + '"/>'; }
      svg.innerHTML = h;
    }
    box.querySelectorAll("[data-k]").forEach(function (i) { i.oninput = function () { leSl(box, P); desenha(); }; });
    leSl(box, P); desenha();
    box.querySelector(".ax-go").onclick = function () {
      if (ok) return; tiros++; var o = orbita(L, P.v, P.ang), n = o.pts.length;
      anima(Math.min(3200, 900 + n * 3), function (p) { desenha(o.pts, Math.max(2, Math.round(n * p))); }, function () {
        ant.push(trilha(o.pts, n)); if (ant.length > 3) ant.shift();
        if (orbOk(L, o)) { ok = true; msg.innerHTML = "<b>Missão cumprida no " + tiros + "º lançamento.</b> " + (L.g === "circ" ? "Na órbita circular, v = √(GM/r): " + fr(vc) + " km/s aqui." : L.g === "fuga" ? "Velocidade de escape: v = √(2GM/r) = " + fr(vc * Math.SQRT2) + " km/s." : "Quanto mais rápido no ponto mais baixo, mais longe vai o ponto mais alto."); fim(tiros === 1 ? 3 : tiros <= 3 ? 2 : 1, tiros + " lançamentos"); return; }
        msg.innerHTML = o.res === "bateu" ? "A sonda caiu no planeta: faltou velocidade." : o.res === "fora" ? "A sonda escapou da gravidade: velocidade demais." : L.g === "circ" ? "A órbita variou de " + Math.round(o.rmin) + " a " + Math.round(o.rmax) + ". Para ficar no anel, a distância não pode mudar." : L.g === "apo" ? "O ponto mais distante ficou em " + Math.round(o.rmax) + "." : L.g === "peri" ? "O ponto mais próximo ficou em " + Math.round(o.rmin) + "." : "Passou a " + Math.round(o.perto) + " da estação.";
      });
    };
  };

  // ---------- 11. Circuito (resistores em série e em paralelo) ----------
  // topo: lista em série; cada item é um encaixe (número) ou um paralelo {p: [[encaixes em série], ...]}
  var CIR = [
    { V: 12, I: 2, topo: [0, 1], c: [2, 3, 4, 7] },
    { V: 12, I: 3, topo: [{ p: [[0], [1]] }], c: [6, 8, 12, 24] },
    { V: 9, I: 1.5, topo: [0, { p: [[1], [2]] }], c: [2, 3, 4, 6] },
    { V: 24, I: 4, topo: [{ p: [[0, 1], [2]] }], c: [3, 4, 8, 12] },
    { V: 12, I: 2, topo: [0, { p: [[1], [2], [3]] }], c: [2, 5, 8, 12, 24] },
    { V: 6, I: 0.5, topo: [0, 1, 2], c: [2, 3, 4, 5, 7] },
    { V: 18, I: 6, topo: [{ p: [[0], [1], [2]] }], c: [4, 6, 9, 12, 18] },
    { V: 10, I: 2, topo: [{ p: [[0, 1], [2, 3]] }], c: [1, 2, 3, 4, 6, 8] },
    { V: 15, I: 1.5, topo: [0, { p: [[1], [2, 3]] }], c: [2, 4, 5, 6, 10, 12] },
    { V: 20, I: 2.5, topo: [0, { p: [[1, 2], [3]] }, 4], c: [1, 2, 3, 4, 6, 12] }];
  function nEnc(topo) { var n = 0; topo.forEach(function (it) { if (typeof it === "number") n++; else it.p.forEach(function (r) { n += r.length; }); }); return n; }
  function reqDe(topo, R) {  // R[i] = ohms ou null (vazio). Série vazio = fio; ramo com vazio = aberto
    var tot = 0;
    for (var a = 0; a < topo.length; a++) { var it = topo[a];
      if (typeof it === "number") { tot += R[it] || 0; continue; }
      var g = 0, aberto = true; it.p.forEach(function (rm) { if (rm.some(function (i) { return R[i] == null; })) return; var s = rm.reduce(function (q, i) { return q + R[i]; }, 0); aberto = false; g += s === 0 ? Infinity : 1 / s; });
      if (aberto) return Infinity; tot += g === Infinity ? 0 : 1 / g; }
    return tot;
  }
  function cirSol(F) {  // existe combinação? (cada cartão uma vez; encaixes podem ficar vazios)
    var n = nEnc(F.topo), R = [], achou = null;
    (function r(i, us) { if (achou) return; if (i === n) { var q = reqDe(F.topo, R); if (R.every(function (x) { return x != null; }) && Math.abs(F.V / q - F.I) <= F.I * 0.01) achou = R.slice(); return; }
      R[i] = null; for (var k = 0; k < F.c.length; k++) if (!(us & (1 << k))) { R[i] = F.c[k]; r(i + 1, us | (1 << k)); } R[i] = null; })(0, 0);
    return achou;
  }
  ARC.circuito = function (box, f, fim) {
    var F = CIR[f], n = nEnc(F.topo), R = [], card = [], sel = null, tent = 0, ok = false;
    for (var i = 0; i < n; i++) { R.push(null); card.push(null); }
    box.innerHTML = '<div class="ak"><svg class="ak-svg" role="img" aria-label="Circuito"></svg><div class="ak-cs"></div><div class="aa-bt"><button class="ax-go">Ligar</button><button data-zr>Tirar todos</button></div><p class="ak-msg">Bateria de ' + F.V + " V. Faça passar <b>" + fr(F.I) + " A</b> no amperímetro. Escolha um resistor e toque num encaixe; todos os encaixes precisam de um resistor. Toque num encaixe cheio para tirar. Acertar na 1ª ligação vale 3.</p></div>";
    var svg = box.querySelector("svg"), msg = box.querySelector(".ak-msg");
    function res(x, y, i) { var v = R[i]; return '<g class="ak-e' + (v != null ? " ch" : "") + (sel !== null ? " pode" : "") + '" data-e="' + i + '" transform="translate(' + x + " " + y + ')"><rect x="-34" y="-15" width="68" height="30" rx="8"/>' + (v != null ? '<path d="M-26 0l6-8 8 16 8-16 8 16 8-16 6 8"/><text y="-21">' + v + " Ω</text>" : '<text y="5" class="vz">vazio</text>') + "</g>"; }
    function desenha(I) {
      var x = 70, h = "", top = 60, maxH = top, fios = [];
      F.topo.forEach(function (it) {
        if (typeof it === "number") { fios.push([x, top, x + 30, top]); h += res(x + 64, top, it); fios.push([x + 98, top, x + 128, top]); x += 128; return; }
        var nb = it.p.length, w = Math.max.apply(null, it.p.map(function (r) { return r.length; })) * 100 + 40;
        fios.push([x, top, x + 20, top]); x += 20;
        it.p.forEach(function (rm, b) { var y = top + b * 64; maxH = Math.max(maxH, y); fios.push([x, y, x + 20, y]); var xx = x + 20; rm.forEach(function (i) { h += res(xx + 34, y, i); fios.push([xx + 68, y, xx + 100 - (rm.length === 1 ? 0 : 0), y]); xx += 100; }); fios.push([xx, y, x + w, y]); });
        fios.push([x, top, x, top + (nb - 1) * 64]); fios.push([x + w, top, x + w, top + (nb - 1) * 64]); x += w; fios.push([x, top, x + 20, top]); x += 20;
      });
      var W = x + 90, yb = maxH + 70;
      fios.push([x, top, W - 40, top]); fios.push([W - 40, top, W - 40, yb]); fios.push([W - 40, yb, 40, yb]); fios.push([40, yb, 40, top]); fios.push([40, top, 70, top]);
      var g = fios.map(function (l) { return '<line class="ak-f' + (I > 0 ? " on" : "") + '" x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[2] + '" y2="' + l[3] + '"/>'; }).join("");
      g += '<g class="ak-b" transform="translate(' + (W / 2 - 30) + " " + yb + ')"><rect x="-6" y="-16" width="12" height="32" class="ak-bg"/><line x1="-6" y1="-16" x2="-6" y2="16"/><line x1="6" y1="-9" x2="6" y2="9"/><text y="34">' + F.V + ' V</text></g>';
      g += '<g class="ak-a" transform="translate(' + (W / 2 + 50) + " " + yb + ')"><circle r="18"/><text y="5">' + (I == null ? "A" : I === 0 ? "0" : fr(Math.round(I * 100) / 100)) + "</text></g>";
      svg.setAttribute("viewBox", "0 0 " + W + " " + (yb + 50)); svg.innerHTML = g + h;
      box.querySelector(".ak-cs").innerHTML = F.c.map(function (v, k) { var us = card.indexOf(k) >= 0; return '<button class="ak-c' + (sel === k ? " on" : "") + (us ? " us" : "") + '" data-c="' + k + '"' + (us ? " disabled" : "") + ">" + v + " Ω</button>"; }).join("");
    }
    box.querySelector(".ak-cs").onclick = function (e) { var b = e.target.closest("[data-c]"); if (!b || ok) return; var k = +b.getAttribute("data-c"); sel = sel === k ? null : k; desenha(); };
    svg.onclick = function (e) {
      var g = e.target.closest("[data-e]"); if (!g || ok) return; var i = +g.getAttribute("data-e");
      if (sel === null) { if (R[i] != null) { R[i] = null; card[i] = null; desenha(); } else msg.textContent = "Escolha antes um resistor embaixo."; return; }
      R[i] = F.c[sel]; card[i] = sel; sel = null; desenha();
    };
    box.querySelector(".ax-go").onclick = function () {
      if (ok) return; if (R.some(function (x) { return x == null; })) { msg.textContent = "Preencha todos os encaixes antes de ligar."; return; } tent++; var q = reqDe(F.topo, R), I = q === Infinity ? 0 : q === 0 ? Infinity : F.V / q;
      if (I === Infinity) { msg.innerHTML = "<b>Curto-circuito:</b> sem resistência nenhuma a corrente dispara. Coloque resistores."; desenha(null); return; }
      desenha(I);
      if (Math.abs(I - F.I) <= F.I * 0.01) { ok = true; msg.innerHTML = "<b>" + fr(Math.round(I * 100) / 100) + " A na " + tent + "ª ligação.</b> Resistência equivalente " + fr(Math.round(q * 100) / 100) + " Ω, e I = V/R."; fim(tent === 1 ? 3 : tent <= 3 ? 2 : 1, tent + " ligações"); }
      else msg.innerHTML = I === 0 ? "Circuito aberto: nenhum caminho completo para a corrente." : "Passou " + fr(Math.round(I * 100) / 100) + " A (resistência equivalente de " + fr(Math.round(q * 100) / 100) + " Ω). Para " + fr(F.I) + " A você precisa de " + fr(Math.round(F.V / F.I * 100) / 100) + " Ω.";
    };
    box.querySelector("[data-zr]").onclick = function () { for (var i = 0; i < n; i++) { R[i] = null; card[i] = null; } sel = null; desenha(); };
    desenha();
  };

  // ---------- 12. Ondas (superposição: monte a onda somando senos) ----------
  // Base: o "jogo das ondas" de construir formas somando senoides, citado nos simuladores PhET de Fourier
  var OND = [
    { c: [[2, 1, 0]], liv: { A: 1 } }, { c: [[1.5, 2, 0]], liv: { A: 1, f: 1 } }, { c: [[2, 1, 0], [1, 3, 0]], liv: { A: 1 } },
    { c: [[1, 1, 0], [1.5, 2, 0]], liv: { A: 1, f: 1 } }, { c: [[2, 1, 0], [1, 3, 0], [0.5, 5, 0]], liv: { A: 1 } },
    { c: [[1.5, 1, 0], [1, 2, 1]], liv: { A: 1, s: 1 } }, { c: [[1, 2, 1], [2, 3, 0]], liv: { A: 1, f: 1, s: 1 } },
    { c: [[0.5, 1, 0], [1.5, 2, 1], [1, 4, 0]], liv: { A: 1, f: 1, s: 1 } }, { c: [[1, 5, 0], [1, 6, 0]], liv: { A: 1, f: 1 } },
    { c: [[2, 1, 1], [0.5, 3, 0], [1, 4, 1]], liv: { A: 1, f: 1, s: 1 } }];
  function onda(cs, x) { return cs.reduce(function (s, c) { return s + c[0] * Math.sin(c[1] * x) * (c[2] ? -1 : 1); }, 0); }
  ARC.ondas = function (box, f, fim) {
    var F = OND[f], n = F.c.length, P = {}, tent = 0, ok = false;
    var sl = ""; for (var i = 0; i < n; i++) {
      sl += '<div class="aw-c"><p>Onda ' + (i + 1) + "</p>" + slider("A" + i, "Amplitude", 0, 3, 0.5, i ? 0 : 1) + (F.liv.f ? slider("f" + i, "Frequência", 1, 6, 1, i + 1) : '<p class="aw-fx">Frequência ' + F.c[i][1] + "</p>")
        + (F.liv.s ? '<label class="aw-s"><input type="checkbox" data-s="' + i + '"> Invertida</label>' : "") + "</div>"; }
    box.innerHTML = '<div class="aw"><svg class="aw-svg" viewBox="0 0 640 260" role="img" aria-label="Onda-alvo e sua onda"></svg><div class="aw-cs">' + sl + '</div><button class="ax-go">Comparar</button><p class="aw-msg">Some ondas simples até a sua (roxa) cobrir a tracejada. ' + (F.liv.f ? "Frequência é quantas ondas cabem na tela. " : "") + (F.liv.s ? "Invertida começa descendo. " : "") + "A diferença média dá as estrelas.</p></div>";
    var svg = box.querySelector("svg"), msg = box.querySelector(".aw-msg");
    function meu() { var cs = []; for (var i = 0; i < n; i++) { var s = box.querySelector('[data-s="' + i + '"]'); cs.push([P["A" + i], F.liv.f ? P["f" + i] : F.c[i][1], s && s.checked ? 1 : 0]); } return cs; }
    function cam(cs) { var d = ""; for (var k = 0; k <= 320; k++) { var x = k / 320 * 2 * Math.PI, y = onda(cs, x); d += (k ? "L" : "M") + (20 + k * 600 / 320).toFixed(1) + " " + (130 - Math.max(-4.2, Math.min(4.2, y)) * 26).toFixed(1); } return d; }
    function desenha() { leSl(box, P); svg.innerHTML = '<line class="gl" x1="20" y1="130" x2="620" y2="130"/><line class="gl" x1="20" y1="26" x2="620" y2="26"/><line class="gl" x1="20" y1="234" x2="620" y2="234"/><path class="aw-al" d="' + cam(F.c) + '"/><path class="aw-me" d="' + cam(meu()) + '"/>'; }
    box.querySelectorAll("input").forEach(function (i) { i.oninput = i.onchange = desenha; });
    desenha();
    box.querySelector(".ax-go").onclick = function () {
      if (ok) return; tent++; var cs = meu(), e = 0; for (var k = 0; k < 200; k++) { var x = k / 200 * 2 * Math.PI; e += Math.abs(onda(cs, x) - onda(F.c, x)); } e /= 200;
      if (e < 0.02) { ok = true; msg.innerHTML = "<b>Igual à onda-alvo na " + tent + "ª comparação.</b> Toda onda periódica pode ser montada somando senos: é a ideia da série de Fourier."; fim(tent === 1 ? 3 : tent <= 3 ? 2 : 1, tent + " comparações"); }
      else msg.innerHTML = "Diferença média de " + fr(Math.round(e * 100) / 100) + ". " + (e < 0.4 ? "Está perto." : "Compare os picos: quantos são e qual a altura.");
    };
  };

  // ---------- catálogo ----------
  var JOGOS = [
    { id: "balanca", n: "Balança", area: "matematica", tema: "Equações do 1º grau", d: "O que você faz de um lado faz do outro. Isole o x no menor número de passos.", req: 0, custo: 0, fases: BAL.map(function (q) { return lin(q[0], q[1]) + " = " + lin(q[2], q[3]); }) },
    { id: "grafico", n: "Gráfico vivo", area: "fisica", tema: "Cinemática", d: "Programe o carrinho para refazer o gráfico de posição por tempo: velocidade e aceleração viram inclinação e curva.", req: 0, custo: 0, fases: GRA.map(function (q, i) { return i < 5 ? "Velocidade constante" : "Com aceleração"; }) },
    { id: "alvo", n: "Alvo", area: "matematica", tema: "Operações e expressões", d: "Combine os números com + − × ÷ até chegar no alvo. Usar todos vale mais.", req: 6, custo: 120, fases: ALV.map(function (q) { return q[0].join(" · ") + " → " + q[1]; }) },
    { id: "canhao", n: "Canhão", area: "fisica", tema: "Lançamento oblíquo", d: "Ângulo e velocidade para acertar o alvo, com a gravidade da Terra, da Lua, de Marte e de Júpiter.", req: 12, custo: 160, fases: CAN.map(function (q) { return q.m + " · " + q.d + " m" + (q.pw ? " · muro" : "") + (q.h0 ? " · penhasco" : ""); }) },
    { id: "equacao", n: "Conta secreta", area: "matematica", tema: "Ordem das operações", d: "Descubra a conta escondida em 6 palpites. Cada palpite tem que ser uma conta verdadeira.", req: 20, custo: 200, fases: EQS.map(function (q, i) { return "Conta " + (i + 1); }) },
    { id: "raio", n: "Raio", area: "fisica", tema: "Óptica: reflexão", d: "Posicione espelhos para levar o laser até todos os alvos, com o mínimo de espelhos.", req: 30, custo: 240, fases: RAI.map(function (q) { return nAlvos(q.m) + (nAlvos(q.m) > 1 ? " alvos" : " alvo") + " · até " + q.n + " espelhos"; }) },
    { id: "reta", n: "Reta numérica", area: "matematica", tema: "Frações, decimais e porcentagem", d: "Toque onde fica cada número na reta. Estimar o tamanho de frações é o que mais ajuda a entendê-las.", req: 0, custo: 0, fases: ["Frações de 0 a 1", "Frações mais difíceis", "Maiores que 1", "Decimais e porcentagem", "Tudo misturado", "Negativos", "Somas de frações", "Fração de fração", "De 0 a 5", "De −2 a 2"] },
    { id: "funcao", n: "Cometa", area: "matematica", tema: "Funções e gráficos", d: "Mexa nos parâmetros da função para o cometa passar por todas as estrelas: retas, parábolas, módulo e seno.", req: 10, custo: 140, fases: FUN.map(function (q) { return { lin: "Reta", quad: "Parábola", abs: "Módulo", sen: "Seno" }[q.t] + " · " + q.x.length + " estrelas"; }) },
    { id: "vetores", n: "Vetores", area: "fisica", tema: "Soma de vetores", d: "Some vetores ponta com cauda para levar a sonda ao planeta, desviando dos asteroides.", req: 16, custo: 160, fases: VET.map(function (q) { return "Planeta em (" + q.t.join(", ").replace(/-/g, "−") + ")" + (q.o.length ? " · asteroides" : ""); }) },
    { id: "orbita", n: "Órbita", area: "fisica", tema: "Gravitação", d: "Escolha a velocidade de lançamento para entrar em órbita, alcançar estações ou escapar do planeta.", req: 25, custo: 200, fases: ORB.map(function (q) { return { circ: "Órbita circular", apo: "Elipse: ponto mais distante", peri: "Elipse: ponto mais próximo", alvo: "Encontro com a estação", fuga: "Velocidade de escape" }[q.g]; }) },
    { id: "circuito", n: "Circuito", area: "fisica", tema: "Eletricidade", d: "Monte resistores em série e em paralelo para fazer passar a corrente pedida.", req: 35, custo: 220, fases: CIR.map(function (q) { return q.V + " V → " + fr(q.I) + " A"; }) },
    { id: "ondas", n: "Ondas", area: "fisica", tema: "Superposição e Fourier", d: "Some ondas simples até reproduzir a onda-alvo: amplitude, frequência e fase.", req: 45, custo: 260, fases: OND.map(function (q) { return q.c.length + (q.c.length > 1 ? " ondas" : " onda"); }) }];
  JOGOS.sort(function (a, b) { return a.req - b.req; });
  var ICO = {
    balanca: '<path d="M12 3v18M5 21h14M4 7h16M4 7l-3 7a3 3 0 0 0 6 0zM20 7l-3 7a3 3 0 0 0 6 0z"/>',
    grafico: '<path d="M3 3v18h18"/><path d="M6 16l4-5 4 3 6-8"/>',
    alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    canhao: '<path d="M3 20c4-12 10-14 18-10"/><circle cx="21" cy="10" r="1.6"/><path d="M2 21h6"/>',
    equacao: '<rect x="3" y="5" width="4" height="14" rx="1"/><rect x="10" y="5" width="4" height="14" rx="1"/><rect x="17" y="5" width="4" height="14" rx="1"/>',
    raio: '<path d="M2 18L10 10l4 8 8-12"/><path d="M8 4l4 4M18 14l3 3"/>',
    reta: '<path d="M2 14h20M4 11v6M12 11v6M20 11v6"/><path d="M15 4v6"/><circle cx="15" cy="4" r="1.5"/>',
    funcao: '<path d="M3 20C8 20 9 4 14 4s5 9 7 9"/><path d="M6 9l.8 1.6 1.7.3-1.2 1.2.3 1.7-1.6-.8-1.6.8.3-1.7L3.5 11l1.7-.3z"/>',
    vetores: '<path d="M4 20l6-8M10 12l9-5"/><path d="M16 5l3 2-2 3"/><path d="M4 20l15-13" stroke-dasharray="2 3"/>',
    orbita: '<circle cx="12" cy="12" r="3.5"/><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-20 12 12)"/><circle cx="20.5" cy="8.6" r="1.4"/>',
    circuito: '<path d="M3 12h4l1.5-3 3 6 3-6 1.5 3h5"/><path d="M3 12v7h18v-7"/>',
    ondas: '<path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/><path d="M2 18c3-2 6-2 9 0s6 2 9 0" opacity=".6"/>' };
  function ico(id) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICO[id] + "</svg>"; }
  ARC.JOGOS = JOGOS;

  // ---------- telas ----------
  var raiz;
  function estrelas(n, max) { var h = ""; for (var i = 0; i < (max || 3); i++) h += '<i class="' + (i < n ? "on" : "") + '"></i>'; return '<span class="ax-st">' + h + "</span>"; }
  function lista(main) {
    var P = prog(), tot = total(P), maxT = JOGOS.length * 30, prox = JOGOS.filter(function (j) { return !aberto(P, j); })[0];
    var dd = desafio(P), ul = ultimo(P), seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
    var h = '<div class="pt-cab ax-cab ax-cab2"><div><span class="rot">Fliperama de bordo</span><h1>Arcade</h1><p>Cada fase vale até 3 estrelas e a quinta de cada bloco é fase-chefe, que vale o dobro. Estrelas viram fótons e luz.</p></div>'
      + '<dl class="ax-res2"><div><dt>Estrelas</dt><dd>' + tot + "<small>/" + maxT + '</small></dd></div><div><dt>Fótons</dt><dd>' + fotons() + '</dd></div><div><dt>Jogos</dt><dd>' + (prox ? esc(prox.n) + "<small> com " + prox.req + " ★</small>" : JOGOS.length) + "</dd></div></dl></div>"
      + '<div class="ax-dest">'
      + '<a class="ax-dia a-' + dd.j.area + (dd.ok ? " feito" : "") + '" href="#' + dd.j.id + "/" + (dd.f + 1) + '"><span class="ax-dia-ic">' + ico(dd.j.id) + '</span><span class="ax-dia-tx"><small>Desafio do dia' + (dd.seq > 1 ? " · " + dd.seq + " dias seguidos" : "") + "</small><b>" + esc(dd.j.n) + " · fase " + (dd.f + 1) + "</b><i>" + (dd.ok ? "Vencido hoje. Amanhã tem outro, valendo mais." : "Vença hoje e ganhe +" + dd.fot + " fótons e +" + dd.luz + " de luz, além das estrelas.") + "</i></span>" + (dd.ok ? '<span class="ax-dia-ok">Feito</span>' : seta) + "</a>"
      + (ul ? '<a class="ax-cont a-' + ul.j.area + '" href="#' + ul.j.id + (ul.fim ? "" : "/" + (ul.f + 1)) + '"><span class="ax-dia-ic">' + ico(ul.j.id) + '</span><span class="ax-dia-tx"><small>Continuar de onde parou</small><b>' + esc(ul.j.n) + (ul.fim ? "" : " · fase " + (ul.f + 1)) + "</b><i>" + (ul.fim ? "Todas as fases vencidas. Falta fechar as 3 estrelas." : esc(ul.j.fases[ul.f])) + "</i></span>" + seta + "</a>" : "")
      + "</div>"
      + (function () { var A = window.PT_ANO; if (!A) return ""; var fy = String(window.PT_ARC_ANO || ""); return '<div class="ax-anos" role="group" aria-label="Filtrar os jogos por ano"><button type="button" data-axa="" class="' + (fy ? "" : "on") + '">Todos</button>' + A.lista().filter(function (a) { return JOGOS.some(function (j) { return A.jogo(j.id).indexOf(a.y) >= 0; }); }).map(function (a) { return '<button type="button" data-axa="' + a.y + '" class="' + A.cl(a.y) + (fy === String(a.y) ? " on" : "") + '">' + esc(a.l) + "</button>"; }).join("") + "</div>"; })()
      + '<div class="ax-g">' + JOGOS.map(function (j, i) {
        var yj = window.PT_ANO ? PT_ANO.jogo(j.id) : [], fz_ = window.PT_ARC_ANO; if (fz_ && yj.map(String).indexOf(String(fz_)) < 0) return "";
        var ab = aberto(P, j), st = estrelasDe(P, j.id), nf = Object.keys(P[j.id] || {}).filter(function (k) { return P[j.id][k] > 0; }).length;
        return '<article class="ax-j a-' + j.area + (ab ? "" : " fecha") + '" style="--i:' + i + '"><div class="ax-capa">' + ico(j.id) + '<span class="ax-tema">' + esc(j.tema) + "</span>" + (yj.length ? '<span class="ax-ys">' + yj.filter(function (y) { return typeof y === "number"; }).map(function (y) { return PT_ANO.selo(y); }).join("") + "</span>" : "") + "</div>"
          + '<div class="ax-in"><h3>' + esc(j.n) + "</h3><p>" + esc(j.d) + '</p><div class="ax-pr"><span>' + nf + "/10 fases</span>" + '<span>★ ' + st + "/30</span></div>"
          + (ab ? '<a class="ax-bt" href="#' + j.id + '">' + (nf ? "Continuar" : "Jogar") + "</a>" : '<div class="ax-tr"><span>Abre com ' + j.req + " estrelas (faltam " + (j.req - tot) + ')</span><button class="ax-bt sec" data-compra="' + j.id + '">Abrir já por ' + j.custo + " fótons</button></div>") + "</div></article>";
      }).join("") + "</div>"
      + '<p class="ax-nota">Por que esses jogos: quebra-cabeças e simulações com fases que sobem aos poucos são o formato de jogo que mais ajuda a aprender; por isso aqui não tem cronômetro. Cada jogo treina um assunto das aulas, e o conteúdo correspondente indica o jogo no fim da teoria.</p>';
    main.innerHTML = h;
  }
  function jogo(main, j, fSel) {
    var P = prog(); if (!aberto(P, j)) { location.hash = ""; return; }
    var o = P[j.id] || {}, f = fSel;
    if (f == null) { f = 0; while (f < 9 && (o[f] || 0) > 0) f++; }
    if (!faseAberta(P, j, f)) f = 0;
    try { localStorage.setItem("pt_arc_ult", JSON.stringify({ id: j.id, f: f })); } catch (e) {}
    var dD = desafio(P), ehDia = dD.j.id === j.id && dD.f === f && !dD.ok, vt = volta();
    main.innerHTML = '<div class="ax-top a-' + j.area + '"><a class="ax-volta" href="#">← Arcade</a><div class="ax-tt">' + ico(j.id) + '<div><small>' + esc(j.tema) + "</small><h1>" + esc(j.n) + '</h1></div></div><span class="ax-tot">★ ' + estrelasDe(P, j.id) + "/30</span></div>"
      + '<div class="ax-mapa a-' + j.area + '">' + j.fases.map(function (t, i) { var ab = faseAberta(P, j, i), e = o[i] || 0; return '<a class="ax-f' + (i === f ? " at" : "") + (ab ? "" : " fecha") + (chefe(i) ? " chefe" : "") + (e ? " feita" : "") + '"' + (ab ? ' href="#' + j.id + "/" + (i + 1) + '"' : "") + ' title="' + esc(t) + '"><b>' + (chefe(i) ? "★" : i + 1) + "</b>" + estrelas(e) + "</a>"; }).join("") + "</div>"
      + '<section class="ax-palco a-' + j.area + '"><header><span class="ax-fn">' + (chefe(f) ? "Fase-chefe · " : "Fase ") + (f + 1) + " de 10</span><h2>" + esc(j.fases[f]) + '</h2><span class="ax-melhor">' + (o[f] ? "Seu melhor: " + estrelas(o[f]) : "Ainda sem estrelas") + "</span>" + (ehDia ? '<span class="ax-selo-dia">Desafio do dia · +' + dD.fot + " fótons</span>" : "") + '</header><div class="ax-box"></div><div class="ax-fim" hidden></div></section>';
    var box = main.querySelector(".ax-box"), fimEl = main.querySelector(".ax-fim");
    ARC._tecla = null; ARC._resize = null;
    ARC[j.id](box, f, function (est, det) {
      if (!est) return;
      var r = premia(j, f, est), bd = premiaDia(j, f), P2 = prog(), prox = f < 9 && faseAberta(P2, j, f + 1);
      // 23/12 (V62): quinto desafio da fase da história vencido = fase concluída, com a volta ao mapa
      var fech = false; if (vt && vt.j === j.id) { fech = true; for (var qv = vt.p * 5; qv < vt.p * 5 + 5; qv++) if (!((P2[j.id] || {})[qv] > 0)) fech = false; }
      if (fech && !vt.ja && !vt.fez) { vt.fez = 1; try { sessionStorage.setItem("pt_volta", JSON.stringify(vt)); } catch (e) {} setTimeout(function () { if (window.PT_FASE_FESTA) window.PT_FASE_FESTA(vt); }, 1500); }
      fimEl.hidden = false;
      fimEl.innerHTML = '<div class="ax-ok">' + estrelas(est) + "<div><b>" + (est === 3 ? "Fase perfeita" : "Fase concluída") + "</b><small>" + (r ? "+" + r.fot + " fótons · +" + r.nov * 5 + " de luz" : "Sem estrela nova desta vez: seu melhor continua " + (P2[j.id][f] || est) + ".") + "</small>" + (bd ? '<small class="ax-bd">Desafio do dia vencido: +' + bd.fot + " fótons e +" + bd.luz + " de luz" + (bd.seq > 1 ? " · " + bd.seq + " dias seguidos" : "") + "</small>" : "") + "</div>"
        + (est < 3 ? '<a class="ax-bt sec" href="#' + j.id + "/" + (f + 1) + '" data-again>Tentar 3 estrelas</a>' : "") + (vt && !fech ? '<a class="ax-bt sec" href="' + esc(vt.url) + '">Voltar à fase da história</a>' : "") + (fech ? '<a class="ax-bt" href="' + esc(vt.url) + '">Fase da história vencida · voltar ao mapa</a>' : prox && !(window.PT_CENA && PT_CENA() && vt && vt.j === j.id && f + 1 >= vt.p * 5 + 5) ? '<a class="ax-bt" href="#' + j.id + "/" + (f + 2) + '">Próxima fase</a>' : f === 9 ? '<a class="ax-bt" href="#">Voltar ao Arcade</a>' : "") + "</div>";
      if (bd) try { document.dispatchEvent(new CustomEvent("pt:arcade", { detail: { jogo: j.id, fase: f, est: est, dia: 1 } })); } catch (e) {}
      main.querySelectorAll(".ax-f").forEach(function (a, i) { var e = (P2[j.id] || {})[i] || 0; a.querySelector(".ax-st").outerHTML = estrelas(e); a.classList.toggle("feita", e > 0); if (faseAberta(P2, j, i) && a.classList.contains("fecha")) { a.classList.remove("fecha"); a.href = "#" + j.id + "/" + (i + 1); } });
      main.querySelector(".ax-tot").textContent = "★ " + estrelasDe(P2, j.id) + "/30";
      if (r) try { document.dispatchEvent(new CustomEvent("pt:arcade", { detail: { jogo: j.id, fase: f, est: est } })); } catch (e) {}
      if (est === 3 && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) { var cf = el("div", "ax-cf"); for (var q = 0; q < 26; q++) cf.innerHTML += '<i style="--x:' + (Math.random() * 100).toFixed(1) + "%;--d:" + (Math.random() * 0.5).toFixed(2) + "s;--r:" + Math.round(Math.random() * 360) + 'deg"></i>'; fimEl.appendChild(cf); setTimeout(function () { cf.remove(); }, 2600); }
    });
    var ag = fimEl.parentNode; ag.addEventListener("click", function (e) { if (e.target.closest("[data-again]")) { e.preventDefault(); jogo(main, j, f); } });
  }
  function rota(main) {
    var m = (location.hash || "").replace("#", "").split("/"), j = JOGOS.filter(function (x) { return x.id === m[0]; })[0];
    if (j) jogo(main, j, m[1] ? Math.max(0, Math.min(9, +m[1] - 1)) : null); else lista(main);
    window.scrollTo({ top: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });
  }
  window.PT_ARCADE = function (main, R) {
    raiz = R; rota(main);
    window.addEventListener("hashchange", function () { rota(main); });
    document.addEventListener("keydown", function (e) { if (ARC._tecla) ARC._tecla(e); });
    window.addEventListener("resize", function () { if (ARC._resize) ARC._resize(); });
    main.addEventListener("click", function (e) {
      var fa = e.target.closest("[data-axa]"); if (fa) { window.PT_ARC_ANO = fa.getAttribute("data-axa"); return lista(main); }
      var b = e.target.closest("[data-compra]"); if (!b) return; var j = JOGOS.filter(function (x) { return x.id === b.getAttribute("data-compra"); })[0];
      if (compra(j)) { location.hash = j.id; } else { b.textContent = "Faltam " + (j.custo - fotons()) + " fótons"; b.disabled = true; }
    });
  };
  // 28/12 (V76): um quebra-cabeça solto, dentro da cena do Modo História. Devolve o nome da fase.
  var SOLTO = 0;
  window.PT_ARCADE_JOGA = function (box, id, f, fim) {
    var j = JOGOS.filter(function (x) { return x.id === id; })[0]; ARC._tecla = null; ARC._resize = null;
    if (!SOLTO) { SOLTO = 1; document.addEventListener("keydown", function (e) { if (ARC._tecla) ARC._tecla(e); }); window.addEventListener("resize", function () { if (ARC._resize) ARC._resize(); }); }
    ARC[id](box, f, function (e) { if (e) premia(j, f, e); fim(e); }); return j.fases[f];
  };
  window.PT_ARCADE_PARA = function () { ARC._tecla = null; ARC._resize = null; };
  window.PT_ARCADE_JOGOS = JOGOS.map(function (j) { return { id: j.id, n: j.n, tema: j.tema, area: j.area }; });
  window.PT_ARCADE_TESTE = { FUN: FUN, FAM: FAM, VET: VET, vetMin: vetMin, ORB: ORB, orbita: orbita, orbOk: orbOk, CIR: CIR, cirSol: cirSol, OND: OND, RET: RET, numV: numV, melhor: melhor, avalia: avalia, voo: voo, traca: traca, RAI: RAI, ALV: ALV, EQS: EQS, CAN: CAN, curva: curva, GRA: GRA };
})();
