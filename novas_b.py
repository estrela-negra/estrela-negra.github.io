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
             + '<section class="escuro"><div class="w"><div class="pg-escura">%s<p class="nv-fonte">Cálculo feito no seu navegador com a biblioteca astronomy-engine (Don Cross, código aberto), que segue os modelos de posição planetária VSOP87 e o padrão de efemérides do JPL; diferença típica de menos de 1 minuto de arco. Altura e direção são aproximadas e não levam em conta prédios e morros. A sua localização só é usada se você clicar em "Minha localização"; para a previsão do tempo, só a coordenada arredondada (cerca de 10 km) é enviada ao Open-Meteo. Previsão do tempo: <a href="https://open-meteo.com/" rel="nofollow">Open-Meteo</a> (CC BY 4.0). Eventos do mês conferidos no <a href="https://ssd.jpl.nasa.gov/horizons/" rel="nofollow">JPL Horizons (NASA)</a> e na <a href="https://eclipse.gsfc.nasa.gov/phase/phases2001.html" rel="nofollow">tabela de fases da Lua da NASA/GSFC</a>.</p></div></div></section>' % ceu_bloco("../", "completo")
             + ('<div class="w"><section class="secao ceu-fotos"><div class="ceu-fotos-t"><div><span class="rot">Fotos do céu</span><h2 class="tit2">Uma foto por dia, <span style="color:var(--rx)">explicada</span></h2><p style="color:var(--mu);max-width:560px">As imagens mais bonitas dos telescópios James Webb, Hubble, ESO e outros, com o que é cada parte e a que distância está.</p></div><a class="bt esc" href="../fotos/">Ver todas as fotos</a></div><div class="ceu-fotos-g">%s</div></section></div>' % "".join('<a href="../fotos/%s/"><img src="../img/fc_%02d.jpg" alt="%s" loading="lazy"><span>%s</span></a>' % (x["sl"], x["k"], e(x["titulo"]), e(x["titulo"].split("(")[0].strip())) for x, _ in GAL[:8]))
             + ('<div class="w"><section class="secao"><span class="rot">Próximas datas</span><h2 class="tit2">Calendário de <span style="color:var(--rx)">missões e eventos</span></h2><p style="color:var(--mu);max-width:640px">Lançamentos, missões e eventos do céu com contagem regressiva e fonte oficial.</p><p style="margin-top:28px"><a class="bt" href="../missoes/">Ver o calendário</a></p></section></div>' if _PR("missoes") else ""))
    pagina("ceu/", "O céu de hoje no Brasil · Estrela Negra", "Fase da Lua, planetas visíveis à noite, pôr do sol e próximos eventos do céu para São Paulo, Brasília ou a sua cidade.", og_c, "ceu/", corpo)
# ------------------------------------------------------------------ /ferramentas/ (índice + 3 páginas)
FERR = [("peso", "Quanto você pesaria em…", "Digite o seu peso e veja quanto a balança marcaria em cada planeta, na Lua e em Plutão.", "Gravidade dos planetas", FC_IMG + "f05_jupiter_webb.jpg"),
        ("escala", "O Sistema Solar em escala", "O Sol do tamanho da tela e os planetas nas distâncias reais. Role para o lado e sinta o vazio.", "Distâncias reais", L5 + "T1412_saturno_aneis_cassini.jpg"),
        ("luz", "Onde estaria a luz que saiu da Terra agora", "Um raio de luz parte agora: veja quando ele chega à Lua, ao Sol, a Marte, à Voyager 1 e à estrela mais próxima.", "Velocidade da luz", B + "/motion/reels_23/00_IMAGENS/c01_lua_cruzando_terra_dscovr.jpg"),
        ("idade", "Sua idade em outros planetas", "Digite a data em que você nasceu e veja quantos anos você teria em Marte, Júpiter ou Plutão, e quando é o próximo aniversário em cada um.", "Órbitas dos planetas", FC_IMG + "f24_saturno_hubble.jpg"),
        ("viagem", "Quanto tempo leva para chegar lá", "A pé, de carro, de avião, na velocidade da Voyager 1 ou da luz: quanto tempo para chegar à Lua, a Marte, a Plutão e à estrela mais próxima.", "Distâncias e velocidades", FC_IMG + "f13_netuno_webb.jpg"),
        ("cosmico", "O calendário cósmico", "Toda a história do universo espremida em um ano: o Big Bang em 1º de janeiro e a história humana nos últimos segundos de 31 de dezembro.", "Tempo cósmico", FC_IMG + "f29_hudf_hubble.jpg")]
FONTE_FT_EXTRA = {"idade": 'Período orbital sideral de cada planeta: <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="nofollow">NASA Planetary Fact Sheet (NSSDCA/GSFC)</a>. A conta divide os dias que você já viveu pela duração do ano de cada planeta; a data de nascimento não sai do seu aparelho.',
    "viagem": 'Distâncias: <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="nofollow">NASA Planetary Fact Sheet</a> (Lua, Sol, Marte, Júpiter, Plutão), <a href="https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/" rel="nofollow">NASA, posição das Voyager</a> e <a href="https://www.eso.org/public/news/eso1629/" rel="nofollow">ESO, Próxima Centauri (4,2 anos-luz)</a>. Velocidade da Voyager 1: cerca de 17 km/s em relação ao Sol (NASA). Viagens em linha reta e velocidade constante: é uma comparação de escala, não uma rota real.',
    "cosmico": 'Idade do universo: 13,787 bilhões de anos (<a href="https://www.aanda.org/articles/aa/full_html/2020/09/aa33910-18/aa33910-18.html" rel="nofollow">Planck Collaboration 2020, A&amp;A 641, A6</a>). Datas geológicas: <a href="https://stratigraphy.org/chart" rel="nofollow">Comissão Internacional de Estratigrafia</a> (Cambriano, 538,8 milhões de anos; fim do Cretáceo, 66 milhões). Sistema Solar: idade dos meteoritos mais antigos (NASA). Homo sapiens: Hublin et al., Nature 546, 289 (2017). Primeiras estrelas e vida mais antiga: estimativas ainda em debate. Ideia original do calendário: Carl Sagan, Os Dragões do Éden (1977).'}
FONTE_FT = {"peso": 'Gravidade na superfície (no topo das nuvens para os gigantes gasosos): <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="nofollow">NASA Planetary Fact Sheet (NSSDCA/GSFC)</a>. O número mostrado é o que uma balança comum marcaria: o seu peso na Terra multiplicado pela razão entre as gravidades. A sua massa não muda.',
            "escala": 'Diâmetros e distâncias médias ao Sol: <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="nofollow">NASA Planetary Fact Sheet</a> e <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html" rel="nofollow">NASA Sun Fact Sheet</a> (diâmetro do Sol: 1.391.400 km). Planetas desenhados em fila para caber na tela; na realidade cada um está num ponto diferente da órbita. Planetas menores que 2 pixels aparecem com 2 pixels para não sumirem.',
            "luz": 'Velocidade da luz: 299.792,458 km/s (valor exato por definição, <a href="https://physics.nist.gov/cgi-bin/cuu/Value?c" rel="nofollow">NIST</a>). Lua: distância média de 384.400 km e Sol: 1 unidade astronômica, <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="nofollow">NASA Fact Sheets</a>. Marte: posição de hoje calculada no navegador (astronomy-engine). Voyager 1: 25.902.068.356 km em 18/11/2026, <a href="https://www.nasa.gov/news-release/nasas-voyager-1-makes-history-reaching-one-light-day-from-earth/" rel="nofollow">NASA</a>. Próxima Centauri: cerca de 4,2 anos-luz, <a href="https://www.eso.org/public/news/eso1629/" rel="nofollow">ESO</a>.'}
FONTE_FT.update(FONTE_FT_EXTRA)
def _ft_corpo(k):
    if k == "peso": return '<div class="ft-box" id="ft-peso"><div class="ft-in"><label for="ft-m">Seu peso na Terra (kg)</label><input id="ft-m" type="number" inputmode="decimal" min="1" max="400" value="70"></div><div class="ft-pesos"></div></div>'
    if k == "escala": return ('<div id="ft-escala" class="esc2" style="margin-top:28px"><div class="esc-top"><div class="esc-h"><span>Você está a</span><b class="esc-d"></b></div><div class="esc-h"><span>A luz leva</span><b class="esc-lz"></b></div><div class="esc-h"><span>Próximo</span><b class="esc-px"></b></div>'
                              '<div class="esc-vel"><span>Viajar na velocidade da luz</span><button data-v="1">×1</button><button data-v="10">×10</button><button data-v="100">×100</button><button data-v="1000">×1000</button></div></div>'
                              '<div class="esc-wrap" tabindex="0" aria-label="Sistema Solar em escala: role para o lado"><div class="esc-trilho"></div></div>'
                              '<div class="esc-mini" title="Clique para ir até ali"><i></i></div><div class="esc-rod"><div class="esc-bts"><button>Sol</button>%s</div><p class="esc-dica">Role com a roda do mouse (Shift acelera), arraste ou use as setas. <span class="esc-esc"></span></p></div></div>'
                              % "".join("<button>%s</button>" % p for p in ("Mercúrio", "Vênus", "Terra", "Marte", "Júpiter", "Saturno", "Urano", "Netuno", "Plutão")))
    if k == "idade": return '<div class="ft-box" id="ft-idade"><div class="ft-in"><label for="ft-nasc">Data de nascimento</label><input id="ft-nasc" type="date" value="2000-01-01"></div><div class="ft-idades"></div></div>'
    if k == "viagem": return '<div class="ft-box" id="ft-viagem"><div class="ft-in"><label for="ft-dest">Destino</label><select id="ft-dest"></select></div><ul class="ft-luz ft-viag"></ul></div>'
    if k == "cosmico": return '<div class="ft-box" id="ft-cosmico"><span class="rot">13,8 bilhões de anos em 365 dias · cada dia ≈ 37,8 milhões de anos · cada segundo ≈ 437 anos</span><div class="cc-lin"></div><ol class="cc-l"></ol></div>'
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
# ------------------------------------------------------------------ /perguntas/ (só com as regras novas publicadas)
if _PR("perguntas"):
    og_p = cartao("perguntas", "Pergunte ao Estrela Negra", "Mande a sua pergunta e vote: as mais votadas viram vídeo", FC_IMG + "f15_smacs0723_webb.jpg")
    corpo = (topo_hero("Pergunte ao Estrela Negra", "Sua pergunta<br><span>vira vídeo</span>", "Mande a sua dúvida sobre o universo e vote nas perguntas de quem também acompanha o canal. As mais votadas entram na fila de vídeos.", "../img/anel_pag.jpg")
             + '<div class="w"><section class="lista" style="padding-top:64px"><span class="rot">Perguntas do público</span><h2 class="tit2">O que você quer <span style="color:var(--rx)">saber?</span></h2><p style="max-width:640px;color:var(--mu)">Entre com o Google (o mesmo login das Discussões), escreva a pergunta e vote. Cada pessoa vota uma vez em cada pergunta.</p><div id="en-perguntas"></div></section></div>'
             + '<link rel="stylesheet" href="../assets/comunidade.css"><script src="../assets/firebase-config.js"></script><script src="../assets/perguntas.js" defer></script>')
    pagina("perguntas/", "Pergunte ao Estrela Negra", "Mande a sua pergunta de astronomia e vote nas outras: as mais votadas viram vídeo no canal Estrela Negra.", og_p, "perguntas/", corpo)
# ------------------------------------------------------------------ /missoes/ (contagem regressiva; o navegador move para "já aconteceu" o que passou)
if _PR("missoes") and MISSOES:
    TIPO = {"missao": "Missão", "lancamento": "Lançamento", "ceu": "Céu", "dados": "Dados"}
    def _quando(x):
        d_ = datetime.date.fromisoformat(x["data"])
        if x["precisao"] == "net": return str(d_.year), "data oficial: só o ano (não antes de %d)" % d_.year
        if x["precisao"] == "mes": return MESES[d_.month - 1].capitalize() + " de %d" % d_.year, "mês previsto pela agência"
        hb = ""
        if x.get("hora_utc"):
            hh, mm = [int(v) for v in x["hora_utc"].split(":")]; t_ = datetime.datetime(d_.year, d_.month, d_.day, hh, mm) - datetime.timedelta(hours=3); hb = " · %02dh%02d de Brasília" % (t_.hour, t_.minute)
        return "%d %s %d" % (d_.day, MESES[d_.month - 1][:3], d_.year), DIAS[d_.weekday()] + hb
    def _alvo_ts(x):
        if x["precisao"] != "dia": return ""
        return "%sT%s:00Z" % (x["data"], x.get("hora_utc") or "12:00")
    itens = []
    for x in MISSOES:
        q1, q2 = _quando(x); vis = {True: "Visível do Brasil", False: "Não visível do Brasil"}.get(x.get("visivel_brasil"), "")
        itens.append('<div class="ms-it" data-t="%s" data-d="%s"><div class="ms-d"><b>%s</b><span>%s</span><p class="ms-cd"></p></div><div><span class="tag">%s</span>%s<h3>%s</h3><p>%s</p><p class="nv-fonte" style="margin-top:6px">Fonte: <a href="%s" rel="nofollow">%s</a> · conferido em %s</p></div></div>' % (
            _alvo_ts(x), x["data"], e(q1), e(q2), TIPO.get(x["tipo"], ""), '<span class="tag" style="color:var(--mu)">%s</span>' % vis if vis else "", e(x["titulo"]), e(x["texto"]), e(x["fonte_url"]), e(x["fonte_nome"]), "/".join(reversed(x["conferido_em"].split("-")))))
    js = ('<script>(function(){var fut=document.getElementById("ms-fut"),pas=document.getElementById("ms-pas"),hoje=new Date().toISOString().slice(0,10);'
          'Array.prototype.slice.call(document.querySelectorAll(".ms-it")).forEach(function(i){if(i.dataset.d<hoje&&!(i.dataset.t===""&&i.dataset.d.slice(0,7)>=hoje.slice(0,7))&&!(i.dataset.t===""&&i.querySelector(".ms-d span").textContent.indexOf("só o ano")>-1&&i.dataset.d.slice(0,4)>=hoje.slice(0,4))){i.classList.add("passou");pas.insertBefore(i,pas.firstChild)}else fut.appendChild(i)});'
          'function cd(){document.querySelectorAll("#ms-fut .ms-it").forEach(function(i){var c=i.querySelector(".ms-cd");if(!i.dataset.t){c.textContent="";return}var s=(new Date(i.dataset.t)-Date.now())/1000;'
          'if(s<=0){c.textContent="é hoje";return}var d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);c.textContent="faltam "+(d?d+(d>1?" dias ":" dia "):"")+h+" h "+m+" min"})}cd();setInterval(cd,30000)})()</script>')
    og_m = cartao("missoes", "Missões e eventos", "Lançamentos, eclipses e chuvas de meteoros com contagem regressiva", L5 + "T1412_saturno_aneis_cassini.jpg")
    corpo = (topo_hero("Calendário com fonte oficial", "Missões<br><span>e eventos</span>", "Lançamentos, sondas chegando, eclipses e chuvas de meteoros, com contagem regressiva, o que dá para ver do Brasil e a fonte de cada data.", "../img/anel_pag.jpg")
             + '<div class="w"><section class="lista"><span class="rot">Próximos</span><h2 class="tit2">O que vem <span style="color:var(--rx)">por aí</span></h2><div id="ms-fut">%s</div><span class="rot" style="display:block;margin-top:80px">Já aconteceu</span><h2 class="tit2">Marcos <span style="color:var(--rx)">recentes</span></h2><div id="ms-pas"></div><p class="nv-fonte">Datas conferidas em páginas oficiais (NASA, JPL, ESA, NASA/GSFC Eclipse e Organização Internacional de Meteoros) em 30/11/2026. Datas de lançamento mudam: quando a agência atualiza, o calendário é corrigido. Horários de eclipses da NASA estão em Tempo Dinâmico, que difere do UTC em cerca de 1 minuto.</p></section></div>' % "".join(itens) + js)
    pagina("missoes/", "Missões e eventos do céu · Estrela Negra", "Calendário de missões espaciais, lançamentos, eclipses e chuvas de meteoros com contagem regressiva e fonte oficial.", og_m, "missoes/", corpo)

# ------------------------------------------------------------------ /noticias/ (Jornal diário + Matérias juntos · Bruno, 01/12/2026)
if JORNAL or MATERIAS:
    _it = [dict(tipo="jornal", rot="Jornal", data=n["data"], ch=n.get("chapeu", ""), t=n["titulo"], f=n.get("linha_fina", ""), u="../" + ed_url(n), img="../jornal/" + n["imagem"]["arquivo"] if n.get("imagem") else "") for n in JORNAL]
    _it += [dict(tipo="materia", rot="Matéria", data=m.get("data", ""), ch=m.get("chapeu", ""), t=m["titulo"], f=m.get("linha_fina", ""), u="../materias/%s/" % m["slug"], img="../" + m["d"]["img"]) for m in MATERIAS]
    _it.sort(key=lambda x: x["data"], reverse=True)
    def _dt(iso):
        try: y, mo, d_ = iso.split("-"); return "%s %s" % (int(d_), ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"][int(mo) - 1])
        except Exception: return ""
    def _card(x, grande=False):
        return '<a class="nt-c%s" data-c="%s" href="%s">%s<div class="nt-tx"><p class="nt-m"><span class="nt-tp nt-%s">%s</span>%s%s</p><h3>%s</h3>%s</div></a>' % (
            " nt-big" if grande else "", x["tipo"], x["u"], '<div class="nt-im"><img src="%s" alt="" loading="lazy"></div>' % x["img"] if x["img"] else "", x["tipo"], x["rot"], _dt(x["data"]),
            (" · " + e(x["ch"])) if x["ch"] else "", e(x["t"]), '<p class="nt-f">%s</p>' % e(corta(x["f"], 190 if grande else 120)) if x["f"] else "")
    _corpo = ('</div><div class="w"><section class="nt"><div class="nt-cab"><div><span class="rot">Notícias e matérias</span><h1 class="nt-h">O que está <span>acontecendo</span> no universo</h1>'
              '<p>A notícia de astronomia de cada dia, apurada na fonte, e as matérias que aprofundam o tema de cada vídeo.</p></div>'
              '</div>'
              + (_card(_it[0], True) if _it else "") + '<div class="nt-g">%s</div></section></div>' % "".join(_card(x) for x in _it[1:]))
    _js = """<script>(function(){var bs=document.querySelectorAll('.nt .filtros button');bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.remove('on')});b.classList.add('on');var f=b.getAttribute('data-f');document.querySelectorAll('.nt .nt-c').forEach(function(c){c.style.display=(!f||c.getAttribute('data-c')===f)?'':'none'})}})})();</script>"""
    pagina("noticias/", "Notícias · Estrela Negra", "A notícia de astronomia de cada dia e as matérias do canal, com fontes e grau de certeza.", cartao("noticias", "Notícias", "A notícia de astronomia de cada dia e as matérias do canal", FC_IMG + "f15_smacs0723_webb.jpg"), "noticias/", _corpo)
