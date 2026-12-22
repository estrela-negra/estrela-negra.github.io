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
  function aberto(P, j) { return !j.req || total(P) >= j.req || !!(P._abre && P._abre[j.id]); }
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

  // ---------- catálogo ----------
  var JOGOS = [
    { id: "balanca", n: "Balança", area: "matematica", tema: "Equações do 1º grau", d: "O que você faz de um lado faz do outro. Isole o x no menor número de passos.", req: 0, custo: 0, fases: BAL.map(function (q) { return lin(q[0], q[1]) + " = " + lin(q[2], q[3]); }) },
    { id: "grafico", n: "Gráfico vivo", area: "fisica", tema: "Cinemática", d: "Programe o carrinho para refazer o gráfico de posição por tempo: velocidade e aceleração viram inclinação e curva.", req: 0, custo: 0, fases: GRA.map(function (q, i) { return i < 5 ? "Velocidade constante" : "Com aceleração"; }) },
    { id: "alvo", n: "Alvo", area: "matematica", tema: "Operações e expressões", d: "Combine os números com + − × ÷ até chegar no alvo. Usar todos vale mais.", req: 6, custo: 120, fases: ALV.map(function (q) { return q[0].join(" · ") + " → " + q[1]; }) },
    { id: "canhao", n: "Canhão", area: "fisica", tema: "Lançamento oblíquo", d: "Ângulo e velocidade para acertar o alvo, com a gravidade da Terra, da Lua, de Marte e de Júpiter.", req: 12, custo: 160, fases: CAN.map(function (q) { return q.m + " · " + q.d + " m" + (q.pw ? " · muro" : "") + (q.h0 ? " · penhasco" : ""); }) },
    { id: "equacao", n: "Conta secreta", area: "matematica", tema: "Ordem das operações", d: "Descubra a conta escondida em 6 palpites. Cada palpite tem que ser uma conta verdadeira.", req: 20, custo: 200, fases: EQS.map(function (q, i) { return "Conta " + (i + 1); }) },
    { id: "raio", n: "Raio", area: "fisica", tema: "Óptica: reflexão", d: "Posicione espelhos para levar o laser até todos os alvos, com o mínimo de espelhos.", req: 30, custo: 240, fases: RAI.map(function (q) { return nAlvos(q.m) + (nAlvos(q.m) > 1 ? " alvos" : " alvo") + " · até " + q.n + " espelhos"; }) }];
  var ICO = {
    balanca: '<path d="M12 3v18M5 21h14M4 7h16M4 7l-3 7a3 3 0 0 0 6 0zM20 7l-3 7a3 3 0 0 0 6 0z"/>',
    grafico: '<path d="M3 3v18h18"/><path d="M6 16l4-5 4 3 6-8"/>',
    alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    canhao: '<path d="M3 20c4-12 10-14 18-10"/><circle cx="21" cy="10" r="1.6"/><path d="M2 21h6"/>',
    equacao: '<rect x="3" y="5" width="4" height="14" rx="1"/><rect x="10" y="5" width="4" height="14" rx="1"/><rect x="17" y="5" width="4" height="14" rx="1"/>',
    raio: '<path d="M2 18L10 10l4 8 8-12"/><path d="M8 4l4 4M18 14l3 3"/>' };
  function ico(id) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICO[id] + "</svg>"; }
  ARC.JOGOS = JOGOS;

  // ---------- telas ----------
  var raiz;
  function estrelas(n, max) { var h = ""; for (var i = 0; i < (max || 3); i++) h += '<i class="' + (i < n ? "on" : "") + '"></i>'; return '<span class="ax-st">' + h + "</span>"; }
  function lista(main) {
    var P = prog(), tot = total(P), maxT = JOGOS.length * 30, prox = JOGOS.filter(function (j) { return !aberto(P, j); })[0];
    var h = '<div class="pt-cab ax-cab"><span class="rot">Estudo</span><h1>Arcade</h1><p>Jogos de matemática e física em fases. Cada fase vale até 3 estrelas; a cada 5 fases vem uma fase-chefe, que vale o dobro. Estrelas novas viram fótons para a loja e luz para o ranking, e abrem os próximos jogos.</p></div>'
      + '<div class="ax-res"><div><small>Suas estrelas</small><b>' + tot + '<span> / ' + maxT + '</span></b><span class="ax-bar"><i style="width:' + Math.round(100 * tot / maxT) + '%"></i></span></div>'
      + '<div><small>Próximo jogo</small><b class="ax-px">' + (prox ? esc(prox.n) + "<span> com " + prox.req + " estrelas</span>" : "Todos abertos") + '</b></div><div><small>Fótons</small><b>' + fotons() + "</b></div></div>"
      + '<div class="ax-g">' + JOGOS.map(function (j, i) {
        var ab = aberto(P, j), st = estrelasDe(P, j.id), nf = Object.keys(P[j.id] || {}).filter(function (k) { return P[j.id][k] > 0; }).length;
        return '<article class="ax-j a-' + j.area + (ab ? "" : " fecha") + '" style="--i:' + i + '"><div class="ax-capa">' + ico(j.id) + '<span class="ax-tema">' + esc(j.tema) + "</span></div>"
          + '<div class="ax-in"><h3>' + esc(j.n) + "</h3><p>" + esc(j.d) + '</p><div class="ax-pr"><span>' + nf + "/10 fases</span>" + '<span>★ ' + st + "/30</span></div>"
          + (ab ? '<a class="ax-bt" href="#' + j.id + '">' + (nf ? "Continuar" : "Jogar") + "</a>" : '<div class="ax-tr"><span>Abre com ' + j.req + " estrelas (faltam " + (j.req - tot) + ')</span><button class="ax-bt sec" data-compra="' + j.id + '">Abrir já por ' + j.custo + " fótons</button></div>") + "</div></article>";
      }).join("") + "</div>"
      + '<p class="ax-nota">Por que esses jogos: quebra-cabeças e simulações com fases que sobem aos poucos são o formato de jogo que mais ajuda a aprender; por isso aqui não tem cronômetro. Cada jogo treina um assunto dos conteúdos de apoio, e o conteúdo correspondente indica o jogo no fim da teoria.</p>';
    main.innerHTML = h;
  }
  function jogo(main, j, fSel) {
    var P = prog(); if (!aberto(P, j)) { location.hash = ""; return; }
    var o = P[j.id] || {}, f = fSel;
    if (f == null) { f = 0; while (f < 9 && (o[f] || 0) > 0) f++; }
    if (!faseAberta(P, j, f)) f = 0;
    main.innerHTML = '<div class="ax-top a-' + j.area + '"><a class="ax-volta" href="#">← Arcade</a><div class="ax-tt">' + ico(j.id) + '<div><small>' + esc(j.tema) + "</small><h1>" + esc(j.n) + '</h1></div></div><span class="ax-tot">★ ' + estrelasDe(P, j.id) + "/30</span></div>"
      + '<div class="ax-mapa a-' + j.area + '">' + j.fases.map(function (t, i) { var ab = faseAberta(P, j, i), e = o[i] || 0; return '<a class="ax-f' + (i === f ? " at" : "") + (ab ? "" : " fecha") + (chefe(i) ? " chefe" : "") + (e ? " feita" : "") + '"' + (ab ? ' href="#' + j.id + "/" + (i + 1) + '"' : "") + ' title="' + esc(t) + '"><b>' + (chefe(i) ? "★" : i + 1) + "</b>" + estrelas(e) + "</a>"; }).join("") + "</div>"
      + '<section class="ax-palco a-' + j.area + '"><header><span class="ax-fn">' + (chefe(f) ? "Fase-chefe · " : "Fase ") + (f + 1) + " de 10</span><h2>" + esc(j.fases[f]) + '</h2><span class="ax-melhor">' + (o[f] ? "Seu melhor: " + estrelas(o[f]) : "Ainda sem estrelas") + '</span></header><div class="ax-box"></div><div class="ax-fim" hidden></div></section>';
    var box = main.querySelector(".ax-box"), fimEl = main.querySelector(".ax-fim");
    ARC._tecla = null; ARC._resize = null;
    ARC[j.id](box, f, function (est, det) {
      if (!est) return;
      var r = premia(j, f, est), P2 = prog(), prox = f < 9 && faseAberta(P2, j, f + 1);
      fimEl.hidden = false;
      fimEl.innerHTML = '<div class="ax-ok">' + estrelas(est) + "<div><b>" + (est === 3 ? "Fase perfeita" : "Fase concluída") + "</b><small>" + (r ? "+" + r.fot + " fótons · +" + r.nov * 5 + " de luz" : "Sem estrela nova desta vez: seu melhor continua " + (P2[j.id][f] || est) + ".") + "</small></div>"
        + (est < 3 ? '<a class="ax-bt sec" href="#' + j.id + "/" + (f + 1) + '" data-again>Tentar 3 estrelas</a>' : "") + (prox ? '<a class="ax-bt" href="#' + j.id + "/" + (f + 2) + '">Próxima fase</a>' : f === 9 ? '<a class="ax-bt" href="#">Voltar ao Arcade</a>' : "") + "</div>";
      main.querySelectorAll(".ax-f").forEach(function (a, i) { var e = (P2[j.id] || {})[i] || 0; a.querySelector(".ax-st").outerHTML = estrelas(e); a.classList.toggle("feita", e > 0); if (faseAberta(P2, j, i) && a.classList.contains("fecha")) { a.classList.remove("fecha"); a.href = "#" + j.id + "/" + (i + 1); } });
      main.querySelector(".ax-tot").textContent = "★ " + estrelasDe(P2, j.id) + "/30";
      if (r) try { document.dispatchEvent(new CustomEvent("pt:arcade", { detail: { jogo: j.id, fase: f, est: est } })); } catch (e) {}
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
      var b = e.target.closest("[data-compra]"); if (!b) return; var j = JOGOS.filter(function (x) { return x.id === b.getAttribute("data-compra"); })[0];
      if (compra(j)) { location.hash = j.id; } else { b.textContent = "Faltam " + (j.custo - fotons()) + " fótons"; b.disabled = true; }
    });
  };
  window.PT_ARCADE_JOGOS = JOGOS.map(function (j) { return { id: j.id, n: j.n, tema: j.tema, area: j.area }; });
  window.PT_ARCADE_TESTE = { melhor: melhor, avalia: avalia, voo: voo, traca: traca, RAI: RAI, ALV: ALV, EQS: EQS, CAN: CAN, curva: curva, GRA: GRA };
})();
