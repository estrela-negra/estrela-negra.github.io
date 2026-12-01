/* Estrela Negra · ferramentas interativas (30/11/2026). Tudo calculado no navegador; nada é gravado nem enviado.
   Gravidades e diâmetros: NASA Planetary Fact Sheet (NSSDCA); Sol: NASA Sun Fact Sheet; Voyager 1: NASA (18/11/2026); Próxima Centauri: ESO. */
(function () {
  function n(x, c) { return x.toLocaleString("pt-BR", { maximumFractionDigits: c === undefined ? 1 : c, minimumFractionDigits: 0 }); }
  /* ---------------- (a) quanto você pesaria em… ---------------- */
  var pe = document.getElementById("ft-peso");
  if (pe) {
    var G = [["Mercúrio", 3.7], ["Vênus", 8.9], ["Terra", 9.8], ["Lua", 1.6], ["Marte", 3.7], ["Júpiter", 23.1], ["Saturno", 9.0], ["Urano", 8.7], ["Netuno", 11.0], ["Plutão", 0.7]];
    var inp = pe.querySelector("input"), out = pe.querySelector(".ft-pesos");
    var desenha = function () {
      var m = parseFloat(String(inp.value).replace(",", ".")) || 0;
      out.innerHTML = G.map(function (g) { return "<div><b>" + n(m * g[1] / 9.8, 1) + "</b><span>" + g[0] + "</span><i>gravidade " + n(g[1], 1) + " m/s²</i></div>"; }).join("");
    };
    inp.addEventListener("input", desenha); desenha();
  }
  /* ---------------- (b) escala do Sistema Solar ---------------- */
  var es = document.getElementById("ft-escala");
  if (es) {
    var SOL = 1391400; /* diâmetro do Sol em km */
    var P = [["Mercúrio", 57.9, 4879, "#A9A39B"], ["Vênus", 108.2, 12104, "#E8D3A2"], ["Terra", 149.6, 12756, "#5B8DEF"], ["Marte", 228.0, 6792, "#D3643B"], ["Júpiter", 778.5, 142984, "#D9B58C"],
             ["Saturno", 1432.0, 120536, "#E6CF92"], ["Urano", 2867.0, 51118, "#9FD9E0"], ["Netuno", 4515.0, 49528, "#5C7CE0"], ["Plutão", 5906.4, 2376, "#C9B9A6"]];
    var wrap = es.querySelector(".esc-wrap"), tr = es.querySelector(".esc-trilho"), hud = es.querySelector(".esc-hud b");
    var px, km1px;
    var monta = function () {
      px = Math.min(wrap.clientWidth, 900) * 0.8; km1px = SOL / px; /* o Sol ocupa a largura da tela */
      var x0 = 40, fim = x0 + px / 2 + P[P.length - 1][1] * 1e6 / km1px + 300;
      tr.style.width = fim + "px";
      var h = '<div class="esc-sol" style="left:' + x0 + 'px;width:' + px + 'px;height:' + px + 'px"></div>';
      P.forEach(function (p) {
        var x = x0 + px / 2 + p[1] * 1e6 / km1px, d = Math.max(2, p[2] / km1px);
        h += '<div class="esc-p" id="esc-' + p[0] + '" style="left:' + x + 'px;width:' + d + 'px;height:' + d + 'px;background:' + p[3] + ';box-shadow:0 0 ' + Math.max(8, d) + 'px ' + p[3] + '"></div>' +
             '<div class="esc-l" style="left:' + x + 'px;top:calc(50% + ' + (d / 2 + 14) + 'px)">' + p[0] + "<small>" + n(p[1], 1) + " milhões de km do Sol</small></div>";
      });
      tr.innerHTML = h;
    };
    var hudAtualiza = function () {
      var km = Math.max(0, (wrap.scrollLeft + wrap.clientWidth / 2 - 40 - px / 2) * km1px);
      hud.textContent = km < 1e6 ? "dentro do Sol" : n(km / 1e6, 0) + " milhões de km do Sol · a luz leva " + tempoLuz(km);
    };
    var tempoLuz = function (km) { var s = km / 299792.458; return s < 60 ? n(s, 0) + " s" : s < 3600 ? n(s / 60, 0) + " min" : n(s / 3600, 1) + " h"; };
    monta(); hudAtualiza();
    wrap.addEventListener("scroll", hudAtualiza, { passive: true });
    window.addEventListener("resize", function () { monta(); hudAtualiza(); });
    es.querySelectorAll(".esc-bts button").forEach(function (b) {
      b.onclick = function () { var el = document.getElementById("esc-" + b.textContent.trim()); if (!el) { wrap.scrollTo({ left: 0, behavior: "smooth" }); return; } var alvoX = parseFloat(el.style.left) - wrap.clientWidth / 2; wrap.scrollTo({ left: alvoX, behavior: Math.abs(alvoX - wrap.scrollLeft) > 20000 ? "auto" : "smooth" }); setTimeout(hudAtualiza, 50); };
    });
  }
  /* ---------------- (c) onde estaria a luz que saiu da Terra agora ---------------- */
  var lz = document.getElementById("ft-luz");
  if (lz) {
    var C = 299792.458, t0 = Date.now(), UA = 149597870.7;
    var marte = null;
    try { if (window.Astronomy) marte = window.Astronomy.GeoVector("Mars", new Date(), true).Length() * UA; } catch (e) {}
    var ALV = [["Lua", 384400, "distância média"], ["Sol", 149.6e6, "1 unidade astronômica"]];
    if (marte) ALV.push(["Marte", marte, "distância de hoje, calculada agora"]);
    ALV.push(["Voyager 1", 25902068356, "a sonda mais distante, em 18/11/2026"], ["Próxima Centauri", 4.2 * 9.4607e12, "a estrela mais próxima do Sol, cerca de 4,2 anos-luz"]);
    var dur = function (s) {
      if (s < 60) return n(s, 1) + " s"; if (s < 3600) return n(Math.floor(s / 60), 0) + " min " + n(Math.round(s % 60), 0) + " s";
      if (s < 86400 * 2) return n(s / 3600, 1) + " h"; if (s < 86400 * 365 * 2) return n(s / 86400, 0) + " dias"; return n(s / 31557600, 2) + " anos";
    };
    var ul = lz.querySelector(".ft-luz"), rel = lz.querySelector(".ft-relogio");
    ul.innerHTML = ALV.map(function (a, i) { return '<li><div><b>' + a[0] + "</b><small>" + n(a[1], 0) + " km · " + a[2] + '</small></div><div class="bar"><i id="ft-b' + i + '"></i></div><em id="ft-e' + i + '"></em></li>'; }).join("");
    var tick = function () {
      var s = (Date.now() - t0) / 1000, km = s * C;
      rel.innerHTML = n(km, 0) + " <small>km já percorridos em " + dur(s) + "</small>";
      ALV.forEach(function (a, i) {
        var tot = a[1] / C, f = Math.min(1, s / tot);
        document.getElementById("ft-b" + i).style.width = (f * 100).toFixed(f < .01 ? 4 : 2) + "%";
        document.getElementById("ft-e" + i).textContent = f >= 1 ? "chegou em " + dur(tot) : "falta " + dur(tot - s);
      });
      requestAnimationFrame(tick);
    };
    tick();
  }
})();
