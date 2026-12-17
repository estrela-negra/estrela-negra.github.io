/* Estrela Negra · Laboratório · Corpo negro e a cor das estrelas (16/12/2026)
   Lei de Planck B_λ(T) = 2hc²/λ⁵ · 1/(e^{hc/λkT} − 1); Wien λ_max = b/T (b = 2,898 × 10⁻³ m·K); Stefan-Boltzmann F = σT⁴.
   Cor aproximada pelo espectro integrado nas faixas R, G e B. Valores do Sol: T_ef = 5772 K (IAU 2015). */
(function () {
  var h = 6.626e-34, cl = 2.998e8, kB = 1.381e-23, b = 2.898e-3, TSOL = 5772;
  function planck(lnm, T) { var l = lnm * 1e-9; return 2 * h * cl * cl / Math.pow(l, 5) / (Math.exp(h * cl / (l * kB * T)) - 1); }
  function corEstrela(T) { // integra o espectro em três faixas e normaliza
    var f = function (a, z) { var s = 0; for (var l = a; l <= z; l += 5) s += planck(l, T); return s; }, r = f(580, 700), g = f(490, 580), bl = f(400, 490), m = Math.max(r, g, bl);
    return [r / m, g / m * 0.92, bl / m].map(function (x) { return Math.round(255 * Math.pow(x, 0.45)); });
  }
  var ESTRELAS = [["3000", "Anã vermelha (Proxima Centauri) · 3 000 K"], ["3600", "Betelgeuse · 3 600 K"], ["5772", "Sol · 5 772 K"], ["9940", "Sirius A · 9 940 K"], ["12100", "Rigel · 12 100 K"], ["30000", "Estrela tipo O · 30 000 K"]];
  function monta(el) {
    var U = window.EN_UI;
    var A = U.monta(el, {
      hud: [["T", "T", "K"], ["pk", "pico", "nm"]],
      sel: [["est", "Estrela de exemplo", [["", "Escolha…"]].concat(ESTRELAS)]],
      sl: [["T", "Temperatura da superfície", 2500, 30000, 5772, 10, "K", 0]],
      bt: [["sol", "Comparar com o Sol", "on"], ["log", "Eixo log"]],
      rs: [["l", "Pico (Wien)"], ["F", "Brilho por m² vs Sol"], ["cor", "Cor aparente"], ["cls", "Tipo espectral aprox."]],
      nota: "Quanto mais quente, mais o pico se desloca para o azul (lei de Wien) e mais energia sai de cada metro quadrado (σT⁴): dobrar a temperatura multiplica o brilho por 16. O Sol tem o pico no verde, mas parece branco porque emite em todas as cores. Não existem estrelas verdes por isso."
    });
    var c = A.cv.getContext("2d"), comp = true, logy = false, ult = "";
    function tipo(T) { return T >= 30000 ? "O" : T >= 10000 ? "B" : T >= 7500 ? "A" : T >= 6000 ? "F" : T >= 5200 ? "G" : T >= 3700 ? "K" : "M"; }
    function desenha() {
      var S = U.dpi(A.cv, Math.max(250, Math.min(320, A.cv.clientWidth * 0.44))), T = A.P.T, ml = 46, mr = 120, mt = 22, mb = 30, W = S.w - ml - mr, H = S.h - mt - mb, L0 = 100, L1 = 3000;
      U.fundo(c, S);
      var X = function (l) { return ml + W * (l - L0) / (L1 - L0); }, pmax = planck(b / T * 1e9, T), ps = planck(b / TSOL * 1e9, TSOL), top = Math.max(pmax, comp ? ps : 0) * 1.08;
      var Y = logy ? function (v) { var a = Math.log10(Math.max(v, top * 1e-4)), z = Math.log10(top); return mt + H - H * (a - (z - 4)) / 4; } : function (v) { return mt + H - H * v / top; };
      // faixa visível
      for (var l = 380; l < 750; l += 2) { var hue = 270 - (l - 380) / 370 * 270; c.fillStyle = "hsla(" + hue + ",90%,55%,.22)"; c.fillRect(X(l), mt, X(l + 2) - X(l) + .5, H); }
      c.fillStyle = "#9C97A8"; c.font = "11px 'Space Grotesk',sans-serif"; c.fillText("visível", X(470), mt + 12); c.fillText("UV", X(160), mt + 12); c.fillText("infravermelho", X(1600), mt + 12);
      c.strokeStyle = "rgba(255,255,255,.3)"; c.lineWidth = 1; c.beginPath(); c.moveTo(ml, mt); c.lineTo(ml, mt + H); c.lineTo(ml + W, mt + H); c.stroke();
      [500, 1000, 1500, 2000, 2500, 3000].forEach(function (v) { c.fillText(v, X(v) - 12, S.h - 10); }); c.fillText("λ (nm)", ml + W - 30, mt + H - 6);
      function curva(TT, cor, lw, enche) {
        c.beginPath(); for (var l = L0; l <= L1; l += 4) { var y = Y(planck(l, TT)); l === L0 ? c.moveTo(X(l), y) : c.lineTo(X(l), y); }
        if (enche) { c.lineTo(X(L1), mt + H); c.lineTo(X(L0), mt + H); c.closePath(); c.fillStyle = enche; c.fill(); }
        c.strokeStyle = cor; c.lineWidth = lw; c.stroke();
      }
      var rgb = corEstrela(T), cs = "rgb(" + rgb.join(",") + ")";
      if (comp && Math.abs(T - TSOL) > 30) curva(TSOL, "rgba(255,255,255,.45)", 1.4);
      curva(T, cs, 2.6, "rgba(" + rgb.join(",") + ",.12)");
      var lp = b / T * 1e9; c.setLineDash([3, 4]); c.strokeStyle = cs; c.beginPath(); c.moveTo(X(lp), Y(pmax)); c.lineTo(X(lp), mt + H); c.stroke(); c.setLineDash([]);
      c.fillStyle = "#fff"; c.fillText("pico " + Math.round(lp) + " nm", Math.min(X(lp) + 6, ml + W - 90), Math.max(Y(pmax) - 6, mt + 26));
      if (comp && Math.abs(T - TSOL) > 30) { c.fillStyle = "rgba(255,255,255,.6)"; c.fillText("Sol", X(b / TSOL * 1e9) + 4, Y(ps) - 4); }
      // a estrela
      var sx = S.w - mr / 2, sy = S.h / 2, r = 18 + 22 * Math.min(1, Math.pow(T / 30000, 0.5)), g = c.createRadialGradient(sx, sy, 0, sx, sy, r * 2.2);
      g.addColorStop(0, "#fff"); g.addColorStop(0.35, cs); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.beginPath(); c.arc(sx, sy, r * 2.2, 0, 7); c.fill();
      c.fillStyle = "#B9B4C4"; c.textAlign = "center"; c.fillText(Math.round(T).toLocaleString("pt-BR") + " K", sx, sy + r * 2.2 + 6); c.textAlign = "left";
      var F = Math.pow(T / TSOL, 4);
      A.hud("T", Math.round(T).toLocaleString("pt-BR")); A.hud("pk", Math.round(lp));
      A.rs("l", Math.round(lp) + " nm" + (lp < 380 ? " (UV)" : lp > 750 ? " (IV)" : "")); A.rs("F", F < 10 ? U.fmt(F, 2) + "×" : Math.round(F).toLocaleString("pt-BR") + "×");
      A.rs("cor", T < 3800 ? "laranja-avermelhada" : T < 5200 ? "laranja-amarelada" : T < 6500 ? "branco-amarelada" : T < 9000 ? "branca" : "branco-azulada"); A.rs("cls", tipo(T));
      var pts = []; for (var TT = 2500; TT <= 30000; TT += 250) pts.push([TT, Math.log10(Math.pow(TT / TSOL, 4))]);
      U.graf(A.gr, { xr: [2500, 30000], xl: "T (K) · brilho por m² em relação ao Sol (log)", xd: 0, marcas: [[TSOL, "Sol"], [T, ""]], series: [{ c: U.ROXO, rot: "log₁₀(σT⁴ / σT☉⁴)", zero: 1, yr: [-1, 4.5], pts: pts }] });
    }
    A.laco(function () { var k = JSON.stringify(A.P) + comp + logy + A.cv.clientWidth; if (k !== ult) { ult = k; desenha(); } });
    A.mudou(function (id) { if (id === "est" && A.P.est) A.set("T", +A.P.est); });
    A.on("sol", function (bt) { comp = !comp; bt.classList.toggle("on", comp); });
    A.on("log", function (bt) { logy = !logy; bt.classList.toggle("on", logy); });
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.corponegro = monta;
})();
