/* Estrela Negra · Laboratório · Massa-mola e pêndulo (10/12/2026)
   RK4 em tempo real: mola linear ou pêndulo não linear (sen θ), com amortecimento viscoso e força externa periódica (ressonância). */
(function () {
  function monta(el) {
    var U = window.EN_UI, g = 9.81;
    var A = U.monta(el, {
      hud: [["t", "t", "s"], ["x", "posição", ""], ["T", "período medido", "s"]],
      sel: [["modo", "Sistema", [["mola", "Massa-mola"], ["pend", "Pêndulo simples"]]]],
      sl: [["m", "Massa", 0.1, 5, 1, 0.1, "kg", 1], ["k", "Constante da mola", 5, 100, 20, 1, "N/m", 0, "mola"], ["L", "Comprimento", 0.2, 3, 1, 0.05, "m", 2, "pend"],
        ["A0", "Amplitude inicial", 0.05, 0.4, 0.2, 0.01, "m", 2, "mola"], ["th0", "Ângulo inicial", 5, 170, 20, 1, "°", 0, "pend"],
        ["b", "Amortecimento b", 0, 3, 0.1, 0.05, "kg/s", 2], ["F0", "Força externa F₀", 0, 3, 0, 0.1, "N", 1], ["wd", "Frequência da força ω", 0.5, 12, 4, 0.05, "rad/s", 2]],
      bt: [["solta", "Soltar de novo", "sm-go"], ["pausa", "Pausar"]],
      rs: [["w0", "ω₀ natural"], ["T0", "Período teórico"], ["Tm", "Período medido"], ["E", "Energia mecânica"]],
      nota: "Ajuste ω da força externa até perto de ω₀ e veja a ressonância: com pouco amortecimento a amplitude cresce muito. No pêndulo, ângulos grandes deixam o período maior que 2π√(L/g)."
    });
    var c = A.cv.getContext("2d"), s, t, hist, cruz, pausa = false, Tm = NaN;
    function P() { return A.P; }
    function mola() { return P().modo === "mola"; }
    function reinicia() { var p = P(); s = { x: mola() ? p.A0 : p.th0 * Math.PI / 180, v: 0 }; t = 0; hist = []; cruz = []; Tm = NaN; }
    function acel(x, v, tt) { var p = P(), F = p.F0 * Math.cos(p.wd * tt); return mola() ? (-p.k * x - p.b * v + F) / p.m : -g / p.L * Math.sin(x) - p.b / p.m * v + F / (p.m * p.L); }
    function rk4(h) {
      var x = s.x, v = s.v, a1 = acel(x, v, t), x2 = x + v * h / 2, v2 = v + a1 * h / 2, a2 = acel(x2, v2, t + h / 2), x3 = x + v2 * h / 2, v3 = v + a2 * h / 2, a3 = acel(x3, v3, t + h / 2), x4 = x + v3 * h, v4 = v + a3 * h, a4 = acel(x4, v4, t + h);
      var nx = x + h / 6 * (v + 2 * v2 + 2 * v3 + v4), nv = v + h / 6 * (a1 + 2 * a2 + 2 * a3 + a4);
      if (s.x < 0 && nx >= 0) { var tc = t + h * (-s.x) / (nx - s.x); if (cruz.length) Tm = tc - cruz[cruz.length - 1]; cruz.push(tc); }
      s.x = nx; s.v = nv; t += h;
    }
    function energia() { var p = P(); return mola() ? { c: .5 * p.m * s.v * s.v, p: .5 * p.k * s.x * s.x } : { c: .5 * p.m * Math.pow(p.L * s.v, 2), p: p.m * g * p.L * (1 - Math.cos(s.x)) }; }
    function desenha() {
      var S = U.dpi(A.cv, Math.max(260, Math.min(380, A.cv.clientWidth * 0.46))), p = P(); U.fundo(c, S);
      var bx = S.w - 120;
      if (mola()) {
        var y = S.h * 0.58, x0 = 40, esc = (bx - 220) / 0.9, eq = x0 + (bx - 140 - x0) * 0.5, xb = eq + s.x * esc, lb = 30 + 22 * Math.cbrt(p.m);
        c.fillStyle = "rgba(255,255,255,.08)"; c.fillRect(x0 - 14, y - 70, 14, 110); c.fillRect(x0 - 14, y + lb / 2, bx - 120, 3);
        c.strokeStyle = "rgba(255,255,255,.18)"; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(eq, y - 60); c.lineTo(eq, y + 46); c.stroke(); c.setLineDash([]);
        c.fillStyle = "#6E6A78"; c.font = "11px 'Space Grotesk',sans-serif"; c.fillText("x = 0", eq - 14, y - 66);
        c.strokeStyle = U.LILAS; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x0, y); var n = 16, L = xb - lb / 2 - x0 - 16;
        c.lineTo(x0 + 8, y); for (var i = 0; i < n; i++) c.lineTo(x0 + 8 + L * (i + .5) / n, y + (i % 2 ? 11 : -11)); c.lineTo(x0 + 8 + L, y); c.lineTo(xb - lb / 2, y); c.stroke();
        var gr = c.createLinearGradient(0, y - lb / 2, 0, y + lb / 2); gr.addColorStop(0, "#9A7BF6"); gr.addColorStop(1, "#5B3FC4");
        c.fillStyle = gr; c.beginPath(); c.roundRect ? c.roundRect(xb - lb / 2, y - lb / 2, lb, lb, 6) : c.rect(xb - lb / 2, y - lb / 2, lb, lb); c.fill();
        c.fillStyle = "#fff"; c.fillText(U.fmt(p.m, 1) + " kg", xb - 16, y + 4);
        U.seta(c, xb, y - lb / 2 - 10, xb + s.v * esc * 0.25, y - lb / 2 - 10, U.AZUL);
        if (p.F0 > 0) U.seta(c, xb, y + lb / 2 + 14, xb + p.F0 * Math.cos(p.wd * t) * 18, y + lb / 2 + 14, U.LARANJA);
        A.hud("x", U.fmt(s.x * 100, 1) + " cm");
      } else {
        var px = (bx - 20) / 2 + 10, py = 26, R = (S.h - 70) * p.L / 3, ex = px + R * Math.sin(s.x), ey = py + R * Math.cos(s.x), rb = 8 + 7 * Math.cbrt(p.m);
        c.fillStyle = "rgba(255,255,255,.12)"; c.fillRect(px - 50, py - 6, 100, 4);
        c.strokeStyle = "rgba(255,255,255,.16)"; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + R + 20); c.stroke();
        var th0 = p.th0 * Math.PI / 180; c.beginPath(); c.arc(px, py, R, Math.PI / 2 - th0, Math.PI / 2 + th0); c.stroke(); c.setLineDash([]);
        c.strokeStyle = "#D9D3E6"; c.lineWidth = 1.4; c.beginPath(); c.moveTo(px, py); c.lineTo(ex, ey); c.stroke();
        c.beginPath(); c.arc(ex, ey, rb, 0, 7); c.fillStyle = "#fff"; c.shadowColor = U.LILAS; c.shadowBlur = 18; c.fill(); c.shadowBlur = 0;
        var vt = s.v * p.L * 14; U.seta(c, ex, ey, ex + vt * Math.cos(s.x), ey - vt * Math.sin(s.x), U.AZUL);
        c.beginPath(); c.arc(px, py, 4, 0, 7); c.fillStyle = U.ROXO; c.fill();
        A.hud("x", U.fmt(s.x * 180 / Math.PI, 1) + "°");
      }
      // barras de energia
      var e = energia(), E0 = Math.max(1e-9, maxE), ys = S.h - 30, hb = S.h - 80;
      maxE = Math.max(maxE, e.c + e.p);
      [["Ec", e.c, U.AZUL], ["Ep", e.p, U.LARANJA], ["Em", e.c + e.p, U.LILAS]].forEach(function (b, i) {
        var x = bx + 8 + i * 36, hh = hb * b[1] / E0; c.fillStyle = "rgba(255,255,255,.06)"; c.fillRect(x, ys - hb, 22, hb); c.fillStyle = b[2]; c.fillRect(x, ys - hh, 22, hh);
        c.fillStyle = "#9C97A8"; c.font = "11px 'Space Grotesk',sans-serif"; c.fillText(b[0], x + 3, ys + 16);
      });
      A.hud("t", U.fmt(t, 1)); A.hud("T", U.fmt(Tm, 2));
      var w0 = mola() ? Math.sqrt(p.k / p.m) : Math.sqrt(g / p.L);
      A.rs("w0", U.fmt(w0, 2) + " rad/s"); A.rs("T0", U.fmt(2 * Math.PI / w0, 2) + " s"); A.rs("Tm", U.fmt(Tm, 2) + " s"); A.rs("E", U.fmt(e.c + e.p, mola() ? 3 : 2) + " J");
      // gráfico: últimos 12 s
      var j = hist.length ? hist[hist.length - 1][0] : 0, ini = Math.max(0, j - 12), amp = hist.reduce(function (a, q) { return Math.max(a, Math.abs(q[1])); }, mola() ? p.A0 : p.th0);
      var sx = mola() ? 100 : 1;
      U.graf(A.gr, { xr: [ini, ini + 12], xl: "t (s)", marcas: [], series: [{ c: U.ROXO, rot: mola() ? "x (cm)" : "θ (°)", zero: 1, yr: [-amp * sx * 1.1, amp * sx * 1.1], pts: hist.filter(function (q) { return q[0] >= ini; }).map(function (q) { return [q[0], q[1] * sx]; }) }] });
    }
    var maxE = 0;
    function zeraE() { maxE = 0; var e = energia(); maxE = e.c + e.p; }
    A.laco(function (dt) {
      if (!pausa && dt) { var n = Math.ceil(dt / 0.001); for (var i = 0; i < n; i++) rk4(dt / n); hist.push([t, mola() ? s.x : s.x * 180 / Math.PI]); if (hist.length > 1600) hist.splice(0, hist.length - 1600); }
      desenha();
    });
    A.mudou(function (id) { if (id === "modo" || id === "A0" || id === "th0") { reinicia(); zeraE(); } });
    A.on("solta", function () { reinicia(); zeraE(); });
    A.on("pausa", function (b) { pausa = !pausa; b.classList.toggle("on", pausa); b.textContent = pausa ? "Continuar" : "Pausar"; });
    reinicia(); zeraE();
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.oscilador = monta;
})();
