/* Estrela Negra · ferramentas para estudantes de física (01/12/2026). Tudo calculado no navegador; nada é enviado.
   Constantes: CODATA 2018 (NIST). Valores astronômicos: IAU 2012/2015 (valores nominais). Cosmologia: Planck 2018 (H0 = 67,4 km/s/Mpc, Ωm = 0,315, ΩΛ = 0,685, universo plano). */
(function () {
  var SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function f(x, sig) {
    if (x === 0) return "0"; if (!isFinite(x)) return "—"; sig = sig || 4; var a = Math.abs(x);
    if (a >= 1e-3 && a < 1e7) return x.toLocaleString("pt-BR", { maximumSignificantDigits: sig });
    var e = Math.floor(Math.log10(a)), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.9995) { m /= 10; e += 1; }
    return m.toLocaleString("pt-BR", { maximumSignificantDigits: sig }) + " × 10" + String(e).split("").map(function (c) { return SUP[c]; }).join("");
  }
  function num(el) { return parseFloat(String(el.value).replace(/\s/g, "").replace(",", ".")); }
  function $(r, s) { return r.querySelector(s); }
  function res(itens) { return itens.map(function (i) { return '<div class="fx-c"><span>' + i[0] + "</span><b>" + i[1] + "</b>" + (i[2] ? "<small>" + i[2] + "</small>" : "") + "</div>"; }).join(""); }
  var c = 299792458, G = 6.67430e-11, h = 6.62607015e-34, hb = 1.054571817e-34, kB = 1.380649e-23, sig = 5.670374419e-8, b = 2.897771955e-3, eV = 1.602176634e-19;
  var AU = 149597870700, LY = 9460730472580800, PC = 3.0856775814913673e16, GMsun = 1.32712440018e20, Msun = GMsun / G, Rsun = 6.957e8, Lsun = 3.828e26, YR = 31557600;

  /* (1) constantes físicas */
  var ct = document.getElementById("fx-const");
  if (ct) {
    var K = [["Velocidade da luz no vácuo", "c", "299 792 458", "m/s", "exato"], ["Constante de Planck", "h", "6,626 070 15 × 10⁻³⁴", "J·s", "exato"], ["Constante de Planck reduzida", "ħ", "1,054 571 817 × 10⁻³⁴", "J·s", ""],
      ["Carga elementar", "e", "1,602 176 634 × 10⁻¹⁹", "C", "exato"], ["Constante de Boltzmann", "k_B", "1,380 649 × 10⁻²³", "J/K", "exato"], ["Número de Avogadro", "N_A", "6,022 140 76 × 10²³", "mol⁻¹", "exato"],
      ["Constante dos gases", "R", "8,314 462 618", "J/(mol·K)", "exato"], ["Constante gravitacional", "G", "6,674 30 × 10⁻¹¹", "m³/(kg·s²)", "± 0,000 15"], ["Constante de Stefan-Boltzmann", "σ", "5,670 374 419 × 10⁻⁸", "W/(m²·K⁴)", ""],
      ["Constante de Wien (deslocamento)", "b", "2,897 771 955 × 10⁻³", "m·K", ""], ["Massa do elétron", "mₑ", "9,109 383 7015 × 10⁻³¹", "kg", ""], ["Massa do próton", "mₚ", "1,672 621 923 69 × 10⁻²⁷", "kg", ""],
      ["Massa do nêutron", "mₙ", "1,674 927 498 04 × 10⁻²⁷", "kg", ""], ["Unidade de massa atômica", "u", "1,660 539 066 60 × 10⁻²⁷", "kg", ""], ["Permissividade do vácuo", "ε₀", "8,854 187 8128 × 10⁻¹²", "F/m", ""],
      ["Permeabilidade do vácuo", "μ₀", "1,256 637 062 12 × 10⁻⁶", "N/A²", ""], ["Constante de estrutura fina", "α", "7,297 352 5693 × 10⁻³ (≈ 1/137,036)", "", ""], ["Constante de Rydberg", "R∞", "10 973 731,568 160", "m⁻¹", ""],
      ["Raio de Bohr", "a₀", "5,291 772 109 03 × 10⁻¹¹", "m", ""], ["Aceleração da gravidade padrão", "g", "9,806 65", "m/s²", "exato"], ["Unidade astronômica", "UA", "149 597 870 700", "m", "exato (IAU 2012)"],
      ["Ano-luz", "ly", "9,460 730 472 5808 × 10¹⁵", "m", "exato (ano juliano)"], ["Parsec", "pc", "3,085 677 581 49 × 10¹⁶", "m", "exato (IAU 2015)"], ["Parâmetro gravitacional do Sol", "GM☉", "1,327 124 4 × 10²⁰", "m³/s²", "IAU 2015"],
      ["Massa do Sol", "M☉", "1,988 41 × 10³⁰", "kg", "= GM☉/G"], ["Raio do Sol (nominal)", "R☉", "6,957 × 10⁸", "m", "IAU 2015"], ["Luminosidade do Sol (nominal)", "L☉", "3,828 × 10²⁶", "W", "IAU 2015"],
      ["Massa da Terra", "M⊕", "5,972 17 × 10²⁴", "kg", "= GM⊕/G"], ["Raio equatorial da Terra (nominal)", "R⊕", "6,378 1 × 10⁶", "m", "IAU 2015"], ["Constante de Hubble (Planck 2018)", "H₀", "67,4 ± 0,5", "km/s/Mpc", "em debate (tensão de Hubble)"]];
    var bx = $(ct, "input"), lst = $(ct, ".fx-tab");
    var desenhaK = function () {
      var q = (bx.value || "").toLowerCase();
      lst.innerHTML = K.filter(function (k) { return !q || (k[0] + " " + k[1]).toLowerCase().indexOf(q) >= 0; }).map(function (k, i) {
        return '<li><div><b>' + k[0] + "</b><small>" + (k[4] || "&nbsp;") + '</small></div><i>' + k[1] + '</i><code>' + k[2] + " <em>" + k[3] + '</em></code><button data-v="' + k[2].replace(/ /g, "").replace(/\(.*\)/, "") + '">copiar</button></li>';
      }).join("");
      lst.querySelectorAll("button").forEach(function (bt) { bt.onclick = function () { try { navigator.clipboard.writeText(bt.getAttribute("data-v")); bt.textContent = "copiado"; setTimeout(function () { bt.textContent = "copiar"; }, 1200); } catch (e) {} }; });
    };
    bx.addEventListener("input", desenhaK); desenhaK();
  }

  /* (2) conversor de unidades */
  var cv = document.getElementById("fx-conv");
  if (cv) {
    var U = {
      "Distância": [["m", 1], ["km", 1e3], ["raio da Terra", 6.3781e6], ["raio do Sol", Rsun], ["unidade astronômica (UA)", AU], ["ano-luz", LY], ["parsec", PC], ["quiloparsec", 1e3 * PC], ["megaparsec", 1e6 * PC]],
      "Energia": [["J", 1], ["eV", eV], ["keV", 1e3 * eV], ["MeV", 1e6 * eV], ["GeV", 1e9 * eV], ["erg", 1e-7], ["kcal", 4184], ["kWh", 3.6e6]],
      "Massa": [["kg", 1], ["g", 1e-3], ["u (massa atômica)", 1.66053906660e-27], ["MeV/c²", 1e6 * eV / (c * c)], ["massa da Terra", 5.97217e24], ["massa de Júpiter", 1.26686534e17 / G], ["massa do Sol", Msun]],
      "Tempo": [["s", 1], ["min", 60], ["h", 3600], ["dia", 86400], ["ano (juliano)", YR], ["milhão de anos", 1e6 * YR], ["bilhão de anos", 1e9 * YR]],
      "Temperatura": [["K", 0], ["°C", 0], ["°F", 0]]
    };
    var sc = $(cv, ".fx-cat"), su = $(cv, ".fx-un"), sv = $(cv, ".fx-val"), out = $(cv, ".fx-res");
    sc.innerHTML = Object.keys(U).map(function (k) { return "<option>" + k + "</option>"; }).join("");
    var unid = function () { su.innerHTML = U[sc.value].map(function (u, i) { return '<option value="' + i + '">' + u[0] + "</option>"; }).join(""); conv(); };
    var conv = function () {
      var v = num(sv), cat = sc.value, L = U[cat], i = +su.value || 0;
      if (cat === "Temperatura") {
        var K_ = i === 0 ? v : i === 1 ? v + 273.15 : (v - 32) * 5 / 9 + 273.15;
        out.innerHTML = res([["kelvin", f(K_, 6) + " K"], ["celsius", f(K_ - 273.15, 6) + " °C"], ["fahrenheit", f((K_ - 273.15) * 9 / 5 + 32, 6) + " °F"]]); return;
      }
      var base = v * L[i][1];
      out.innerHTML = res(L.map(function (u) { return [u[0], f(base / u[1], 6)]; }));
    };
    sc.addEventListener("change", unid); su.addEventListener("change", conv); sv.addEventListener("input", conv); unid();
  }

  /* (3) órbitas e terceira lei de Kepler */
  var kp = document.getElementById("fx-kepler");
  if (kp) {
    var CORP = [["Sol", GMsun], ["Terra", 3.986004418e14], ["Júpiter", 1.26686534e17], ["Sagitário A* (buraco negro, 4,3 milhões de sóis)", 4.3e6 * GMsun], ["Outra massa (em massas solares)", -1]];
    var sm = $(kp, ".fx-corpo"), mm = $(kp, ".fx-m"), ia = $(kp, ".fx-a"), ua = $(kp, ".fx-ua"), outk = $(kp, ".fx-res");
    sm.innerHTML = CORP.map(function (c_, i) { return '<option value="' + i + '">' + c_[0] + "</option>"; }).join("");
    var calcK = function () {
      var GM = CORP[+sm.value][1]; mm.parentNode.style.display = GM < 0 ? "" : "none"; if (GM < 0) GM = num(mm) * GMsun;
      var a = num(ia) * (+ua.value); if (!(a > 0) || !(GM > 0)) { outk.innerHTML = ""; return; }
      var T = 2 * Math.PI * Math.sqrt(a * a * a / GM), v = Math.sqrt(GM / a), ve = Math.sqrt(2 * GM / a);
      var Tt = T < 86400 * 2 ? f(T / 3600, 4) + " horas" : T < YR * 2 ? f(T / 86400, 4) + " dias" : f(T / YR, 4) + " anos";
      outk.innerHTML = res([["Período orbital", Tt, f(T, 4) + " s"], ["Velocidade orbital (circular)", f(v / 1000, 4) + " km/s", f(v, 4) + " m/s"], ["Velocidade de escape nessa distância", f(ve / 1000, 4) + " km/s", "= √2 × velocidade orbital"], ["Massa central", f(GM / G, 4) + " kg", f(GM / GMsun, 4) + " massas solares"]]);
    };
    [sm, mm, ia, ua].forEach(function (el) { el.addEventListener(el.tagName === "SELECT" ? "change" : "input", calcK); }); calcK();
  }

  /* (4) corpo negro: Planck, Wien e Stefan-Boltzmann */
  var cn = document.getElementById("fx-corpo-negro");
  if (cn) {
    var it = $(cn, ".fx-t"), ir = $(cn, ".fx-r"), cvs = $(cn, "canvas"), outc = $(cn, ".fx-res"), pre = $(cn, ".fx-pre");
    var PRE = [["Sol", 5772, 1], ["Betelgeuse", 3600, 760], ["Sirius A", 9940, 1.71], ["Rigel", 12100, 78.9], ["Radiação cósmica de fundo", 2.7255, 0], ["Corpo humano", 310, 0], ["Lâmpada incandescente", 2800, 0]];
    pre.innerHTML = PRE.map(function (p, i) { return '<button data-i="' + i + '">' + p[0] + "</button>"; }).join("");
    pre.querySelectorAll("button").forEach(function (bt) { bt.onclick = function () { var p = PRE[+bt.getAttribute("data-i")]; it.value = p[1]; ir.value = p[2]; calcC(); }; });
    function cor(T) { /* aproximação da cor de um corpo negro (Tanner Helland), 1000–40000 K */
      var t = Math.min(40000, Math.max(1000, T)) / 100, r, g, bb;
      r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332); g = t <= 66 ? 99.47 * Math.log(t) - 161.1 : 288.1 * Math.pow(t - 60, -0.0755); bb = t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305;
      var cl = function (x) { return Math.round(Math.max(0, Math.min(255, x))); }; return "rgb(" + cl(r) + "," + cl(g) + "," + cl(bb) + ")";
    }
    function B(l, T) { return 2 * h * c * c / Math.pow(l, 5) / (Math.exp(h * c / (l * kB * T)) - 1); }
    var calcC = function () {
      var T = num(it), R = num(ir); if (!(T > 0)) return;
      var lm = b / T, L = R > 0 ? 4 * Math.PI * Math.pow(R * Rsun, 2) * sig * Math.pow(T, 4) : NaN;
      var faixa = lm < 1e-8 ? "raios X / ultravioleta extremo" : lm < 3.8e-7 ? "ultravioleta" : lm < 7.5e-7 ? "luz visível" : lm < 1e-3 ? "infravermelho" : "micro-ondas";
      outc.innerHTML = res([["Pico de emissão (Wien)", lm < 1e-6 ? f(lm * 1e9, 4) + " nm" : lm < 1e-3 ? f(lm * 1e6, 4) + " μm" : f(lm * 1e3, 4) + " mm", faixa],
        ["Fluxo na superfície (σT⁴)", f(sig * Math.pow(T, 4), 4) + " W/m²", ""], ["Luminosidade (4πR²σT⁴)", R > 0 ? f(L / Lsun, 4) + " L☉" : "—", R > 0 ? f(L, 4) + " W" : "informe o raio"],
        ["Cor aproximada", '<i class="fx-cor" style="background:' + cor(T) + '"></i>', T < 1000 ? "abaixo de 1000 K quase toda a luz é infravermelha" : ""]]);
      /* curva de Planck de 0,2·λmax a 6·λmax, e faixa visível marcada */
      var x = cvs.getContext("2d"), Wc = cvs.width = cvs.clientWidth * 2, Hc = cvs.height = cvs.clientHeight * 2, l0 = lm * 0.15, l1 = lm * 6, mx = B(lm, T), pad = 50;
      x.clearRect(0, 0, Wc, Hc); x.font = "22px Space Grotesk"; x.fillStyle = "#8E8A99";
      var px = function (l) { return pad + (l - l0) / (l1 - l0) * (Wc - 2 * pad); }, py = function (v) { return Hc - pad - v / mx * (Hc - 2 * pad - 10); };
      var v0 = Math.max(l0, 3.8e-7), v1 = Math.min(l1, 7.5e-7);
      if (v1 > v0) { var gr = x.createLinearGradient(px(3.8e-7), 0, px(7.5e-7), 0); ["#7B2FBE", "#2F5BEA", "#2FBE5B", "#F2E33A", "#F28C2A", "#E23A2A"].forEach(function (cc, i) { gr.addColorStop(i / 5, cc); }); x.globalAlpha = .18; x.fillStyle = gr; x.fillRect(px(v0), pad, px(v1) - px(v0), Hc - 2 * pad); x.globalAlpha = 1; }
      x.strokeStyle = "#D9D5E3"; x.lineWidth = 2; x.beginPath(); x.moveTo(pad, Hc - pad); x.lineTo(Wc - pad, Hc - pad); x.stroke();
      x.strokeStyle = "#5B3FD6"; x.lineWidth = 5; x.beginPath();
      for (var i = 0; i <= 400; i++) { var l = l0 + (l1 - l0) * i / 400, yv = py(B(l, T)); i ? x.lineTo(px(l), yv) : x.moveTo(px(l), yv); }
      x.stroke(); x.fillStyle = "#5B3FD6"; x.beginPath(); x.arc(px(lm), py(mx), 9, 0, 7); x.fill();
      x.fillStyle = "#55515F"; x.fillText("λ máx", px(lm) + 16, py(mx) + 8);
      var lab = function (l) { return l < 1e-6 ? Math.round(l * 1e9) + " nm" : l < 1e-3 ? f(l * 1e6, 3) + " μm" : f(l * 1e3, 3) + " mm"; };
      [0, .25, .5, .75, 1].forEach(function (q) { var l = l0 + (l1 - l0) * q; x.fillText(lab(l), px(l) - 30, Hc - pad + 34); });
    };
    [it, ir].forEach(function (el) { el.addEventListener("input", calcC); }); window.addEventListener("resize", calcC); calcC();
  }

  /* (5) desvio para o vermelho e cosmologia (ΛCDM plano, Planck 2018) */
  var rz = document.getElementById("fx-redshift");
  if (rz) {
    var iz = $(rz, ".fx-z"), outz = $(rz, ".fx-res"), H0 = 67.4, Om = 0.315, OL = 0.685, H0s = H0 * 1000 / (PC * 1e6), DH = c / H0s;
    var E = function (z) { return Math.sqrt(Om * Math.pow(1 + z, 3) + OL); };
    var integ = function (fn, a, b_, n) { n = n || 4000; var hh = (b_ - a) / n, s = fn(a) + fn(b_); for (var i = 1; i < n; i++) s += fn(a + i * hh) * (i % 2 ? 4 : 2); return s * hh / 3; };
    var idade = function (z) { /* t(z) = ∫ de z a ∞ dz'/((1+z')E(z')) / H0, trocando para a = 1/(1+z) */ return integ(function (a) { return a <= 0 ? 0 : 1 / (a * Math.sqrt(Om / (a * a * a) + OL)) ; }, 1e-9, 1 / (1 + z)) / H0s; };
    var calcZ = function () {
      var z = num(iz); if (!(z >= 0)) { outz.innerHTML = ""; return; }
      var beta = (Math.pow(1 + z, 2) - 1) / (Math.pow(1 + z, 2) + 1), Dc = DH * integ(function (x) { return 1 / E(x); }, 0, z), Dl = Dc * (1 + z), Da = Dc / (1 + z);
      var t0 = idade(0), tz = idade(z);
      outz.innerHTML = res([["Idade do universo naquele momento", f(tz / YR / 1e9, 4) + " bilhões de anos", "hoje: " + f(t0 / YR / 1e9, 4) + " bilhões de anos"],
        ["Tempo de viagem da luz (lookback)", f((t0 - tz) / YR / 1e9, 4) + " bilhões de anos", "não é a distância atual"], ["Distância comóvel (hoje)", f(Dc / LY / 1e9, 4) + " bilhões de anos-luz", f(Dc / PC / 1e6, 4) + " Mpc"],
        ["Distância de luminosidade", f(Dl / PC / 1e6, 4) + " Mpc", "a que entra no brilho aparente"], ["Distância de diâmetro angular", f(Da / PC / 1e6, 4) + " Mpc", "a que entra no tamanho aparente"],
        ["Velocidade pelo efeito Doppler relativístico", f(beta, 4) + " c", "só vale para movimento local; o redshift cosmológico vem da expansão do espaço"]]);
    };
    iz.addEventListener("input", calcZ); $(rz, ".fx-pre").querySelectorAll("button").forEach(function (bt) { bt.onclick = function () { iz.value = bt.getAttribute("data-z"); calcZ(); }; }); calcZ();
  }

  /* (6) relatividade e buracos negros */
  var rl = document.getElementById("fx-relat");
  if (rl) {
    var iv = $(rl, ".fx-v"), outr = $(rl, ".fx-res1"), im = $(rl, ".fx-mbn"), outb = $(rl, ".fx-res2");
    var calcR = function () {
      var bt_ = num(iv) / 100; if (!(bt_ >= 0 && bt_ < 1)) { outr.innerHTML = res([["Fator de Lorentz γ", "—", "use uma velocidade menor que 100% de c"]]); return; }
      var g = 1 / Math.sqrt(1 - bt_ * bt_);
      outr.innerHTML = res([["Fator de Lorentz γ", f(g, 6), "γ = 1/√(1 − v²/c²)"], ["1 ano a bordo equivale a", f(g, 5) + " anos na Terra", "dilatação do tempo"], ["Comprimento na direção do movimento", f(100 / g, 5) + "% do original", "contração de Lorentz"],
        ["Energia cinética por kg", f((g - 1) * c * c, 4) + " J", "(γ − 1)mc²"]]);
    };
    var calcB = function () {
      var M = num(im) * Msun; if (!(M > 0)) { outb.innerHTML = ""; return; }
      var Rs = 2 * G * M / (c * c), TH = hb * Math.pow(c, 3) / (8 * Math.PI * G * M * kB), tev = 5120 * Math.PI * G * G * Math.pow(M, 3) / (hb * Math.pow(c, 4));
      outb.innerHTML = res([["Raio de Schwarzschild", Rs < 1 ? f(Rs * 1000, 4) + " mm" : Rs < 1e3 ? f(Rs, 4) + " m" : Rs < 1e9 ? f(Rs / 1000, 4) + " km" : f(Rs / AU, 4) + " UA", f(Rs, 4) + " m"], ["Temperatura de Hawking", f(TH, 4) + " K", "radiação de Hawking: prevista, nunca medida"],
        ["Tempo de evaporação (só Hawking)", f(tev / YR, 3) + " anos", "idade do universo: 1,38 × 10¹⁰ anos"], ["Densidade média dentro do horizonte", f(M / (4 / 3 * Math.PI * Math.pow(Rs, 3)), 4) + " kg/m³", "quanto maior o buraco negro, menor"]]);
    };
    iv.addEventListener("input", calcR); im.addEventListener("input", calcB); calcR(); calcB();
    $(rl, ".fx-pre").querySelectorAll("button").forEach(function (bt) { bt.onclick = function () { im.value = bt.getAttribute("data-m"); calcB(); }; });
  }
})();
