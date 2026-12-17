/* Estrela Negra · Laboratório · Circuito RC (10/12/2026)
   Carga e descarga exatas: V_C(t) = E(1 − e^(−t/τ)) e V_C(t) = V₀ e^(−t/τ), τ = RC; elétrons animados com velocidade ∝ corrente. */
(function () {
  function monta(el) {
    var U = window.EN_UI;
    var A = U.monta(el, {
      hud: [["t", "t", "s"], ["vc", "V<sub>C</sub>", "V"], ["i", "i", "mA"]],
      sl: [["E", "Bateria E", 1, 12, 9, 0.5, "V", 1], ["R", "Resistor R", 0.5, 10, 2, 0.1, "kΩ", 1], ["C", "Capacitor C", 100, 2000, 470, 10, "µF", 0], ["vel", "Rapidez", 0.25, 4, 1, 0.25, "×", 2]],
      bt: [["carrega", "Carregar", "sm-go"], ["descarrega", "Descarregar"], ["zera", "Zerar"]],
      rs: [["tau", "τ = RC"], ["frac", "V<sub>C</sub> / E"], ["U", "Energia no capacitor"], ["q", "Carga Q"]],
      nota: "Depois de um τ o capacitor chega a 63% da tensão da bateria; depois de 5τ, a 99%. Na descarga, cai para 37% a cada τ. A corrente é máxima no instante em que a chave vira."
    });
    var c = A.cv.getContext("2d"), vc = 0, t = 0, modo = "parado", t0 = 0, hist = [], fase = 0, v0 = 0;
    function tau() { return A.P.R * 1e3 * A.P.C * 1e-6; }
    function corrente() { return modo === "carga" ? (A.P.E - vc) / (A.P.R * 1e3) : modo === "descarga" ? -vc / (A.P.R * 1e3) : 0; }
    function liga(m) { modo = m; t0 = t; v0 = vc; hist = [[0, vc, corrente() * 1e3]]; }
    function caminho(S) { // malha: bateria à esquerda, R em cima, C à direita; a chave escolhe passar pela bateria ou pelo atalho
      var l = 70, r = S.w - 160, tp = 40, bt = S.h - 40, mx = l + 70;
      return modo === "descarga" ? [[mx, bt], [mx, tp], [r, tp], [r, bt], [mx, bt]] : [[l, bt], [l, tp], [r, tp], [r, bt], [l, bt]];
    }
    function desenha(dt) {
      var S = U.dpi(A.cv, Math.max(240, Math.min(320, A.cv.clientWidth * 0.4))), p = A.P; U.fundo(c, S);
      var l = 70, r = S.w - 160, tp = 40, bt = S.h - 40, my = (tp + bt) / 2, mx = l + 70, fio = "rgba(255,255,255,.35)";
      c.strokeStyle = fio; c.lineWidth = 2;
      c.beginPath(); c.moveTo(l, my - 18); c.lineTo(l, tp + 22); c.moveTo(l, my + 18); c.lineTo(l, bt); c.lineTo(r, bt); c.lineTo(r, my + 8); c.moveTo(r, my - 8); c.lineTo(r, tp); c.lineTo(mx + 26, tp); c.stroke();
      c.beginPath(); c.moveTo(mx, bt); c.lineTo(mx, tp + 26); c.stroke(); // atalho da descarga
      // chave de duas posições no canto superior
      var ch = modo === "descarga" ? [mx, tp + 26] : [l, tp + 22]; c.strokeStyle = "#fff"; c.lineWidth = 2.4; c.beginPath(); c.moveTo(mx + 26, tp); c.lineTo(ch[0], ch[1]); c.stroke();
      [[mx + 26, tp], [l, tp + 22], [mx, tp + 26]].forEach(function (q) { c.beginPath(); c.arc(q[0], q[1], 3.5, 0, 7); c.fillStyle = "#fff"; c.fill(); });
      // bateria
      c.strokeStyle = "#fff"; c.lineWidth = 3; c.beginPath(); c.moveTo(l - 16, my - 18); c.lineTo(l + 16, my - 18); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(l - 8, my + 18); c.lineTo(l + 8, my + 18); c.stroke();
      c.font = "12px 'Space Grotesk',sans-serif"; c.fillStyle = "#B9B4C4"; c.fillText("+", l + 20, my - 14); c.fillText(U.fmt(p.E, 1) + " V", l - 60, my + 4);
      // resistor (zigue-zague no fio de cima)
      var rx0 = (mx + 26 + r) / 2 - 40; c.fillStyle = "#0E0C13"; c.fillRect(rx0 - 2, tp - 12, 84, 24); c.strokeStyle = U.LARANJA; c.lineWidth = 2; c.beginPath(); c.moveTo(rx0 - 2, tp);
      for (var i = 0; i < 8; i++) c.lineTo(rx0 + 5 + i * 10, tp + (i % 2 ? 9 : -9)); c.lineTo(rx0 + 82, tp); c.stroke(); c.fillStyle = "#B9B4C4"; c.fillText(U.fmt(p.R, 1) + " kΩ", rx0 + 18, tp - 16);
      // capacitor com carga
      var fr = Math.min(1, vc / 12); c.fillStyle = "#0E0C13"; c.fillRect(r - 30, my - 8, 60, 16);
      c.strokeStyle = "#fff"; c.lineWidth = 3; c.beginPath(); c.moveTo(r - 26, my - 8); c.lineTo(r + 26, my - 8); c.moveTo(r - 26, my + 8); c.lineTo(r + 26, my + 8); c.stroke();
      c.fillStyle = "rgba(185,162,255," + (0.15 + 0.6 * fr) + ")"; c.fillRect(r - 24, my - 6, 48, 12);
      var nq = Math.round(fr * 8); c.font = "11px 'Space Grotesk',sans-serif"; for (i = 0; i < nq; i++) { c.fillStyle = U.LARANJA; c.fillText("+", r - 24 + i * 6, my - 12); c.fillStyle = U.AZUL; c.fillText("−", r - 24 + i * 6, my + 20); }
      c.fillStyle = "#B9B4C4"; c.font = "12px 'Space Grotesk',sans-serif"; c.fillText(U.fmt(p.C, 0) + " µF", r + 34, my + 4);
      // elétrons no caminho (sentido real, oposto à corrente convencional)
      var I = corrente(), Imax = p.E / (p.R * 1e3), L = caminho(S), seg = [], tot = 0;
      for (i = 0; i < L.length - 1; i++) { var d = Math.hypot(L[i + 1][0] - L[i][0], L[i + 1][1] - L[i][1]); seg.push(d); tot += d; }
      fase = (fase - dt * 90 * I / Imax + tot) % tot;
      c.fillStyle = "#8FD3FF"; for (var k = 0; k < 26; k++) { var u = (fase + k * tot / 26) % tot, j = 0; while (u > seg[j]) { u -= seg[j]; j++; } var a = L[j], b = L[j + 1], f = u / seg[j];
        var ex = a[0] + (b[0] - a[0]) * f, ey = a[1] + (b[1] - a[1]) * f; if (Math.abs(ey - my) < 10 && Math.abs(ex - r) < 4) continue; c.globalAlpha = Math.abs(I) > 1e-7 ? 0.9 : 0.25; c.beginPath(); c.arc(ex, ey, 2.4, 0, 7); c.fill(); }
      c.globalAlpha = 1;
      // medidor
      var gx = S.w - 120; c.fillStyle = "rgba(255,255,255,.05)"; c.fillRect(gx, tp, 100, bt - tp); c.fillStyle = U.ROXO; c.fillRect(gx, bt - (bt - tp) * vc / 12, 100, (bt - tp) * vc / 12);
      c.strokeStyle = "rgba(255,255,255,.5)"; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(gx, bt - (bt - tp) * p.E / 12); c.lineTo(gx + 100, bt - (bt - tp) * p.E / 12); c.stroke(); c.setLineDash([]);
      c.fillStyle = "#fff"; c.fillText("V_C " + U.fmt(vc, 2) + " V", gx + 8, tp + 16); c.fillStyle = "#9C97A8"; c.fillText("E", gx + 88, bt - (bt - tp) * p.E / 12 - 4);
      // leituras
      var T = tau(); A.hud("t", U.fmt(t - t0, 2)); A.hud("vc", U.fmt(vc, 2)); A.hud("i", U.fmt(I * 1e3, 2));
      A.rs("tau", U.fmt(T, 2) + " s"); A.rs("frac", U.fmt(100 * vc / p.E, 0) + "%"); A.rs("U", U.fmt(0.5 * p.C * 1e-6 * vc * vc * 1e3, 1) + " mJ"); A.rs("q", U.fmt(p.C * vc / 1e3, 2) + " mC");
      var jan = Math.max(5 * T, (t - t0)), I0 = Math.max(Imax, Math.abs(v0) / (p.R * 1e3)) * 1e3;
      U.graf(A.gr, { xr: [0, jan], xl: "t (s)", xd: 0, marcas: modo === "parado" ? [] : [[T, "τ"], [2 * T, "2τ"], [3 * T, "3τ"]],
        vazio: modo === "parado" ? "Vire a chave (Carregar) para ver V_C(t) e i(t)." : "",
        series: [{ c: U.ROXO, rot: "V_C (V)", yr: [0, Math.max(p.E, v0) * 1.05], pts: hist.map(function (q) { return [q[0], q[1]]; }) }, { c: U.AZUL, rot: "i (mA)", zero: 1, yr: [-I0 * 1.05, I0 * 1.05], pts: hist.map(function (q) { return [q[0], q[2]]; }) }] });
    }
    A.laco(function (dt) {
      dt *= A.P.vel; t += dt; var T = tau();
      if (modo === "carga") vc = A.P.E + (vc - A.P.E) * Math.exp(-dt / T); else if (modo === "descarga") vc = vc * Math.exp(-dt / T);
      if (modo !== "parado" && dt) { hist.push([t - t0, vc, corrente() * 1e3]); if (hist.length > 4000) hist.splice(0, 2); }
      desenha(dt / A.P.vel);
    });
    A.mudou(function (id) { if (id !== "vel" && modo !== "parado") liga(modo); });
    A.on("carrega", function () { liga("carga"); }); A.on("descarrega", function () { liga("descarga"); }); A.on("zera", function () { vc = 0; modo = "parado"; hist = []; t0 = t; });
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.rc = monta;
})();
