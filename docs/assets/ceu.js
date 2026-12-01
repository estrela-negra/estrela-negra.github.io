/* Estrela Negra · "O céu de hoje no Brasil" (30/11/2026)
   Calcula no navegador, com astronomy-engine 2.1.19 (Don Cross, licença MIT): fase da Lua, pôr do sol e planetas visíveis.
   Cidades fixas (São Paulo e Brasília) ou a localização do navegador, só se a pessoa clicar. Nada é gravado nem enviado. */
(function () {
  var alvo = document.getElementById("en-ceu"); if (!alvo || !window.Astronomy) return;
  var A = window.Astronomy, TZ = "America/Sao_Paulo", modo = alvo.getAttribute("data-modo") || "completo";
  var CID = { sp: { n: "São Paulo", lat: -23.55, lon: -46.63 }, bsb: { n: "Brasília", lat: -15.78, lon: -47.93 } };
  var EVT = []; try { EVT = JSON.parse(document.getElementById("en-ceu-eventos").textContent); } catch (e) {}
  var raiz = alvo.getAttribute("data-raiz") || "";
  var PL = [["Mercury", "Mercúrio"], ["Venus", "Vênus"], ["Mars", "Marte"], ["Jupiter", "Júpiter"], ["Saturn", "Saturno"]];
  var lugar = CID.sp, chave = "sp";
  function hora(d) { return d ? d.toLocaleTimeString("pt-BR", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }) : "—"; }
  function dataTx(d) { return d.toLocaleDateString("pt-BR", { timeZone: TZ, weekday: "long", day: "numeric", month: "long" }); }
  function rumo(az) { var r = ["norte", "nordeste", "leste", "sudeste", "sul", "sudoeste", "oeste", "noroeste"]; return r[Math.round(az / 45) % 8]; }
  function altura(a) { return a < 15 ? "baixo, perto do horizonte" : a < 40 ? "a meia altura" : a < 65 ? "alto" : "quase no alto da cabeça"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fase(t) {
    var ang = A.MoonPhase(t), il = A.Illumination("Moon", t).phase_fraction, n;
    if (ang < 10 || ang > 350) n = "Lua nova"; else if (ang < 80) n = "Lua crescente (início)"; else if (ang < 100) n = "Quarto crescente";
    else if (ang < 170) n = "Crescente gibosa"; else if (ang < 190) n = "Lua cheia"; else if (ang < 260) n = "Minguante gibosa"; else if (ang < 280) n = "Quarto minguante"; else n = "Lua minguante (fim)";
    return { nome: n, pct: Math.round(il * 100), ang: ang };
  }
  function desenhaLua(ang, pct) {
    /* desenho simples da parte iluminada vista do Hemisfério Sul (iluminação invertida em relação ao Norte) */
    var k = Math.cos(ang * Math.PI / 180), cresc = ang < 180, r = 34, rx = Math.abs(k) * r;
    var ladoLuz = cresc ? -1 : 1; /* no Sul, a crescente aparece iluminada do lado esquerdo */
    var p = "M 40 6 A 34 34 0 0 " + (ladoLuz < 0 ? 0 : 1) + " 40 74 A " + rx.toFixed(1) + " 34 0 0 " + ((k > 0) === (ladoLuz < 0) ? 1 : 0) + " 40 6 Z";
    return '<svg viewBox="0 0 80 80" class="en-lua" aria-label="' + pct + '% iluminada"><circle cx="40" cy="40" r="34" fill="#1d1a26"/><path d="' + p + '" fill="#F1EEE9"/><circle cx="40" cy="40" r="34" fill="none" stroke="rgba(168,139,255,.55)"/></svg>';
  }
  function calcula() {
    var agora = new Date(), obs = new A.Observer(lugar.lat, lugar.lon, 800);
    var meiaNoite = new Date(agora); meiaNoite.setUTCHours(3, 0, 0, 0); if (meiaNoite > agora) meiaNoite = new Date(meiaNoite - 864e5); /* 0h de Brasília */
    var por = A.SearchRiseSet("Sun", obs, -1, meiaNoite, 1), nasc = A.SearchRiseSet("Sun", obs, +1, new Date(meiaNoite.getTime() + 864e5), 1);
    var lNasce = A.SearchRiseSet("Moon", obs, +1, meiaNoite, 1.5), lPoe = A.SearchRiseSet("Moon", obs, -1, meiaNoite, 1.5);
    var f = fase(agora);
    var noite = por ? new Date(por.date.getTime() + 75 * 6e4) : new Date(meiaNoite.getTime() + 21 * 36e5);
    var momentos = [["no começo da noite", noite], ["à meia-noite", new Date(meiaNoite.getTime() + 24 * 36e5)], ["antes do amanhecer", nasc ? new Date(nasc.date.getTime() - 60 * 6e4) : new Date(meiaNoite.getTime() + 28.5 * 36e5)]];
    var pls = PL.map(function (p) {
      var vis = momentos.map(function (m) { var eq = A.Equator(p[0], m[1], obs, true, true), hz = A.Horizon(m[1], obs, eq.ra, eq.dec, "normal"); return { quando: m[0], t: m[1], alt: hz.altitude, az: hz.azimuth }; }).filter(function (v) { return v.alt > 8; });
      return { nome: p[1], mag: A.Illumination(p[0], noite).mag, vis: vis };
    }).filter(function (p) { return p.vis.length; });
    return { agora: agora, por: por && por.date, nasc: nasc && nasc.date, lNasce: lNasce && lNasce.date, lPoe: lPoe && lPoe.date, fase: f, pls: pls };
  }
  function proximo(agora) {
    var hoje = agora.toISOString().slice(0, 10);
    return EVT.filter(function (e) { return e.data >= hoje; }).sort(function (a, b) { return a.data < b.data ? -1 : 1; })[0];
  }
  function quandoEvt(e) { var d = new Date(e.data + "T12:00:00-03:00"); return d.toLocaleDateString("pt-BR", { timeZone: TZ, day: "numeric", month: "long" }) + (e.hora ? ", " + e.hora : ""); }
  function plTexto(p) { var v = p.vis[0]; return "<b>" + esc(p.nome) + "</b> " + v.quando + ": a " + rumo(v.az) + ", " + altura(v.alt) + " (" + Math.round(v.alt) + "°)" + (p.vis.length > 1 ? "; também no céu " + p.vis.slice(1).map(function (x) { return x.quando; }).join(" e ") : ""); }
  function render() {
    var c = calcula(), ev = proximo(c.agora);
    var sel = '<div class="en-ceu-loc"><span>Calculado para</span> <button data-c="sp" class="' + (chave === "sp" ? "on" : "") + '">São Paulo</button><button data-c="bsb" class="' + (chave === "bsb" ? "on" : "") + '">Brasília</button><button data-c="geo" class="' + (chave === "geo" ? "on" : "") + '">Usar minha localização</button></div>';
    var pl = c.pls.length ? "<ul class=\"en-ceu-pl\">" + c.pls.map(function (p) { return "<li>" + plTexto(p) + ' <i>brilho ' + p.mag.toFixed(1).replace(".", ",") + "</i></li>"; }).join("") + "</ul>" : "<p>Nenhum planeta brilhante bem acima do horizonte hoje à noite.</p>";
    var evh = ev ? '<div class="en-ceu-ev"><span class="rot">Próximo evento</span><b>' + esc(ev.titulo) + "</b><p>" + esc(quandoEvt(ev)) + " · " + esc(ev.texto) + '</p><p class="en-ceu-f">Fonte: <a href="' + esc(ev.fonte_url) + '" rel="nofollow">' + esc(ev.fonte_nome) + "</a></p></div>" : "";
    var topo = '<div class="en-ceu-g"><div class="en-ceu-lua">' + desenhaLua(c.fase.ang, c.fase.pct) + "<div><span class=\"rot\">Lua hoje</span><b>" + c.fase.nome + "</b><p>" + c.fase.pct + "% iluminada · nasce " + hora(c.lNasce) + " · se põe " + hora(c.lPoe) + "</p></div></div>" +
      '<div class="en-ceu-sol"><span class="rot">Pôr do sol</span><b>' + hora(c.por) + "</b><p>Nascer amanhã: " + hora(c.nasc) + "</p></div></div>";
    if (modo === "resumo") {
      alvo.innerHTML = '<p class="en-ceu-d">' + esc(dataTx(c.agora)) + " · " + esc(lugar.n) + "</p>" + topo + '<div class="en-ceu-g2"><div><span class="rot">Planetas à noite</span>' + pl + "</div>" + evh + '</div><p class="en-ceu-mais"><a class="bt" href="' + raiz + 'ceu/">Ver o céu de hoje completo</a></p>';
    } else {
      alvo.innerHTML = sel + '<p class="en-ceu-d">' + esc(dataTx(c.agora)) + " · " + esc(lugar.n) + " · horários de Brasília</p>" + topo + '<h2 class="tit2">Planetas <span style="color:var(--rx)">visíveis</span></h2><p class="en-ceu-n">Direção e altura aproximadas. Brilho em magnitude: quanto menor o número, mais brilhante (Vênus chega a −4). Planetas abaixo de 8° de altura ficam de fora.</p>' + pl + evh;
    }
    alvo.querySelectorAll(".en-ceu-loc button").forEach(function (b) { b.onclick = function () { troca(b.getAttribute("data-c")); }; });
  }
  function troca(k) {
    if (k === "geo") {
      if (!navigator.geolocation) return alert("Seu navegador não informa a localização.");
      navigator.geolocation.getCurrentPosition(function (p) { lugar = { n: "sua localização", lat: p.coords.latitude, lon: p.coords.longitude }; chave = "geo"; render(); }, function () { alert("Sem acesso à localização: continuamos com " + lugar.n + "."); }, { maximumAge: 6e5, timeout: 15000 });
      return;
    }
    lugar = CID[k]; chave = k; render();
  }
  try { render(); } catch (e) { alvo.innerHTML = '<p class="en-off">Não deu para calcular o céu agora.</p>'; }
})();
