/* Estrela Negra · Laboratório · base comum dos simuladores (10/12/2026): painel, leituras, gráfico e laço que pausa fora da tela. */
(function () {
  if (window.EN_UI) return;
  var U = window.EN_UI = {};
  U.fmt = function (n, d) { return isFinite(n) ? n.toFixed(d).replace(".", ",") : "–"; };
  U.dpi = function (c, h) { var r = window.devicePixelRatio || 1, w = c.clientWidth || 600; c.width = w * r; c.height = h * r; c.style.height = h + "px"; c.getContext("2d").setTransform(r, 0, 0, r, 0, 0); return { w: w, h: h }; };
  /* o: { hud:[[id,rótulo,unid]], sl:[[id,rótulo,min,max,val,passo,unid,casas,grupo]], sel:[[id,rótulo,[[valor,texto]]]], bt:[[ação,texto,classe]], rs:[[id,rótulo]], nota } */
  U.monta = function (el, o) {
    var h = '<div class="sm-tela"><canvas class="sm-cv"></canvas><div class="sm-hud">' + (o.hud || []).map(function (x) { return "<span>" + x[1] + ' <b data-o="' + x[0] + '">–</b> ' + (x[2] || "") + "</span>"; }).join("") + "</div></div>";
    h += '<div class="sm-pn"><div class="sm-ct">';
    (o.sel || []).forEach(function (s) { h += '<label class="sm-l"><span>' + s[1] + '</span><select data-i="' + s[0] + '">' + s[2].map(function (op) { return '<option value="' + op[0] + '">' + op[1] + "</option>"; }).join("") + "</select></label>"; });
    (o.sl || []).forEach(function (s) { h += '<label class="sm-l"' + (s[8] ? ' data-g="' + s[8] + '"' : "") + "><span>" + s[1] + ' <b data-v="' + s[0] + '"></b> ' + s[6] + '</span><input type="range" data-i="' + s[0] + '" min="' + s[2] + '" max="' + s[3] + '" value="' + s[4] + '" step="' + s[5] + '"></label>'; });
    h += '<div class="sm-bts">' + (o.bt || []).map(function (b) { return '<button class="sm-b ' + (b[2] || "") + '" data-a="' + b[0] + '">' + b[1] + "</button>"; }).join("") + "</div></div>";
    h += '<div class="sm-rs">' + (o.rs || []).map(function (r) { return "<div><small>" + r[1] + '</small><b data-r="' + r[0] + '">–</b></div>'; }).join("") + "</div>";
    h += '<canvas class="sm-gr"></canvas><p class="sm-nota">' + (o.nota || "") + "</p></div>";
    el.innerHTML = h;
    var casas = {}; (o.sl || []).forEach(function (s) { casas[s[0]] = s[7] || 0; });
    var api = { el: el, P: {}, cv: el.querySelector(".sm-cv"), gr: el.querySelector(".sm-gr") };
    api.le = function () {
      el.querySelectorAll("[data-i]").forEach(function (i) { api.P[i.getAttribute("data-i")] = i.tagName === "SELECT" && isNaN(+i.value) ? i.value : +i.value; });
      el.querySelectorAll("[data-v]").forEach(function (b) { var k = b.getAttribute("data-v"); b.textContent = U.fmt(api.P[k], casas[k]); });
      if (api.P.modo != null) el.querySelectorAll("[data-g]").forEach(function (l) { l.hidden = l.getAttribute("data-g").split(" ").indexOf(String(api.P.modo)) < 0; });
      return api.P;
    };
    api.hud = function (id, t) { var b = el.querySelector('[data-o="' + id + '"]'); if (b) b.textContent = t; };
    api.rs = function (id, t) { var b = el.querySelector('[data-r="' + id + '"]'); if (b) b.textContent = t; };
    api.set = function (id, v) { var i = el.querySelector('[data-i="' + id + '"]'); i.value = v; api.le(); };
    api.on = function (acao, fn) { el.addEventListener("click", function (e) { var b = e.target.closest("[data-a]"); if (b && b.getAttribute("data-a") === acao) fn(b); }); };
    api.mudou = function (fn) { el.addEventListener("input", function (e) { api.le(); fn(e.target.getAttribute("data-i")); }); el.addEventListener("change", function (e) { if (e.target.tagName === "SELECT") { api.le(); fn(e.target.getAttribute("data-i")); } }); };
    /* laço em tempo real (dt em s, limitado), pausa quando o simulador sai da tela */
    api.laco = function (passo) {
      var vis = true, ult = 0;
      if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(el);
      requestAnimationFrame(function f(ts) { var dt = ult ? Math.min(0.05, (ts - ult) / 1000) : 0; ult = ts; if (vis) passo(dt); requestAnimationFrame(f); });
    };
    api.le();
    return api;
  };
  /* gráfico claro: g = { xr:[a,b], series:[{c, pts:[[x,y]], yr:[a,b], rot}], xl, marcas:[[x,texto]] } */
  U.graf = function (cv, g) {
    var S = U.dpi(cv, 150), c = cv.getContext("2d"), m = { l: 40, r: 14, t: 16, b: 24 }, W = S.w - m.l - m.r, H = S.h - m.t - m.b;
    c.clearRect(0, 0, S.w, S.h); c.font = "11px 'Space Grotesk',sans-serif"; c.lineWidth = 1;
    var X = function (x) { return m.l + W * (x - g.xr[0]) / (g.xr[1] - g.xr[0] || 1); };
    c.strokeStyle = "#ECE8F3"; for (var i = 1; i < 4; i++) { c.beginPath(); c.moveTo(m.l, m.t + H * i / 4); c.lineTo(m.l + W, m.t + H * i / 4); c.stroke(); }
    c.strokeStyle = "#C9C3D6"; c.beginPath(); c.moveTo(m.l, m.t); c.lineTo(m.l, m.t + H); c.lineTo(m.l + W, m.t + H); c.stroke();
    c.fillStyle = "#6E6A78"; c.fillText(g.xl || "", m.l + W - c.measureText(g.xl || "").width, S.h - 6);
    c.fillText(U.fmt(g.xr[0], g.xd || 0), m.l - 4, S.h - 6);
    (g.marcas || []).forEach(function (k) { c.strokeStyle = "#D9D2E8"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(X(k[0]), m.t); c.lineTo(X(k[0]), m.t + H); c.stroke(); c.setLineDash([]); c.fillStyle = "#8A8596"; c.fillText(k[1], X(k[0]) + 4, m.t + 10); });
    var lx = m.l + 6;
    (g.series || []).forEach(function (s) {
      var Y = function (y) { return m.t + H - H * (y - s.yr[0]) / (s.yr[1] - s.yr[0] || 1); };
      if (s.zero && s.yr[0] < 0) { c.strokeStyle = "#E6E2EE"; c.beginPath(); c.moveTo(m.l, Y(0)); c.lineTo(m.l + W, Y(0)); c.stroke(); }
      c.strokeStyle = s.c; c.lineWidth = s.lw || 1.8; c.beginPath();
      s.pts.forEach(function (p, i) { var x = X(p[0]), y = Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.lineWidth = 1;
      if (s.rot) { c.fillStyle = s.c; c.fillText(s.rot, lx, m.t - 4 + 10); lx += c.measureText(s.rot).width + 14; }
    });
    if (g.vazio) { c.fillStyle = "#9C97A8"; c.fillText(g.vazio, m.l + 12, m.t + H / 2); }
  };
  U.seta = function (c, x1, y1, x2, y2, cor, lw) { if (Math.hypot(x2 - x1, y2 - y1) < 3) return; var a = Math.atan2(y2 - y1, x2 - x1); c.strokeStyle = c.fillStyle = cor; c.lineWidth = lw || 1.6; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - 7 * Math.cos(a - .4), y2 - 7 * Math.sin(a - .4)); c.lineTo(x2 - 7 * Math.cos(a + .4), y2 - 7 * Math.sin(a + .4)); c.fill(); };
  U.fundo = function (c, S) { var g = c.createRadialGradient(S.w * .8, 0, 0, S.w * .8, 0, S.w); g.addColorStop(0, "#1C1826"); g.addColorStop(.7, "#0E0C13"); c.fillStyle = g; c.fillRect(0, 0, S.w, S.h); };
  U.ROXO = "#8762F3"; U.LILAS = "#B9A2FF"; U.AZUL = "#2E7FC4"; U.LARANJA = "#E0663F"; U.VERDE = "#3FB58A"; U.CINZA = "#6E6A78";
})();
