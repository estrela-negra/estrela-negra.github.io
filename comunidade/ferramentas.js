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
  /* ---------------- (b) escala do Sistema Solar · v2 (01/12/2026): rolagem lateral, arrastar, roda do mouse, viagem na velocidade da luz, minimapa ---------------- */
  var es = document.getElementById("ft-escala");
  if (es) {
    var SOL = 1391400, UA = 149597870.7, CL = 299792.458;
    var P = [["Mercúrio", 57.9, 4879, "#B7B0A6"], ["Vênus", 108.2, 12104, "#EBD7A8"], ["Terra", 149.6, 12756, "#5B8DEF"], ["Marte", 228.0, 6792, "#D3643B"], ["Júpiter", 778.5, 142984, "#D9B58C"],
             ["Saturno", 1432.0, 120536, "#E6CF92"], ["Urano", 2867.0, 51118, "#9FD9E0"], ["Netuno", 4515.0, 49528, "#5C7CE0"], ["Plutão", 5906.4, 2376, "#C9B9A6"]];
    var wrap = es.querySelector(".esc-wrap"), tr = es.querySelector(".esc-trilho"), mini = es.querySelector(".esc-mini"), vis = es.querySelector(".esc-mini i");
    var hD = es.querySelector(".esc-d"), hL = es.querySelector(".esc-lz"), hP = es.querySelector(".esc-px"), hE = es.querySelector(".esc-esc");
    var px, km1px, x0 = 90, fim, vel = 0, ult = 0;
    var X = function (km) { return x0 + px / 2 + km / km1px; };
    var rnd = (function () { var a = 7; return function () { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
    var monta = function () {
      px = wrap.clientHeight * 0.9; km1px = SOL / px; fim = X(P[P.length - 1][1] * 1e6) + wrap.clientWidth * 0.7;
      tr.style.width = fim + "px";
      var h = '<div class="esc-sol" style="left:' + x0 + 'px;width:' + px + 'px;height:' + px + 'px"></div><div class="esc-sl" style="left:' + (x0 + px / 2) + 'px">Sol<small>1,39 milhão de km de diâmetro</small></div>';
      /* marcas de unidade astronômica */
      [1, 2, 3, 4, 5, 10, 15, 20, 25, 30, 35, 40].forEach(function (u) { h += '<div class="esc-ua" style="left:' + X(u * UA) + 'px"><span>' + u + ' UA</span></div>'; });
      /* cinturões */
      var cint = function (a, b, qtd, cls) { for (var k = 0; k < qtd; k++) { var x = X((a + rnd() * (b - a)) * UA), y = 50 + (rnd() - .5) * 34; h += '<i class="' + cls + '" style="left:' + x.toFixed(0) + 'px;top:' + y.toFixed(1) + '%"></i>'; } };
      cint(2.2, 3.2, 700, "esc-ast"); cint(30, 46, 900, "esc-kui");
      h += '<div class="esc-faixa" style="left:' + X(2.2 * UA) + 'px;width:' + (X(3.2 * UA) - X(2.2 * UA)) + 'px"><span>Cinturão de asteroides</span></div>';
      h += '<div class="esc-faixa" style="left:' + X(30 * UA) + 'px;width:' + (X(46 * UA) - X(30 * UA)) + 'px"><span>Cinturão de Kuiper</span></div>';
      P.forEach(function (p) {
        var x = X(p[1] * 1e6), d = Math.max(2, p[2] / km1px);
        h += '<div class="esc-guia" style="left:' + x + 'px"></div><div class="esc-p" id="esc-' + p[0] + '" style="left:' + x + 'px;width:' + d + 'px;height:' + d + 'px;background:radial-gradient(circle at 35% 35%,#fff8,' + p[3] + ' 45%,' + p[3] + ');box-shadow:0 0 ' + Math.max(10, d * 1.2) + 'px ' + p[3] + '88">' + (p[0] === "Saturno" ? '<em style="width:' + d * 2.3 + 'px;height:' + d * .55 + 'px"></em>' : "") + "</div>" +
             '<div class="esc-l" style="left:' + x + 'px;top:calc(50% - ' + (d / 2 + 64) + 'px)"><b>' + p[0] + "</b><small>" + n(p[1], 1) + " mi km · " + n(p[1] * 1e6 / UA, 2) + " UA</small><small>" + n(p[2], 0) + " km de diâmetro</small></div>";
      });
      tr.innerHTML = h;
      mini.querySelectorAll(".esc-md").forEach(function (m) { m.remove(); });
      var tot = P[P.length - 1][1] * 1e6;
      P.forEach(function (p) { var m = document.createElement("span"); m.className = "esc-md"; m.style.left = (p[1] * 1e6 / tot * 100) + "%"; m.style.background = p[3]; m.title = p[0]; m.setAttribute("data-n", p[0].slice(0, 3)); mini.appendChild(m); });
      hE.textContent = "1 pixel = " + n(km1px, 0) + " km";
    };
    var tl = function (km) { var s = km / CL; return s < 60 ? n(s, 0) + " segundos" : s < 3600 ? n(s / 60, 1) + " minutos" : n(s / 3600, 1) + " horas"; };
    var hud = function () {
      var km = Math.max(0, (wrap.scrollLeft + wrap.clientWidth / 2 - x0 - px / 2) * km1px);
      hD.innerHTML = km < SOL / 2 ? "dentro do Sol" : n(km / 1e6, km < 1e9 ? 1 : 0) + " milhões de km <small>" + n(km / UA, 2) + " UA</small>";
      hL.textContent = km < SOL / 2 ? "—" : tl(km);
      var prox = P.filter(function (p) { return p[1] * 1e6 > km + 1; })[0];
      hP.textContent = prox ? prox[0] + " em " + n((prox[1] * 1e6 - km) / 1e6, 0) + " milhões de km" : "Você passou de Plutão";
      var tot = tr.scrollWidth; vis.style.left = (wrap.scrollLeft / tot * 100) + "%"; vis.style.width = Math.max(.6, wrap.clientWidth / tot * 100) + "%";
      wrap.style.backgroundPosition = (-wrap.scrollLeft * 0.03) + "px 0, " + (-wrap.scrollLeft * 0.08) + "px 0";
    };
    monta(); hud();
    wrap.addEventListener("scroll", hud, { passive: true });
    window.addEventListener("resize", function () { var f = wrap.scrollLeft / tr.scrollWidth; monta(); wrap.scrollLeft = f * tr.scrollWidth; hud(); });
    /* roda do mouse vira rolagem lateral; Shift acelera */
    wrap.addEventListener("wheel", function (ev) { var d = Math.abs(ev.deltaY) > Math.abs(ev.deltaX) ? ev.deltaY : ev.deltaX; if (!d) return; ev.preventDefault(); wrap.scrollLeft += d * (ev.shiftKey ? 40 : 6); }, { passive: false });
    /* arrastar */
    var arr = null;
    wrap.addEventListener("pointerdown", function (ev) { if (ev.pointerType === "touch") return; arr = { x: ev.clientX, s: wrap.scrollLeft }; wrap.classList.add("arrasta"); wrap.setPointerCapture(ev.pointerId); });
    wrap.addEventListener("pointermove", function (ev) { if (arr) wrap.scrollLeft = arr.s - (ev.clientX - arr.x) * 3; });
    var solta = function () { arr = null; wrap.classList.remove("arrasta"); };
    wrap.addEventListener("pointerup", solta); wrap.addEventListener("pointercancel", solta);
    /* teclado */
    wrap.addEventListener("keydown", function (ev) { if (ev.key === "ArrowRight") { wrap.scrollLeft += wrap.clientWidth * .8; ev.preventDefault(); } if (ev.key === "ArrowLeft") { wrap.scrollLeft -= wrap.clientWidth * .8; ev.preventDefault(); } });
    /* minimapa */
    mini.addEventListener("click", function (ev) { var r = mini.getBoundingClientRect(), f = (ev.clientX - r.left) / r.width; pare(); wrap.scrollTo({ left: f * tr.scrollWidth - wrap.clientWidth / 2, behavior: "smooth" }); });
    /* viagem na velocidade da luz */
    var bv = es.querySelectorAll(".esc-vel button");
    var pare = function () { vel = 0; bv.forEach(function (b) { b.classList.remove("on"); }); };
    var anda = function (t) { if (!vel) return; var dt = ult ? Math.min(.1, (t - ult) / 1000) : 0; ult = t; wrap.scrollLeft += vel * CL / km1px * dt; if (wrap.scrollLeft + wrap.clientWidth >= tr.scrollWidth - 2) { pare(); return; } requestAnimationFrame(anda); };
    bv.forEach(function (b) { b.onclick = function () { var v = +b.getAttribute("data-v"); if (vel === v) { pare(); return; } pare(); vel = v; b.classList.add("on"); ult = 0; requestAnimationFrame(anda); }; });
    es.querySelectorAll(".esc-bts button").forEach(function (b) {
      b.onclick = function () { pare(); var el = document.getElementById("esc-" + b.textContent.trim()); wrap.scrollTo({ left: el ? parseFloat(el.style.left) - wrap.clientWidth / 2 : 0, behavior: "smooth" }); };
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
  /* ---------------- (d) sua idade em outros planetas ---------------- */
  var id_ = document.getElementById("ft-idade");
  if (id_) {
    var PER = [["Mercúrio", 87.97], ["Vênus", 224.70], ["Terra", 365.26], ["Marte", 686.98], ["Júpiter", 4332.59], ["Saturno", 10759.22], ["Urano", 30688.5], ["Netuno", 60182], ["Plutão", 90560]];
    var inpI = id_.querySelector("input"), outI = id_.querySelector(".ft-idades");
    var calcI = function () {
      var d0 = new Date(inpI.value + "T12:00:00"); if (isNaN(d0)) { outI.innerHTML = ""; return; }
      var dias = (Date.now() - d0.getTime()) / 864e5;
      outI.innerHTML = PER.map(function (p) {
        var anos = dias / p[1], prox = (Math.floor(anos) + 1) * p[1] - dias, quando = new Date(Date.now() + prox * 864e5);
        return '<div><span>' + p[0] + '</span><b>' + n(anos, anos < 10 ? 2 : 1) + '</b><i>' + (anos < 1 ? "ainda não completou um ano" : "anos") + '</i><small>próximo aniversário: ' + quando.toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: "numeric" }) + "</small></div>";
      }).join("");
    };
    inpI.addEventListener("input", calcI); calcI();
  }
  /* ---------------- (e) quanto tempo leva para chegar lá ---------------- */
  var vg = document.getElementById("ft-viagem");
  if (vg) {
    var DEST = [["Lua", 384400], ["Marte (no ponto mais próximo, em média)", 78e6], ["Sol", 149.6e6], ["Júpiter (em média)", 628.7e6], ["Plutão (em média)", 5906.4e6], ["Voyager 1 (em 18/11/2026)", 25902068356], ["Próxima Centauri", 4.2465 * 9.4607e12]];
    var VEI = [["A pé", 5, "5 km/h"], ["De carro", 100, "100 km/h"], ["De avião", 900, "900 km/h"], ["Como a Voyager 1", 61200, "cerca de 17 km/s"], ["Na velocidade da luz", 1079252848.8, "299.792 km/s"]];
    var sel = vg.querySelector("select"), outV = vg.querySelector(".ft-viag");
    sel.innerHTML = DEST.map(function (d, i) { return '<option value="' + i + '"' + (i === 1 ? " selected" : "") + ">" + d[0] + "</option>"; }).join("");
    var dur2 = function (h) { if (h < 1) return n(h * 60, 0) + " minutos"; if (h < 48) return n(h, 1) + " horas"; var d = h / 24; if (d < 730) return n(d, 0) + " dias"; var a = d / 365.25; if (a < 1e6) return n(a, a < 100 ? 1 : 0) + " anos"; return n(a / 1e6, 1) + " milhões de anos"; };
    var calcV = function () {
      var km = DEST[+sel.value][1], mx = Math.log10(km / 5);
      outV.innerHTML = '<p class="ft-dist">' + n(km, 0) + " km</p>" + VEI.map(function (v) { var h = km / v[1], f = Math.max(2, Math.log10(Math.max(h, 1)) / mx * 100); return '<li><div><b>' + v[0] + "</b><small>" + v[2] + '</small></div><div class="bar"><i style="width:' + Math.min(100, f).toFixed(1) + '%"></i></div><em>' + dur2(h) + "</em></li>"; }).join("");
    };
    sel.addEventListener("change", calcV); calcV();
  }
  /* ---------------- (f) o calendário cósmico ---------------- */
  var cc = document.getElementById("ft-cosmico");
  if (cc) {
    var IDADE = 13.787e9;
    var EV = [["Big Bang", 13.787e9], ["Primeiras estrelas (estimativa)", 13.6e9], ["Nasce o Sistema Solar", 4.568e9], ["Forma-se a Terra", 4.54e9], ["Indícios mais antigos de vida aceitos", 3.5e9], ["Oxigênio se acumula no ar (Grande Oxidação)", 2.4e9],
              ["Explosão cambriana: surgem os grandes grupos de animais", 538.8e6], ["Primeiros dinossauros", 233e6], ["Extinção dos dinossauros", 66e6], ["Primeiros Homo sapiens", 300e3], ["Começa a agricultura", 12e3], ["Galileu aponta um telescópio para o céu", 2026 - 1609], ["Pouso na Lua", 2026 - 1969]];
    var ano = 365 * 864e5, base = new Date(2026, 0, 1).getTime();
    var lin = cc.querySelector(".cc-lin"), ul = cc.querySelector(".cc-l");
    lin.innerHTML = '<div class="cc-mes">' + ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"].map(function (m) { return "<span>" + m + "</span>"; }).join("") + "</div>";
    ul.innerHTML = EV.map(function (e, i) {
      var f = 1 - e[1] / IDADE, t = new Date(base + f * ano), ultDia = f > 364 / 365;
      lin.innerHTML += '<i class="' + (ultDia ? "ult" : "") + '" style="left:' + (f * 100).toFixed(3) + '%" title="' + e[0] + '"></i>';
      var q = t.toLocaleDateString("pt-BR", { day: "numeric", month: "long" }) + (ultDia ? ", " + t.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "");
      return '<li class="' + (ultDia ? "ult" : "") + '"><b>' + q + "</b><span>" + e[0] + "</span><small>há " + (e[1] >= 1e9 ? n(e[1] / 1e9, 2) + " bilhões de anos" : e[1] >= 1e6 ? n(e[1] / 1e6, 1) + " milhões de anos" : n(e[1], 0) + " anos") + "</small></li>";
    }).join("");
  }
})();
