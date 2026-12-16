/* Estrela Negra · Laboratório · Derivada: da secante à tangente (16/12/2026)
   f'(x₀) = lim_{h→0} [f(x₀+h) − f(x₀)] / h. O aluno encolhe h e vê a secante virar tangente; o gráfico de baixo é f'(x). */
(function () {
  var F = {
    sen: { f: Math.sin, d: Math.cos, t: "f(x) = sen x", xr: [-6.5, 6.5], yr: [-1.8, 1.8] },
    par: { f: function (x) { return x * x / 2; }, d: function (x) { return x; }, t: "f(x) = x²/2", xr: [-4, 4], yr: [-1.5, 8] },
    cub: { f: function (x) { return x * x * x / 3 - x; }, d: function (x) { return x * x - 1; }, t: "f(x) = x³/3 − x", xr: [-3, 3], yr: [-3, 3] },
    exp: { f: Math.exp, d: Math.exp, t: "f(x) = eˣ", xr: [-3, 2.5], yr: [-1, 10] },
    ln: { f: Math.log, d: function (x) { return 1 / x; }, t: "f(x) = ln x", xr: [0.05, 6], yr: [-3, 2.2], min: 0.1 },
    abs: { f: Math.abs, d: function (x) { return x > 0 ? 1 : x < 0 ? -1 : NaN; }, t: "f(x) = |x|", xr: [-3, 3], yr: [-0.5, 3] }
  };
  function monta(el) {
    var U = window.EN_UI;
    var A = U.monta(el, {
      hud: [["fx", "f(x₀)", ""], ["sec", "secante", ""], ["tg", "f′(x₀)", ""]],
      sel: [["fn", "Função", [["sen", "sen x"], ["par", "x²/2"], ["cub", "x³/3 − x"], ["exp", "eˣ"], ["ln", "ln x"], ["abs", "|x| (bico em 0)"]]]],
      sl: [["x0", "Ponto x₀", -3, 3, 1, 0.01, "", 2], ["h", "Passo h", -2, 2, 1.5, 0.001, "", 3]],
      bt: [["anima", "h → 0", "sm-go"], ["inv", "Trocar o lado de h"], ["tg", "Mostrar tangente", "on"]],
      rs: [["q", "[f(x₀+h) − f(x₀)] / h"], ["d", "Derivada exata f′(x₀)"], ["err", "Diferença"], ["ang", "Inclinação da tangente"]],
      nota: "A secante passa por dois pontos do gráfico. Quando h encolhe, o segundo ponto escorrega até o primeiro e a inclinação da secante tende à da tangente: isso é a derivada. Em |x|, os limites pela esquerda e pela direita não batem em x₀ = 0, então a derivada não existe ali."
    });
    var c = A.cv.getContext("2d"), anim = 0, mostraTg = true;
    function ajusta() { var g = F[A.P.fn], i = el.querySelector('[data-i="x0"]'); i.min = Math.max(g.xr[0] + 0.3, g.min || -99); i.max = g.xr[1] - 0.3; if (+i.value < +i.min || +i.value > +i.max) i.value = g.min ? 1 : 0.8; A.le(); }
    function desenha() {
      var S = U.dpi(A.cv, Math.max(260, Math.min(340, A.cv.clientWidth * 0.48))), g = F[A.P.fn], x0 = A.P.x0, h = A.P.h;
      if (Math.abs(h) < 1e-4) h = h < 0 ? -1e-4 : 1e-4;
      if (g.min && x0 + h < g.min * 0.5) h = g.min * 0.5 - x0;
      U.fundo(c, S);
      var m = 18, X = function (x) { return m + (S.w - 2 * m) * (x - g.xr[0]) / (g.xr[1] - g.xr[0]); }, Y = function (y) { return S.h - m - (S.h - 2 * m) * (y - g.yr[0]) / (g.yr[1] - g.yr[0]); };
      c.strokeStyle = "rgba(255,255,255,.08)"; c.lineWidth = 1;
      for (var gx = Math.ceil(g.xr[0]); gx <= g.xr[1]; gx++) { c.beginPath(); c.moveTo(X(gx), m); c.lineTo(X(gx), S.h - m); c.stroke(); }
      c.strokeStyle = "rgba(255,255,255,.3)"; c.beginPath(); c.moveTo(m, Y(0)); c.lineTo(S.w - m, Y(0)); if (g.xr[0] < 0) { c.moveTo(X(0), m); c.lineTo(X(0), S.h - m); } c.stroke();
      c.strokeStyle = "#fff"; c.lineWidth = 2.2; c.beginPath(); var ok = false;
      for (var k = 0; k <= 400; k++) { var x = g.xr[0] + (g.xr[1] - g.xr[0]) * k / 400, y = g.f(x); if (!isFinite(y) || y < g.yr[0] - 5 || y > g.yr[1] + 5) { ok = false; continue; } ok ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y)); ok = true; }
      c.stroke();
      var y0 = g.f(x0), y1 = g.f(x0 + h), q = (y1 - y0) / h, d = g.d(x0), L = (g.xr[1] - g.xr[0]);
      function reta(s, cor, lw, tr) { c.strokeStyle = cor; c.lineWidth = lw; if (tr) c.setLineDash([6, 5]); c.beginPath(); c.moveTo(X(x0 - L), Y(y0 - s * L)); c.lineTo(X(x0 + L), Y(y0 + s * L)); c.stroke(); c.setLineDash([]); }
      if (mostraTg && isFinite(d)) reta(d, U.LILAS, 1.6, true);
      reta(q, U.LARANJA, 2.2);
      // degrau Δx, Δy
      c.strokeStyle = "rgba(224,102,63,.6)"; c.lineWidth = 1.2; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(X(x0), Y(y0)); c.lineTo(X(x0 + h), Y(y0)); c.lineTo(X(x0 + h), Y(y1)); c.stroke(); c.setLineDash([]);
      c.font = "12px 'Space Grotesk',sans-serif"; c.fillStyle = "#F2A68C"; c.fillText("h", X(x0 + h / 2) - 4, Y(y0) + (y1 > y0 ? 16 : -8)); c.fillText("Δy", X(x0 + h) + 6, Y((y0 + y1) / 2));
      [[x0, y0, "#fff"], [x0 + h, y1, U.LARANJA]].forEach(function (p) { c.beginPath(); c.arc(X(p[0]), Y(p[1]), 5, 0, 7); c.fillStyle = p[2]; c.fill(); });
      c.fillStyle = "#B9B4C4"; c.fillText(g.t, m + 6, m + 14);
      A.hud("fx", U.fmt(y0, 3)); A.hud("sec", U.fmt(q, 3)); A.hud("tg", isFinite(d) ? U.fmt(d, 3) : "não existe");
      A.rs("q", U.fmt(q, 4)); A.rs("d", isFinite(d) ? U.fmt(d, 4) : "não existe"); A.rs("err", isFinite(d) ? U.fmt(Math.abs(q - d), 4) : "–"); A.rs("ang", isFinite(d) ? U.fmt(Math.atan(d) * 180 / Math.PI, 1) + "°" : "–");
      var pts = []; for (k = 0; k <= 200; k++) { x = g.xr[0] + (g.xr[1] - g.xr[0]) * k / 200; var dv = g.d(x); if (isFinite(dv) && Math.abs(dv) < 12) pts.push([x, dv]); }
      var lo = Math.min.apply(null, pts.map(function (p) { return p[1]; })), hi = Math.max.apply(null, pts.map(function (p) { return p[1]; }));
      U.graf(A.gr, { xr: g.xr, xl: "x", xd: 1, marcas: [[x0, "x₀"]], series: [{ c: U.ROXO, rot: "f′(x)", zero: 1, yr: [Math.min(lo, -0.5) - 0.3, hi + 0.3], pts: pts }, { c: U.LARANJA, rot: "secante em x₀", yr: [Math.min(lo, -0.5) - 0.3, hi + 0.3], pts: [[x0 - 0.04 * L, q], [x0 + 0.04 * L, q]], lw: 3 }] });
    }
    A.laco(function (dt) {
      if (anim) { var h = A.P.h, nh = h * Math.pow(0.12, dt); if (Math.abs(nh) < 0.002) { nh = h < 0 ? -0.001 : 0.001; anim = 0; } A.set("h", nh); }
      desenha();
    });
    A.mudou(function (id) { if (id === "fn") ajusta(); if (id === "h") anim = 0; });
    A.on("anima", function () { if (Math.abs(A.P.h) < 0.01) A.set("h", A.P.h < 0 ? -1.5 : 1.5); anim = 1; });
    A.on("inv", function () { A.set("h", -A.P.h); });
    A.on("tg", function (b) { mostraTg = !mostraTg; b.classList.toggle("on", mostraTg); });
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.derivada = monta;
})();
