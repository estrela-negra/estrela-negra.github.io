/* Estrela Negra · Laboratório · Órbitas e leis de Kepler (10/12/2026)
   Unidades: UA, ano, massa solar (GM☉ = 4π² UA³/ano²). Verlet com passo adaptativo; setores de áreas iguais a cada T/12. */
(function () {
  function monta(el) {
    var U = window.EN_UI, GM0 = 4 * Math.PI * Math.PI;
    var A = U.monta(el, {
      hud: [["t", "t", "anos"], ["r", "r", "UA"], ["v", "v", "km/s"]],
      sl: [["r0", "Distância inicial", 0.3, 3, 1, 0.05, "UA", 2], ["f", "Velocidade (× circular)", 0.3, 1.5, 0.8, 0.01, "", 2], ["M", "Massa da estrela", 0.5, 3, 1, 0.1, "M☉", 1], ["vel", "Rapidez da animação", 0.1, 3, 0.6, 0.05, "anos/s", 2]],
      bt: [["lanca", "Lançar", "sm-go"], ["areas", "Áreas iguais", "on"], ["pausa", "Pausar"]],
      rs: [["e", "Excentricidade e"], ["a", "Semieixo maior a"], ["T", "Período (3ª lei)"], ["k3", "T² · M / a³ medido (anos, UA)"], ["pa", "Periélio · afélio"], ["ar", "Áreas dos 2 últimos setores"]],
      nota: "Velocidade 1 × circular dá círculo; abaixo disso a órbita vira elipse com o ponto de partida no afélio; acima de √2 ≈ 1,41 o planeta escapa. Os setores coloridos varrem áreas iguais em tempos iguais (2ª lei)."
    });
    var c = A.cv.getContext("2d"), s, t, rastro, setores, pausa = false, areas = true, el0, Tmed = NaN, ang0, voltas, escapou;
    function GM() { return GM0 * A.P.M; }
    function elementos() {
      var p = A.P, r = p.r0, v = p.f * Math.sqrt(GM() / r), en = v * v / 2 - GM() / r, h = r * v;
      if (en >= 0) return { esc: true };
      var a = -GM() / (2 * en), e = Math.sqrt(Math.max(0, 1 + 2 * en * h * h / (GM() * GM())));
      return { a: a, e: e, T: Math.sqrt(a * a * a / p.M), peri: a * (1 - e), afe: a * (1 + e), cx: r - a };
    }
    function reinicia() {
      var p = A.P; s = { x: p.r0, y: 0, vx: 0, vy: p.f * Math.sqrt(GM() / p.r0) }; t = 0; rastro = [[s.x, s.y]]; setores = []; el0 = elementos(); Tmed = NaN; ang0 = 0; voltas = 0; escapou = false;
      A.rs("e", el0.esc ? "≥ 1 (escapa)" : U.fmt(el0.e, 3)); A.rs("a", el0.esc ? "–" : U.fmt(el0.a, 3) + " UA"); A.rs("T", el0.esc ? "–" : U.fmt(el0.T, 3) + " anos");
      A.rs("pa", el0.esc ? "–" : U.fmt(el0.peri, 2) + " · " + U.fmt(el0.afe, 2) + " UA"); A.rs("k3", "–"); A.rs("ar", "–");
    }
    function acel(x, y) { var r = Math.hypot(x, y), k = -GM() / (r * r * r); return [k * x, k * y]; }
    function passo(h) {
      var a = acel(s.x, s.y), th = Math.atan2(s.y, s.x);
      s.vx += a[0] * h / 2; s.vy += a[1] * h / 2; s.x += s.vx * h; s.y += s.vy * h; a = acel(s.x, s.y); s.vx += a[0] * h / 2; s.vy += a[1] * h / 2; t += h;
      var th2 = Math.atan2(s.y, s.x); if (th < 0 && th2 >= 0 && t > 1e-3) { voltas++; Tmed = t / voltas; if (!el0.esc) A.rs("k3", U.fmt(Tmed * Tmed / Math.pow(el0.a, 3) * A.P.M, 3)); }
      if (!el0.esc) { var k = Math.floor(t / (el0.T / 12)); if (!setores[k]) setores[k] = [[s.x, s.y]]; else setores[k].push([s.x, s.y]); }
    }
    function areaSetor(L) { var a = 0; for (var i = 0; i < L.length - 1; i++) a += L[i][0] * L[i + 1][1] - L[i + 1][0] * L[i][1]; return Math.abs(a) / 2; }
    function desenha() {
      var S = U.dpi(A.cv, Math.max(280, Math.min(440, A.cv.clientWidth * 0.55))), p = A.P; U.fundo(c, S);
      var R = el0.esc ? p.r0 * 3 : Math.max(el0.a * 1.12, p.r0 * 0.6), cx0 = el0.esc ? 0 : el0.cx, sc = Math.min(S.w, S.h) / 2 / (R * (el0.esc ? 1 : 1.05)) * (el0.esc ? 1 : Math.min(1, (S.w / S.h) * 0.7 + 0.3));
      if (!el0.esc && el0.e < 1) sc = Math.min(S.w / 2 / (el0.a * 1.12), S.h / 2 / (el0.a * Math.sqrt(1 - el0.e * el0.e) * 1.2 + 0.05));
      var X = function (x) { return S.w / 2 + (x - cx0) * sc; }, Y = function (y) { return S.h / 2 - y * sc; };
      // estrelas de fundo fixas
      c.fillStyle = "rgba(255,255,255,.25)"; for (var i = 0; i < 60; i++) { var q = (i * 7919) % 997 / 997, w = (i * 104729) % 991 / 991; c.fillRect(q * S.w, w * S.h, 1, 1); }
      // órbita teórica
      if (!el0.esc) { c.strokeStyle = "rgba(255,255,255,.12)"; c.setLineDash([2, 5]); c.beginPath(); c.ellipse(X(el0.cx), Y(0), el0.a * sc, el0.a * Math.sqrt(1 - el0.e * el0.e) * sc, 0, 0, 7); c.stroke(); c.setLineDash([]); }
      // setores (áreas iguais), da volta atual
      if (areas && !el0.esc) { var k0 = Math.max(0, setores.length - 4), ult = [];
        for (var k = k0; k < setores.length; k++) { var L = setores[k]; if (!L || L.length < 2) continue; c.beginPath(); c.moveTo(X(0), Y(0)); L.forEach(function (q) { c.lineTo(X(q[0]), Y(q[1])); }); c.closePath(); c.fillStyle = k % 2 ? "rgba(135,98,243,.42)" : "rgba(46,127,196,.38)"; c.fill(); c.strokeStyle = "rgba(255,255,255,.18)"; c.lineWidth = 1; c.stroke(); if (k < setores.length - 1 && setores[k + 1]) ult.push(areaSetor([[0, 0]].concat(L, [setores[k + 1][0]]))); }
        if (ult.length >= 2) A.rs("ar", U.fmt(ult[ult.length - 2], 4) + " · " + U.fmt(ult[ult.length - 1], 4) + " UA²"); }
      // rastro
      c.strokeStyle = U.LILAS; c.lineWidth = 1.6; c.beginPath(); rastro.forEach(function (q, i) { i ? c.lineTo(X(q[0]), Y(q[1])) : c.moveTo(X(q[0]), Y(q[1])); }); c.stroke();
      // estrela
      var rs = 7 + 4 * Math.cbrt(p.M), gl = c.createRadialGradient(X(0), Y(0), 0, X(0), Y(0), rs * 4); gl.addColorStop(0, "rgba(255,214,120,.9)"); gl.addColorStop(.25, "rgba(255,170,60,.35)"); gl.addColorStop(1, "rgba(255,170,60,0)");
      c.fillStyle = gl; c.beginPath(); c.arc(X(0), Y(0), rs * 4, 0, 7); c.fill(); c.fillStyle = "#FFE2A0"; c.beginPath(); c.arc(X(0), Y(0), rs, 0, 7); c.fill();
      // planeta e vetor velocidade
      c.beginPath(); c.arc(X(s.x), Y(s.y), 6, 0, 7); c.fillStyle = "#fff"; c.shadowColor = U.LILAS; c.shadowBlur = 14; c.fill(); c.shadowBlur = 0;
      var ev = 0.03 * sc; U.seta(c, X(s.x), Y(s.y), X(s.x) + s.vx * ev, Y(s.y) - s.vy * ev, U.AZUL);
      c.fillStyle = "#9C97A8"; c.font = "11px 'Space Grotesk',sans-serif";
      if (!el0.esc) { var bp = p.f >= 1 ? 1 : -1; c.fillText("periélio", X(bp * el0.peri) - 20, Y(0) + 18); c.fillText("afélio", X(-bp * el0.afe) - 16, Y(0) + 18); }
      if (escapou) { c.fillStyle = "#fff"; c.fillText("O planeta escapou: energia ≥ 0, a órbita é aberta.", 16, 22); }
      var r = Math.hypot(s.x, s.y), v = Math.hypot(s.vx, s.vy);
      A.hud("t", U.fmt(t, 2)); A.hud("r", U.fmt(r, 2)); A.hud("v", U.fmt(v * 4.7404, 1));
      var Tg = el0.esc ? Math.max(t, 1) : el0.T * 1.5, ini = Math.max(0, t - Tg);
      U.graf(A.gr, { xr: [ini, ini + Tg], xd: 1, xl: "t (anos)", series: [{ c: U.ROXO, rot: "r (UA)", yr: [0, el0.esc ? R : el0.afe * 1.1], pts: hist.filter(function (q) { return q[0] >= ini; }).map(function (q) { return [q[0], q[1]]; }) }, { c: U.AZUL, rot: "v (km/s)", yr: [0, vmax * 1.1], pts: hist.filter(function (q) { return q[0] >= ini; }).map(function (q) { return [q[0], q[2]]; }) }] });
    }
    var hist = [], vmax = 1;
    function zera() { reinicia(); hist = []; vmax = Math.hypot(s.vx, s.vy) * 4.7404; if (!el0.esc) vmax = Math.sqrt(GM() * (2 / el0.peri - 1 / el0.a)) * 4.7404; }
    A.laco(function (dt) {
      if (!pausa && dt && !escapou) {
        var alvo = t + dt * A.P.vel;
        while (t < alvo) { var r = Math.hypot(s.x, s.y); passo(Math.min(alvo - t, 0.0015 * Math.pow(r, 1.5) / Math.sqrt(A.P.M))); }
        rastro.push([s.x, s.y]); if (rastro.length > 4000) rastro.shift();
        var v = Math.hypot(s.vx, s.vy) * 4.7404; vmax = Math.max(vmax, v); hist.push([t, Math.hypot(s.x, s.y), v]); if (hist.length > 3000) hist.shift();
        if (el0.esc && Math.hypot(s.x, s.y) > A.P.r0 * 4) escapou = true;
      }
      desenha();
    });
    A.mudou(function (id) { if (id !== "vel") zera(); });
    A.on("lanca", zera);
    A.on("areas", function (b) { areas = !areas; b.classList.toggle("on", areas); });
    A.on("pausa", function (b) { pausa = !pausa; b.classList.toggle("on", pausa); b.textContent = pausa ? "Continuar" : "Pausar"; });
    zera();
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.kepler = monta;
})();
