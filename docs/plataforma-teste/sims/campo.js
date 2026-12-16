/* Estrela Negra · Laboratório · Campo e potencial elétrico (16/12/2026)
   Cargas pontuais arrastáveis. E = k Σ qᵢ r̂ᵢ / rᵢ² e V = k Σ qᵢ / rᵢ; linhas de campo integradas (RK2) e mapa de potencial com equipotenciais.
   Escala: 100 px = 1 m na largura de referência de 700 px. */
(function () {
  var K = 8.99e9;
  function monta(el) {
    var U = window.EN_UI;
    var A = U.monta(el, {
      hud: [["E", "|E|", "kN/C"], ["V", "V", "kV"]],
      sl: [["q1", "Carga 1", -5, 5, 3, 0.5, "µC", 1], ["q2", "Carga 2", -5, 5, -3, 0.5, "µC", 1], ["q3", "Carga 3 (0 = desligada)", -5, 5, 0, 0.5, "µC", 1], ["nl", "Linhas por µC", 2, 8, 4, 1, "", 0]],
      bt: [["dip", "Dipolo", "sm-go"], ["igual", "Mesmo sinal"], ["tres", "Três cargas"], ["mapa", "Mapa de potencial", "on"]],
      rs: [["E", "Campo na sonda"], ["V", "Potencial na sonda"], ["F", "Força num próton"], ["U", "Energia das cargas"]],
      nota: "Arraste as cargas e a sonda (o anel branco). As linhas saem das cargas positivas e entram nas negativas; onde elas se juntam, o campo é mais forte. As curvas finas são equipotenciais: o campo sempre as cruza em ângulo reto, e mover uma carga ao longo delas não custa trabalho."
    });
    var c = A.cv.getContext("2d"), Q = [{ x: 0.33, y: 0.5 }, { x: 0.67, y: 0.5 }, { x: 0.5, y: 0.2 }], sonda = { x: 0.5, y: 0.75 }, mapa = true, arr = null, S = { w: 600, h: 300 }, sujo = true;
    var off = document.createElement("canvas");
    function px() { return 100 * S.w / 700; }
    function cargas() { return Q.map(function (q, i) { return { x: q.x * S.w, y: q.y * S.h, q: A.P["q" + (i + 1)] * 1e-6 }; }).filter(function (q) { return q.q !== 0; }); }
    function campo(x, y, L) { var ex = 0, ey = 0, v = 0, p = px(); L.forEach(function (q) { var dx = (x - q.x) / p, dy = (y - q.y) / p, r2 = dx * dx + dy * dy + 1e-6, r = Math.sqrt(r2), k = K * q.q / (r2 * r); ex += k * dx; ey += k * dy; v += K * q.q / r; }); return { ex: ex, ey: ey, v: v }; }
    function desenha() {
      S = U.dpi(A.cv, Math.max(280, Math.min(380, A.cv.clientWidth * 0.52)));
      var L = cargas(), p = px(); U.fundo(c, S);
      if (mapa && L.length) {
        var g = 5, w = Math.ceil(S.w / g), h = Math.ceil(S.h / g); off.width = w; off.height = h;
        var oc = off.getContext("2d"), im = oc.createImageData(w, h), V = new Float32Array(w * h), vmax = 0;
        L.forEach(function (q) { vmax = Math.max(vmax, Math.abs(K * q.q / 0.35)); });
        for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) { var f = campo(i * g, j * g, L).v; V[j * w + i] = f; var t = Math.max(-1, Math.min(1, f / vmax)), a = Math.pow(Math.abs(t), 0.6) * 120, o = (j * w + i) * 4;
          if (t > 0) { im.data[o] = 224; im.data[o + 1] = 102; im.data[o + 2] = 63; } else { im.data[o] = 46; im.data[o + 1] = 127; im.data[o + 2] = 196; } im.data[o + 3] = a; }
        oc.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(off, 0, 0, w * g, h * g);
        // equipotenciais: bordas entre faixas de V
        c.fillStyle = "rgba(255,255,255,.28)"; var passo = vmax / 6;
        for (j = 0; j < h - 1; j++) for (i = 0; i < w - 1; i++) { var b0 = Math.floor(V[j * w + i] / passo), b1 = Math.floor(V[j * w + i + 1] / passo), b2 = Math.floor(V[(j + 1) * w + i] / passo); if ((b0 !== b1 || b0 !== b2) && Math.abs(V[j * w + i]) < vmax * 1.2) c.fillRect(i * g + 2, j * g + 2, 1.2, 1.2); }
      }
      // linhas de campo
      var pos = L.filter(function (q) { return q.q > 0; }), fontes = pos.length ? pos : L, sinal = pos.length ? 1 : -1;
      c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 1.2;
      fontes.forEach(function (q) {
        var n = Math.max(4, Math.round(Math.abs(q.q) * 1e6 * A.P.nl));
        for (var k = 0; k < n; k++) {
          var a = 2 * Math.PI * (k + 0.5) / n, x = q.x + 9 * Math.cos(a), y = q.y + 9 * Math.sin(a); c.beginPath(); c.moveTo(x, y);
          for (var s = 0; s < 500; s++) {
            var e1 = campo(x, y, L), m1 = Math.hypot(e1.ex, e1.ey) || 1, hx = x + sinal * 2 * e1.ex / m1, hy = y + sinal * 2 * e1.ey / m1, e2 = campo(hx, hy, L), m2 = Math.hypot(e2.ex, e2.ey) || 1;
            x += sinal * 4 * e2.ex / m2; y += sinal * 4 * e2.ey / m2; c.lineTo(x, y);
            if (s === 40 || s === 160) { var ang = Math.atan2(sinal * e2.ey, sinal * e2.ex); c.moveTo(x - 6 * Math.cos(ang - .45), y - 6 * Math.sin(ang - .45)); c.lineTo(x, y); c.lineTo(x - 6 * Math.cos(ang + .45), y - 6 * Math.sin(ang + .45)); c.moveTo(x, y); }
            if (x < -20 || y < -20 || x > S.w + 20 || y > S.h + 20) break;
            if (L.some(function (o) { return o !== q && Math.hypot(x - o.x, y - o.y) < 8; })) break;
          }
          c.stroke();
        }
      });
      // cargas
      Q.forEach(function (q, i) { var v = A.P["q" + (i + 1)]; if (!v) return; var x = q.x * S.w, y = q.y * S.h, r = 9 + Math.abs(v) * 1.4;
        c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = v > 0 ? U.LARANJA : U.AZUL; c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 1.5; c.stroke();
        c.fillStyle = "#fff"; c.font = "bold 14px 'Space Grotesk',sans-serif"; c.textAlign = "center"; c.fillText(v > 0 ? "+" : "−", x, y + 5); c.textAlign = "left"; });
      // sonda
      var sx = sonda.x * S.w, sy = sonda.y * S.h, e = campo(sx, sy, L), em = Math.hypot(e.ex, e.ey);
      c.strokeStyle = "#fff"; c.lineWidth = 2; c.beginPath(); c.arc(sx, sy, 7, 0, 7); c.stroke();
      if (em > 0) { var len = Math.min(70, 14 + 18 * Math.log10(1 + em / 1e3)); U.seta(c, sx, sy, sx + len * e.ex / em, sy + len * e.ey / em, "#fff", 2); }
      c.fillStyle = "#9C97A8"; c.font = "11px 'Space Grotesk',sans-serif"; c.fillText("1 m", 16, S.h - 18); c.fillRect(16, S.h - 12, p, 2);
      A.hud("E", U.fmt(em / 1e3, 1)); A.hud("V", U.fmt(e.v / 1e3, 1));
      A.rs("E", U.fmt(em / 1e3, 2) + " kN/C"); A.rs("V", U.fmt(e.v / 1e3, 2) + " kV"); A.rs("F", (em * 1.602e-19).toExponential(2).replace(".", ",") + " N");
      var Ue = 0; for (var a1 = 0; a1 < L.length; a1++) for (var b1 = a1 + 1; b1 < L.length; b1++) Ue += K * L[a1].q * L[b1].q / (Math.hypot(L[a1].x - L[b1].x, L[a1].y - L[b1].y) / p);
      A.rs("U", U.fmt(Ue, 3) + " J");
      var pts = [], vv = []; for (var k2 = 0; k2 <= 160; k2++) { var xx = S.w * k2 / 160, f2 = campo(xx, sy, L).v / 1e3; vv.push(f2); pts.push([xx / p, f2]); }
      var lim = Math.max(1, Math.min(400, Math.max.apply(null, vv.map(Math.abs))));
      U.graf(A.gr, { xr: [0, S.w / p], xl: "x (m) na altura da sonda", xd: 0, marcas: [[sx / p, "sonda"]], series: [{ c: U.ROXO, rot: "V (kV)", zero: 1, yr: [-lim, lim], pts: pts.map(function (q) { return [q[0], Math.max(-lim, Math.min(lim, q[1]))]; }) }] });
    }
    function pega(ev) { var r = A.cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) / r.width, y: (ev.clientY - r.top) / r.height }; }
    A.cv.style.touchAction = "none"; A.cv.style.cursor = "grab";
    A.cv.addEventListener("pointerdown", function (ev) {
      var p = pega(ev), best = null, bd = 0.06;
      Q.forEach(function (q, i) { if (!A.P["q" + (i + 1)]) return; var d = Math.hypot((q.x - p.x) * S.w, (q.y - p.y) * S.h) / S.w; if (d < bd) { bd = d; best = q; } });
      if (!best && Math.hypot((sonda.x - p.x) * S.w, (sonda.y - p.y) * S.h) / S.w < 0.08) best = sonda;
      if (!best) { best = sonda; sonda.x = p.x; sonda.y = p.y; }
      arr = best; A.cv.setPointerCapture(ev.pointerId); sujo = true;
    });
    A.cv.addEventListener("pointermove", function (ev) { if (!arr) return; var p = pega(ev); arr.x = Math.max(0.03, Math.min(0.97, p.x)); arr.y = Math.max(0.05, Math.min(0.95, p.y)); sujo = true; });
    A.cv.addEventListener("pointerup", function () { arr = null; });
    var w0 = 0; A.laco(function () { if (A.cv.clientWidth !== w0) { w0 = A.cv.clientWidth; sujo = true; } if (sujo) { sujo = false; desenha(); } });
    A.mudou(function () { sujo = true; });
    function pre(a, b, d, pos) { A.set("q1", a); A.set("q2", b); A.set("q3", d); Q[0] = pos[0]; Q[1] = pos[1]; Q[2] = pos[2]; sujo = true; }
    A.on("dip", function () { pre(3, -3, 0, [{ x: .33, y: .5 }, { x: .67, y: .5 }, { x: .5, y: .2 }]); });
    A.on("igual", function () { pre(3, 3, 0, [{ x: .33, y: .5 }, { x: .67, y: .5 }, { x: .5, y: .2 }]); });
    A.on("tres", function () { pre(4, -2, -2, [{ x: .5, y: .28 }, { x: .32, y: .72 }, { x: .68, y: .72 }]); });
    A.on("mapa", function (b) { mapa = !mapa; b.classList.toggle("on", mapa); sujo = true; });
  }
  window.EN_SIMS = window.EN_SIMS || {}; window.EN_SIMS.campo = monta;
})();
