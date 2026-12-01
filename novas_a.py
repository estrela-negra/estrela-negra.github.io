# Estrela Negra · site · PARTE A das páginas novas (30/11/2026, pedido "consegue aplicar tudo isso?")
# Executado por gera_site.py (exec) depois dos auxiliares: redefine o cabeçalho (menu novo) e o rodapé e cria os blocos
# reaproveitados (céu de hoje, newsletter, quiz, glossário). As páginas em si ficam em novas_b.py.
AE_JS = "https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js"  # versão fixa
PRONTAS = {"ceu", "ferramentas"}  # páginas/blocos já publicados
_PR = lambda k: k in PRONTAS
def _menus(ativo):
    princ = ([("jornal/", "Jornal")] if JORNAL else []) + [("episodios/", "Episódios")] + ([("materias/", "Matérias")] if MATERIAS else []) + [("fotos/", "Fotos do céu")] \
        + ([("ceu/", "Céu")] if _PR("ceu") else []) + ([("ferramentas/", "Ferramentas")] if _PR("ferramentas") else []) + ([("perguntas/", "Perguntas")] if _PR("perguntas") else [])
    mais = ([("equipamentos/", "Equipamentos")] if COM_LOJA else []) + [("discussoes/", "Discussões"), ("sobre/", "Sobre")] \
        + ([("glossario/", "Glossário")] if _PR("glossario") else []) + ([("missoes/", "Missões")] if _PR("missoes") else []) + [("contato/", "Contato")]
    return princ, mais
def cabeca(t, d, u, img, tipo, raiz, ativo, ld=""):
    princ, mais = _menus(ativo)
    lk = lambda lst: "".join('<a class="%s" href="%s%s">%s</a>' % ("on" if k == ativo else "", raiz, k, n) for k, n in lst)
    on_mais = any(k == ativo for k, _ in mais)
    menu = lk(princ) + '<details class="mais%s"><summary>Mais</summary><div class="mais-g">%s</div></details>' % (" on" if on_mais else "", lk(mais))
    gav = lk([("", "Início")] + princ + mais)
    return ("""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>%s</title><meta name="description" content="%s"><link rel="canonical" href="%s"><meta property="og:title" content="%s"><meta property="og:description" content="%s"><meta property="og:image" content="%s"><meta property="og:type" content="%s"><meta property="og:url" content="%s"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:site_name" content="Estrela Negra"><meta property="og:locale" content="pt_BR"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="%s"><meta name="twitter:description" content="%s"><meta name="twitter:image" content="%s">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,400&family=Space+Grotesk:wght@300;400;500;700&display=swap" rel="stylesheet"><link rel="icon" href="%simg/icone.png"><link rel="stylesheet" href="%sestilo.css"><link rel="stylesheet" href="%sassets/novas.css"><script src="%sassets/analytics.js" data-en-analytics data-raiz="%s"></script>%s</head><body>
<div class="topo"><div class="w"><nav class="nav"><a class="logo" href="%s"><img src="%simg/logo_simbolo.png" alt="Estrela Negra"></a><div class="menu">%s</div>%s<details class="mm"><summary aria-label="Menu"><i></i></summary><div class="gav">%s%s</div></details></nav></div>""" % (t, d, u, t, d, img, tipo, u, t, d, img, raiz, raiz, raiz, raiz, raiz, ld, raiz, raiz, menu, SOC, gav, SOC))
def rodape(raiz):
    extra = [("ceu/", "O céu de hoje"), ("ferramentas/", "Ferramentas"), ("glossario/", "Glossário"), ("missoes/", "Missões"), ("perguntas/", "Pergunte ao Estrela Negra")]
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
    return h
def quiz_bloco(m): return ""
def news_bloco(raiz, origem): return ""
