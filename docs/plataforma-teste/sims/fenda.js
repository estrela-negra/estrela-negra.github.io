/* Estrela Negra · Laboratório · Fenda dupla, difração e rede (10/12/2026)
   Campo de ondas (esquema, fora de escala) + figura na tela pela fórmula de Fraunhofer:
   I(θ) = [sen β / β]² · [sen(Nφ/2) / (N sen(φ/2))]², β = π a senθ / λ, φ = 2π d senθ / λ. */
(function () {
  function corLambda(nm) { // aproximação usual de cor visível (Bruton)
    var r = 0, g = 0, b = 0;
    if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
    var f = nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40 : nm > 700 ? 0.3 + 0.7 * (750 - nm) / 50 : 1;
    return [Math.round(255 * Math.pow(r * f, .8)), Math.round(255 * Math.pow(g * f, .8)), Math.round(255 * Math.pow(b * f, .8))];
  }
  function monta(el) {
    var U = window.EN_UI;
    var A = U.monta(el, {
      hud: [["cor", "cor", ""], ["dy", "Δy", "mm"]],
      sel: [["N", "Fendas", [["2", "Fenda dupla (Young)"], ["1", "Fenda única"], ["3", "Três fendas"], ["6", "Rede com 6 fendas"]]]],
      sl: [["lam", "Comprimento de onda λ", 380, 750, 532, 1, "nm", 0], ["d", "Separação entre fendas d", 0.05, 1, 0.25, 0.01, "mm", 2], ["a", "Largura de cada fenda a", 0.01, 0.2, 0.04, 0.005, "mm", 3], ["L", "Distância até a tela L", 0.5, 3, 1.5, 0.05, "m", 2]],
      bt: [["pausa", "Pausar ondas"]],
      rs: [["dy", "Entre franjas Δy = λL/d"], ["c0", "Máximo central 2λL/a"], ["nf", "Franjas no envelope central"], ["m1", "1º mínimo de difração"]],
      nota: "O esquema das ondas está fora de escala (λ real é mil vezes menor que d). A figura na tela e o gráfico são calculados com os valores reais. Diminua d para afastar as franjas; diminua a para alargar o envelope."
    });
    var c = A.cv.getContext("2d"), ph = 0, pausa = false, img = null, S0 = null;
    function I(y) { var p = A.P, N = +p.N, lam = p.lam * 1e-9, a = Math.min(p.a, N > 1 ? p.d * 0.95 : 1) * 1e-3, d = p.d * 1e-3, st = y / Math.hypot(y, p.L);
      var be = Math.PI * a * st / lam, fi = 2 * Math.PI * d * st / lam, s1 = Math.abs(be) < 1e-9 ? 1 : Math.sin(be) / be, sd = Math.sin(fi / 2), s2 = N === 1 ? 1 : Math.abs(sd) < 1e-9 ? 1 : Math.sin(N * fi / 2) / (N * sd);
      return s1 * s1 * s2 * s2; }
    function desenha(dt) {
      var S = U.dpi(A.cv, Math.max(260, Math.min(380, A.cv.clientWidth * 0.46))), p = A.P, N = +p.N, rgb = corLambda(p.lam); U.fundo(c, S);
      if (!pausa) ph += dt * 6;
      var xb = Math.round(S.w * 0.3), xt = S.w - 70, cy = S.h / 2, lv = 7 + 13 * (p.lam - 380) / 370, dv = 10 + 70 * (p.d - 0.05) / 0.95, av = 2 + 12 * (Math.min(p.a, N > 1 ? p.d * .95 : 1) - 0.01) / 0.19;
      var fen = []; for (var i = 0; i < N; i++) fen.push(cy + (i - (N - 1) / 2) * dv);
      // campo de ondas em baixa resolução
      var cel = 4, nx = Math.ceil(xt / cel), ny = Math.ceil(S.h / cel);
      if (!img || img.width !== nx || img.height !== ny) img = c.createImageData(nx, ny);
      var D = img.data, k = 2 * Math.PI / lv;
      for (var jy = 0; jy < ny; jy++) for (var ix = 0; ix < nx; ix++) {
        var x = ix * cel, y = jy * cel, v;
        if (x < xb) v = Math.cos(k * x - ph);
        else { v = 0; for (var f = 0; f < N; f++) { var r = Math.hypot(x - xb, y - fen[f]); v += Math.cos(k * (r + xb) - ph) / Math.sqrt(1 + r / lv); } v *= 1.6 / Math.sqrt(N); }
        var o = (jy * nx + ix) * 4, w = Math.max(0, v); D[o] = rgb[0]; D[o + 1] = rgb[1]; D[o + 2] = rgb[2]; D[o + 3] = Math.min(255, w * w * 150);
      }
      var tmp = S0 && S0.width === nx && S0.height === ny ? S0 : (S0 = document.createElement("canvas"), S0.width = nx, S0.height = ny, S0);
      tmp.getContext("2d").putImageData(img, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(tmp, 0, 0, nx * cel, ny * cel);
      // barreira com fendas
      c.fillStyle = "#2A2633"; var y0 = 0; fen.forEach(function (fy) { c.fillRect(xb - 3, y0, 6, fy - av / 2 - y0); y0 = fy + av / 2; }); c.fillRect(xb - 3, y0, 6, S.h - y0);
      // tela com a figura real
      var Y = 2.6 * (p.lam * 1e-9) * p.L / (Math.min(p.a, N > 1 ? p.d * .95 : 1) * 1e-3);
      for (var py = 0; py < S.h; py++) { var yy = (py - cy) / (S.h / 2) * Y, it = I(yy); c.fillStyle = "rgba(" + rgb.join(",") + "," + Math.min(1, Math.sqrt(it) * 1.1).toFixed(3) + ")"; c.fillRect(xt + 8, py, 26, 1); }
      c.strokeStyle = "rgba(255,255,255,.25)"; c.strokeRect(xt + 8, 0.5, 26, S.h - 1);
      c.fillStyle = "#9C97A8"; c.font = "11px 'Space Grotesk',sans-serif"; c.fillText("tela", xt + 10, S.h - 8); c.fillText("fendas", xb - 18, S.h - 8);
      var dy = p.lam * 1e-9 * p.L / (p.d * 1e-3) * 1e3, aa = Math.min(p.a, N > 1 ? p.d * .95 : 1);
      A.hud("cor", p.lam < 450 ? "violeta" : p.lam < 495 ? "azul" : p.lam < 570 ? "verde" : p.lam < 590 ? "amarelo" : p.lam < 620 ? "laranja" : "vermelho"); A.hud("dy", N > 1 ? U.fmt(dy, 2) : "–");
      A.rs("dy", N > 1 ? U.fmt(dy, 2) + " mm" : "– (só uma fenda)"); A.rs("c0", U.fmt(2 * p.lam * 1e-3 * p.L / aa, 1) + " mm"); A.rs("m1", "y = ± " + U.fmt(p.lam * 1e-3 * p.L / aa, 1) + " mm");
      A.rs("nf", N > 1 ? String(2 * Math.floor(p.d / aa - 1e-9) + 1) : "–");
      if (!desenha.g || desenha.g !== JSON.stringify(p)) { desenha.g = JSON.stringify(p); var pts = []; for (var q = -400; q <= 400; q++) { var yq = q / 400 * Y; pts.push([yq * 1e3, I(yq)]); }
        var env = []; if (N > 1) for (q = -400; q <= 400; q++) { var yq2 = q / 400 * Y, st = yq2 / Math.hypot(yq2, p.L), be = Math.PI * aa * 1e-3 * st / (p.lam * 1e-9), s1 = Math.abs(be) < 1e-9 ? 1 : Math.sin(be) / be; env.push([yq2 * 1e3, s1 * s1]); }
        var cs = "rgb(" + rgb.map(function (v) { return Math.round(v * 0.8); }).join(",") + ")";
        U.graf(A.gr, { xr: [-Y * 1e3, Y * 1e3], xd: 1, xl: "y na tela (mm)", series: (N > 1 ? [{ c: "#C9C3D6", lw: 1.2, rot: "envelope da difração", yr: [0, 1.05], pts: env }] : []).concat([{ c: cs, rot: "intensidade I/I₀", yr: [0, 1.05], pts: pts }]) }); }
    }
    A.laco(function (dt) { desenha(dt); });
    A.on("pausa", function (b) { pausa = !pausa; b.classList.toggle("on", pausa); b.textContent = pausa ? "Continuar ondas" : "Pausar ondas"; });
    A.mudou(function () { desenha.g = null; });
    window.addEventListener("resize", function () { desenha.g = null; });
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.fenda = monta;
})();
