/* Estrela Negra · Laboratório · Superposição e ondas estacionárias (16/12/2026)
   Modo 1: duas ondas senoidais y₁ = A₁ sen(k₁x − ω₁t) e y₂ = A₂ sen(k₂x ± ω₂t), com v = ω/k igual nas duas (mesma corda).
   Modo 2: corda presa nas pontas, harmônico n: y = 2A sen(nπx/L) cos(ωₙt), fₙ = n v / 2L. Unidades: corda de 1 m. */
(function () {
  function monta(el) {
    var U = window.EN_UI;
    var A = U.monta(el, {
      hud: [["t", "t", "s"]],
      sel: [["modo", "Experimento", [["1", "Duas ondas na mesma corda"], ["2", "Corda presa: harmônicos"]]]],
      sl: [["A1", "Amplitude 1", 0, 1, 0.6, 0.05, "", 2, "1"], ["l1", "Comprimento de onda 1", 0.1, 1, 0.5, 0.01, "m", 2, "1"],
           ["A2", "Amplitude 2", 0, 1, 0.6, 0.05, "", 2, "1"], ["l2", "Comprimento de onda 2", 0.1, 1, 0.5, 0.01, "m", 2, "1"],
           ["n", "Harmônico n", 1, 8, 2, 1, "", 0, "2"], ["T", "Tração na corda", 10, 200, 80, 1, "N", 0, "2"],
           ["vel", "Câmera lenta", 0.02, 1, 0.12, 0.01, "×", 2]],
      bt: [["sentido", "Ondas em sentidos opostos", "on"], ["pausa", "Pausar"]],
      rs: [["v", "Velocidade da onda"], ["f", "Frequência"], ["nos", "Nós visíveis"], ["x", "Resultado"]],
      nota: "Ondas se somam ponto a ponto. Duas ondas iguais em sentidos opostos formam uma onda estacionária: há pontos que nunca se mexem (nós). Numa corda presa só cabem números inteiros de meios comprimentos de onda, então só certas frequências ressoam: fₙ = n·v / 2L. Com λ diferentes no mesmo sentido aparecem batimentos."
    });
    var c = A.cv.getContext("2d"), t = 0, opostos = true, pausa = false, mu = 0.005, tr = [];
    function vCorda() { return Math.sqrt(A.P.T / mu); }
    A.laco(function (dt) {
      if (!pausa) t += dt * A.P.vel;
      var S = U.dpi(A.cv, Math.max(240, Math.min(320, A.cv.clientWidth * 0.42))), p = A.P, m = 30, W = S.w - 2 * m, cy = S.h / 2, amp = S.h * 0.2;
      U.fundo(c, S);
      c.strokeStyle = "rgba(255,255,255,.12)"; c.lineWidth = 1; c.beginPath(); c.moveTo(m, cy); c.lineTo(m + W, cy); c.stroke();
      var v = p.modo == 2 ? vCorda() : 2, ys = [], y1s = [], y2s = [], N = 300, sonda = 0.3;
      function onda(x) {
        if (p.modo == 2) { var w = 2 * Math.PI * 4 * p.n;  // animação desacelerada: a frequência real (centenas de Hz) aparece nos resultados
          return [0.5 * Math.sin(p.n * Math.PI * x) * Math.cos(w * t), 0.5 * Math.sin(p.n * Math.PI * x) * Math.cos(w * t), Math.sin(p.n * Math.PI * x) * Math.cos(w * t)]; }
        var k1 = 2 * Math.PI / p.l1, k2 = 2 * Math.PI / p.l2, a = p.A1 * Math.sin(k1 * x - k1 * v * t), b = p.A2 * Math.sin(k2 * x + (opostos ? 1 : -1) * k2 * v * t);
        return [a, b, a + b];
      }
      for (var i = 0; i <= N; i++) { var o = onda(i / N); y1s.push(o[0]); y2s.push(o[1]); ys.push(o[2]); }
      function linha(L, cor, lw, esc) { c.strokeStyle = cor; c.lineWidth = lw; c.beginPath(); L.forEach(function (y, i) { var X = m + W * i / N, Y = cy - y * amp * (esc || 1); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke(); }
      if (p.modo == 1) { linha(y1s, "rgba(224,102,63,.55)", 1.3); linha(y2s, "rgba(46,127,196,.7)", 1.3); }
      else { // envelope da onda estacionária
        c.setLineDash([4, 4]); linha(ys.map(function (_, i) { return Math.sin(p.n * Math.PI * i / N); }), "rgba(185,162,255,.35)", 1); linha(ys.map(function (_, i) { return -Math.sin(p.n * Math.PI * i / N); }), "rgba(185,162,255,.35)", 1); c.setLineDash([]);
        c.fillStyle = "#fff"; [m, m + W].forEach(function (x) { c.fillRect(x - 4, cy - 30, 8, 60); });
      }
      linha(ys, "#fff", 2.6);
      // nós: pontos que (quase) nunca se mexem
      var nos = 0;
      if (p.modo == 2) { for (var k = 0; k <= p.n; k++) { var xn = m + W * k / p.n; c.beginPath(); c.arc(xn, cy, 4, 0, 7); c.fillStyle = U.LILAS; c.fill(); nos++; } }
      else if (opostos && Math.abs(p.l1 - p.l2) < 0.005 && Math.abs(p.A1 - p.A2) < 0.01 && p.A1 > 0) {
        var kk = 2 * Math.PI / p.l1; for (var xq = 0; xq <= 1.0001; xq += 0.001) { if (Math.abs(Math.sin(kk * xq)) < 0.004) { c.beginPath(); c.arc(m + W * xq, cy, 4, 0, 7); c.fillStyle = U.LILAS; c.fill(); nos++; xq += p.l1 / 4; } }
      }
      // sonda em x = 0,3 m
      var xs = m + W * sonda, ysd = ys[Math.round(sonda * N)];
      c.strokeStyle = "rgba(255,255,255,.25)"; c.setLineDash([2, 4]); c.beginPath(); c.moveTo(xs, 14); c.lineTo(xs, S.h - 14); c.stroke(); c.setLineDash([]);
      c.beginPath(); c.arc(xs, cy - ysd * amp, 5, 0, 7); c.fillStyle = U.LARANJA; c.fill();
      c.fillStyle = "#9C97A8"; c.font = "11px 'Space Grotesk',sans-serif"; c.fillText("sonda", xs + 8, 22); c.fillText("0", m - 4, S.h - 10); c.fillText("1 m", m + W - 16, S.h - 10);
      if (!pausa) { tr.push([t, ysd]); if (tr.length > 600) tr.shift(); }
      A.hud("t", U.fmt(t, 2));
      if (p.modo == 2) {
        var f = p.n * v / 2; A.rs("v", U.fmt(v, 0) + " m/s"); A.rs("f", U.fmt(f, 0) + " Hz"); A.rs("nos", nos + " (com as pontas)"); A.rs("x", "λ = " + U.fmt(2 / p.n, 2) + " m");
      } else {
        A.rs("v", U.fmt(v, 1) + " m/s"); A.rs("f", U.fmt(v / p.l1, 1) + " e " + U.fmt(v / p.l2, 1) + " Hz"); A.rs("nos", nos ? String(nos) : "nenhum fixo");
        A.rs("x", opostos ? (nos ? "Onda estacionária" : "Interferência móvel") : Math.abs(p.l1 - p.l2) < 0.005 ? "Interferência " + (p.A1 && p.A2 ? "construtiva" : "") : "Batimentos");
      }
      var t0 = tr.length ? tr[0][0] : 0, lim = p.modo == 2 ? 1.1 : Math.max(0.2, p.A1 + p.A2) * 1.1;
      U.graf(A.gr, { xr: [t0, Math.max(t0 + 0.1, t)], xl: p.modo == 2 ? "tempo da animação · movimento da sonda" : "t (s) · movimento da sonda", xd: 2, series: [{ c: U.LARANJA, rot: "y na sonda", zero: 1, yr: [-lim, lim], pts: tr }] });
    });
    A.mudou(function () { tr = []; });
    A.on("sentido", function (b) { opostos = !opostos; b.classList.toggle("on", opostos); b.textContent = opostos ? "Ondas em sentidos opostos" : "Ondas no mesmo sentido"; tr = []; });
    A.on("pausa", function (b) { pausa = !pausa; b.textContent = pausa ? "Continuar" : "Pausar"; });
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.ondas = monta;
})();
