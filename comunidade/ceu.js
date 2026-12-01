/* Estrela Negra · "O céu de hoje no Brasil" · v2 (01/12/2026)
   Astronomia calculada no navegador com astronomy-engine 2.1.19 (Don Cross, MIT): Lua, Sol, crepúsculo, planetas, estrelas brilhantes.
   Tempo (nuvens, temperatura, umidade, vento, chuva, visibilidade) do Open-Meteo (open-meteo.com, CC BY 4.0, sem chave).
   Cidades fixas ou a localização do navegador só se a pessoa clicar; para o tempo, a coordenada vai arredondada (~10 km) ao Open-Meteo. Nada é gravado. */
(function () {
  var alvo = document.getElementById("en-ceu"); if (!alvo || !window.Astronomy) return;
  var A = window.Astronomy, TZ = "America/Sao_Paulo", modo = alvo.getAttribute("data-modo") || "completo", raiz = alvo.getAttribute("data-raiz") || "";
  var CID = { sp: { n: "São Paulo", lat: -23.55, lon: -46.63 }, bsb: { n: "Brasília", lat: -15.78, lon: -47.93 }, rj: { n: "Rio de Janeiro", lat: -22.91, lon: -43.17 } };
  var EVT = []; try { EVT = JSON.parse(document.getElementById("en-ceu-eventos").textContent); } catch (e) {}
  var PL = [["Mercury", "Mercúrio", "#C9B8A6"], ["Venus", "Vênus", "#F4E7C3"], ["Mars", "Marte", "#E8875F"], ["Jupiter", "Júpiter", "#EAD2AE"], ["Saturn", "Saturno", "#E5D39A"]];
  /* estrelas mais brilhantes vistas do Brasil: nome, AR (h), Dec (°), magnitude */
  var ST = [["Sirius", 6.752, -16.72, -1.46], ["Canopus", 6.399, -52.70, -0.74], ["Alfa Centauri", 14.660, -60.83, -0.27], ["Arcturus", 14.261, 19.18, -0.05], ["Vega", 18.616, 38.78, 0.03],
    ["Capella", 5.278, 46.00, 0.08], ["Rigel", 5.242, -8.20, 0.13], ["Procyon", 7.655, 5.22, 0.34], ["Achernar", 1.629, -57.24, 0.46], ["Betelgeuse", 5.919, 7.41, 0.5], ["Hadar", 14.064, -60.37, 0.61],
    ["Altair", 19.846, 8.87, 0.76], ["Acrux", 12.443, -63.10, 0.77], ["Aldebaran", 4.599, 16.51, 0.86], ["Antares", 16.490, -26.43, 0.96], ["Spica", 13.420, -11.16, 0.97], ["Pollux", 7.755, 28.03, 1.14],
    ["Fomalhaut", 22.961, -29.62, 1.16], ["Mimosa", 12.795, -59.69, 1.25], ["Deneb", 20.690, 45.28, 1.25], ["Regulus", 10.139, 11.97, 1.35], ["Gacrux", 12.519, -57.11, 1.59], ["Shaula", 17.560, -37.10, 1.62],
    ["Bellatrix", 5.419, 6.35, 1.64], ["Alnilam", 5.604, -1.20, 1.69], ["Alnitak", 5.679, -1.94, 1.77], ["Mintaka", 5.533, -0.30, 2.23], ["Imai", 12.252, -58.75, 2.79]];
  var CRUZ = [["Acrux", "Gacrux"], ["Mimosa", "Imai"]], TRES = [["Alnitak", "Alnilam"], ["Alnilam", "Mintaka"]];
  var lugar = CID.sp, chave = "sp", momento = 0, C = null, TEMPO = null, TEMPO_K = "";
  function hora(d) { return d ? d.toLocaleTimeString("pt-BR", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }) : "—"; }
  function hh(d) { return d.toLocaleTimeString("pt-BR", { timeZone: TZ, hour: "2-digit" }) + "h"; }
  function dataTx(d, curto) { return d.toLocaleDateString("pt-BR", curto ? { timeZone: TZ, day: "numeric", month: "short" } : { timeZone: TZ, weekday: "long", day: "numeric", month: "long" }); }
  function rumo(az) { var r = ["norte", "nordeste", "leste", "sudeste", "sul", "sudoeste", "oeste", "noroeste"]; return r[Math.round(az / 45) % 8]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function n1(x) { return x.toFixed(1).replace(".", ","); }
  /* ---------- Lua ---------- */
  function fase(t) {
    var ang = A.MoonPhase(t), il = A.Illumination("Moon", t).phase_fraction, n;
    if (ang < 8 || ang > 352) n = "Lua nova"; else if (ang < 82) n = "Crescente"; else if (ang < 98) n = "Quarto crescente";
    else if (ang < 172) n = "Crescente gibosa"; else if (ang < 188) n = "Lua cheia"; else if (ang < 262) n = "Minguante gibosa"; else if (ang < 278) n = "Quarto minguante"; else n = "Minguante";
    return { nome: n, pct: Math.round(il * 100), ang: ang };
  }
  var _uid = 0;
  function lua(ang, tam) {
    /* esfera com textura de mares, parte iluminada como vista do Hemisfério Sul (crescente iluminada à esquerda) */
    var id = "lu" + (++_uid), r = 46, cx = 50, cy = 50, k = Math.cos(ang * Math.PI / 180), rx = Math.abs(k) * r;
    var esq = ang < 180, cresc = k > 0, outer = esq ? 0 : 1, term = esq ? (cresc ? 1 : 0) : (cresc ? 0 : 1);
    var p = "M " + cx + " " + (cy - r) + " A " + r + " " + r + " 0 0 " + outer + " " + cx + " " + (cy + r) + " A " + rx.toFixed(2) + " " + r + " 0 0 " + term + " " + cx + " " + (cy - r) + " Z";
    if (ang > 352 || ang < 8) p = "M 0 0"; if (ang > 176 && ang < 184) p = "M " + (cx - r) + " " + cy + " a " + r + " " + r + " 0 1 0 " + 2 * r + " 0 a " + r + " " + r + " 0 1 0 " + -2 * r + " 0";
    var maria = [[38, 34, 11, 8], [56, 30, 9, 7], [62, 47, 12, 9], [44, 52, 8, 10], [33, 60, 7, 5], [58, 64, 6, 5], [70, 36, 5, 4]].map(function (m) { return '<ellipse cx="' + m[0] + '" cy="' + m[1] + '" rx="' + m[2] + '" ry="' + m[3] + '" fill="#8A8494" opacity=".38"/>'; }).join("");
    return '<svg viewBox="0 0 100 100" class="en-lua" width="' + (tam || 120) + '" height="' + (tam || 120) + '" role="img" aria-label="Lua">' +
      '<defs><radialGradient id="' + id + 'g" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#FBF8F2"/><stop offset=".65" stop-color="#E4DFD6"/><stop offset="1" stop-color="#B9B3AA"/></radialGradient>' +
      '<radialGradient id="' + id + 'd" cx="50%" cy="50%" r="50%"><stop offset=".8" stop-color="#17151D"/><stop offset="1" stop-color="#0F0E13"/></radialGradient>' +
      '<clipPath id="' + id + 'c"><path d="' + p + '"/></clipPath><filter id="' + id + 'f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2"/></filter></defs>' +
      '<circle cx="50" cy="50" r="' + r + '" fill="url(#' + id + 'd)"/><circle cx="50" cy="50" r="' + r + '" fill="none" stroke="rgba(241,238,233,.08)"/>' +
      '<g clip-path="url(#' + id + 'c)"><circle cx="50" cy="50" r="' + r + '" fill="rgba(241,238,233,.55)" filter="url(#' + id + 'f)"/><circle cx="50" cy="50" r="' + r + '" fill="url(#' + id + 'g)"/>' + maria + '</g></svg>';
  }
  function regua(ang) {
    var f = [0, 45, 90, 135, 180, 225, 270, 315], nm = ["Nova", "", "Quarto cresc.", "", "Cheia", "", "Quarto ming.", ""];
    var pos = (ang / 360 * 100).toFixed(1);
    return '<div class="ceu-regua"><div class="ceu-regua-l">' + f.map(function (a, i) { return '<span title="' + (nm[i] || "") + '">' + lua(a, 22) + "</span>"; }).join("") + '</div><div class="ceu-regua-t"><i style="left:' + pos + '%"></i></div></div>';
  }
  /* ---------- cálculo ---------- */
  function calcula() {
    var agora = new Date(), obs = new A.Observer(lugar.lat, lugar.lon, 600);
    var m0 = new Date(agora); m0.setUTCHours(3, 0, 0, 0); if (m0 > agora) m0 = new Date(m0 - 864e5);
    var sNasc = A.SearchRiseSet("Sun", obs, +1, m0, 1), sPor = A.SearchRiseSet("Sun", obs, -1, m0, 1), sNasc2 = A.SearchRiseSet("Sun", obs, +1, new Date(m0.getTime() + 864e5), 1);
    var escuro = sPor ? A.SearchAltitude("Sun", obs, -1, sPor.date, 1, -18) : null, clareia = sNasc2 ? A.SearchAltitude("Sun", obs, +1, new Date(sNasc2.date.getTime() - 4 * 36e5), 1, -18) : null;
    var lN = A.SearchRiseSet("Moon", obs, +1, m0, 1.2), lP = A.SearchRiseSet("Moon", obs, -1, m0, 1.2);
    var f = fase(agora), qs = [], q = A.SearchMoonQuarter(agora);
    for (var i = 0; i < 4; i++) { qs.push(q); q = A.NextMoonQuarter(q); }
    var cheia = qs.filter(function (x) { return x.quarter === 2; })[0], nova = qs.filter(function (x) { return x.quarter === 0; })[0];
    var inicio = sPor ? new Date(sPor.date.getTime() + 75 * 6e4) : new Date(m0.getTime() + 21 * 36e5);
    var MOM = [["Começo da noite", inicio], ["Meia-noite", new Date(m0.getTime() + 24 * 36e5)], ["Antes do amanhecer", sNasc2 ? new Date(sNasc2.date.getTime() - 60 * 6e4) : new Date(m0.getTime() + 28.5 * 36e5)]];
    function pos(corpo, t) { var eq = A.Equator(corpo, t, obs, true, true), hz = A.Horizon(t, obs, eq.ra, eq.dec, "normal"); return { alt: hz.altitude, az: hz.azimuth }; }
    var pls = PL.map(function (p) {
      var vis = MOM.map(function (m, k) { var o = pos(p[0], m[1]); o.k = k; o.quando = m[0]; return o; });
      return { id: p[0], nome: p[1], cor: p[2], mag: A.Illumination(p[0], inicio).mag, vis: vis, visivel: vis.some(function (v) { return v.alt > 8; }) };
    });
    var luaPos = MOM.map(function (m) { return pos("Moon", m[1]); });
    var est = MOM.map(function (m) { return ST.map(function (s) { var hz = A.Horizon(m[1], obs, s[1], s[2], "normal"); return { n: s[0], alt: hz.altitude, az: hz.azimuth, mag: s[3] }; }); });
    return { agora: agora, obs: obs, sNasc: sNasc && sNasc.date, sPor: sPor && sPor.date, sNasc2: sNasc2 && sNasc2.date, escuro: escuro && escuro.date, clareia: clareia && clareia.date,
      lN: lN && lN.date, lP: lP && lP.date, fase: f, cheia: cheia && cheia.time.date, nova: nova && nova.time.date, MOM: MOM, pls: pls, luaPos: luaPos, est: est, solAgora: pos("Sun", agora) };
  }
  /* ---------- desenhos ---------- */
  function arcoSol(c) {
    /* arco do dia: nascer → pôr, com o Sol na posição de agora (ou abaixo do horizonte à noite) */
    if (!c.sNasc || !c.sPor) return "";
    var t0 = c.sNasc.getTime(), t1 = c.sPor.getTime(), now = c.agora.getTime(), fr = Math.max(0, Math.min(1, (now - t0) / (t1 - t0)));
    var x = 20 + fr * 200, y = 96 - Math.sin(fr * Math.PI) * 74, dia = now > t0 && now < t1;
    return '<svg viewBox="0 0 240 118" class="ceu-arco" role="img" aria-label="Arco do Sol hoje"><defs><linearGradient id="arcg" x1="0" x2="1"><stop offset="0" stop-color="#F2B35A" stop-opacity=".2"/><stop offset=".5" stop-color="#F6D58E"/><stop offset="1" stop-color="#E8875F" stop-opacity=".2"/></linearGradient><radialGradient id="solg"><stop offset="0" stop-color="#FFF4D6"/><stop offset=".45" stop-color="#F6D58E"/><stop offset="1" stop-color="#F6D58E" stop-opacity="0"/></radialGradient></defs>' +
      '<line x1="6" x2="234" y1="96" y2="96" stroke="rgba(241,238,233,.18)"/><path d="M20 96 Q120 -52 220 96" fill="none" stroke="url(#arcg)" stroke-width="1.6" stroke-dasharray="2 4"/>' +
      (dia ? '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="16" fill="url(#solg)"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5" fill="#FFF4D6"/>' : '<circle cx="' + (now >= t1 ? 226 : 14) + '" cy="104" r="4" fill="#F6D58E" opacity=".6"/>') +
      '<text x="20" y="114" fill="rgba(241,238,233,.55)" font-size="9" text-anchor="middle">' + hora(c.sNasc) + '</text><text x="220" y="114" fill="rgba(241,238,233,.55)" font-size="9" text-anchor="middle">' + hora(c.sPor) + "</text></svg>";
  }
  function mapa(c, k) {
    /* projeção do céu inteiro olhando para cima: norte em cima, leste à esquerda; anéis de 30° e 60° */
    var R = 200, cx = 220, cy = 220, s = "";
    function xy(alt, az) { var r = R * (90 - alt) / 90, a = az * Math.PI / 180; return [cx - r * Math.sin(a), cy - r * Math.cos(a)]; }
    s += '<defs><radialGradient id="ceug" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#1B1730"/><stop offset=".75" stop-color="#110F1B"/><stop offset="1" stop-color="#0B0A10"/></radialGradient><radialGradient id="plg"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="url(#ceug)" stroke="rgba(168,139,255,.35)"/>';
    [60, 30].forEach(function (a) { s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R * (90 - a) / 90) + '" fill="none" stroke="rgba(241,238,233,.07)" stroke-dasharray="2 5"/>'; });
    s += '<line x1="' + (cx - R) + '" x2="' + (cx + R) + '" y1="' + cy + '" y2="' + cy + '" stroke="rgba(241,238,233,.05)"/><line y1="' + (cy - R) + '" y2="' + (cy + R) + '" x1="' + cx + '" x2="' + cx + '" stroke="rgba(241,238,233,.05)"/>';
    [["N", 0], ["L", 90], ["S", 180], ["O", 270]].forEach(function (p) { var q = xy(-7, p[1]); s += '<text x="' + q[0].toFixed(1) + '" y="' + (q[1] + 4).toFixed(1) + '" class="ceu-card" text-anchor="middle">' + p[0] + "</text>"; });
    var est = c.est[k], byN = {}; est.forEach(function (e) { byN[e.n] = e; });
    CRUZ.concat(TRES).forEach(function (l) { var a = byN[l[0]], b = byN[l[1]]; if (a && b && a.alt > 0 && b.alt > 0) { var p1 = xy(a.alt, a.az), p2 = xy(b.alt, b.az); s += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="rgba(168,139,255,.45)" stroke-width=".8"/>'; } });
    est.forEach(function (e) {
      if (e.alt <= 0) return; var p = xy(e.alt, e.az), r = Math.max(0.9, 3.1 - e.mag * 0.9);
      s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r.toFixed(2) + '" fill="#EDEAF5" opacity="' + (e.mag < 1 ? 0.95 : 0.7) + '"/>';
      if (e.mag < 0.9 || e.n === "Acrux") s += '<text x="' + (p[0] + 6).toFixed(1) + '" y="' + (p[1] + 3).toFixed(1) + '" class="ceu-est">' + (e.n === "Acrux" ? "Cruzeiro do Sul" : e.n) + "</text>";
    });
    var lp = c.luaPos[k]; if (lp.alt > 0) { var q = xy(lp.alt, lp.az); s += '<g transform="translate(' + (q[0] - 11).toFixed(1) + "," + (q[1] - 11).toFixed(1) + ')">' + lua(c.fase.ang, 22).replace('class="en-lua"', "") + '</g><text x="' + (q[0] + 15).toFixed(1) + '" y="' + (q[1] + 4).toFixed(1) + '" class="ceu-pl">Lua</text>'; }
    c.pls.forEach(function (p) {
      var v = p.vis[k]; if (v.alt <= 0) return; var q = xy(v.alt, v.az);
      s += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="13" fill="url(#plg)" opacity=".22"/><circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="4.6" fill="' + p.cor + '" stroke="#0B0A10" stroke-width="1"/><text x="' + (q[0] + 9).toFixed(1) + '" y="' + (q[1] + 4).toFixed(1) + '" class="ceu-pl">' + p.nome + "</text>";
    });
    return '<svg viewBox="0 0 440 440" class="ceu-mapa" role="img" aria-label="Mapa do céu">' + s + "</svg>";
  }
  function bussola(az) { return '<svg viewBox="0 0 24 24" class="ceu-bus"><circle cx="12" cy="12" r="10.5" fill="none" stroke="rgba(241,238,233,.25)"/><path d="M12 4 L14.4 12 L12 10.6 L9.6 12 Z" fill="#A98CFF" transform="rotate(' + az.toFixed(0) + ' 12 12)"/></svg>'; }
  function linhaPl(p) {
    var vis = p.vis.filter(function (v) { return v.alt > 8; }), best = vis.slice().sort(function (a, b) { return b.alt - a.alt; })[0];
    return '<li><i class="ceu-dot" style="background:' + p.cor + ';box-shadow:0 0 12px ' + p.cor + '"></i><div class="ceu-pl-t"><b>' + p.nome + "</b><span>" + vis.map(function (v) { return v.quando.toLowerCase(); }).join(" · ") + "</span></div>" +
      '<div class="ceu-pl-d">' + bussola(best.az) + "<span>" + rumo(best.az) + '</span></div><div class="ceu-pl-a"><em style="width:' + Math.min(100, best.alt / 90 * 100).toFixed(0) + '%"></em><span>' + Math.round(best.alt) + "°</span></div><div class=\"ceu-pl-m\">" + n1(p.mag) + "</div></li>";
  }
  /* ---------- tempo (Open-Meteo) ---------- */
  function buscaTempo(cb) {
    var lat = lugar.lat.toFixed(1), lon = lugar.lon.toFixed(1), k = lat + "," + lon;
    if (TEMPO && TEMPO_K === k) return cb(TEMPO);
    var u = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&hourly=cloud_cover,temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m,visibility&current=temperature_2m,relative_humidity_2m,cloud_cover,wind_speed_10m&timezone=America%2FSao_Paulo&forecast_days=2";
    fetch(u).then(function (r) { return r.json(); }).then(function (d) { TEMPO = d; TEMPO_K = k; cb(d); }).catch(function () { cb(null); });
  }
  function noite(d) {
    if (!d || !d.hourly) return null;
    var h = d.hourly, hojeS = new Date().toLocaleDateString("sv-SE", { timeZone: TZ }), amanha = new Date(Date.now() + 864e5).toLocaleDateString("sv-SE", { timeZone: TZ }), out = [];
    h.time.forEach(function (t, i) { var dia = t.slice(0, 10), H = +t.slice(11, 13); if ((dia === hojeS && H >= 19) || (dia === amanha && H <= 5)) out.push({ H: H, nuv: h.cloud_cover[i], temp: h.temperature_2m[i], ur: h.relative_humidity_2m[i], chuva: h.precipitation_probability[i], vento: h.wind_speed_10m[i], vis: h.visibility[i] }); });
    if (!out.length) return null;
    var md = function (k) { return out.reduce(function (a, x) { return a + (x[k] || 0); }, 0) / out.length; };
    var nuv = md("nuv"), chuva = Math.max.apply(null, out.map(function (x) { return x.chuva || 0; }));
    var ver = nuv < 20 && chuva < 20 ? ["Céu limpo", "Ótima noite para observar.", "a"] : nuv < 45 && chuva < 40 ? ["Poucas nuvens", "Boa noite, com algumas nuvens passando.", "b"] : nuv < 75 ? ["Parcialmente nublado", "Dá para ver Lua e planetas nas aberturas.", "c"] : ["Nublado", "Noite ruim para observar.", "d"];
    return { horas: out, nuv: nuv, temp: [Math.min.apply(null, out.map(function (x) { return x.temp; })), Math.max.apply(null, out.map(function (x) { return x.temp; }))], ur: md("ur"), vento: md("vento"), chuva: chuva, vis: md("vis") / 1000, ver: ver };
  }
  function cardTempo(n, cheio) {
    if (!n) return '<div class="ceu-c ceu-tempo"><span class="rot">Tempo hoje à noite</span><p class="ceu-mu">Previsão indisponível agora.</p></div>';
    var barras = cheio ? '<div class="ceu-horas">' + n.horas.map(function (x) { var lim = 100 - (x.nuv || 0); return '<div title="' + x.H + 'h: ' + x.nuv + '% de nuvens"><em style="height:' + Math.max(6, lim) + '%"></em><span>' + x.H + "h</span></div>"; }).join("") + '</div><p class="ceu-leg">Barras altas = céu aberto (menos nuvens), das 19h às 5h.</p>' : "";
    return '<div class="ceu-c ceu-tempo ceu-v' + n.ver[2] + '"><span class="rot">Tempo hoje à noite</span><b>' + n.ver[0] + "</b><p>" + n.ver[1] + "</p>" +
      '<dl class="ceu-dl"><div><dt>Nuvens</dt><dd>' + Math.round(n.nuv) + '%</dd></div><div><dt>Temperatura</dt><dd>' + Math.round(n.temp[0]) + "–" + Math.round(n.temp[1]) + '°C</dd></div><div><dt>Umidade</dt><dd>' + Math.round(n.ur) + "%</dd></div>" +
      (cheio ? '<div><dt>Vento</dt><dd>' + Math.round(n.vento) + ' km/h</dd></div><div><dt>Chuva</dt><dd>até ' + Math.round(n.chuva) + '%</dd></div><div><dt>Visibilidade</dt><dd>' + (n.vis >= 10 ? "10+" : n1(n.vis)) + " km</dd></div>" : "") + "</dl>" + barras + "</div>";
  }
  /* ---------- montagem ---------- */
  function eventos(agora, qtd) {
    var hoje = agora.toLocaleDateString("sv-SE", { timeZone: TZ });
    return EVT.filter(function (e) { return e.data >= hoje; }).sort(function (a, b) { return a.data < b.data ? -1 : 1; }).slice(0, qtd);
  }
  function evHtml(e, grande) {
    var d = new Date(e.data + "T12:00:00-03:00");
    return '<li class="ceu-ev"><div class="ceu-ev-d"><b>' + d.toLocaleDateString("pt-BR", { timeZone: TZ, day: "2-digit" }) + "</b><span>" + d.toLocaleDateString("pt-BR", { timeZone: TZ, month: "short" }).replace(".", "") + '</span></div><div><strong>' + esc(e.titulo) + "</strong><p>" + (e.hora ? esc(e.hora) + " · " : "") + esc(e.texto) + '</p>' + (grande ? '<p class="ceu-f">Fonte: <a href="' + esc(e.fonte_url) + '" rel="nofollow">' + esc(e.fonte_nome) + "</a></p>" : "") + "</div></li>";
  }
  function cardLua(c, cheio) {
    return '<div class="ceu-c ceu-lua"><div class="ceu-lua-g">' + lua(c.fase.ang, cheio ? 132 : 112) + '<div><span class="rot">Lua hoje</span><b>' + c.fase.nome + "</b><p>" + c.fase.pct + "% iluminada</p><p class=\"ceu-mu\">Nasce " + hora(c.lN) + " · se põe " + hora(c.lP) + "</p></div></div>" +
      (cheio ? regua(c.fase.ang) + '<p class="ceu-mu ceu-prox">Próxima cheia: <b>' + (c.cheia ? dataTx(c.cheia, true) : "—") + "</b> · Próxima nova: <b>" + (c.nova ? dataTx(c.nova, true) : "—") + "</b></p>" : "") + "</div>";
  }
  function cardSol(c) {
    return '<div class="ceu-c ceu-sol"><span class="rot">Sol</span>' + arcoSol(c) + '<dl class="ceu-dl"><div><dt>Pôr do sol</dt><dd>' + hora(c.sPor) + "</dd></div><div><dt>Céu escuro</dt><dd>" + hora(c.escuro) + "</dd></div><div><dt>Nascer amanhã</dt><dd>" + hora(c.sNasc2) + "</dd></div></dl></div>";
  }
  function render() {
    C = calcula(); var c = C, vis = c.pls.filter(function (p) { return p.visivel; });
    var cab = '<div class="ceu-cab"><p class="ceu-data">' + esc(dataTx(c.agora)) + ' · <span>' + esc(lugar.n) + "</span></p>" + (modo === "resumo" ? "" : '<div class="ceu-loc">' + ["sp", "rj", "bsb", "geo"].map(function (k) { return '<button data-c="' + k + '" class="' + (chave === k ? "on" : "") + '">' + (k === "geo" ? "Minha localização" : CID[k].n) + "</button>"; }).join("") + "</div>") + "</div>";
    if (modo === "resumo") {
      alvo.innerHTML = cab + '<div class="ceu-g3">' + cardLua(c, false) + cardSol(c) + '<div id="ceu-tempo-slot">' + cardTempo(null, false).replace("Previsão indisponível agora.", "Carregando a previsão…") + "</div></div>" +
        '<div class="ceu-g2"><div class="ceu-c"><span class="rot">Planetas hoje à noite</span>' + (vis.length ? '<div class="ceu-chips">' + vis.map(function (p) { var v = p.vis.filter(function (x) { return x.alt > 8; })[0]; return '<span><i class="ceu-dot" style="background:' + p.cor + '"></i>' + p.nome + "<em>" + v.quando.toLowerCase() + ", " + rumo(v.az) + "</em></span>"; }).join("") + "</div>" : '<p class="ceu-mu">Nenhum planeta brilhante bem acima do horizonte hoje.</p>') + "</div>" +
        '<div class="ceu-c"><span class="rot">Próximos eventos</span><ul class="ceu-evs">' + eventos(c.agora, 2).map(function (e) { return evHtml(e, false); }).join("") + "</ul></div></div>" +
        '<p class="ceu-mais"><a class="bt" href="' + raiz + 'ceu/">Mapa do céu, tempo e planetas</a></p>';
      buscaTempo(function (d) { var s = document.getElementById("ceu-tempo-slot"); if (s) s.innerHTML = cardTempo(noite(d), false); });
    } else {
      alvo.innerHTML = cab + '<div class="ceu-g3">' + cardLua(c, true) + cardSol(c) + '<div id="ceu-tempo-slot">' + cardTempo(null, true).replace("Previsão indisponível agora.", "Carregando a previsão…") + "</div></div>" +
        '<div class="ceu-sec"><div class="ceu-sec-t"><span class="rot">Mapa do céu</span><h2 class="tit2">Para onde <span>olhar</span></h2><p class="ceu-mu">Deite-se com a cabeça para o norte e olhe para cima: o centro do círculo é o ponto acima da sua cabeça e a borda é o horizonte. Os anéis marcam 30° e 60° de altura.</p>' +
        '<div class="ceu-mom">' + c.MOM.map(function (m, k) { return '<button data-m="' + k + '" class="' + (momento === k ? "on" : "") + '">' + m[0] + "<i>" + hora(m[1]) + "</i></button>"; }).join("") + "</div></div>" +
        '<div class="ceu-mapa-g"><div class="ceu-mapa-w">' + mapa(c, momento) + '</div><div><span class="rot">Planetas</span><ul class="ceu-pls"><li class="ceu-pls-h"><span></span><span>Planeta</span><span>Direção</span><span>Altura máx.</span><span>Brilho</span></li>' +
        (vis.length ? vis.map(linhaPl).join("") : '<li class="ceu-mu">Nenhum planeta brilhante bem acima do horizonte hoje.</li>') + '</ul><p class="ceu-leg">Brilho em magnitude: quanto menor, mais brilhante (Vênus chega a −4,6). Fora da lista os planetas abaixo de 8°.</p></div></div></div>' +
        '<div class="ceu-sec"><span class="rot">Próximos eventos no céu do Brasil</span><ul class="ceu-evs ceu-evs-g">' + eventos(c.agora, 4).map(function (e) { return evHtml(e, true); }).join("") + "</ul></div>";
      alvo.querySelectorAll(".ceu-mom button").forEach(function (b) { b.onclick = function () { momento = +b.getAttribute("data-m"); render(); }; });
      buscaTempo(function (d) { var s = document.getElementById("ceu-tempo-slot"); if (s) s.innerHTML = cardTempo(noite(d), true); });
    }
    alvo.querySelectorAll(".ceu-loc button").forEach(function (b) { b.onclick = function () { troca(b.getAttribute("data-c")); }; });
  }
  function troca(k) {
    if (k === "geo") {
      if (!navigator.geolocation) return alert("Seu navegador não informa a localização.");
      navigator.geolocation.getCurrentPosition(function (p) { lugar = { n: "sua localização", lat: p.coords.latitude, lon: p.coords.longitude }; chave = "geo"; render(); }, function () { alert("Sem acesso à localização: continuamos com " + lugar.n + "."); }, { maximumAge: 6e5, timeout: 15000 });
      return;
    }
    lugar = CID[k]; chave = k; render();
  }
  try { render(); } catch (e) { alvo.innerHTML = '<p class="en-off">Não deu para calcular o céu agora.</p>'; if (window.console) console.error(e); }
})();
