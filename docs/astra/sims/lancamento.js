/* Estrela Negra · Laboratório · Lançamento oblíquo (10/12/2026)
   Simulador próprio na identidade da plataforma: integra a trajetória por RK4, com ou sem arrasto quadrático,
   em três gravidades; mostra trajetória ao vivo, rastros anteriores, leituras e os gráficos y(t) e v(t). */
(function () {
  function monta(el) {
    var G = { "Terra": 9.81, "Lua": 1.62, "Marte": 3.71, "Júpiter": 24.79 };
    el.innerHTML = '<div class="sm-tela"><canvas class="sm-cv"></canvas><div class="sm-hud"><span>t <b data-o="t">0,00</b> s</span><span>x <b data-o="x">0,0</b> m</span><span>y <b data-o="y">0,0</b> m</span><span>|v| <b data-o="v">0,0</b> m/s</span></div></div>'
      + '<div class="sm-pn"><div class="sm-ct">'
      + sl("v0", "Velocidade inicial", 5, 60, 25, 0.5, "m/s") + sl("ang", "Ângulo", 0, 90, 45, 1, "°") + sl("h0", "Altura inicial", 0, 40, 0, 0.5, "m")
      + sl("k", "Arrasto (k/m)", 0, 0.1, 0, 0.002, "1/m")
      + '<label class="sm-l"><span>Gravidade</span><select data-i="g">' + Object.keys(G).map(function (n) { return '<option value="' + G[n] + '">' + n + " · " + String(G[n]).replace(".", ",") + " m/s²</option>"; }).join("") + "</select></label>"
      + '<div class="sm-bts"><button class="sm-b sm-go" data-a="go">Lançar</button><button class="sm-b" data-a="lento">Câmera lenta</button><button class="sm-b" data-a="limpa">Limpar</button></div></div>'
      + '<div class="sm-rs"><div><small>Alcance</small><b data-r="R">–</b></div><div><small>Altura máxima</small><b data-r="H">–</b></div><div><small>Tempo de voo</small><b data-r="T">–</b></div><div><small>Sem ar (teoria)</small><b data-r="R0">–</b></div></div>'
      + '<canvas class="sm-gr"></canvas><p class="sm-nota">Com arrasto, o ângulo de alcance máximo cai abaixo de 45° e a descida fica mais íngreme que a subida. Compare lançamentos: os anteriores ficam como rastro.</p></div>';
    function sl(i, t, a, b, v, p, u) { return '<label class="sm-l"><span>' + t + ' <b data-v="' + i + '"></b> ' + u + '</span><input type="range" data-i="' + i + '" min="' + a + '" max="' + b + '" value="' + v + '" step="' + p + '"></label>'; }
    var $ = function (s) { return el.querySelector(s); }, cv = $(".sm-cv"), gr = $(".sm-gr"), cx = cv.getContext("2d"), gx = gr.getContext("2d");
    var P = {}, rastros = [], cur = null, anim = 0, lento = false, fmt = function (n, d) { return n.toFixed(d).replace(".", ","); };
    function le() { el.querySelectorAll("[data-i]").forEach(function (i) { P[i.getAttribute("data-i")] = +i.value; }); el.querySelectorAll("[data-v]").forEach(function (b) { var k = b.getAttribute("data-v"); b.textContent = fmt(P[k], k === "k" ? 3 : k === "ang" ? 0 : 1); }); }
    function simula() { // RK4 com arrasto quadrático: a = −g ŷ − k |v| v
      var a = P.ang * Math.PI / 180, s = { x: 0, y: P.h0, vx: P.v0 * Math.cos(a), vy: P.v0 * Math.sin(a) }, dt = 1 / 240, L = [{ t: 0, x: s.x, y: s.y, vx: s.vx, vy: s.vy }], t = 0;
      function f(q) { var v = Math.hypot(q.vx, q.vy); return { x: q.vx, y: q.vy, vx: -P.k * v * q.vx, vy: -P.g - P.k * v * q.vy }; }
      function soma(q, d, h) { return { x: q.x + d.x * h, y: q.y + d.y * h, vx: q.vx + d.vx * h, vy: q.vy + d.vy * h }; }
      while (t < 60) {
        var k1 = f(s), k2 = f(soma(s, k1, dt / 2)), k3 = f(soma(s, k2, dt / 2)), k4 = f(soma(s, k3, dt)), n = {};
        ["x", "y", "vx", "vy"].forEach(function (c) { n[c] = s[c] + dt / 6 * (k1[c] + 2 * k2[c] + 2 * k3[c] + k4[c]); });
        t += dt;
        if (n.y < 0) { var fr = s.y / (s.y - n.y); n.x = s.x + (n.x - s.x) * fr; n.vx = s.vx + (n.vx - s.vx) * fr; n.vy = s.vy + (n.vy - s.vy) * fr; n.y = 0; t = t - dt + dt * fr; L.push({ t: t, x: n.x, y: 0, vx: n.vx, vy: n.vy }); break; }
        s = n; L.push({ t: t, x: s.x, y: s.y, vx: s.vx, vy: s.vy });
      }
      var H = L.reduce(function (m, p) { return Math.max(m, p.y); }, 0), last = L[L.length - 1];
      var vy0 = P.v0 * Math.sin(a), T0 = (vy0 + Math.sqrt(vy0 * vy0 + 2 * P.g * P.h0)) / P.g;
      return { L: L, R: last.x, H: H, T: last.t, R0: P.v0 * Math.cos(a) * T0, k: P.k };
    }
    function escala() { // enquadra todos os voos visíveis com folga
      var mx = 10, my = 6; rastros.concat(cur ? [cur] : []).forEach(function (r) { mx = Math.max(mx, r.R, r.k ? 0 : r.R0); my = Math.max(my, r.H); });
      var pr = simula(); mx = Math.max(mx, pr.R); my = Math.max(my, pr.H);
      return { mx: mx * 1.08, my: my * 1.18 };
    }
    function dpi(c, h) { var r = window.devicePixelRatio || 1, w = c.clientWidth; c.width = w * r; c.height = h * r; c.style.height = h + "px"; c.getContext("2d").setTransform(r, 0, 0, r, 0, 0); return { w: w, h: h }; }
    function desenha(ate) {
      if (cv.clientWidth < 120) { clearTimeout(desenha.t); desenha.t = setTimeout(function () { desenha(ate); }, 400); return; }  // 19/12: canvas escondido (passo fechado) = largura 0 e escala negativa, que travava a grade; espera aparecer
      var S = dpi(cv, Math.max(260, Math.min(420, cv.clientWidth * 0.52))), E = escala(), m = { l: 44, r: 16, t: 16, b: 32 };
      var W = S.w - m.l - m.r, H = S.h - m.t - m.b, u = Math.min(W / E.mx, H / E.my), X = function (x) { return m.l + x * u; }, Y = function (y) { return S.h - m.b - y * u; };
      cx.clearRect(0, 0, S.w, S.h);
      // grade
      var passo = [1, 2, 5, 10, 20, 50, 100, 200, 500].filter(function (p) { return p * u > 46; })[0] || 1000;
      cx.font = "11px 'Space Grotesk',sans-serif"; cx.fillStyle = "#6E6A78"; cx.strokeStyle = "rgba(255,255,255,.06)"; cx.lineWidth = 1;
      for (var gxv = 0, gn = 0; X(gxv) < S.w - m.r && gn++ < 200; gxv += passo) { cx.beginPath(); cx.moveTo(X(gxv), Y(0)); cx.lineTo(X(gxv), m.t); cx.stroke(); cx.fillText(gxv + "", X(gxv) - 4, S.h - 12); }
      for (var gyv = passo, gm = 0; Y(gyv) > m.t && gm++ < 200; gyv += passo) { cx.beginPath(); cx.moveTo(m.l, Y(gyv)); cx.lineTo(S.w - m.r, Y(gyv)); cx.stroke(); cx.fillText(gyv + "", 10, Y(gyv) + 4); }
      cx.strokeStyle = "rgba(255,255,255,.35)"; cx.beginPath(); cx.moveTo(m.l, Y(0)); cx.lineTo(S.w - m.r, Y(0)); cx.stroke();
      cx.fillText("m", S.w - m.r - 10, Y(0) - 6);
      // plataforma de lançamento
      if (P.h0 > 0) { cx.fillStyle = "rgba(255,255,255,.08)"; cx.fillRect(X(0) - 14, Y(P.h0), 14, P.h0 * u); }
      // rastros anteriores
      rastros.forEach(function (r, i) { cx.strokeStyle = "rgba(185,162,255," + (0.18 + 0.12 * i / Math.max(1, rastros.length)) + ")"; cx.lineWidth = 1.2; cx.setLineDash([3, 4]); linha(r.L, r.L.length); cx.setLineDash([]); });
      // prévia (mira)
      var pr = simula(); cx.strokeStyle = "rgba(255,255,255,.16)"; cx.setLineDash([2, 6]); linha(pr.L, Math.min(pr.L.length, 90)); cx.setLineDash([]);
      // canhão
      var a = P.ang * Math.PI / 180; cx.save(); cx.translate(X(0), Y(P.h0)); cx.rotate(-a); cx.fillStyle = "#3A3646"; cx.fillRect(-6, -6, 34, 12); cx.restore();
      cx.beginPath(); cx.arc(X(0), Y(P.h0), 9, 0, 7); cx.fillStyle = "#26222F"; cx.fill(); cx.strokeStyle = "#8762F3"; cx.lineWidth = 1.5; cx.stroke();
      // voo atual
      if (cur) {
        var n = Math.min(ate == null ? cur.L.length : ate, cur.L.length), p = cur.L[n - 1];
        var gdt = cx.createLinearGradient(X(0), 0, X(cur.R), 0); gdt.addColorStop(0, "#8762F3"); gdt.addColorStop(1, "#B9A2FF");
        cx.strokeStyle = gdt; cx.lineWidth = 2.2; linha(cur.L, n);
        cx.beginPath(); cx.arc(X(p.x), Y(p.y), 6, 0, 7); cx.fillStyle = "#fff"; cx.shadowColor = "#B9A2FF"; cx.shadowBlur = 16; cx.fill(); cx.shadowBlur = 0;
        // vetores de velocidade (componentes)
        var ev = 0.9 * u * Math.min(1, 3 / Math.max(1, P.v0 / 10));
        seta(X(p.x), Y(p.y), X(p.x) + p.vx * ev, Y(p.y), "#2E7FC4"); seta(X(p.x), Y(p.y), X(p.x), Y(p.y) - p.vy * ev, "#E0663F");
        if (n >= cur.L.length) { var hi = cur.L.reduce(function (b, q) { return q.y > b.y ? q : b; }, cur.L[0]); cx.fillStyle = "#B9B4C4"; cx.fillText("H = " + fmt(cur.H, 1) + " m", X(hi.x) + 8, Y(hi.y) - 8); cx.fillText("R = " + fmt(cur.R, 1) + " m", X(cur.R) - 30, Y(0) - 10); }
        hud(p);
      }
      graf(ate);
      function linha(L, n) { cx.beginPath(); for (var i = 0; i < n; i += 2) { var q = L[i]; i ? cx.lineTo(X(q.x), Y(q.y)) : cx.moveTo(X(q.x), Y(q.y)); } var z = L[n - 1]; cx.lineTo(X(z.x), Y(z.y)); cx.stroke(); }
    }
    function seta(x1, y1, x2, y2, c) { if (Math.hypot(x2 - x1, y2 - y1) < 4) return; var a = Math.atan2(y2 - y1, x2 - x1); cx.strokeStyle = cx.fillStyle = c; cx.lineWidth = 1.6; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(x2 - 7 * Math.cos(a - .4), y2 - 7 * Math.sin(a - .4)); cx.lineTo(x2 - 7 * Math.cos(a + .4), y2 - 7 * Math.sin(a + .4)); cx.fill(); }
    function hud(p) { var o = { t: fmt(p.t, 2), x: fmt(p.x, 1), y: fmt(p.y, 1), v: fmt(Math.hypot(p.vx, p.vy), 1) }; for (var k in o) el.querySelector('[data-o="' + k + '"]').textContent = o[k]; }
    function graf(ate) { // y(t) em roxo e |v|(t) em azul, eixos próprios
      var S = dpi(gr, 150), m = { l: 34, r: 34, t: 14, b: 24 }; gx.clearRect(0, 0, S.w, S.h);
      gx.font = "11px 'Space Grotesk',sans-serif"; gx.fillStyle = "#6E6A78"; gx.strokeStyle = "#E6E2EE"; gx.lineWidth = 1;
      gx.beginPath(); gx.moveTo(m.l, m.t); gx.lineTo(m.l, S.h - m.b); gx.lineTo(S.w - m.r, S.h - m.b); gx.stroke();
      gx.fillText("t (s)", S.w - m.r - 6, S.h - 6); gx.fillStyle = "#8762F3"; gx.fillText("y", 12, m.t + 8); gx.fillStyle = "#2E7FC4"; gx.fillText("|v|", S.w - 26, m.t + 8);
      if (!cur) { gx.fillStyle = "#9C97A8"; gx.fillText("Lance para ver os gráficos de altura e velocidade.", m.l + 10, S.h / 2); return; }
      var L = cur.L, n = Math.min(ate == null ? L.length : ate, L.length), T = cur.T || 1, Hm = cur.H || 1, Vm = L.reduce(function (a, q) { return Math.max(a, Math.hypot(q.vx, q.vy)); }, 1);
      var X = function (t) { return m.l + (S.w - m.l - m.r) * t / T; }, Yy = function (y) { return S.h - m.b - (S.h - m.t - m.b) * y / Hm; }, Yv = function (v) { return S.h - m.b - (S.h - m.t - m.b) * v / Vm; };
      [["#8762F3", function (q) { return Yy(q.y); }], ["#2E7FC4", function (q) { return Yv(Math.hypot(q.vx, q.vy)); }]].forEach(function (c) { gx.strokeStyle = c[0]; gx.lineWidth = 1.8; gx.beginPath(); for (var i = 0; i < n; i += 2) { var q = L[i]; i ? gx.lineTo(X(q.t), c[1](q)) : gx.moveTo(X(q.t), c[1](q)); } gx.stroke(); });
      gx.fillStyle = "#6E6A78"; gx.fillText(fmt(T, 1), X(T) - 10, S.h - 6); gx.fillText(fmt(Hm, 0), 6, Yy(Hm) + 4); gx.fillText(fmt(Vm, 0), S.w - 28, Yv(Vm) + 14);
    }
    function resultados(r) { var o = { R: fmt(r.R, 1) + " m", H: fmt(r.H, 1) + " m", T: fmt(r.T, 2) + " s", R0: fmt(r.R0, 1) + " m" }; for (var k in o) el.querySelector('[data-r="' + k + '"]').textContent = o[k]; }
    function lanca() {
      if (cur) { rastros.push(cur); if (rastros.length > 5) rastros.shift(); }
      cancelAnimationFrame(anim); cur = simula(); resultados(cur);
      var vel = lento ? 0.25 : 1;
      var t0b = performance.now();
      (function loop() { var tt = (performance.now() - t0b) / 1000 * vel, i = 1; while (i < cur.L.length && cur.L[i].t <= tt) i++; desenha(i); if (i < cur.L.length) anim = requestAnimationFrame(loop); else anim = 0; })();
    }
    el.addEventListener("input", function () { le(); if (!anim) desenha(); });
    el.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-a]"); if (!b) return; var a = b.getAttribute("data-a");
      if (a === "go") lanca();
      if (a === "lento") { lento = !lento; b.classList.toggle("on", lento); }
      if (a === "limpa") { cancelAnimationFrame(anim); rastros = []; cur = null; el.querySelectorAll("[data-r]").forEach(function (x) { x.textContent = "–"; }); hud({ t: 0, x: 0, y: P.h0, vx: 0, vy: 0 }); desenha(); }
    });
    window.addEventListener("resize", function () { desenha(); });
    le(); desenha();
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.lancamento = monta;
})();
