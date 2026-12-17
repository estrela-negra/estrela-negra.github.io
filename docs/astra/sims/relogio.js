/* Estrela Negra · Laboratório · Relógio de luz e dilatação do tempo (16/12/2026)
   Relatividade restrita: o fóton sobe e desce entre dois espelhos. Para quem vê a nave passar a v, o caminho é diagonal e mais longo,
   e como c é a mesma para todos, o tique demora γ vezes mais: Δt = γ Δt₀, γ = 1/√(1 − v²/c²). A nave encolhe na direção do movimento: L = L₀/γ. */
(function () {
  function monta(el) {
    var U = window.EN_UI;
    var A = U.monta(el, {
      hud: [["g", "γ", ""]],
      sl: [["v", "Velocidade da nave", 0, 0.99, 0.6, 0.01, "c", 2], ["rap", "Rapidez da animação", 0.2, 2, 1, 0.1, "×", 1]],
      bt: [["zera", "Zerar relógios", "sm-go"], ["gps", "Exemplo: GPS"], ["muon", "Exemplo: múon"]],
      rs: [["gam", "Fator de Lorentz γ"], ["tq", "Tiques: Terra × nave"], ["L", "Comprimento da nave visto da Terra"], ["dia", "1 dia na nave dura, na Terra"]],
      nota: "Os dois relógios são idênticos. Quem está na nave vê o fóton subir e descer reto; quem está na Terra vê o fóton fazer um zigue-zague mais longo. Como a luz tem a mesma velocidade para os dois, o relógio que passa voando bate mais devagar. Em 0,6c, γ = 1,25: a cada 5 tiques na Terra, a nave dá 4."
    });
    var c = A.cv.getContext("2d"), tT = 0, xN = 0, rastro = [], msg = "";
    function gam(v) { return 1 / Math.sqrt(1 - v * v); }
    A.laco(function (dt) {
      var S = U.dpi(A.cv, Math.max(260, Math.min(330, A.cv.clientWidth * 0.46))), v = A.P.v, g = gam(v), H0 = S.h * 0.56, per = 1.2; // per = tempo (animação) de um tique no próprio relógio
      dt *= A.P.rap; tT += dt; U.fundo(c, S);
      var esq = 30, larg = S.w * 0.28, topo = 26, base = topo + H0;
      // relógio parado (Terra)
      function relogio(x, w, fase, cor, rot, tiques) {
        c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 3; c.beginPath(); c.moveTo(x, topo); c.lineTo(x + w, topo); c.moveTo(x, base); c.lineTo(x + w, base); c.stroke();
        var y = base - H0 * (fase < 0.5 ? fase * 2 : 2 - fase * 2);
        c.beginPath(); c.arc(x + w / 2, y, 5, 0, 7); c.fillStyle = cor; c.fill();
        c.fillStyle = "#B9B4C4"; c.font = "12px 'Space Grotesk',sans-serif"; c.fillText(rot, x, base + 22); c.fillStyle = "#fff"; c.font = "500 20px 'Space Grotesk',sans-serif"; c.fillText(tiques + " tiques", x, base + 46); c.font = "12px 'Space Grotesk',sans-serif";
        return y;
      }
      var tiqT = Math.floor(tT / per), tiqN = Math.floor(tT / (per * g));
      relogio(esq, 40, (tT / per) % 1, U.LILAS, "Relógio na Terra", tiqT);
      // nave passando (vista da Terra): comprimento contraído, relógio lento
      var x0 = esq + larg, W = S.w - x0 - 20, vpx = v * W / (per * 3.2);
      xN += vpx * dt; var navW = 120 / g; if (xN > W + navW) { xN = -navW; rastro = []; }
      var nx = x0 + xN, fase = (tT / (per * g)) % 1;
      c.fillStyle = "rgba(135,98,243,.12)"; c.strokeStyle = "rgba(185,162,255,.6)"; c.lineWidth = 1.2; c.beginPath(); c.rect(nx - navW / 2, topo - 14, navW, H0 + 28); c.fill(); c.stroke();
      c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 3; c.beginPath(); c.moveTo(nx - 20, topo); c.lineTo(nx + 20, topo); c.moveTo(nx - 20, base); c.lineTo(nx + 20, base); c.stroke();
      var fy = base - H0 * (fase < 0.5 ? fase * 2 : 2 - fase * 2); rastro.push([nx, fy]); if (rastro.length > 400) rastro.shift();
      c.strokeStyle = "rgba(224,102,63,.6)"; c.lineWidth = 1.4; c.beginPath(); rastro.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.stroke();
      c.beginPath(); c.arc(nx, fy, 5, 0, 7); c.fillStyle = U.LARANJA; c.fill();
      c.fillStyle = "#B9B4C4"; c.fillText("Nave a " + U.fmt(v, 2) + "c (vista da Terra)", x0, base + 22); c.fillStyle = "#fff"; c.font = "500 20px 'Space Grotesk',sans-serif"; c.fillText(tiqN + " tiques", x0, base + 46); c.font = "12px 'Space Grotesk',sans-serif";
      if (msg) { c.fillStyle = "#9C97A8"; c.fillText(msg, x0, 22); }
      A.hud("g", U.fmt(g, 3));
      A.rs("gam", U.fmt(g, 4)); A.rs("tq", tiqT + " × " + tiqN); A.rs("L", U.fmt(100 / g, 1) + "% do original");
      var d = 24 * g; A.rs("dia", d < 48 ? U.fmt(d, 2) + " h" : U.fmt(d / 24, 1) + " dias");
      var pts = []; for (var k = 0; k <= 99; k++) { var vv = k / 100; pts.push([vv, Math.min(8, gam(vv))]); }
      U.graf(A.gr, { xr: [0, 1], xl: "v / c", xd: 0, marcas: [[v, "agora"]], series: [{ c: U.ROXO, rot: "γ(v)", yr: [0.8, 8], pts: pts }] });
    });
    A.on("zera", function () { tT = 0; xN = 0; rastro = []; msg = ""; });
    A.on("gps", function () { A.set("v", 0); msg = "GPS: 3,9 km/s = 0,000013c → γ − 1 ≈ 8 × 10⁻¹¹, ou 7 µs/dia de atraso (fora da escala do controle)."; });
    A.on("muon", function () { A.set("v", 0.99); msg = "Múons de raios cósmicos a 0,99c+ vivem γ vezes mais e chegam ao chão."; });
    A.mudou(function () { rastro = []; });
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.relogio = monta;
})();
