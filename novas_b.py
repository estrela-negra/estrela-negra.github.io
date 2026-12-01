# Estrela Negra · site · PARTE B das páginas novas (30/11/2026): /ceu/, /ferramentas/, /glossario/, /perguntas/, /missoes/
# Executado por gera_site.py antes do sitemap. Usa cabeca/rodape/cartao/ceu_bloco definidos em gera_site.py e novas_a.py.
os.makedirs(OUT + "assets", exist_ok=True)
for _f in ("novas.css", "ceu.js", "ferramentas.js", "perguntas.js", "newsletter.js"):
    if os.path.exists(AQUI + "/comunidade/" + _f): shutil.copy(AQUI + "/comunidade/" + _f, OUT + "assets/" + _f)
FC_IMG = B + "/motion/INSTAGRAM/FOTO_DO_CEU/img/"
def pagina(rel, titulo, desc, og, ativo, corpo, raiz="../"):
    h = [cabeca(e(titulo), e(desc), URL + rel, og, "website", raiz, ativo), corpo, rodape(raiz)]
    os.makedirs(OUT + rel, exist_ok=True); open(OUT + rel + "index.html", "w", encoding="utf-8").write("\n".join(h)); NOVAS_URLS.append(URL + rel)
# ------------------------------------------------------------------ /ceu/
if _PR("ceu"):
    og_c = cartao("ceu", "O céu de hoje no Brasil", "Lua, planetas e pôr do sol para hoje à noite", FC_IMG + "f05_jupiter_webb.jpg")
    corpo = (topo_hero("O céu de hoje no Brasil", "O céu<br><span>de hoje</span>", "Fase da Lua, planetas visíveis, pôr do sol e o próximo evento, calculados agora para São Paulo, Brasília ou para onde você está.", "../img/anel_pag.jpg")
             + '<section class="escuro"><div class="w"><div class="pg-escura">%s<p class="nv-fonte">Cálculo feito no seu navegador com a biblioteca astronomy-engine (Don Cross, código aberto), que segue os modelos de posição planetária VSOP87 e o padrão de efemérides do JPL; diferença típica de menos de 1 minuto de arco. Altura e direção são aproximadas e não levam em conta prédios e morros. A sua localização só é usada se você clicar em "Usar minha localização" e não sai do seu aparelho. Eventos do mês conferidos no <a href="https://ssd.jpl.nasa.gov/horizons/" rel="nofollow">JPL Horizons (NASA)</a> e na <a href="https://eclipse.gsfc.nasa.gov/phase/phases2001.html" rel="nofollow">tabela de fases da Lua da NASA/GSFC</a>.</p></div></div></section>' % ceu_bloco("../", "completo")
             + ('<div class="w"><section class="secao"><span class="rot">Próximas datas</span><h2 class="tit2">Calendário de <span style="color:var(--rx)">missões e eventos</span></h2><p style="color:var(--mu);max-width:640px">Lançamentos, missões e eventos do céu com contagem regressiva e fonte oficial.</p><p style="margin-top:28px"><a class="bt" href="../missoes/">Ver o calendário</a></p></section></div>' if _PR("missoes") else ""))
    pagina("ceu/", "O céu de hoje no Brasil · Estrela Negra", "Fase da Lua, planetas visíveis à noite, pôr do sol e próximos eventos do céu para São Paulo, Brasília ou a sua cidade.", og_c, "ceu/", corpo)
# ------------------------------------------------------------------ /ferramentas/ (índice + 3 páginas)
FERR = [("peso", "Quanto você pesaria em…", "Digite o seu peso e veja quanto a balança marcaria em cada planeta, na Lua e em Plutão.", "Gravidade dos planetas", FC_IMG + "f05_jupiter_webb.jpg"),
        ("escala", "O Sistema Solar em escala", "O Sol do tamanho da tela e os planetas nas distâncias reais. Role para o lado e sinta o vazio.", "Distâncias reais", L5 + "T1412_saturno_aneis_cassini.jpg"),
        ("luz", "Onde estaria a luz que saiu da Terra agora", "Um raio de luz parte agora: veja quando ele chega à Lua, ao Sol, a Marte, à Voyager 1 e à estrela mais próxima.", "Velocidade da luz", B + "/motion/reels_23/00_IMAGENS/c01_lua_cruzando_terra_dscovr.jpg")]
FONTE_FT = {"peso": 'Gravidade na superfície (no topo das nuvens para os gigantes gasosos): <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="nofollow">NASA Planetary Fact Sheet (NSSDCA/GSFC)</a>. O número mostrado é o que uma balança comum marcaria: o seu peso na Terra multiplicado pela razão entre as gravidades. A sua massa não muda.',
            "escala": 'Diâmetros e distâncias médias ao Sol: <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="nofollow">NASA Planetary Fact Sheet</a> e <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html" rel="nofollow">NASA Sun Fact Sheet</a> (diâmetro do Sol: 1.391.400 km). Planetas desenhados em fila para caber na tela; na realidade cada um está num ponto diferente da órbita. Planetas menores que 2 pixels aparecem com 2 pixels para não sumirem.',
            "luz": 'Velocidade da luz: 299.792,458 km/s (valor exato por definição, <a href="https://physics.nist.gov/cgi-bin/cuu/Value?c" rel="nofollow">NIST</a>). Lua: distância média de 384.400 km e Sol: 1 unidade astronômica, <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="nofollow">NASA Fact Sheets</a>. Marte: posição de hoje calculada no navegador (astronomy-engine). Voyager 1: 25.902.068.356 km em 18/11/2026, <a href="https://www.nasa.gov/news-release/nasas-voyager-1-makes-history-reaching-one-light-day-from-earth/" rel="nofollow">NASA</a>. Próxima Centauri: cerca de 4,2 anos-luz, <a href="https://www.eso.org/public/news/eso1629/" rel="nofollow">ESO</a>.'}
def _ft_corpo(k):
    if k == "peso": return '<div class="ft-box" id="ft-peso"><div class="ft-in"><label for="ft-m">Seu peso na Terra (kg)</label><input id="ft-m" type="number" inputmode="decimal" min="1" max="400" value="70"></div><div class="ft-pesos"></div></div>'
    if k == "escala": return '<div id="ft-escala" style="margin-top:36px"><div class="esc-wrap"><div class="esc-hud"><span>Role para o lado →</span><b></b></div><div class="esc-trilho"></div></div><div class="esc-bts"><button>Sol</button>%s</div></div>' % "".join("<button>%s</button>" % p for p in ("Mercúrio", "Vênus", "Terra", "Marte", "Júpiter", "Saturno", "Urano", "Netuno", "Plutão"))
    return '<div class="ft-box" id="ft-luz"><span class="rot">A luz saiu da Terra quando você abriu esta página</span><p class="ft-relogio"></p><ul class="ft-luz"></ul></div>'
if _PR("ferramentas"):
    og_f = cartao("ferramentas", "Ferramentas", "Brinque com o universo: pesos, escalas e a luz", FC_IMG + "f05_jupiter_webb.jpg")
    cards = "".join('<a class="nv-c" href="%s/"><span class="rot">%s</span><h3>%s</h3><p>%s</p><span class="lermais">Abrir</span></a>' % (k, e(r), e(t), e(d)) for k, t, d, r, _ in FERR)
    pagina("ferramentas/", "Ferramentas · Estrela Negra", "Ferramentas interativas de astronomia: seu peso em outros planetas, o Sistema Solar em escala e a viagem da luz.", og_f, "ferramentas/",
           topo_hero("Ferramentas interativas", "Brinque com<br><span>o universo</span>", "Contas de astronomia que você faz com um toque, com os números oficiais e a fonte de cada um.", "../img/anel_pag.jpg") + '<div class="w"><section class="secao" style="padding-top:72px"><div class="nv-g">%s</div></section></div>' % cards)
    for k, t, d, r, foto in FERR:
        og_k = cartao("ft_" + k, "Ferramenta · " + r, t, foto)
        scr = ('<script src="%s"></script>' % AE_JS if k == "luz" else "") + '<script src="../../assets/ferramentas.js" defer></script>'
        outras = "".join('<a class="nv-c" href="../%s/"><span class="rot">%s</span><h3>%s</h3><span class="lermais">Abrir</span></a>' % (k2, e(r2), e(t2)) for k2, t2, d2, r2, _ in FERR if k2 != k)
        pagina("ferramentas/%s/" % k, t + " · Estrela Negra", d, og_k, "ferramentas/",
               '<div class="w"><section class="v-hero so" style="padding-bottom:40px"><div><span class="rot">Ferramenta · %s</span><h1>%s</h1><p>%s</p></div></section></div></div><div class="w"><section style="padding:20px 0 40px">%s<p class="nv-fonte">Fonte: %s</p></section><section class="secao" style="padding-top:40px"><span class="rot">Outras ferramentas</span><div class="nv-g" style="grid-template-columns:repeat(2,minmax(0,1fr))">%s</div></section></div>%s' % (e(r), destaca(t), e(d), _ft_corpo(k), FONTE_FT[k], outras, scr), "../../")
# ------------------------------------------------------------------ /glossario/
if _PR("glossario"):
    og_g = cartao("glossario", "Glossário ilustrado", "Ano-luz, sigma, redshift: as palavras do universo explicadas", FC_IMG + "f01_pilares_webb.jpg", .55, .36)
    itens, letras = [], []
    for t, p, ic, df, ex in sorted(GLOSS, key=lambda x: unicodedata.normalize("NFKD", x[0].lower())):
        rx = re.compile(r"(?<![\wÀ-ÿ'-])(%s)(?![\wÀ-ÿ-])" % p, re.I)
        onde = [('../materias/%s/' % m["slug"], "Matéria: " + m["titulo"]) for m in MATERIAS if any(rx.search(b) for _, b in m["blocos"])][:4]
        onde += [('../%s/' % d["sl"], "Vídeo: " + d["titulo"]) for d in DADOS if rx.search(d["titulo"] + " " + " ".join(d["transc"]))][:3]
        l0 = unicodedata.normalize("NFKD", t[0]).encode("ascii", "ignore").decode().upper()
        ancora_l = "" if l0 in letras else ' id="letra-%s"' % l0
        if l0 not in letras: letras.append(l0)
        itens.append('<div class="gl-it" id="%s" data-t="%s"><div%s>%s</div><div><h2>%s</h2><p>%s</p><p class="ex">%s</p>%s</div></div>' % (_gl_slug(t), e(t.lower()), ancora_l, gl_icone(ic), destaca(t) if " " in t else '<span>%s</span>' % e(t), e(df), e(ex), '<p class="gl-onde">Onde aparece: %s</p>' % " · ".join('<a href="%s">%s</a>' % (u, e(n)) for u, n in onde) if onde else ""))
    js = '<script>(function(){var b=document.querySelector(".gl-busca");if(!b)return;b.oninput=function(){var q=b.value.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"");document.querySelectorAll(".gl-it").forEach(function(i){var t=(i.dataset.t+" "+i.textContent).toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"");i.style.display=!q||t.indexOf(q)>-1?"":"none"})}})()</script>'
    corpo = (topo_hero("%d termos" % len(GLOSS), "Glossário<br><span>do universo</span>", "As palavras que aparecem nos vídeos e nas matérias, explicadas de um jeito simples, com um exemplo e onde cada uma aparece no site.", "../img/anel_pag.jpg")
             + '<div class="w"><section class="lista"><input class="gl-busca" type="search" placeholder="Procure um termo: ano-luz, sigma, redshift…" aria-label="Procurar no glossário"><div class="gl-letras">%s</div>%s<p class="nv-fonte">Definições conferidas em publicações da União Astronômica Internacional (<a href="https://www.iau.org/public/themes/measuring/" rel="nofollow">IAU</a>), da <a href="https://science.nasa.gov/universe/" rel="nofollow">NASA</a> e da <a href="https://www.esa.int/Science_Exploration/Space_Science" rel="nofollow">ESA</a>. Valor da unidade astronômica: Resolução B2 da IAU (2012).</p></section></div>' % ("".join('<a href="#letra-%s">%s</a>' % (l, l) for l in letras), "".join(itens)) + js)
    pagina("glossario/", "Glossário de astronomia · Estrela Negra", "Glossário ilustrado de astronomia: ano-luz, unidade astronômica, sigma, horizonte de eventos, redshift, matéria escura e mais, com exemplos.", og_g, "glossario/", corpo)
