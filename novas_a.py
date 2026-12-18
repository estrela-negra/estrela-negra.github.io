# Estrela Negra · site · PARTE A das páginas novas (30/11/2026, pedido "consegue aplicar tudo isso?")
# Executado por gera_site.py (exec) depois dos auxiliares: redefine o cabeçalho (menu novo) e o rodapé e cria os blocos
# reaproveitados (céu de hoje, newsletter, quiz, glossário). As páginas em si ficam em novas_b.py.
AE_JS = "https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js"  # versão fixa
PRONTAS = {"ceu", "ferramentas", "glossario", "estudos", "fontes"}  # páginas/blocos já publicados
if (json.load(open(AQUI + "/dados/repositorio.json", encoding="utf-8")).get("ativo") if os.path.exists(AQUI + "/dados/repositorio.json") else False) or "--repositorio" in sys.argv: PRONTAS.add("repositorio")  # novas_f.py
_PR = lambda k: k in PRONTAS
# chave para tirar o repositório do menu/rodapé (desligada a pedido do Bruno em 03/12/2026)
REPO_NO_MENU = False  # 03/12/2026: o Bruno pediu o repositório de volta no menu mesmo vazio
_MENU = lambda k: _PR(k) and not (k == "repositorio" and REPO_NO_MENU)
# ---- menu agrupado (09/12/2026, pedido do Bruno: "melhore toda a usabilidade do site, ele deve ficar mais bonito e mais intuitivo!")
# Seis portas no topo, sem "Mais": cada uma abre uma seção, e o subnav claro mostra as páginas daquela seção. URLs não mudam.
# A gaveta do celular mostra os mesmos grupos, com as páginas de cada um embaixo.
def _secoes():
    """[(chave do grupo, rótulo no topo, [(url, rótulo no subnav)])] na ordem do menu"""
    s = []
    if JORNAL or MATERIAS: s.append(("noticias/", "Notícias", [("noticias/", "Tudo")] + ([("jornal/", "Jornal diário")] if JORNAL else []) + ([("materias/", "Matérias")] if MATERIAS else [])))
    s.append(("episodios/", "Episódios", [("episodios/", "Vídeos"), ("podcast/", "Podcast")]))
    s.append(("ceu/", "Céu", [("ceu/", "Céu de hoje"), ("fotos/", "Fotos do céu")] + ([("missoes/", "Missões e eventos")] if _PR("missoes") else []) + ([("equipamentos/", "Equipamentos")] if COM_LOJA else [])))
    if _PR("estudos"): s.append(("estudos/", "Estudos", [("estudos/", "Visão geral"), ("estudos/fisica/", "Física"), ("estudos/astronomia/", "Astronomia"), ("estudos/matematica/", "Matemática"), ("estudos/formulas/", "Formulário")] + ([("glossario/", "Glossário")] if _PR("glossario") else [])))
    if _PR("ferramentas"): s.append(("ferramentas/", "Ferramentas", []))
    s.append(("plataforma/", "Plataforma", []))  # 18/12 (Bruno): página pública da Astra Academy (novas_astra.py); o login segue em astra/acesso/
    s.append(("sobre/", "Sobre", [("sobre/", "O projeto")] + ([("fontes/", "Fontes")] if _PR("fontes") else []) + ([("repositorio/", "Repositório")] if _MENU("repositorio") else [])
              + ([("perguntas/", "Perguntas")] if _PR("perguntas") else []) + [("discussoes/", "Discussões"), ("contato/", "Contato")]))
    return s
# calculados na hora (PRONTAS ganha "missoes"/"perguntas" mais abaixo neste arquivo)
def _grupos(): return {g: tuple(k for k, _ in sub) for g, _, sub in _secoes() if sub}
def _subnavs(): return {g: sub for g, _, sub in _secoes() if len(sub) > 1}
def _grupo(ativo):
    for g, ks in _grupos().items():
        if ativo in ks: return g
    return ativo
def _menus(ativo):
    """mantido para quem ainda chama: (itens do topo, itens extras)"""
    return [("", "Início")] + [(g, n) for g, n, _ in _secoes()], []
def subnav(ativo, raiz):
    g = _grupo(ativo); SB = _subnavs()
    if g not in SB or ativo == "": return ""
    # o /podcast/ é todo escuro e fica dentro do .topo: lá o subnav continua no escuro (classe extra = _subnav_fora não move)
    cls = "subnav subnav-esc" if ativo == "podcast/" else "subnav"
    return '<div class="w"><div class="%s">%s</div></div>' % (cls, "".join('<a class="%s" href="%s%s"%s>%s</a>' % ("on" if k == ativo else "", raiz, k, ' aria-current="page"' if k == ativo else "", n) for k, n in SB[g]))
def cabeca(t, d, u, img, tipo, raiz, ativo, ld=""):
    ga = _grupo(ativo); sec = _secoes()
    menu = "".join('<a class="%s" href="%s%s"%s>%s</a>' % ("on" if g == ga else "", raiz, g, ' aria-current="true"' if g == ga else "", n) for g, n, _ in sec)
    def bloco(g, n, sub):
        it = "".join('<a class="%s" href="%s%s">%s</a>' % ("on" if k == ativo else "", raiz, k, sn) for k, sn in sub if k != g or len(sub) == 1) if len(sub) > 1 else ""
        return '<div class="gav-g%s"><a class="gav-h%s" href="%s%s">%s</a>%s</div>' % (" on" if g == ga else "", " on" if g == ativo else "", raiz, g, n, '<div class="gav-s">%s</div>' % it if it else "")
    gav = ('<div class="gav-g%s"><a class="gav-h%s" href="%s">Início</a></div>' % (" on" if ativo == "" else "", " on" if ativo == "" else "", raiz or "./")) + "".join(bloco(*x) for x in sec)
    gav = '<button type="button" class="gav-busca" data-ux-busca>Buscar no site</button>' + gav
    return ("""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>%s</title><meta name="description" content="%s"><link rel="canonical" href="%s"><meta property="og:title" content="%s"><meta property="og:description" content="%s"><meta property="og:image" content="%s"><meta property="og:type" content="%s"><meta property="og:url" content="%s"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:site_name" content="Estrela Negra"><meta property="og:locale" content="pt_BR"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="%s"><meta name="twitter:description" content="%s"><meta name="twitter:image" content="%s">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,400&family=Space+Grotesk:wght@300;400;500;700&display=swap" rel="stylesheet"><link rel="icon" href="%simg/icone.png"><link rel="stylesheet" href="%sestilo.css"><link rel="stylesheet" href="%sassets/novas.css"><script src="%sassets/analytics.js" data-en-analytics data-raiz="%s"></script>%s</head><body>
<div class="topo"><div class="w"><nav class="nav" aria-label="Menu principal"><a class="logo" href="%s" aria-label="Estrela Negra, página inicial"><img src="%simg/logo_simbolo.png" alt="Estrela Negra"></a><div class="menu">%s</div>%s<details class="mm"><summary aria-label="Abrir menu"><i></i></summary><div class="gav">%s%s</div></details></nav></div>%s""" % (t, d, u, t, d, img, tipo, u, t, d, img, raiz, raiz, raiz, raiz, raiz, ld, raiz or "./", raiz, menu, SOC, gav, SOC, subnav(ativo, raiz)))
def rodape(raiz):
    extra = [("ceu/", "O céu de hoje"), ("ferramentas/", "Ferramentas"), ("estudos/", "Estudos"), ("glossario/", "Glossário"), ("missoes/", "Missões"), ("fontes/", "Todas as fontes"), ("perguntas/", "Pergunte ao Estrela Negra")]
    links = "".join('<a href="%s%s">%s</a>' % (raiz, k, n) for k, n in extra if _PR(k.rstrip("/"))) + '<a href="%sprivacidade/">Privacidade</a><a href="%scontato/">Contato</a>' % (raiz, raiz)
    return """<footer class="rod"><div class="w"><div class="w1"><div><img src="%simg/logo.png" alt="Estrela Negra"><div>Astronomia com fonte: o que é certo, o que é debate<br>e de onde vem cada número.</div>%s</div><div class="plat"><a href="%s">YouTube</a><a href="%s">Instagram</a><a href="%s">TikTok</a></div><a class="bt" href="%scontato/">Entre em contato</a></div><nav class="rod-lk">%s</nav></div>
<div class="w2"><div class="w"><span>Estrela Negra © 2026 · feito por Bruno Porciúncula · site produzido com auxílio da Inteligência da Anthropic</span><span>Imagens: NASA · ESA · ESO e créditos em cada página</span><span class="sim"></span></div></div></footer></body></html>""" % (raiz, SOC, YT, INSTA, TT, raiz, links)
CEU_EVT = json.load(open(AQUI + "/dados/ceu_eventos.json", encoding="utf-8"))
def ceu_bloco(raiz, modo="resumo"):
    """'O céu de hoje no Brasil': calculado no navegador (assets/ceu.js + astronomy-engine)"""
    evs = [{k: x[k] for k in ("data", "hora", "titulo", "texto", "fonte_nome", "fonte_url")} for x in CEU_EVT]
    return ('<div id="en-ceu" class="en-ceu" data-modo="%s" data-raiz="%s"><p class="en-off">Calculando o céu de hoje…</p></div>'
            '<script type="application/json" id="en-ceu-eventos">%s</script><script src="%s" defer></script><script src="%sassets/ceu.js" defer></script>'
            % (modo, raiz, json.dumps(evs, ensure_ascii=False).replace("</", "<\\/"), AE_JS, raiz))
def ceu_home():
    if not _PR("ceu"): return ""
    return '<section class="escuro ceu-home"><div class="w"><div class="secao" style="padding:96px 0"><span class="rot">O céu de hoje no Brasil</span><h2 class="tit">Olhe para cima <span>hoje à noite</span></h2>%s</div></div></section>' % ceu_bloco("")
def tudo_home():
    """Bloco compacto da home com tudo o que o site tem, agrupado e com ícones (Bruno, 09/12/2026: "o site tem muita funcionalidade oculta";
    "coloque ícones nessa seção, diagrame melhor"). O céu de hoje saiu da home e virou um item deste bloco."""
    IC = {"ceu": '<path d="M24 20.5A11 11 0 1 1 11.5 6a8.5 8.5 0 0 0 12.5 14.5z"/><path d="M22 4l1 2.5L25.5 7.5 23 8.5 22 11l-1-2.5L18.5 7.5 21 6.5z"/><path d="M27 13.5v3M25.5 15h3"/>',
          "fotos": '<rect x="4" y="6" width="24" height="20" rx="3"/><path d="M4 22l7-7 5 5 4-4 8 8"/><circle cx="21" cy="12" r="2.2"/>',
          "missoes": '<g transform="rotate(-40 16 15)"><rect x="12" y="10" width="8" height="10" rx="2"/><rect x="14.5" y="12.5" width="3" height="5" rx="1.5"/><rect x="1.5" y="12" width="8" height="6" rx="1"/><path d="M5.5 12v6M1.5 15h8M9.5 15H12M20 15h2.5M16 10V7.5"/><rect x="22.5" y="12" width="8" height="6" rx="1"/><path d="M26.5 12v6M22.5 15h8"/><path d="M12.5 23.5a3.5 3.5 0 0 0 7 0z"/><path d="M16 27v1.5"/><circle cx="16" cy="29.5" r="1"/></g>',
          "equip": '<path d="M5 14.5l15-6.5 2.5 5.5-15 6.5z"/><path d="M20 8l3.5-1.5 2.5 5.5-3.5 1.5M8.5 17l-1.5-3.5M15 17v3M15 20l-5 8M15 20l5 8M15 20v8"/>',
          "noticias": '<path d="M7 6h18v18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V11h2"/><path d="M7 6v18a2 2 0 0 1-2 2"/><rect x="11" y="10" width="10" height="5" rx="1"/><path d="M11 19h10M11 23h6"/>',
          "jornal": '<rect x="4" y="7" width="24" height="21" rx="3"/><path d="M4 13h24M10 4v6M22 4v6"/><path d="M11 20l3 3 6-6"/>',
          "materias": '<path d="M8 4h11l6 6v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M19 4v6h6M10 15h12M10 19h12M10 23h7"/>',
          "episodios": '<rect x="3" y="6" width="26" height="17" rx="3"/><path d="M13 10.5l7 4-7 4z"/><path d="M11 28h10M16 23v5"/>',
          "podcast": '<rect x="11" y="3" width="10" height="16" rx="5"/><path d="M7 15a9 9 0 0 0 18 0M16 24v5M11 29h10M11 9h3M11 13h3"/>',
          "cursos": '<path d="M2 12l14-7 14 7-14 7z"/><path d="M8 15v6c4 3.5 12 3.5 16 0v-6M28 13v8"/><circle cx="28" cy="23" r="1.5"/>',
          "estudos": '<rect x="4" y="21" width="24" height="7" rx="1.5"/><path d="M9 21v7M12 24.5h12"/><rect x="6" y="14" width="20" height="7" rx="1.5"/><path d="M21 14v7M9 17.5h9"/><g transform="rotate(-10 16 10)"><rect x="8" y="6" width="17" height="7" rx="1.5"/><path d="M12 6v7M15 9.5h7"/></g>',
          "ferram": '<rect x="7" y="3" width="18" height="26" rx="3"/><rect x="10" y="7" width="12" height="5" rx="1"/><path d="M11 17h.01M16 17h.01M21 17h.01M11 21h.01M16 21h.01M11 25h.01M16 25h.01M21 21v4"/>',
          "glossario": '<path d="M4 7h8a4 4 0 0 1 4 4v17a3 3 0 0 0-3-3H4zM28 7h-8a4 4 0 0 0-4 4v17a3 3 0 0 1 3-3h9z"/><path d="M7.5 18l2.5-6 2.5 6M8.3 16h3.4M20 12h4.5l-4.5 6h4.5"/>',
          "fontes": '<path d="M8 4h10l5 5v6"/><path d="M8 4a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h7"/><path d="M10 11h7M10 15h5"/><circle cx="21" cy="21" r="4.5"/><path d="M24.5 24.5L29 29"/>',
          "repo": '<rect x="3" y="5" width="26" height="7" rx="1.5"/><path d="M5 12v13a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V12"/><path d="M12 17h8"/>',
          "discussoes": '<path d="M4 6h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M24 11h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2v4l-5-4h-6a2 2 0 0 1-2-2v-1"/><path d="M7 11h9M7 14h6"/>',
          "contato": '<rect x="3" y="7" width="26" height="19" rx="3"/><path d="M3 10l13 9 13-9M3 25l9-8M29 25l-9-8"/>'}
    G = [("Céu", "Para olhar para cima", [("ceu", "ceu/", "Céu de hoje", "Lua, planetas e pôr do sol na sua cidade"), ("fotos", "fotos/", "Fotos do céu", "Uma imagem de telescópio por dia"),
                 ("missoes", "missoes/", "Missões e eventos", "Lançamentos, eclipses e meteoros"), ("equip", "equipamentos/", "Equipamentos", "Binóculos e telescópios para começar")]),
         ("Ler e ouvir", "O que acontece no universo", [("noticias", "noticias/", "Notícias", "A astronomia do dia, com fonte"), ("jornal", "jornal/", "Jornal diário", "Todas as edições, dia a dia"),
                          ("materias", "materias/", "Matérias", "O tema de cada vídeo, aprofundado"), ("episodios", "episodios/", "Episódios", "Vídeos com transcrição e fontes"), ("podcast", "podcast/", "Podcast", "O resumo da semana em áudio")]),
         ("Aprender", "Do começo ao avançado", [("cursos", "plataforma-teste/", "Cursos", "Matemática, física e engenharia, com exercícios"), ("estudos", "estudos/", "Estudos", "Física, astronomia e matemática do zero"),
                       ("ferram", "ferramentas/", "Ferramentas", "13 calculadoras: luz, Kepler, redshift"), ("glossario", "glossario/", "Glossário", "Os termos da astronomia, ilustrados")]),
         ("Pesquisar e participar", "Para ir mais fundo", [("fontes", "fontes/", "Fontes", "Os artigos e agências que a gente cita"), ("repo", "repositorio/", "Repositório", "Trabalhos acadêmicos em português"),
                                     ("discussoes", "discussoes/", "Discussões", "Pergunte e converse sobre astronomia"), ("contato", "contato/", "Contato", "Dúvidas, temas e parcerias")])]
    svg = lambda k: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">%s</svg>' % IC[k]
    def item(k, u, n, d):
        dest = k == "cursos"
        return '<a class="tudo-i%s" href="%s"><span class="tudo-ic">%s</span><span class="tudo-tx"><b>%s%s</b><i>%s</i></span></a>' % (" dest" if dest else "", u, svg(k), n, '<em>novo</em>' if dest else "", d)
    col = "".join('<div class="tudo-g"><div class="tudo-gh"><span class="rot">%s</span><small>%s</small></div>%s</div>' % (t, sub, "".join(item(*x) for x in its)) for t, sub, its in G)
    css = ('<style>.tudo-home{padding:80px 0}.tudo-top{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;margin-bottom:36px;flex-wrap:wrap}'
           '.tudo-top .tit{margin:6px 0 0}.tudo-top p{max-width:380px;margin:0;font-size:15px;opacity:.7}'
           '.tudo-gs{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}'
           '.tudo-g{background:#F7F5FC;border:1px solid #ECE8F6;border-radius:22px;padding:22px 14px 14px;display:flex;flex-direction:column;gap:2px}'
           '.tudo-gh{padding:0 8px 12px;margin-bottom:6px;border-bottom:1px solid #E4DFF2}.tudo-gh small{display:block;font-size:13px;opacity:.6;margin-top:4px}'
           '.tudo-i{display:grid;grid-template-columns:40px 1fr;gap:14px;align-items:center;padding:9px 8px;border-radius:14px;text-decoration:none;color:inherit;transition:background .2s,box-shadow .2s,transform .2s}'
           '.tudo-i:hover{background:#fff;box-shadow:0 6px 18px rgba(60,40,120,.08);transform:translateY(-1px)}'
           '.tudo-ic{width:40px;height:40px;color:#8762F3;display:flex;align-items:center;justify-content:center}'
           '.tudo-ic svg{width:34px;height:34px}.tudo-i:hover .tudo-ic{color:#6A43E0}'
           '.tudo-tx b{display:block;font-weight:600;font-size:15px;line-height:1.25}.tudo-tx i{display:block;font-style:normal;font-size:12.5px;opacity:.62;line-height:1.35;margin-top:2px}'
           '.tudo-tx em{font-style:normal;font:700 8.5px "Space Grotesk",sans-serif;letter-spacing:.18em;text-transform:uppercase;background:#8762F3;color:#fff;border-radius:99px;padding:3px 7px;margin-left:7px;vertical-align:2px}'
           '@media (max-width:1100px){.tudo-gs{grid-template-columns:repeat(2,1fr)}}@media (max-width:600px){.tudo-gs{grid-template-columns:1fr}.tudo-home{padding:56px 0}.tudo-g{padding:18px 10px 10px}}</style>')
    return ('<div class="w"><section class="tudo-home"><div class="tudo-top"><div><span class="rot">Tudo no Estrela Negra</span><h2 class="tit">O que você <span>encontra aqui</span></h2></div>'
            '<p>Céu, notícias, cursos e ferramentas: tudo o que o site tem, num lugar só.</p></div><div class="tudo-gs">%s</div></section></div>%s' % (col, css))
def estudos_home():
    """CTA da home para /estudos/ (Bruno, 01/12/2026)"""
    if not _PR("estudos"): return ""
    tr = (("fisica", "As regras", "Física", "Movimento, energia, gravidade, luz, relatividade e quântica."), ("astronomia", "O lugar", "Astronomia", "O céu, as distâncias, as estrelas, as galáxias e a cosmologia."),
          ("matematica", "A linguagem", "Matemática", "Potências de dez, funções, trigonometria, cálculo e incerteza."))
    return ('<div class="w"><section class="est-home"><div class="est-home-t"><span class="rot">Estudos · novo</span><h2 class="tit">Aprenda <span>do começo</span></h2>'
            '<p>Física, astronomia e matemática para quem está começando: mapas mentais, explicações curtas, as fórmulas que importam e os erros mais comuns.</p><a class="bt" href="estudos/">Começar a estudar</a></div>'
            '<div class="est-home-l">%s</div></section></div>' % "".join('<a href="estudos/%s/"><span class="rot">%s · 8 tópicos</span><b>%s</b><i>%s</i></a>' % (k, r, n, d) for k, r, n, d in tr))
NOVAS_URLS = []  # páginas novas para o sitemap (preenchido em novas_b.py)
FERR_MAT = {"voyager-1-dia-luz": ("luz", "Onde estaria a luz que saiu da Terra agora", "Veja em tempo real quanto a luz demora para chegar à Lua, ao Sol, a Marte e à Voyager 1."),
            "bepicolombo-mercurio": ("escala", "O Sistema Solar em escala", "Role do Sol até Mercúrio e além, com as distâncias reais."),
            "kamooalewa-quase-lua": ("escala", "O Sistema Solar em escala", "Veja como a Terra e a Lua são pequenas perto das distâncias do Sistema Solar."),
            "por-que-nunca-mais-pousamos-na-lua": ("peso", "Quanto você pesaria na Lua?", "Digite o seu peso e compare a Lua com os planetas."),
            "3i-atlas": ("escala", "O Sistema Solar em escala", "Para ter ideia das distâncias que um cometa interestelar atravessa.")}
def extras_materia(m):
    """blocos acrescentados ao fim de cada matéria: ferramenta relacionada, quiz e newsletter"""
    h = ""
    f = FERR_MAT.get(m["slug"])
    if f and _PR("ferramentas"): h += '<a class="lermat" style="margin-top:44px" href="../../ferramentas/%s/"><div><span>Ferramenta interativa</span><b>%s</b><p style="margin:4px 0 0;font-size:14px;color:var(--mu)">%s</p></div><i>→</i></a>' % (f[0], e(f[1]), e(f[2]))
    if _PR("quiz"): h += quiz_bloco(m)
    h += news_bloco("../../", "materia")
    return h
def quiz_bloco(m): return ""
def news_bloco(raiz, origem): return ""
# ------------------------------------------------------------------ glossário ilustrado (item 3)
# (termo, padrões regex que contam como ocorrência, ícone, definição curta, exemplo/número)
GLOSS = [
 ("Ano-luz", r"anos?-luz", "luz", "Distância que a luz percorre em um ano no vácuo: cerca de 9,46 trilhões de quilômetros. É unidade de distância, não de tempo.", "A estrela mais próxima do Sol, Próxima Centauri, está a cerca de 4,2 anos-luz."),
 ("Dia-luz", r"dias?-luz", "luz", "Distância que a luz percorre em 24 horas: cerca de 25,9 bilhões de quilômetros.", "Em 18/11/2026 a sonda Voyager 1 chegou a um dia-luz da Terra."),
 ("Unidade astronômica", r"unidades? astronômicas?", "orbita", "A distância média entre a Terra e o Sol, fixada pela União Astronômica Internacional em 149.597.870,7 km. Abreviada como UA.", "Netuno fica a cerca de 30 UA do Sol."),
 ("Parsec", r"parsecs?", "luz", "Unidade de distância usada por astrônomos: cerca de 3,26 anos-luz. Vem do jeito de medir distância pela paralaxe, o pequeno deslocamento aparente de uma estrela quando a Terra muda de lado na órbita.", "Um quiloparsec (kpc) são mil parsecs."),
 ("Velocidade da luz", r"velocidade da luz", "luz", "Cerca de 300 mil quilômetros por segundo no vácuo (exatamente 299.792,458 km/s). Nada com massa chega a ela.", "A luz do Sol leva cerca de 8 minutos e 20 segundos para chegar à Terra."),
 ("Sigma", r"sigmas?|\d+(?:,\d+)? ?σ", "grafico", "Medida estatística de quanto um sinal se destaca do ruído. Quanto mais sigmas, menor a chance de o resultado ser um acaso. Na física, 5 sigma é o padrão para anunciar uma descoberta: cerca de 1 chance em 3,5 milhões de ser flutuação.", "As ondas gravitacionais de 2015 foram detectadas com mais de 5 sigma."),
 ("Buraco negro", r"buracos? negros?", "buraco", "Região do espaço onde a gravidade é tão forte que nada, nem a luz, consegue sair depois de cruzar o horizonte de eventos. Nasce, por exemplo, do colapso de uma estrela muito grande.", "O buraco negro do centro da Via Láctea tem cerca de 4 milhões de vezes a massa do Sol."),
 ("Horizonte de eventos", r"horizontes? de eventos", "buraco", "A 'borda sem volta' de um buraco negro: dali para dentro, escapar exigiria ir mais rápido que a luz.", "Não é uma superfície sólida: é um limite no espaço."),
 ("Estrela de nêutrons", r"estrelas? de nêutrons", "estrela", "O que sobra do núcleo de algumas estrelas que explodiram: uma bola de cerca de 20 km de diâmetro com mais massa que o Sol, feita quase só de nêutrons.", "Uma colher de chá dessa matéria pesaria bilhões de toneladas na Terra."),
 ("Anã branca", r"anãs? brancas?", "estrela", "O núcleo quente e compacto que fica quando uma estrela como o Sol esgota o combustível e solta as camadas de fora. Tem mais ou menos o tamanho da Terra.", "Esse deve ser o destino do Sol daqui a uns 5 bilhões de anos."),
 ("Gigante vermelha", r"gigantes? vermelhas?|supergigantes? vermelhas?", "estrela", "Fase em que uma estrela, ao acabar o hidrogênio do núcleo, incha e esfria por fora, ficando avermelhada. As muito grandes são chamadas de supergigantes vermelhas.", "Betelgeuse, no ombro de Órion, é uma supergigante vermelha."),
 ("Supernova", r"supernovas?", "explosao", "A explosão de uma estrela, que pode brilhar por semanas tanto quanto uma galáxia inteira. Acontece quando uma estrela muito grande colapsa ou quando uma anã branca ganha massa demais.", "Os elementos pesados do nosso corpo foram espalhados por explosões assim."),
 ("Nebulosa", r"nebulosas?", "nuvem", "Nuvem de gás e poeira no espaço. Algumas são berçários de estrelas; outras são o que sobrou de estrelas que morreram.", "Os Pilares da Criação ficam na Nebulosa da Águia."),
 ("Galáxia", r"galáxias?", "galaxia", "Conjunto enorme de estrelas, gás, poeira e matéria escura unidos pela gravidade. A nossa é a Via Láctea, com algumas centenas de bilhões de estrelas.", "A galáxia grande mais próxima, Andrômeda, está a cerca de 2,5 milhões de anos-luz."),
 ("Exoplaneta", r"exoplanetas?|planetas? fora do Sistema Solar", "planeta", "Planeta que gira em volta de outra estrela que não o Sol.", "Mais de 6 mil exoplanetas já foram confirmados, segundo o arquivo da NASA."),
 ("Espectro", r"espectros?|espectroscopia", "espectro", "A luz de um objeto separada em cores (comprimentos de onda), como num arco-íris. As linhas escuras ou brilhantes do espectro dizem do que o objeto é feito, a temperatura e se ele se afasta ou se aproxima.", "É assim que se sabe a composição de estrelas sem ir até elas."),
 ("Redshift", r"redshift|desvio para o vermelho", "espectro", "Desvio da luz para o vermelho: quando um objeto se afasta, ou quando o próprio espaço se expande, as ondas de luz chegam esticadas. Quanto maior o redshift, mais longe e mais antigo o que a gente vê.", "As galáxias mais distantes vistas pelo James Webb têm redshift acima de 10."),
 ("Infravermelho", r"infravermelh[oa]s?", "espectro", "Luz com comprimento de onda maior que o do vermelho, invisível aos nossos olhos. Atravessa poeira e mostra objetos frios ou muito distantes.", "O telescópio James Webb observa principalmente no infravermelho."),
 ("Matéria escura", r"matéria escura", "galaxia", "Matéria que não emite nem bloqueia luz, mas tem gravidade: é percebida pelo jeito como as galáxias giram e desviam a luz. Ninguém sabe ainda do que é feita.", "Deve haver cerca de cinco vezes mais matéria escura que matéria comum."),
 ("Energia escura", r"energia escura", "expansao", "Nome dado à causa desconhecida de o universo estar se expandindo cada vez mais rápido.", "A aceleração foi descoberta em 1998, medindo supernovas distantes."),
 ("Big Bang", r"Big Bang", "expansao", "O modelo de que o universo começou muito quente e denso, há cerca de 13,8 bilhões de anos, e vem se expandindo e esfriando desde então.", "Não foi uma explosão num ponto: o próprio espaço se expandiu."),
 ("Radiação cósmica de fundo", r"radiação cósmica de fundo|radiação de fundo", "expansao", "A luz mais antiga que dá para ver, liberada cerca de 380 mil anos depois do Big Bang. Hoje chega como micro-ondas de todas as direções do céu.", "Ela tem uma temperatura de cerca de 2,7 graus acima do zero absoluto."),
 ("Ondas gravitacionais", r"ondas? gravitaciona(?:l|is)", "onda", "Ondulações no próprio espaço-tempo, criadas por massas muito grandes se movendo com violência, como dois buracos negros se fundindo.", "Previstas por Einstein em 1916, foram detectadas pela primeira vez pelo LIGO em 2015."),
 ("Relatividade geral", r"relatividade geral", "onda", "A teoria da gravidade de Einstein (1915): massa e energia curvam o espaço e o tempo, e essa curvatura é o que sentimos como gravidade.", "O GPS precisa corrigir os relógios dos satélites por causa dela."),
 ("Órbita", r"órbitas?", "orbita", "O caminho que um corpo faz em volta de outro, preso pela gravidade.", "A Terra leva um ano para completar uma órbita em volta do Sol."),
 ("Quase-lua", r"quase-luas?|quasi-satélites?", "orbita", "Asteroide que gira em volta do Sol num ritmo tão parecido com o da Terra que, visto daqui, parece andar em volta do nosso planeta. Não é uma lua de verdade: não está preso à Terra.", "Kamo'oalewa é uma quase-lua da Terra."),
 ("Asteroide", r"asteroides?", "rocha", "Corpo rochoso ou metálico que gira em volta do Sol, menor que um planeta e sem a cauda dos cometas.", "A maioria fica no cinturão entre Marte e Júpiter."),
 ("Cometa", r"cometas?", "cometa", "Bloco de gelo e poeira que, ao se aproximar do Sol, solta gás e forma uma cabeleira e caudas.", "O 3I/ATLAS é o terceiro objeto vindo de fora do Sistema Solar já descoberto."),
 ("Objeto interestelar", r"(?:objetos?|cometas?|visitantes?) interestela(?:r|res)", "cometa", "Corpo que veio de fora do Sistema Solar, em trajetória que não está presa ao Sol.", "Só três foram descobertos até 2026: 'Oumuamua, Borisov e 3I/ATLAS."),
 ("Magnitude", r"magnitudes?", "grafico", "Escala de brilho dos astros vista daqui. É ao contrário do que parece: quanto menor o número, mais brilhante. A olho nu, em céu escuro, dá para ver até cerca de magnitude 6.", "Vênus chega a magnitude −4,9; Sírius, a estrela mais brilhante da noite, a −1,5."),
 ("Constelação", r"constelaç(?:ão|ões)", "estrela", "Uma das 88 regiões em que a União Astronômica Internacional divide o céu, com os desenhos de estrelas que lhes dão nome.", "Órion, o Escorpião e o Cruzeiro do Sul são constelações."),
 ("Solstício", r"solstícios?", "orbita", "Momento do ano em que o Sol atinge o ponto mais ao norte ou mais ao sul do céu. Em dezembro marca o início do verão no Hemisfério Sul.", "O solstício de 21/12/2026 acontece às 17h50 de Brasília."),
 ("Eclipse", r"eclipses?", "orbita", "Quando um astro fica na sombra de outro. No eclipse do Sol, a Lua passa na frente do Sol; no eclipse da Lua, a Lua entra na sombra da Terra.", "Um eclipse anular do Sol, parcial no Brasil, acontece em 06/02/2027."),
]
def _gl_slug(t): return slug(t)
def gl_icone(tipo):
    """ícones LUZ simples (SVG inline): traço fino lilás sobre fundo escuro, com brilho"""
    g = '<defs><filter id="gw" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'
    s = 'fill="none" stroke="#A88BFF" stroke-width="1.6" filter="url(#gw)"'
    d = {"luz": '<circle cx="22" cy="60" r="5" fill="#F1EEE9" filter="url(#gw)"/><path d="M34 60h56" %s stroke-dasharray="4 6"/><circle cx="98" cy="60" r="3" fill="#A88BFF"/>' % s,
         "orbita": '<ellipse cx="60" cy="60" rx="40" ry="18" %s/><circle cx="60" cy="60" r="7" fill="#F1EEE9" filter="url(#gw)"/><circle cx="98" cy="56" r="3.5" fill="#A88BFF"/>' % s,
         "grafico": '<path d="M14 92h92" stroke="#4A4654"/><path d="M14 90 C40 90 46 30 60 30 S80 90 106 90" %s/><path d="M60 30v62" stroke="#4A4654" stroke-dasharray="3 4"/>' % s,
         "buraco": '<circle cx="60" cy="60" r="30" %s/><circle cx="60" cy="60" r="17" fill="#000" stroke="#F1EEE9" stroke-width="1" filter="url(#gw)"/><ellipse cx="60" cy="60" rx="46" ry="9" %s opacity=".7"/>' % (s, s),
         "estrela": '<circle cx="60" cy="60" r="9" fill="#F1EEE9" filter="url(#gw)"/><path d="M60 28v14M60 78v14M28 60h14M78 60h14" %s/>' % s,
         "explosao": '<circle cx="60" cy="60" r="6" fill="#F1EEE9" filter="url(#gw)"/><circle cx="60" cy="60" r="22" %s stroke-dasharray="2 5"/><circle cx="60" cy="60" r="38" %s stroke-dasharray="1 7" opacity=".7"/>' % (s, s),
         "nuvem": '<path d="M24 74c0-12 12-16 18-12 2-14 22-18 28-6 10-6 24 2 22 14 8 2 8 16-4 16H30c-8 0-10-6-6-12z" %s/><circle cx="58" cy="66" r="2.5" fill="#F1EEE9"/>' % s,
         "galaxia": '<path d="M60 60c18-6 30 6 24 18s-30 16-44 4-8-34 16-42 46 6 44 24" %s/><circle cx="60" cy="60" r="4" fill="#F1EEE9" filter="url(#gw)"/>' % s,
         "planeta": '<circle cx="36" cy="60" r="9" fill="#F1EEE9" filter="url(#gw)"/><circle cx="84" cy="60" r="12" %s/><path d="M72 60h24" stroke="#A88BFF" opacity=".5"/>' % s,
         "espectro": '<defs><linearGradient id="gsp"><stop offset="0" stop-color="#6A4CFF"/><stop offset=".35" stop-color="#3FC7FF"/><stop offset=".6" stop-color="#8BFF7A"/><stop offset=".8" stop-color="#FFD84A"/><stop offset="1" stop-color="#FF4A4A"/></linearGradient></defs><rect x="16" y="46" width="88" height="28" rx="3" fill="url(#gsp)" opacity=".85"/><path d="M40 46v28M70 46v28M82 46v28" stroke="#0A090E" stroke-width="2"/>',
         "expansao": '<circle cx="60" cy="60" r="10" %s/><circle cx="60" cy="60" r="24" %s opacity=".7"/><circle cx="60" cy="60" r="40" %s opacity=".4"/>' % (s, s, s),
         "onda": '<path d="M10 60c8-20 14 20 22 0s14 20 22 0 14 20 22 0 14 20 22 0 10 14 12 0" %s/>' % s,
         "rocha": '<path d="M38 50l14-14 24 4 12 18-6 22-24 8-20-12z" %s/><circle cx="58" cy="58" r="3" fill="#F1EEE9"/>' % s,
         "cometa": '<circle cx="78" cy="44" r="6" fill="#F1EEE9" filter="url(#gw)"/><path d="M74 48L22 90M78 50L34 94M70 44L16 80" %s opacity=".8"/>' % s}
    return '<svg viewBox="0 0 120 120" aria-hidden="true">%s%s</svg>' % (g, d.get(tipo, d["estrela"]))
_GL_RE = [(t, re.compile(r"(?<![\wÀ-ÿ'-])(%s)(?![\wÀ-ÿ-])" % p, re.I)) for t, p, *_ in GLOSS]
def glossario_linka(html_, raiz="../../"):
    """primeira ocorrência de cada termo numa matéria vira link para o glossário (só dentro de <p>, fora de links)"""
    if not _PR("glossario"): return html_
    usados = set()
    def faz_p(mp):
        corpo = mp.group(2)
        partes = re.split(r"(<[^>]+>)", corpo); dentro_a = False
        for i, pt in enumerate(partes):
            if pt.startswith("<"):
                if pt.startswith("<a"): dentro_a = True
                elif pt.startswith("</a"): dentro_a = False
                continue
            if dentro_a: continue
            for t, rx in _GL_RE:
                if t in usados: continue
                m_ = rx.search(pt)
                if m_:
                    usados.add(t); pt = pt[:m_.start()] + '<a class="gl" href="%sglossario/#%s" title="%s: ver no glossário">%s</a>' % (raiz, _gl_slug(t), e(t), m_.group(1)) + pt[m_.end():]
                    break  # um termo por trecho de texto por vez; o resto do parágrafo segue nas próximas partes
            partes[i] = pt
        return mp.group(1) + "".join(partes) + mp.group(3)
    for _ in range(6):  # várias passadas: permite mais de um termo por parágrafo
        html_ = re.sub(r"(<p>)(.*?)(</p>)", faz_p, html_, flags=re.S)
    return html_
# ------------------------------------------------------------------ itens 4–7: perguntas, quiz, missões, newsletter
# Perguntas e newsletter gravam no Firestore: só entram no ar quando as regras novas (comunidade/firestore.rules) estiverem publicadas no console.
REGRAS_PUBLICADAS = os.path.exists(AQUI + "/comunidade/REGRAS_PUBLICADAS")  # arquivo-marca criado depois de publicar e testar as regras
if REGRAS_PUBLICADAS or os.environ.get("EN_PREVIA") == "1": PRONTAS |= {"perguntas", "newsletter"}
PRONTAS |= {"quiz", "missoes"}
MISSOES = json.load(open(AQUI + "/dados/missoes.json", encoding="utf-8")) if os.path.exists(AQUI + "/dados/missoes.json") else []
_hoje_iso = datetime.date.today().isoformat()
CEU_EVT += [{"data": x["data"], "hora": "", "titulo": x["titulo"], "texto": x["texto"], "fonte_nome": x["fonte_nome"], "fonte_url": x["fonte_url"]}
            for x in MISSOES if x["tipo"] == "ceu" and x["precisao"] == "dia" and x.get("visivel_brasil") and x["data"] not in {c["data"] for c in CEU_EVT}]
CEU_EVT.sort(key=lambda x: x["data"])
SELO_CERT = {"Confirmado": "c", "Consenso": "c", "Evidência forte": "f", "Em debate": "d", "Hipótese": "h", "Estimativa": "p", "Previsão": "p"}
QUIZ_JS = ('<script>document.querySelectorAll(".qz").forEach(function(q){var n=0,f=0,t=q.querySelectorAll(".qz-p").length;q.querySelectorAll(".qz-p").forEach(function(p){var bs=p.querySelectorAll("button");'
           'bs.forEach(function(b){b.onclick=function(){var c=+p.dataset.c;bs.forEach(function(x,i){x.disabled=true;if(i===c)x.classList.add("ok")});if(+b.dataset.i!==c)b.classList.add("no");else n++;'
           'p.querySelector(".qz-r").style.display="block";f++;if(f===t){var z=q.querySelector(".qz-fim");z.textContent="Você acertou "+n+" de "+t+"."+(n===t?" Mandou bem!":" Vale reler a matéria e tentar de novo.");z.style.display="block"}}})})})</script>')
def quiz_bloco(m):
    f = AQUI + "/materias/quiz/%s.json" % m["slug"]
    if not os.path.exists(f): return ""
    qs = json.load(open(f, encoding="utf-8"))["perguntas"][:3]
    h = ""
    for k, q in enumerate(qs):
        h += '<div class="qz-p" data-c="%d"><p>%d. %s</p>%s<div class="qz-r"><span class="selo %s">%s</span> %s</div></div>' % (
            q["certa"], k + 1, e(q["p"]), "".join('<button data-i="%d">%s</button>' % (i, e(a)) for i, a in enumerate(q["alts"])), SELO_CERT.get(q.get("certeza", ""), "p"), e(q.get("certeza", "")), e(q["coment"]))
    return '<section class="qz"><span class="rot">Teste o que você leu</span><h2 class="tit2 m">Quiz de <span style="color:var(--rx)">3 perguntas</span></h2>%s<p class="qz-fim"></p><p class="cr" style="margin-top:14px;font-size:12px;color:var(--mu)">As respostas saem do texto desta matéria. Nada é gravado: o quiz roda só no seu navegador.</p></section>%s' % (h, QUIZ_JS)
def news_bloco(raiz, origem):
    if not _PR("newsletter"): return ""
    return ('<aside class="nl"><div><span class="rot">Newsletter</span><h3>Receba a semana <span>no universo</span> por e-mail</h3><p>Um resumo por semana: as notícias de astronomia que importam, o vídeo novo e o que olhar no céu. Grátis, sem spam.</p></div>'
            '<form data-origem="%s" novalidate><div class="lin"><input type="email" required placeholder="seu@email.com" aria-label="Seu e-mail" autocomplete="email"><button class="bt">Quero receber</button></div>'
            '<label><input type="checkbox" required> Concordo em receber e-mails do Estrela Negra e com a <a href="%sprivacidade/#newsletter">política de privacidade</a>. Dá para sair a qualquer momento.</label><p class="msg" aria-live="polite"></p></form></aside>'
            '<script src="%sassets/firebase-config.js"></script><script src="%sassets/newsletter.js" defer></script>' % (origem, raiz, raiz, raiz))
def news_secao(raiz, origem):
    b = news_bloco(raiz, origem)
    return '<div class="w">%s</div>' % b if b else ""
def sobre_explorar():
    cs = [(k, r, t, d) for k, r, t, d in (("ceu/", "Hoje à noite", "O céu de hoje", "Lua, planetas e pôr do sol, calculados para a sua cidade."), ("ferramentas/", "Interativo", "Ferramentas", "Constantes, conversor e contas de física, mais o Sistema Solar em escala e a viagem da luz."), ("estudos/", "Do começo", "Estudos", "Física, astronomia e matemática com mapas mentais e explicações curtas."),
          ("glossario/", "%d termos" % len(GLOSS), "Glossário", "Ano-luz, sigma, redshift: as palavras do universo, explicadas."), ("missoes/", "Contagem regressiva", "Missões e eventos", "Lançamentos, eclipses e chuvas de meteoros com fonte oficial."),
          ("perguntas/", "Participe", "Pergunte ao Estrela Negra", "Mande a sua pergunta e vote nas outras: as mais votadas viram vídeo.")) if _PR(k.rstrip("/"))]
    return '<div class="w"><section class="secao" style="padding-top:40px"><span class="rot">Para explorar</span><h2 class="tit">Mais do que <span>vídeos</span></h2><div class="nv-g">%s</div></section></div>' % "".join(
        '<a class="nv-c" href="../%s"><span class="rot">%s</span><h3>%s</h3><p>%s</p><span class="lermais">Abrir</span></a>' % (k, e(r), e(t), e(d)) for k, r, t, d in cs)
def priv_ajusta(PRIV):
    if not _PR("newsletter") and not _PR("perguntas"): return PRIV
    P = [list(x) for x in PRIV]
    for x in P:
        if x[0] == "Quem somos": x[1] = "O Estrela Negra é um canal de divulgação de astronomia feito por Bruno Porciúncula. Este site é estático; os comentários, as Discussões, as Perguntas e a newsletter usam o Firebase (Google) para login e para guardar os dados."
        if x[0] == "O que guardamos": x[1] = "Quando você entra com o Google para comentar, abrir tópicos, mandar perguntas ou votar, guardamos o seu nome público, a sua foto de perfil e um identificador da conta, junto com o que você publica e a data. Nesses casos não guardamos o seu e-mail. Não vendemos nem compartilhamos dados."
    novo = ("Newsletter", "Se você se inscrever na newsletter, guardamos só o e-mail que você digitou, a data, a página em que se inscreveu e o registro do seu consentimento. O e-mail é usado só para mandar o resumo semanal do Estrela Negra; não é vendido nem compartilhado. Os envios ainda vão começar, por um serviço de e-mail que será informado aqui antes do primeiro envio. Para sair da lista ou pedir a exclusão do seu e-mail, use o link que virá em todo e-mail ou fale com a gente pela página de contato; o e-mail é apagado da lista. Base legal: o seu consentimento (LGPD, art. 7º, I), que você pode retirar quando quiser.")
    i = [x[0] for x in P].index("Seus direitos")
    if _PR("newsletter"): P.insert(i, list(novo))
    return [tuple(x) for x in P]
# ------------------------------------------------------------------ item 8: cartão de compartilhamento LUZ por matéria (forma de luz no lugar da capa do vídeo, que tem texto)
def cartao_materia(m):
    return cartao("m_" + m["slug"], m.get("chapeu", "Matéria"), m["titulo"], AQUI + "/arte/hero_anel.jpg")
