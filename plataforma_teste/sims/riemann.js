/* Estrela Negra · Laboratório · Integral como soma de retângulos (16/12/2026)
   Somas de Riemann (esquerda, direita, ponto médio), trapézio e Simpson contra a integral exata; o gráfico mostra o erro caindo com n (escala log). */
(function () {
  var F = {
    par: { f: function (x) { return x * x; }, P: function (x) { return x * x * x / 3; }, t: "x²", xr: [-0.3, 3.3] },
    sen: { f: Math.sin, P: function (x) { return -Math.cos(x); }, t: "sen x", xr: [-0.3, 6.6] },
    exp: { f: function (x) { return Math.exp(-x * x); }, P: null, t: "e^(−x²)", xr: [-3, 3] },
    inv: { f: function (x) { return 1 / x; }, P: Math.log, t: "1/x", xr: [0.4, 6], min: 0.5 },
    raiz: { f: Math.sqrt, P: function (x) { return 2 / 3 * Math.pow(x, 1.5); }, t: "√x", xr: [-0.2, 5], min: 0 }
  };
  function simpson(f, a, b, n) { n = n % 2 ? n + 1 : n; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }
  function soma(f, a, b, n, m) {
    var h = (b - a) / n, s = 0;
    if (m === "simp") return simpson(f, a, b, n);
    for (var i = 0; i < n; i++) { var x = a + i * h; s += m === "esq" ? f(x) : m === "dir" ? f(x + h) : m === "meio" ? f(x + h / 2) : (f(x) + f(x + h)) / 2; }
    return s * h;
  }
  function monta(el) {
    var U = window.EN_UI;
    var A = U.monta(el, {
      hud: [["n", "n", ""], ["S", "soma", ""]],
      sel: [["fn", "Função", [["par", "x²"], ["sen", "sen x"], ["exp", "e^(−x²) (sem primitiva elementar)"], ["inv", "1/x"], ["raiz", "√x"]]],
            ["m", "Regra", [["esq", "Retângulos pela esquerda"], ["dir", "Retângulos pela direita"], ["meio", "Ponto médio"], ["trap", "Trapézios"], ["simp", "Simpson (parábolas)"]]]],
      sl: [["a", "Limite a", 0, 3, 0, 0.05, "", 2], ["b", "Limite b", 0.5, 3, 2, 0.05, "", 2], ["n", "Subdivisões n", 1, 100, 6, 1, "", 0]],
      bt: [["mais", "Dobrar n", "sm-go"], ["menos", "Metade"]],
      rs: [["S", "Soma aproximada"], ["I", "Integral exata"], ["e", "Erro"], ["er", "Erro relativo"]],
      nota: "Cada retângulo tem base Δx = (b − a)/n e altura f(x) num ponto da faixa. Com n crescendo, a soma tende à integral. Repare no gráfico: dobrar n divide o erro por 2 nos retângulos laterais, por 4 no ponto médio e no trapézio e por 16 em Simpson. Área abaixo do eixo conta com sinal negativo."
    });
    var c = A.cv.getContext("2d");
    function limites() {
      var g = F[A.P.fn], ia = el.querySelector('[data-i="a"]'), ib = el.querySelector('[data-i="b"]'), lo = g.min != null ? g.min : g.xr[0] + 0.3, hi = g.xr[1] - 0.3;
      ia.min = ib.min = lo; ia.max = ib.max = hi;
      if (+ia.value < lo || +ia.value > hi) ia.value = lo; if (+ib.value < lo || +ib.value > hi) ib.value = Math.min(hi, lo + (hi - lo) * 0.6); A.le();
    }
    function exata(g, a, b) { return g.P ? g.P(b) - g.P(a) : simpson(g.f, a, b, 4000); }
    function desenha() {
      var S = U.dpi(A.cv, Math.max(250, Math.min(330, A.cv.clientWidth * 0.46))), g = F[A.P.fn], a = Math.min(A.P.a, A.P.b), b = Math.max(A.P.a, A.P.b), n = A.P.n, mm = A.P.m;
      if (b - a < 0.05) b = a + 0.05;
      var ys = []; for (var k = 0; k <= 200; k++) ys.push(g.f(g.xr[0] + (g.xr[1] - g.xr[0]) * k / 200));
      var y0 = Math.min(0, Math.min.apply(null, ys)), y1 = Math.max(0.5, Math.max.apply(null, ys)); y1 += (y1 - y0) * 0.12; y0 -= (y1 - y0) * 0.06;
      U.fundo(c, S);
      var m = 18, X = function (x) { return m + (S.w - 2 * m) * (x - g.xr[0]) / (g.xr[1] - g.xr[0]); }, Y = function (y) { return S.h - m - (S.h - 2 * m) * (y - y0) / (y1 - y0); };
      c.strokeStyle = "rgba(255,255,255,.3)"; c.lineWidth = 1; c.beginPath(); c.moveTo(m, Y(0)); c.lineTo(S.w - m, Y(0)); c.stroke();
      var h = (b - a) / n;
      if (mm === "simp") {
        var nn = n % 2 ? n + 1 : n, hh = (b - a) / nn;
        for (var i = 0; i < nn; i += 2) { var xa = a + i * hh, fa = g.f(xa), fm = g.f(xa + hh), fb = g.f(xa + 2 * hh);
          c.beginPath(); c.moveTo(X(xa), Y(0));
          for (var t = 0; t <= 20; t++) { var u = t / 20 * 2, L0 = (u - 1) * (u - 2) / 2, L1 = -u * (u - 2), L2 = u * (u - 1) / 2; c.lineTo(X(xa + u * hh), Y(fa * L0 + fm * L1 + fb * L2)); }
          c.lineTo(X(xa + 2 * hh), Y(0)); c.closePath(); c.fillStyle = "rgba(135,98,243,.32)"; c.fill(); c.strokeStyle = U.LILAS; c.stroke(); }
      } else for (i = 0; i < n; i++) {
        var x = a + i * h, yl = g.f(x), yr = g.f(x + h), hy = mm === "esq" ? yl : mm === "dir" ? yr : g.f(x + h / 2);
        c.beginPath();
        if (mm === "trap") { c.moveTo(X(x), Y(0)); c.lineTo(X(x), Y(yl)); c.lineTo(X(x + h), Y(yr)); c.lineTo(X(x + h), Y(0)); }
        else { c.moveTo(X(x), Y(0)); c.lineTo(X(x), Y(hy)); c.lineTo(X(x + h), Y(hy)); c.lineTo(X(x + h), Y(0)); }
        c.closePath(); c.fillStyle = hy < 0 && mm !== "trap" ? "rgba(224,102,63,.3)" : "rgba(135,98,243,.32)"; c.fill(); c.strokeStyle = n > 60 ? "rgba(185,162,255,.35)" : U.LILAS; c.stroke();
        if (mm === "meio" && n <= 30) { c.beginPath(); c.arc(X(x + h / 2), Y(hy), 2.5, 0, 7); c.fillStyle = "#fff"; c.fill(); }
      }
      c.strokeStyle = "#fff"; c.lineWidth = 2.2; c.beginPath();
      for (k = 0; k <= 400; k++) { var xx = g.xr[0] + (g.xr[1] - g.xr[0]) * k / 400; if (g.min != null && xx < g.min - 0.15) continue; var yy = g.f(xx); if (!isFinite(yy) || yy > y1 + 2) continue; k && c.lineTo ? c.lineTo(X(xx), Y(yy)) : c.moveTo(X(xx), Y(yy)); }
      c.stroke();
      c.strokeStyle = "rgba(255,255,255,.5)"; c.setLineDash([4, 4]); c.lineWidth = 1; [a, b].forEach(function (v) { c.beginPath(); c.moveTo(X(v), m); c.lineTo(X(v), S.h - m); c.stroke(); }); c.setLineDash([]);
      c.font = "12px 'Space Grotesk',sans-serif"; c.fillStyle = "#B9B4C4"; c.fillText("a", X(a) - 4, S.h - 4); c.fillText("b", X(b) - 4, S.h - 4); c.fillText("f(x) = " + g.t, m + 6, m + 14);
      var Sx = soma(g.f, a, b, n, mm), I = exata(g, a, b), err = Math.abs(Sx - I);
      A.hud("n", n); A.hud("S", U.fmt(Sx, 4));
      A.rs("S", U.fmt(Sx, 5)); A.rs("I", U.fmt(I, 5) + (g.P ? "" : " *")); A.rs("e", err < 1e-9 ? "< 10⁻⁹" : err.toExponential(2).replace(".", ",").replace("e-", " × 10^-").replace("e+", " × 10^")); A.rs("er", Math.abs(I) > 1e-9 ? U.fmt(100 * err / Math.abs(I), 3) + "%" : "–");
      var cores = { esq: U.LARANJA, dir: U.AZUL, meio: U.VERDE, trap: U.CINZA, simp: U.ROXO }, nomes = { esq: "esq.", dir: "dir.", meio: "meio", trap: "trap.", simp: "Simpson" }, ser = [];
      ["esq", "meio", "trap", "simp"].concat(mm === "dir" ? ["dir"] : []).forEach(function (r) {
        var pts = []; for (var j = 1; j <= 100; j++) { var e = Math.abs(soma(g.f, a, b, r === "simp" ? 2 * Math.ceil(j / 2) : j, r) - I); pts.push([j, Math.log10(Math.max(1e-12, e))]); }
        ser.push({ c: cores[r], rot: nomes[r], yr: [-12, 1], pts: pts, lw: r === mm ? 2.6 : 1.1 });
      });
      var lo = 1, hi = -12; ser.forEach(function (z) { z.pts.forEach(function (q) { lo = Math.min(lo, q[1]); hi = Math.max(hi, q[1]); }); });
      lo = Math.max(-12, Math.floor(lo)); hi = Math.ceil(hi + 0.2); if (hi - lo < 2) lo = hi - 2;
      ser.forEach(function (z) { z.yr = [lo, hi]; });
      U.graf(A.gr, { xr: [1, 100], xl: "n  ·  erro (escala log: 10^" + lo + " a 10^" + hi + ")", xd: 0, marcas: [[n, "n atual"]], series: ser });
    }
    var ult = ""; A.laco(function () { var k = JSON.stringify(A.P) + A.cv.clientWidth; if (k !== ult) { ult = k; desenha(); } });  // só redesenha quando algo muda
    A.mudou(function (id) { if (id === "fn") limites(); });
    A.on("mais", function () { A.set("n", Math.min(100, A.P.n * 2)); });
    A.on("menos", function () { A.set("n", Math.max(1, Math.round(A.P.n / 2))); });
    limites();
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.riemann = monta;
})();
